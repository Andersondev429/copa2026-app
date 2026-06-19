import sqlite3
import os
import sys
from pathlib import Path

BASE_DIR = Path(__file__).parent
DB_PATH = BASE_DIR / "copa2026.db"
MIGRATIONS_DIR = BASE_DIR / "migrations"
SEEDS_DIR = BASE_DIR / "seeds"

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def run_migrations(conn):
    print("Rodando migrations...")
    for sql_file in sorted(MIGRATIONS_DIR.glob("*.sql")):
        print(f"  -> {sql_file.name}")
        conn.executescript(sql_file.read_text(encoding="utf-8"))
    conn.commit()
    print("Migrations concluidas.")

def run_seeds(conn):
    print("Rodando seeds...")
    for sql_file in sorted(SEEDS_DIR.glob("*.sql")):
        print(f"  -> {sql_file.name}")
        conn.executescript(sql_file.read_text(encoding="utf-8"))
    conn.commit()
    print("Seeds concluídos.")

def reset_db():
    if DB_PATH.exists():
        DB_PATH.unlink()
        print(f"Banco removido: {DB_PATH}")

def main():
    args = sys.argv[1:]
    reset = "--reset" in args
    seed_only = "--seed-only" in args

    if reset:
        reset_db()

    if not seed_only or not DB_PATH.exists():
        print(f"Criando banco em: {DB_PATH}")
        conn = get_connection()
        run_migrations(conn)
        run_seeds(conn)
        conn.close()
    else:
        conn = get_connection()
        run_seeds(conn)
        conn.close()

    print("\nBanco pronto! Execute:")
    print("  uvicorn main:app --reload --port 8000")

if __name__ == "__main__":
    main()
