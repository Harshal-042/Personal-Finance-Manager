from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.transaction import Transaction
from sqlalchemy import func

# 🔑 REQUIRED url_prefix
report_bp = Blueprint(
    "reports",
    __name__,
    url_prefix="/api/reports"
)


@report_bp.route("/summary", methods=["GET"])
@jwt_required()
def summary():
    user_id = int(get_jwt_identity())

    income = db.session.query(func.sum(Transaction.amt)) \
        .filter_by(user_id=user_id, tx_type="Income") \
        .scalar() or 0

    expense = db.session.query(func.sum(Transaction.amt)) \
        .filter_by(user_id=user_id, tx_type="Expense") \
        .scalar() or 0

    return jsonify({
        "income": income,
        "expense": expense,
        "balance": income - expense
    }), 200
