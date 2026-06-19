#!/usr/bin/env python3
"""
Sincroniza dados da Copa 2026 com openfootball/worldcup.json (fonte pública, sem chave).
- Corrige grupos e substitui times placeholder (via migration 002)
- Recria jogos da fase de grupos com schedule oficial
- Atualiza placares e status dos jogos encerrados

Uso:
    python backend/scripts/sync_openfootball.py
    python backend/scripts/sync_openfootball.py --apenas-placares
"""

import sqlite3, urllib.request, json, os, sys, re
from datetime import datetime, timezone, timedelta

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH  = os.path.join(BASE_DIR, 'db', 'copa2026.db')
MIGRATION_PATH = os.path.join(BASE_DIR, 'db', 'migrations', '002_fix_copa2026.sql')

WORLDCUP_URL = (
    'https://raw.githubusercontent.com/openfootball/worldcup.json'
    '/master/2026/worldcup.json'
)

# Mapeamento: nome openfootball → codigo_iso usado no banco
NOME_PARA_ISO = {
    'Mexico': 'MX',          'South Africa': 'ZA',    'South Korea': 'KR',
    'Czech Republic': 'CZ',  'Canada': 'CA',           'Bosnia & Herzegovina': 'BA',
    'Qatar': 'QA',            'Switzerland': 'CH',      'Brazil': 'BR',
    'Morocco': 'MA',          'Haiti': 'HT',            'Scotland': 'GB-SCT',
    'USA': 'US',              'Paraguay': 'PY',         'Australia': 'AU',
    'Turkey': 'TR',           'Germany': 'DE',          'Curacao': 'CW',
    'Curaçao': 'CW',         'Ivory Coast': 'CI',      'Ecuador': 'EC',
    'Netherlands': 'NL',      'Japan': 'JP',            'Sweden': 'SE',
    'Tunisia': 'TN',          'Belgium': 'BE',          'Egypt': 'EG',
    'Iran': 'IR',             'New Zealand': 'NZ',      'Spain': 'ES',
    'Cape Verde': 'CV',       'Saudi Arabia': 'SA',     'Uruguay': 'UY',
    'France': 'FR',           'Senegal': 'SN',          'Iraq': 'IQ',
    'Norway': 'NO',           'Argentina': 'AR',        'Algeria': 'DZ',
    'Austria': 'AT',          'Jordan': 'JO',           'Portugal': 'PT',
    'DR Congo': 'CD',         'Uzbekistan': 'UZ',       'Colombia': 'CO',
    'England': 'GB-ENG',      'Croatia': 'HR',          'Ghana': 'GH',
    'Panama': 'PA',
}

# Converte "round name" openfootball → fase do banco
def round_para_fase(nome_round: str) -> tuple[str, int | None]:
    """Retorna (fase, rodada)."""
    n = nome_round.strip().lower()
    if 'matchday 1' in n: return ('grupo', 1)
    if 'matchday 2' in n: return ('grupo', 2)
    if 'matchday 3' in n: return ('grupo', 3)
    if 'round of 32' in n or 'round of 16' in n: return ('oitavas', None)
    if 'quarter' in n: return ('quartas', None)
    if 'semi' in n: return ('semi', None)
    if 'third' in n or '3rd' in n: return ('terceiro', None)
    if 'final' in n: return ('final', None)
    return ('grupo', None)

def parse_data_utc(date_str: str, time_str: str | None) -> str:
    """Converte data + hora local (com offset) para UTC ISO 8601."""
    if not time_str:
        return f'{date_str}T20:00:00'
    # Ex: "13:00 UTC-6"  "16:00 UTC-4"  "19:00 UTC"
    m = re.match(r'(\d{1,2}):(\d{2})\s*UTC([+-]\d+)?', time_str)
    if not m:
        return f'{date_str}T20:00:00'
    hora, minuto = int(m.group(1)), int(m.group(2))
    offset = int(m.group(3)) if m.group(3) else 0
    dt_local = datetime(
        *[int(p) for p in date_str.split('-')], hora, minuto,
        tzinfo=timezone(timedelta(hours=offset))
    )
    dt_utc = dt_local.astimezone(timezone.utc)
    return dt_utc.strftime('%Y-%m-%dT%H:%M:%S')

def baixar_dados() -> dict:
    print(f'  Buscando {WORLDCUP_URL} ...')
    with urllib.request.urlopen(WORLDCUP_URL, timeout=15) as r:
        return json.loads(r.read().decode())

def get_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute('PRAGMA foreign_keys = ON')
    return conn

def aplicar_migration(conn):
    print('  Aplicando migration 002 (corrigir grupos e substituir times) ...')
    with open(MIGRATION_PATH, encoding='utf-8') as f:
        sql = f.read()
    conn.executescript(sql)
    conn.commit()
    print('  Migration aplicada.')

def construir_mapa_selecoes(conn) -> dict[str, int]:
    """Retorna {codigo_iso: id}."""
    cur = conn.execute('SELECT id, codigo_iso FROM selecoes')
    return {row['codigo_iso']: row['id'] for row in cur.fetchall()}

def recriar_jogos_grupo(conn, dados: dict, mapa_iso: dict[str, int]):
    """Apaga jogos de fase de grupo e re-insere do schedule openfootball."""
    print('  Recriando jogos da fase de grupos ...')

    # Remove palpites → jogos em cascata manual (sem CASCADE no schema)
    conn.execute(
        "DELETE FROM palpites WHERE jogo_id IN (SELECT id FROM jogos WHERE fase = 'grupo')"
    )
    conn.execute("DELETE FROM jogos WHERE fase = 'grupo'")

    # O JSON tem chave "matches" flat (nao "rounds")
    matches = dados.get('matches', dados.get('rounds', []))
    # Se ainda for lista de rounds (estrutura antiga)
    if matches and isinstance(matches[0], dict) and 'matches' in matches[0]:
        flat = []
        for rnd in matches:
            for m in rnd.get('matches', []):
                m['round'] = rnd.get('name', '')
                flat.append(m)
        matches = flat

    inseridos = 0
    for m in matches:
        fase, rodada = round_para_fase(m.get('round', ''))
        if fase != 'grupo':
            continue

        iso_a = NOME_PARA_ISO.get(m.get('team1', ''))
        iso_b = NOME_PARA_ISO.get(m.get('team2', ''))
        if not iso_a or not iso_b:
            print(f'    [AVISO] Time nao mapeado: {m.get("team1")} / {m.get("team2")}')
            continue
        sel_a = mapa_iso.get(iso_a)
        sel_b = mapa_iso.get(iso_b)
        if not sel_a or not sel_b:
            print(f'    [AVISO] Selecao nao encontrada: {iso_a} / {iso_b}')
            continue

        grupo    = m.get('group', '').replace('Group ', '').strip()
        data_utc = parse_data_utc(m.get('date', '2026-06-11'), m.get('time'))
        # ground e uma string simples no JSON 2026
        ground   = m.get('ground', '')
        estadio  = ground if ground else None
        cidade   = None

        score  = m.get('score')
        gols_a = gols_b = None
        status = 'agendado'
        if score and score.get('ft'):
            gols_a, gols_b = score['ft']
            status = 'encerrado'

        conn.execute(
            """INSERT INTO jogos
               (fase, grupo, rodada, selecao_a_id, selecao_b_id,
                data_hora_utc, estadio, cidade, gols_a, gols_b, status)
               VALUES (?,?,?,?,?,?,?,?,?,?,?)""",
            (fase, grupo, rodada, sel_a, sel_b,
             data_utc, estadio, cidade, gols_a, gols_b, status)
        )
        inseridos += 1

    conn.commit()
    print(f'  {inseridos} jogos de grupo inseridos.')

def atualizar_placares(conn, dados: dict, mapa_iso: dict[str, int]):
    """Atualiza scores dos jogos ja encerrados (sem recriar todos)."""
    print('  Atualizando placares ...')
    atualizados = 0
    matches = dados.get('matches', dados.get('rounds', []))
    if matches and isinstance(matches[0], dict) and 'matches' in matches[0]:
        flat = []
        for rnd in matches:
            for m in rnd.get('matches', []):
                flat.append(m)
        matches = flat
    for m in matches:
        score = m.get('score')
        if not score or not score.get('ft'):
            continue
        iso_a = NOME_PARA_ISO.get(m.get('team1', ''))
        iso_b = NOME_PARA_ISO.get(m.get('team2', ''))
        if not iso_a or not iso_b:
            continue
        sel_a = mapa_iso.get(iso_a)
        sel_b = mapa_iso.get(iso_b)
        if not sel_a or not sel_b:
            continue

        gols_a, gols_b = score['ft']

        # Tenta ordem A->B
        cur = conn.execute(
            "UPDATE jogos SET gols_a=?, gols_b=?, status='encerrado' "
            "WHERE selecao_a_id=? AND selecao_b_id=? AND fase='grupo'",
            (gols_a, gols_b, sel_a, sel_b)
        )
        if cur.rowcount == 0:
            # Tenta ordem B->A (placar invertido)
            conn.execute(
                "UPDATE jogos SET gols_a=?, gols_b=?, status='encerrado' "
                "WHERE selecao_a_id=? AND selecao_b_id=? AND fase='grupo'",
                (gols_b, gols_a, sel_b, sel_a)
            )
        atualizados += 1

    conn.commit()
    print(f'  {atualizados} placares processados.')

def resumo(conn):
    enc = conn.execute("SELECT COUNT(*) FROM jogos WHERE status='encerrado'").fetchone()[0]
    tot = conn.execute("SELECT COUNT(*) FROM jogos").fetchone()[0]
    sel = conn.execute("SELECT COUNT(*) FROM selecoes").fetchone()[0]
    print(f'\n  Banco: {sel} seleções | {enc}/{tot} jogos encerrados.')

def main():
    apenas_placares = '--apenas-placares' in sys.argv

    if not os.path.exists(DB_PATH):
        print(f'[ERRO] Banco não encontrado: {DB_PATH}')
        sys.exit(1)

    print('\n=== Sync openfootball → Copa 2026 DB ===')
    conn = get_conn()

    if not apenas_placares:
        aplicar_migration(conn)

    dados = baixar_dados()
    mapa_iso = construir_mapa_selecoes(conn)

    if apenas_placares:
        atualizar_placares(conn, dados, mapa_iso)
    else:
        recriar_jogos_grupo(conn, dados, mapa_iso)

    resumo(conn)
    conn.close()
    print('=== Sync concluído ===\n')

if __name__ == '__main__':
    main()
