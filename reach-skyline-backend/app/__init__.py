# app/__init__.py
from flask import Flask
from flask_cors import CORS
from app.extensions import db, migrate
from app.config import Config

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS
    CORS(app, supports_credentials=True)

    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)

    # ===== IMPORT BLUEPRINTS =====
    from app.routes.auth import bp as auth_bp
    from app.routes.clients import bp as clients_bp
    from app.routes.dashboard import bp as dashboard_bp
    # ❌ No tasks.py → do NOT import tasks_bp

    # ===== REGISTER BLUEPRINTS =====
    app.register_blueprint(auth_bp)
    app.register_blueprint(clients_bp)
    app.register_blueprint(dashboard_bp)
    # ❌ No tasks_bp here

    return app
