from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional
from app.database import get_db

router = APIRouter(tags=["selecoes"])

@router.get("/selecoes")
async def listar_selecoes(
    grupo: Optional[str] = None,
    confederacao: Optional[str] = None,
    db=Depends(get_db)
):
    query = "SELECT * FROM selecoes WHERE 1=1"
    params = []
    if grupo:
        query += " AND grupo = ?"
        params.append(grupo.upper())
    if confederacao:
        query += " AND confederacao = ?"
        params.append(confederacao)
    query += " ORDER BY grupo, pote"
    async with db.execute(query, params) as cur:
        rows = await cur.fetchall()
    return [dict(r) for r in rows]

@router.get("/selecoes/{selecao_id}")
async def detalhe_selecao(selecao_id: int, db=Depends(get_db)):
    async with db.execute("SELECT * FROM selecoes WHERE id = ?", [selecao_id]) as cur:
        row = await cur.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Seleção não encontrada")
    return dict(row)

@router.get("/selecoes/{selecao_id}/jogadores")
async def jogadores_selecao(selecao_id: int, posicao: Optional[str] = None, db=Depends(get_db)):
    query = "SELECT * FROM jogadores WHERE selecao_id = ?"
    params = [selecao_id]
    if posicao:
        query += " AND posicao = ?"
        params.append(posicao.upper())
    query += " ORDER BY posicao, numero"
    async with db.execute(query, params) as cur:
        rows = await cur.fetchall()
    return [dict(r) for r in rows]

@router.get("/selecoes/{selecao_id}/jogos")
async def jogos_selecao(selecao_id: int, db=Depends(get_db)):
    query = """
        SELECT j.*,
            sa.nome_pt as selecao_a_nome, sa.codigo_iso as selecao_a_iso, sa.bandeira_emoji as selecao_a_bandeira,
            sb.nome_pt as selecao_b_nome, sb.codigo_iso as selecao_b_iso, sb.bandeira_emoji as selecao_b_bandeira
        FROM jogos j
        LEFT JOIN selecoes sa ON j.selecao_a_id = sa.id
        LEFT JOIN selecoes sb ON j.selecao_b_id = sb.id
        WHERE j.selecao_a_id = ? OR j.selecao_b_id = ?
        ORDER BY j.data_hora_utc
    """
    async with db.execute(query, [selecao_id, selecao_id]) as cur:
        rows = await cur.fetchall()
    return [dict(r) for r in rows]
