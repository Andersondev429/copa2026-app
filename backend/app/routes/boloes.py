from fastapi import APIRouter, Depends, HTTPException, Header
from typing import Optional
from app.database import get_db
from app.services.classificacao import calcular_classificacao

router = APIRouter(tags=["boloes"])

@router.get("/boloes")
async def listar_boloes(x_session_id: Optional[str] = Header(None), db=Depends(get_db)):
    async with db.execute(
        "SELECT * FROM boloes WHERE session_id = ? ORDER BY criado_em DESC", [x_session_id]
    ) as cur:
        return [dict(r) for r in await cur.fetchall()]

@router.post("/boloes", status_code=201)
async def criar_bolao(body: dict, x_session_id: Optional[str] = Header(None), db=Depends(get_db)):
    await db.execute(
        "INSERT INTO boloes (nome, session_id) VALUES (?,?)",
        [body.get("nome", "Meu Bolão"), x_session_id]
    )
    await db.commit()
    async with db.execute("SELECT last_insert_rowid() as id") as cur:
        row = await cur.fetchone()
    return {"id": row["id"], "message": "Bolão criado"}

@router.get("/boloes/{bolao_id}/palpites")
async def palpites_bolao(bolao_id: int, db=Depends(get_db)):
    async with db.execute(
        "SELECT p.*, j.selecao_a_id, j.selecao_b_id FROM palpites p JOIN jogos j ON p.jogo_id = j.id WHERE p.bolao_id = ?",
        [bolao_id]
    ) as cur:
        return [dict(r) for r in await cur.fetchall()]

@router.post("/boloes/{bolao_id}/palpites")
async def salvar_palpite(bolao_id: int, body: dict, db=Depends(get_db)):
    await db.execute(
        """INSERT INTO palpites (bolao_id, jogo_id, gols_a, gols_b, penaltis_a, penaltis_b)
           VALUES (?,?,?,?,?,?)
           ON CONFLICT(bolao_id, jogo_id) DO UPDATE SET
           gols_a=excluded.gols_a, gols_b=excluded.gols_b,
           penaltis_a=excluded.penaltis_a, penaltis_b=excluded.penaltis_b""",
        [bolao_id, body["jogo_id"], body.get("gols_a", 0), body.get("gols_b", 0),
         body.get("penaltis_a"), body.get("penaltis_b")]
    )
    await db.commit()
    return {"message": "Palpite salvo"}

@router.get("/boloes/{bolao_id}/chaveamento")
async def chaveamento_bolao(bolao_id: int, db=Depends(get_db)):
    from app.services.chaveamento import montar_chaveamento

    # Palpites do bolao
    async with db.execute(
        """SELECT p.jogo_id, p.gols_a, p.gols_b,
                  j.selecao_a_id, j.selecao_b_id, j.grupo
           FROM palpites p
           JOIN jogos j ON p.jogo_id = j.id
           WHERE p.bolao_id = ? AND j.fase = 'grupo'""",
        [bolao_id]
    ) as cur:
        palpites = [dict(r) for r in await cur.fetchall()]

    # Grupos e selecoes
    async with db.execute(
        "SELECT id, nome_pt, bandeira_emoji, codigo_iso, grupo, ranking_fifa FROM selecoes ORDER BY grupo"
    ) as cur:
        todas_selecoes = [dict(r) for r in await cur.fetchall()]

    # Jogos da fase de grupos (usa palpites como placar virtual)
    async with db.execute(
        "SELECT id, selecao_a_id, selecao_b_id, grupo FROM jogos WHERE fase = 'grupo'"
    ) as cur:
        jogos_grupo = [dict(r) for r in await cur.fetchall()]

    palpite_map = {p["jogo_id"]: p for p in palpites}

    jogos_virtuais = []
    for jogo in jogos_grupo:
        p = palpite_map.get(jogo["id"])
        if p:
            jogos_virtuais.append({
                "selecao_a_id": jogo["selecao_a_id"],
                "selecao_b_id": jogo["selecao_b_id"],
                "grupo": jogo["grupo"],
                "gols_a": p["gols_a"],
                "gols_b": p["gols_b"],
                "status": "encerrado",
            })

    selecoes_por_grupo = {}
    for s in todas_selecoes:
        g = s["grupo"]
        if g not in selecoes_por_grupo:
            selecoes_por_grupo[g] = []
        selecoes_por_grupo[g].append(s)

    classificacao_grupos = {}
    for grupo, selecoes in selecoes_por_grupo.items():
        jogos_do_grupo = [j for j in jogos_virtuais if j.get("grupo") == grupo]
        tabela = calcular_classificacao(selecoes, jogos_do_grupo)
        classificacao_grupos[grupo] = tabela

    return montar_chaveamento(classificacao_grupos)


@router.delete("/boloes/{bolao_id}")
async def remover_bolao(bolao_id: int, db=Depends(get_db)):
    await db.execute("DELETE FROM boloes WHERE id = ?", [bolao_id])
    await db.commit()
    return {"message": "Bolão removido"}
