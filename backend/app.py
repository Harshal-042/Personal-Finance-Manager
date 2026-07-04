# backend/app.py

from flask import Flask
from flask_cors import CORS

from config import Config
from extensions import db, migrate, jwt

# import models so Alembic can see them
from models.user import User
from models.category import Category
from models.transaction import Transaction
from models.budget import Budget

# import routes
from routes.auth_routes import auth_bp
from routes.category_routes import category_bp
from routes.tx_routes import tx_bp
from routes.budget_routes import budget_bp
from routes.report_routes import report_bp
# from routes.income_routes import income_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(
        app,
        supports_credentials=True,
        resources={r"/*": {"origins": [
            "http://localhost:3000",
            "http://127.0.0.1:3000"
        ]}},
        allow_headers=["Content-Type", "Authorization"],
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"]
    )

    # init extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)

    # 🔑 IMPORTANT: no url_prefix here
    app.register_blueprint(auth_bp)
    app.register_blueprint(category_bp)
    app.register_blueprint(tx_bp)
    app.register_blueprint(budget_bp)
    app.register_blueprint(report_bp)
    # app.register_blueprint(income_bp)

    @app.route("/api/health")
    def health():
        return {"status": "ok"}

    return app
# Add these lines at the end of the file
if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, host='0.0.0.0', port=5000)