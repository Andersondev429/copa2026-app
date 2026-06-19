# Tabela FIFA 2026 para chaveamento baseado nos melhores 3os colocados
# Chaves das oitavas (R1-R16)
CHAVES_OITAVAS = {
    "R1":  ("1A", "2C"),
    "R2":  ("1C", "2A"),
    "R3":  ("1B", "2D"),
    "R4":  ("1D", "2B"),
    "R5":  ("1E", "2G"),
    "R6":  ("1G", "2E"),
    "R7":  ("1F", "2H"),
    "R8":  ("1H", "2F"),
    "R9":  ("1I", "2K"),
    "R10": ("1K", "2I"),
    "R11": ("1J", "2L"),
    "R12": ("1L", "2J"),
    "R13": ("3A/B/C/D", "3E/F/G/H"),
    "R14": ("3E/F/G/H", "3A/B/C/D"),
    "R15": ("3I/J/K/L", "3A/B/C/D"),
    "R16": ("3I/J/K/L", "3E/F/G/H"),
}


def selecionar_melhores_terceiros(terceiros: list) -> list:
    """Recebe os 12 terceiros colocados (1 por grupo A-L), retorna os 8 melhores.

    Criterios de ordenacao (mesmos da fase de grupos):
    1. Pontos
    2. Saldo de gols
    3. Gols marcados
    4. Ranking FIFA
    """
    terceiros_ordenados = sorted(
        terceiros,
        key=lambda x: (
            -x["pts"],
            -x["sg"],
            -x["gp"],
            x.get("ranking_fifa", 999),
        )
    )
    return terceiros_ordenados[:8]


def montar_chaveamento(classificacao_grupos: dict) -> dict:
    """Monta a estrutura do chaveamento das oitavas de final.

    Args:
        classificacao_grupos: dict com chave = letra do grupo (A-L),
                              valor = lista ordenada de selecoes (dicts com
                              posicao, selecao_id, nome_pt, etc.)

    Returns:
        dict com chaves 'oitavas', 'quartas', 'semifinais' e 'final'.
    """
    # Mapeia posicao -> selecao para cada grupo
    mapa_posicoes = {}
    terceiros = []

    for grupo, tabela in classificacao_grupos.items():
        for selecao in tabela:
            pos = selecao.get("posicao", 0)
            chave_pos = f"{pos}{grupo}"
            mapa_posicoes[chave_pos] = selecao
            if pos == 3:
                terceiros.append({**selecao, "grupo": grupo})

    melhores_terceiros = selecionar_melhores_terceiros(terceiros)
    grupos_terceiros = [t["grupo"] for t in melhores_terceiros]

    oitavas = []
    for chave, (desc_a, desc_b) in CHAVES_OITAVAS.items():
        selecao_a = _resolver_posicao(desc_a, mapa_posicoes, melhores_terceiros, grupos_terceiros)
        selecao_b = _resolver_posicao(desc_b, mapa_posicoes, melhores_terceiros, grupos_terceiros)
        oitavas.append({
            "chave": chave,
            "descricao_a": desc_a,
            "descricao_b": desc_b,
            "selecao_a": selecao_a,
            "selecao_b": selecao_b,
            "gols_a": None,
            "gols_b": None,
            "vencedor": None,
        })

    return {
        "oitavas": oitavas,
        "quartas": [],
        "semifinais": [],
        "final": None,
    }


def _resolver_posicao(descricao: str, mapa_posicoes: dict, melhores_terceiros: list, grupos_terceiros: list):
    """Resolve uma descricao de posicao (ex: '1A', '3A/B/C/D') para a selecao correspondente."""
    # Posicao direta: '1A', '2B', etc.
    if len(descricao) == 2 and descricao[0].isdigit() and descricao[1].isalpha():
        return mapa_posicoes.get(descricao)

    # Terceiros de multiplos grupos: '3A/B/C/D'
    if descricao.startswith("3") and "/" in descricao:
        grupos_validos = descricao[1:].split("/")
        for terceiro in melhores_terceiros:
            if terceiro.get("grupo") in grupos_validos:
                return terceiro

    return None
