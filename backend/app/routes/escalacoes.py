from fastapi import APIRouter, Depends, HTTPException, Header
from typing import Optional
from app.database import get_db
import json

router = APIRouter(tags=["escalacoes"])

@router.get("/escalacoes")
async def listar_escalacoes(x_session_id: Optional[str] = Header(None), db=Depends(get_db)):
    async with db.execute(
        "SELECT * FROM escalacoes WHERE session_id = ? ORDER BY criado_em DESC", [x_session_id]
    ) as cur:
        rows = await cur.fetchall()
    return [dict(r) for r in rows]

@router.post("/escalacoes", status_code=201)
async def criar_escalacao(body: dict, x_session_id: Optional[str] = Header(None), db=Depends(get_db)):
    await db.execute(
        "INSERT INTO escalacoes (nome, formacao, titulares_json, reservas_json, session_id) VALUES (?,?,?,?,?)",
        [body.get("nome", "Minha Escalação"), body.get("formacao", "4-3-3"),
         json.dumps(body.get("titulares", [])), json.dumps(body.get("reservas", [])), x_session_id]
    )
    await db.commit()
    async with db.execute("SELECT last_insert_rowid() as id") as cur:
        row = await cur.fetchone()
    return {"id": row["id"], "message": "Escalação criada"}

@router.put("/escalacoes/{escalacao_id}")
async def atualizar_escalacao(escalacao_id: int, body: dict, db=Depends(get_db)):
    await db.execute(
        "UPDATE escalacoes SET nome=?, formacao=?, titulares_json=?, reservas_json=? WHERE id=?",
        [body.get("nome"), body.get("formacao"), json.dumps(body.get("titulares", [])),
         json.dumps(body.get("reservas", [])), escalacao_id]
    )
    await db.commit()
    return {"message": "Atualizado"}

@router.delete("/escalacoes/{escalacao_id}")
async def remover_escalacao(escalacao_id: int, db=Depends(get_db)):
    await db.execute("DELETE FROM escalacoes WHERE id = ?", [escalacao_id])
    await db.commit()
    return {"message": "Removido"}
