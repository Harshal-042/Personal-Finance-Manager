# backend/config.py

import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env file
env_path = Path(__file__).resolve().parent / ".env"
load_dotenv(env_path)

class Config:
    # -----------------------
    # Environment
    # -----------------------
    ENV = os.getenv("FLASK_ENV", "production")
    DEBUG = ENV == "development"

    # -----------------------
    # App Secrets
    # -----------------------
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "jwt-dev-secret")

    # -----------------------
    # JWT SETTINGS (CRITICAL)
    # -----------------------
    JWT_TOKEN_LOCATION = ["headers"]          # Accept JWT from headers
    JWT_HEADER_NAME = "Authorization"         # Header name
    JWT_HEADER_TYPE = "Bearer"                # Format: Authorization: Bearer <token>

    # -----------------------
    # DATABASE SETTINGS
    # -----------------------
    DB_USER = os.getenv("MYSQL_USER", "root")
    DB_PASS = os.getenv("MYSQL_PASSWORD", "")
    DB_HOST = os.getenv("MYSQL_HOST", "127.0.0.1")
    DB_PORT = os.getenv("MYSQL_PORT", "3306")
    DB_NAME = os.getenv("MYSQL_DB", "finance_dashboard")

    SQLALCHEMY_DATABASE_URI = (
        f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False
