from fastapi import APIRouter, Depends, HTTPException, Header
from typing import Optional
from app.database import get_db
from app.config import ADMIN_KEY

router = APIRouter(tags=["admin"])

def verificar_admin(x_admin_key: Optional[str] = Header(None)):
    if x_admin_key != ADMIN_KEY:
        raise HTTPException(status_code=403, detail="Acesso negado")
    return x_admin_key

@router.get("/admin/jogos")
async def listar_jogos_admin(db=Depends(get_db), _=Depends(verificar_admin)):
    async with db.execute(
        """SELECT j.*,
                  sa.nome_pt AS selecao_a_nome, sa.bandeira_emoji AS selecao_a_bandeira,
                  sb.nome_pt AS selecao_b_nome, sb.bandeira_emoji AS selecao_b_bandeira
           FROM jogos j
           LEFT JOIN selecoes sa ON j.selecao_a_id = sa.id
           LEFT JOIN selecoes sb ON j.selecao_b_id = sb.id
           ORDER BY j.data_hora_utc"""
    ) as cur:
        return [dict(r) for r in await cur.fetchall()]

@router.patch("/admin/jogos/{jogo_id}")
async def atualizar_jogo(jogo_id: int, body: dict, db=Depends(get_db), _=Depends(verificar_admin)):
    campos = []
    params = []
    for field in ["gols_a", "gols_b", "penaltis_a", "penaltis_b", "status"]:
        if field in body:
            campos.append(f"{field} = ?")
            params.append(body[field])
    if not campos:
        raise HTTPException(status_code=400, detail="Nenhum campo para atualizar")
    params.append(jogo_id)
    await db.execute(f"UPDATE jogos SET {', '.join(campos)} WHERE id = ?", params)
    await db.commit()
    return {"message": "Jogo atualizado"}

@router.post("/admin/jogadores", status_code=201)
async def criar_jogador(body: dict, db=Depends(get_db), _=Depends(verificar_admin)):
    required = ["selecao_id", "nome", "posicao"]
    for field in required:
        if field not in body:
            raise HTTPException(status_code=400, detail=f"Campo obrigatorio: {field}")
    if body["posicao"] not in ("GK", "DEF", "MID", "FWD"):
        raise HTTPException(status_code=400, detail="posicao invalida")
    await db.execute(
        """INSERT INTO jogadores (selecao_id, numero, nome, nome_curto, posicao, clube, idade, eh_capitao)
           VALUES (?,?,?,?,?,?,?,?)""",
        [body["selecao_id"], body.get("numero"), body["nome"], body.get("nome_curto"),
         body["posicao"], body.get("clube"), body.get("idade"), body.get("eh_capitao", 0)]
    )
    await db.commit()
    async with db.execute("SELECT last_insert_rowid() as id") as cur:
        row = await cur.fetchone()
    return {"id": row["id"], "message": "Jogador criado"}

@router.delete("/admin/jogadores/{jogador_id}")
async def remover_jogador(jogador_id: int, db=Depends(get_db), _=Depends(verificar_admin)):
    async with db.execute("SELECT id FROM jogadores WHERE id = ?", [jogador_id]) as cur:
        if not await cur.fetchone():
            raise HTTPException(status_code=404, detail="Jogador nao encontrado")
    await db.execute("DELETE FROM jogadores WHERE id = ?", [jogador_id])
    await db.commit()
    return {"message": "Jogador removido"}

@router.post("/admin/sync")
async def sync_manual(_=Depends(verificar_admin), db=Depends(get_db)):
    """Força sync imediato com openfootball (além do automático a cada 30 min)."""
    import asyncio
    from app.scheduler import _rodar_sync
    loop = asyncio.get_running_loop()
    try:
        await asyncio.wait_for(loop.run_in_executor(None, _rodar_sync), timeout=30)
    except asyncio.TimeoutError:
        raise HTTPException(status_code=504, detail="Sync demorou demais")

    async with db.execute(
        "SELECT COUNT(*) FROM jogos WHERE status='encerrado'"
    ) as cur:
        enc = (await cur.fetchone())[0]
    async with db.execute("SELECT COUNT(*) FROM jogos") as cur:
        tot = (await cur.fetchone())[0]

    return {"message": "Sync concluído", "encerrados": enc, "total": tot}
