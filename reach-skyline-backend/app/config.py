# app/config.py
import os
from datetime import timedelta

class Config:
    # ----------------------------------------
    # LOCAL DEVELOPMENT DATABASE  → SQLITE
    # ----------------------------------------
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    SQLALCHEMY_DATABASE_URI = "sqlite:///local.db"   # ← Use SQLite
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # ----------------------------------------
    # JWT CONFIGURATION
    # ----------------------------------------
    JWT_SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "super-secret-key")
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=7)

    # ----------------------------------------
    # CORS SETTINGS
    # ----------------------------------------
    CORS_HEADERS = "Content-Type"
