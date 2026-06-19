from fastapi import APIRouter, Depends, HTTPException
from app.database import get_db
from app.services.classificacao import calcular_classificacao

router = APIRouter(tags=["grupos"])

GRUPOS = list("ABCDEFGHIJKL")

@router.get("/grupos")
async def listar_grupos(db=Depends(get_db)):
    result = []
    for letra in GRUPOS:
        async with db.execute(
            "SELECT * FROM selecoes WHERE grupo = ? ORDER BY pote", [letra]
        ) as cur:
            selecoes = [dict(r) for r in await cur.fetchall()]
        async with db.execute(
            "SELECT * FROM jogos WHERE grupo = ? AND fase = 'grupo' ORDER BY data_hora_utc", [letra]
        ) as cur:
            jogos = [dict(r) for r in await cur.fetchall()]
        classificacao = calcular_classificacao(selecoes, jogos)
        result.append({"grupo": letra, "selecoes": selecoes, "classificacao": classificacao, "jogos": jogos})
    return result

@router.get("/grupos/{letra}")
async def detalhe_grupo(letra: str, db=Depends(get_db)):
    letra = letra.upper()
    if letra not in GRUPOS:
        raise HTTPException(status_code=404, detail="Grupo inválido")
    async with db.execute(
        "SELECT * FROM selecoes WHERE grupo = ? ORDER BY pote", [letra]
    ) as cur:
        selecoes = [dict(r) for r in await cur.fetchall()]
    async with db.execute(
        """SELECT j.*,
            sa.nome_pt as selecao_a_nome, sa.codigo_iso as selecao_a_iso, sa.bandeira_emoji as selecao_a_bandeira,
            sb.nome_pt as selecao_b_nome, sb.codigo_iso as selecao_b_iso, sb.bandeira_emoji as selecao_b_bandeira
           FROM jogos j
           LEFT JOIN selecoes sa ON j.selecao_a_id = sa.id
           LEFT JOIN selecoes sb ON j.selecao_b_id = sb.id
           WHERE j.grupo = ? AND j.fase = 'grupo'
           ORDER BY j.data_hora_utc""", [letra]
    ) as cur:
        jogos = [dict(r) for r in await cur.fetchall()]
    classificacao = calcular_classificacao(selecoes, jogos)
    return {"grupo": letra, "selecoes": selecoes, "classificacao": classificacao, "jogos": jogos}
