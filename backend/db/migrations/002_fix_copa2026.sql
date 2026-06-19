-- Migration 002: Corrige grupos das seleções para refletir o sorteio oficial da Copa 2026
-- Fonte: openfootball/worldcup.json (dados oficiais FIFA 2026)
PRAGMA foreign_keys = ON;

-- ── Correção de grupos: times que já existem mas estavam no grupo errado ──────

UPDATE selecoes SET grupo = 'C' WHERE codigo_iso = 'BR';       -- Brasil: G → C
UPDATE selecoes SET grupo = 'J' WHERE codigo_iso = 'AR';       -- Argentina: C → J
UPDATE selecoes SET grupo = 'L' WHERE codigo_iso = 'HR';       -- Croácia: C → L
UPDATE selecoes SET grupo = 'E' WHERE codigo_iso = 'EC';       -- Equador: C → E
UPDATE selecoes SET grupo = 'F' WHERE codigo_iso = 'JP';       -- Japão: E → F
UPDATE selecoes SET grupo = 'K' WHERE codigo_iso = 'CO';       -- Colômbia: G → K
UPDATE selecoes SET grupo = 'H' WHERE codigo_iso = 'SA';       -- Arábia Saudita: G → H
UPDATE selecoes SET grupo = 'G' WHERE codigo_iso = 'BE';       -- Bélgica: K → G
UPDATE selecoes SET grupo = 'G' WHERE codigo_iso = 'IR';       -- Irã: K → G
UPDATE selecoes SET grupo = 'G' WHERE codigo_iso = 'EG';       -- Egito: K → G
UPDATE selecoes SET grupo = 'G' WHERE codigo_iso = 'NZ';       -- Nova Zelândia: K → G
UPDATE selecoes SET grupo = 'K' WHERE codigo_iso = 'PT';       -- Portugal: J → K
UPDATE selecoes SET grupo = 'K' WHERE codigo_iso = 'CD';       -- Rep. Dem. Congo: J → K
UPDATE selecoes SET grupo = 'K' WHERE codigo_iso = 'UZ';       -- Uzbequistão: J → K
UPDATE selecoes SET grupo = 'C' WHERE codigo_iso = 'GB-SCT';   -- Escócia: L → C

-- ── Substituição de times placeholder por times reais ─────────────────────────

-- Bolívia (BO) → Jordânia (JO) — Grupo J
UPDATE selecoes SET
    nome = 'Jordan', nome_pt = 'Jordânia', codigo_iso = 'JO',
    bandeira_emoji = '🇯🇴', confederacao = 'AFC', grupo = 'J',
    pote = 4, eh_cabeca_chave = 0, ranking_fifa = 87, treinador = 'Hossam Hassan'
WHERE codigo_iso = 'BO';

-- Síria (SY) → Argélia (DZ) — Grupo J
UPDATE selecoes SET
    nome = 'Algeria', nome_pt = 'Argélia', codigo_iso = 'DZ',
    bandeira_emoji = '🇩🇿', confederacao = 'CAF', grupo = 'J',
    pote = 4, eh_cabeca_chave = 0, ranking_fifa = 52, treinador = 'Djamel Belmadi'
WHERE codigo_iso = 'SY';

-- Nigéria (NG) → Áustria (AT) — Grupo J
UPDATE selecoes SET
    nome = 'Austria', nome_pt = 'Áustria', codigo_iso = 'AT',
    bandeira_emoji = '🇦🇹', confederacao = 'UEFA', grupo = 'J',
    pote = 3, eh_cabeca_chave = 0, ranking_fifa = 25, treinador = 'Ralf Rangnick'
WHERE codigo_iso = 'NG';

-- Costa Rica (CR) → Haiti (HT) — Grupo C
UPDATE selecoes SET
    nome = 'Haiti', nome_pt = 'Haiti', codigo_iso = 'HT',
    bandeira_emoji = '🇭🇹', confederacao = 'CONCACAF', grupo = 'C',
    pote = 4, eh_cabeca_chave = 0, ranking_fifa = 83, treinador = 'Marc Collat'
WHERE codigo_iso = 'CR';
