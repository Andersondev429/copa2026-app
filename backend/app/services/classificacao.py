def calcular_classificacao(selecoes: list, jogos: list) -> list:
    """Calcula tabela de classificacao aplicando criterios FIFA em ordem:
    1. Pontos (V=3, E=1, D=0)
    2. Saldo de gols
    3. Gols marcados
    4. Confronto direto (pontos)
    5. Saldo de gols no confronto direto
    6. Gols marcados no confronto direto
    7. Ranking FIFA
    """
    stats = {}
    for s in selecoes:
        sid = s["id"] if isinstance(s, dict) else s.id
        stats[sid] = {
            "selecao_id": sid,
            "nome_pt": s["nome_pt"] if isinstance(s, dict) else s.nome_pt,
            "codigo_iso": s.get("codigo_iso", "") if isinstance(s, dict) else "",
            "bandeira_emoji": s.get("bandeira_emoji", "") if isinstance(s, dict) else "",
            "ranking_fifa": s.get("ranking_fifa", 999) if isinstance(s, dict) else 999,
            "j": 0, "v": 0, "e": 0, "d": 0,
            "gp": 0, "gc": 0, "sg": 0, "pts": 0,
        }

    jogos_encerrados = [j for j in jogos if (j["status"] if isinstance(j, dict) else j.status) == "encerrado"]

    for jogo in jogos_encerrados:
        ga = jogo["gols_a"] if isinstance(jogo, dict) else jogo.gols_a
        gb = jogo["gols_b"] if isinstance(jogo, dict) else jogo.gols_b
        id_a = jogo["selecao_a_id"] if isinstance(jogo, dict) else jogo.selecao_a_id
        id_b = jogo["selecao_b_id"] if isinstance(jogo, dict) else jogo.selecao_b_id
        if ga is None or gb is None or id_a not in stats or id_b not in stats:
            continue
        stats[id_a]["j"] += 1; stats[id_b]["j"] += 1
        stats[id_a]["gp"] += ga; stats[id_a]["gc"] += gb
        stats[id_b]["gp"] += gb; stats[id_b]["gc"] += ga
        stats[id_a]["sg"] = stats[id_a]["gp"] - stats[id_a]["gc"]
        stats[id_b]["sg"] = stats[id_b]["gp"] - stats[id_b]["gc"]
        if ga > gb:
            stats[id_a]["v"] += 1; stats[id_a]["pts"] += 3
            stats[id_b]["d"] += 1
        elif gb > ga:
            stats[id_b]["v"] += 1; stats[id_b]["pts"] += 3
            stats[id_a]["d"] += 1
        else:
            stats[id_a]["e"] += 1; stats[id_a]["pts"] += 1
            stats[id_b]["e"] += 1; stats[id_b]["pts"] += 1

    tabela = list(stats.values())

    def criterio_confronto_direto(pares: list) -> list:
        """Aplica desempate por confronto direto entre selecoes empatadas."""
        if len(pares) <= 1:
            return pares
        ids = {s["selecao_id"] for s in pares}
        cd_stats = {s["selecao_id"]: {"pts": 0, "sg": 0, "gp": 0} for s in pares}
        for jogo in jogos_encerrados:
            ga = jogo["gols_a"] if isinstance(jogo, dict) else jogo.gols_a
            gb = jogo["gols_b"] if isinstance(jogo, dict) else jogo.gols_b
            id_a = jogo["selecao_a_id"] if isinstance(jogo, dict) else jogo.selecao_a_id
            id_b = jogo["selecao_b_id"] if isinstance(jogo, dict) else jogo.selecao_b_id
            if ga is None or gb is None:
                continue
            if id_a in ids and id_b in ids:
                cd_stats[id_a]["gp"] += ga
                cd_stats[id_b]["gp"] += gb
                sg_a = ga - gb
                sg_b = gb - ga
                cd_stats[id_a]["sg"] += sg_a
                cd_stats[id_b]["sg"] += sg_b
                if ga > gb:
                    cd_stats[id_a]["pts"] += 3
                elif gb > ga:
                    cd_stats[id_b]["pts"] += 3
                else:
                    cd_stats[id_a]["pts"] += 1
                    cd_stats[id_b]["pts"] += 1
        return sorted(
            pares,
            key=lambda x: (
                -cd_stats[x["selecao_id"]]["pts"],
                -cd_stats[x["selecao_id"]]["sg"],
                -cd_stats[x["selecao_id"]]["gp"],
                x["ranking_fifa"],
            )
        )

    # Ordenacao primaria: pts, sg, gp, ranking_fifa
    tabela.sort(key=lambda x: (-x["pts"], -x["sg"], -x["gp"], x["ranking_fifa"]))

    # Desempate por confronto direto entre grupos com mesmos pts, sg e gp
    i = 0
    resultado = []
    while i < len(tabela):
        j = i + 1
        while j < len(tabela) and (
            tabela[j]["pts"] == tabela[i]["pts"] and
            tabela[j]["sg"] == tabela[i]["sg"] and
            tabela[j]["gp"] == tabela[i]["gp"]
        ):
            j += 1
        grupo_empatado = tabela[i:j]
        if len(grupo_empatado) > 1:
            grupo_empatado = criterio_confronto_direto(grupo_empatado)
        resultado.extend(grupo_empatado)
        i = j

    for idx, row in enumerate(resultado):
        row["posicao"] = idx + 1

    return resultado
