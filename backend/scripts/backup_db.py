#!/usr/bin/env python3
"""
Backup do banco SQLite da Copa 2026.
Cria cópia timestampada em backend/db/backups/ e mantém apenas os últimos N arquivos.

Uso:
    python backend/scripts/backup_db.py          # backup simples
    python backend/scripts/backup_db.py --keep 14  # manter 14 backups
"""

import os
import shutil
import sys
from datetime import datetime

BASE_DIR  = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH   = os.path.join(BASE_DIR, 'db', 'copa2026.db')
BACKUP_DIR = os.path.join(BASE_DIR, 'db', 'backups')
KEEP_DEFAULT = 7


def fazer_backup(keep: int = KEEP_DEFAULT) -> str:
    if not os.path.exists(DB_PATH):
        print(f'[ERRO] Banco não encontrado: {DB_PATH}')
        sys.exit(1)

    os.makedirs(BACKUP_DIR, exist_ok=True)

    ts = datetime.now().strftime('%Y%m%d_%H%M%S')
    destino = os.path.join(BACKUP_DIR, f'copa2026_{ts}.db')
    shutil.copy2(DB_PATH, destino)

    tamanho_kb = os.path.getsize(destino) // 1024
    print(f'Backup criado: {destino} ({tamanho_kb} KB)')

    # Remove backups mais antigos, mantendo apenas os últimos `keep`
    arquivos = sorted(
        [f for f in os.listdir(BACKUP_DIR) if f.endswith('.db')],
        reverse=True,
    )
    para_remover = arquivos[keep:]
    for f in para_remover:
        os.remove(os.path.join(BACKUP_DIR, f))
        print(f'Backup antigo removido: {f}')

    print(f'Total de backups mantidos: {min(len(arquivos), keep)}')
    return destino


def main():
    keep = KEEP_DEFAULT
    if '--keep' in sys.argv:
        idx = sys.argv.index('--keep')
        try:
            keep = int(sys.argv[idx + 1])
        except (IndexError, ValueError):
            print('[AVISO] Valor inválido para --keep, usando padrão:', KEEP_DEFAULT)

    fazer_backup(keep)


if __name__ == '__main__':
    main()
