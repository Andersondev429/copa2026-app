import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

DB_PATH = os.getenv("DB_PATH", "./db/copa2026.db")
PORT = int(os.getenv("PORT", 8000))
ADMIN_KEY = os.getenv("ADMIN_KEY", "admin-dev-key")
BASE_DIR = Path(__file__).parent.parent

_origins_env = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://localhost:3000"
)
ALLOWED_ORIGINS = [o.strip() for o in _origins_env.split(",") if o.strip()]
