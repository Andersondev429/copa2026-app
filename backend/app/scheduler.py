"""
Agendador automático de sync com openfootball/worldcup.json.
Roda em background enquanto o servidor FastAPI estiver ativo.
"""

import asyncio
import importlib.util
import sys
import os
import logging

logger = logging.getLogger("copa.scheduler")

INTERVALO_SEGUNDOS = 30 * 60  # 30 minutos

_SCRIPTS_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "scripts",
)

def _carregar_modulo_sync():
    spec = importlib.util.spec_from_file_location(
        "sync_openfootball",
        os.path.join(_SCRIPTS_DIR, "sync_openfootball.py"),
    )
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

def _rodar_sync():
    """Executa atualizar_placares() em thread síncrona (sqlite3 bloqueante)."""
    try:
        mod = _carregar_modulo_sync()
        conn = mod.get_conn()
        dados = mod.baixar_dados()
        mapa = mod.construir_mapa_selecoes(conn)
        mod.atualizar_placares(conn, dados, mapa)
        enc = conn.execute(
            "SELECT COUNT(*) FROM jogos WHERE status='encerrado'"
        ).fetchone()[0]
        tot = conn.execute("SELECT COUNT(*) FROM jogos").fetchone()[0]
        conn.close()
        logger.info("Sync automático OK — %d/%d jogos encerrados.", enc, tot)
    except Exception as exc:
        logger.error("Erro no sync automático: %s", exc)


async def loop_sync():
    """Corrotina de background: sync imediato ao iniciar, depois a cada 30 min."""
    logger.info(
        "Agendador iniciado — sync a cada %d min.", INTERVALO_SEGUNDOS // 60
    )
    loop = asyncio.get_running_loop()
    # Aguarda 15 s para o servidor subir antes do primeiro sync
    await asyncio.sleep(15)
    await loop.run_in_executor(None, _rodar_sync)

    while True:
        await asyncio.sleep(INTERVALO_SEGUNDOS)
        await loop.run_in_executor(None, _rodar_sync)
