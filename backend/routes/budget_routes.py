from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.budget import Budget
from models.category import Category

budget_bp = Blueprint(
    "budgets",
    __name__,
    url_prefix="/api/budgets"
)

# ---------------- GET budgets (by month) ----------------
@budget_bp.route("", methods=["GET"])
@jwt_required()
def get_budgets():
    user_id = int(get_jwt_identity())
    month = request.args.get("month")

    q = Budget.query.filter_by(user_id=user_id)

    if month:
        q = q.filter_by(month=month)

    budgets = q.all()

    return jsonify([b.to_dict() for b in budgets]), 200


# ---------------- ADD / UPDATE budget ----------------
@budget_bp.route("", methods=["POST"])
@jwt_required()
def add_or_update_budget():
    user_id = int(get_jwt_identity())
    data = request.get_json()

    required = {"category_id", "amount", "month"}
    if not data or not required.issubset(data):
        return jsonify({"error": "category_id, amount, month required"}), 422

    category = Category.query.filter_by(id=data["category_id"]).first()
    if not category:
        return jsonify({"error": "Invalid category"}), 404

    # Check if budget already exists for this user + category + month
    budget = Budget.query.filter_by(
        user_id=user_id,
        category_id=data["category_id"],
        month=data["month"]
    ).first()

    if budget:
        budget.amount = float(data["amount"])
        budget.notes = data.get("notes", "")
    else:
        budget = Budget(
            user_id=user_id,
            category_id=data["category_id"],
            month=data["month"],
            amount=float(data["amount"]),
            notes=data.get("notes", "")
        )
        db.session.add(budget)

    db.session.commit()
    return jsonify(budget.to_dict()), 201


# ---------------- DELETE budget ----------------
@budget_bp.route("/<int:budget_id>", methods=["DELETE"])
@jwt_required()
def delete_budget(budget_id):
    user_id = int(get_jwt_identity())

    budget = Budget.query.filter_by(
        id=budget_id,
        user_id=user_id
    ).first()

    if not budget:
        return jsonify({"error": "Budget not found"}), 404

    db.session.delete(budget)
    db.session.commit()
    return jsonify({"success": True}), 200
