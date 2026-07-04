from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.category import Category

# 🔑 url_prefix REQUIRED
category_bp = Blueprint(
    "categories",
    __name__,
    url_prefix="/api/categories"
)


@category_bp.route("", methods=["GET"])
@jwt_required()
def get_categories():
    user_id = int(get_jwt_identity())
    cat_type = request.args.get("type")

    q = Category.query.filter_by(user_id=user_id)

    if cat_type:
        q = q.filter_by(type=cat_type)

    cats = q.order_by(Category.name.asc()).all()

    return jsonify([
        {
            "id": c.id,
            "name": c.name,
            "type": c.type
        }
        for c in cats
    ]), 200
