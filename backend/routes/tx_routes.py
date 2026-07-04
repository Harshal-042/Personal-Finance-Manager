from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.transaction import Transaction

tx_bp = Blueprint(
    "transactions",
    __name__,
    url_prefix="/api/transactions"
)

# -------------------------------------------------
# GET ALL TRANSACTIONS (Dashboard, Charts, Tables)
# -------------------------------------------------
@tx_bp.route("", methods=["GET"])
@jwt_required()
def get_transactions():
    user_id = int(get_jwt_identity())

    tx_list = (
        Transaction.query
        .filter_by(user_id=user_id)
        .order_by(Transaction.date.asc())
        .all()
    )

    return jsonify([t.to_dict() for t in tx_list]), 200


# -------------------------------------------------
# ADD TRANSACTION (Income / Expense)
# -------------------------------------------------
@tx_bp.route("", methods=["POST"])
@jwt_required()
def add_transaction():
    data = request.get_json()
    user_id = int(get_jwt_identity())

    if not data:
        return jsonify({"error": "Missing JSON body"}), 422

    # Required fields
    required_fields = ["date", "desc", "amt", "type"]

    for field in required_fields:
        if field not in data or data[field] in ("", None):
            return jsonify({"error": f"Missing field: {field}"}), 422

    try:
        tx = Transaction(
            date=str(data["date"]),
            desc=str(data["desc"]).strip(),
            amt=float(data["amt"]),
            tx_type=str(data["type"]).capitalize(),
            cat=str(data.get("cat", "")).strip(),
            user_id=user_id
        )

        db.session.add(tx)
        db.session.commit()

        return jsonify(tx.to_dict()), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "error": "Failed to add transaction",
            "details": str(e)
        }), 500
