# app/database.py
from typing import Generator
import psycopg2
from psycopg2.extras import RealDictCursor

from .config import SUPABASE_DB_URL


def get_db() -> Generator:
    """
    Dependency for FastAPI routes.
    Opens a new DB connection per request, closes it afterward.
    """
    conn = psycopg2.connect(SUPABASE_DB_URL, cursor_factory=RealDictCursor)
    try:
        yield conn
    finally:
        conn.close()
