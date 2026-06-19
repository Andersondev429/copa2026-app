from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional
from app.database import get_db

router = APIRouter(tags=["jogos"])

@router.get("/jogos")
async def listar_jogos(
    fase: Optional[str] = None,
    grupo: Optional[str] = None,
    status: Optional[str] = None,
    selecao_id: Optional[int] = None,
    data: Optional[str] = None,
    limit: int = Query(100, le=200),
    page: int = 1,
    db=Depends(get_db)
):
    query = """
        SELECT j.*,
            sa.nome_pt as selecao_a_nome, sa.codigo_iso as selecao_a_iso,
            sa.bandeira_emoji as selecao_a_bandeira,
            sb.nome_pt as selecao_b_nome, sb.codigo_iso as selecao_b_iso,
            sb.bandeira_emoji as selecao_b_bandeira
        FROM jogos j
        LEFT JOIN selecoes sa ON j.selecao_a_id = sa.id
        LEFT JOIN selecoes sb ON j.selecao_b_id = sb.id
        WHERE 1=1
    """
    params = []
    if fase:
        query += " AND j.fase = ?"
        params.append(fase)
    if grupo:
        query += " AND j.grupo = ?"
        params.append(grupo)
    if status:
        query += " AND j.status = ?"
        params.append(status)
    if selecao_id:
        query += " AND (j.selecao_a_id = ? OR j.selecao_b_id = ?)"
        params.extend([selecao_id, selecao_id])
    if data:
        query += " AND date(j.data_hora_utc) = ?"
        params.append(data)
    query += " ORDER BY j.data_hora_utc"
    offset = (page - 1) * limit
    query += f" LIMIT {limit} OFFSET {offset}"
    async with db.execute(query, params) as cursor:
        rows = await cursor.fetchall()
    return [dict(r) for r in rows]

@router.get("/jogos/{jogo_id}")
async def detalhe_jogo(jogo_id: int, db=Depends(get_db)):
    query = """
        SELECT j.*,
            sa.nome_pt as selecao_a_nome, sa.codigo_iso as selecao_a_iso,
            sa.bandeira_emoji as selecao_a_bandeira,
            sb.nome_pt as selecao_b_nome, sb.codigo_iso as selecao_b_iso,
            sb.bandeira_emoji as selecao_b_bandeira
        FROM jogos j
        LEFT JOIN selecoes sa ON j.selecao_a_id = sa.id
        LEFT JOIN selecoes sb ON j.selecao_b_id = sb.id
        WHERE j.id = ?
    """
    async with db.execute(query, [jogo_id]) as cursor:
        row = await cursor.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Jogo não encontrado")
    return dict(row)
