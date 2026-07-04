from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from extensions import db
from models.user import User
from models.category import Category
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth"
)

INCOME_CATEGORIES = [
    "Salary", "Bonus", "Interest", "Dividends",
    "Business", "Rental Income", "Freelancing"
]

EXPENSE_CATEGORIES = [
    "Food", "Groceries", "Dining", "Travel", "Transport",
    "Rent", "Utilities", "Electricity", "Internet", "Mobile",
    "Education", "Healthcare", "Insurance", "Subscriptions",
    "Entertainment", "Shopping", "Personal Care",
    "EMI / Loans", "Gifts / Donations"
]


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"error": "Username, email and password are required"}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({"error": "Username already exists"}), 409

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already exists"}), 409

    user = User(
        username=username,
        email=email,
        password_hash=generate_password_hash(password)
    )

    db.session.add(user)
    db.session.flush()

    for name in EXPENSE_CATEGORIES:
        db.session.add(Category(name=name, type="Expense", user_id=user.id))

    for name in INCOME_CATEGORIES:
        db.session.add(Category(name=name, type="Income", user_id=user.id))

    db.session.commit()

    # ✅ FIX HERE
    token = create_access_token(identity=str(user.id))

    return jsonify({
        "msg": "User registered successfully",
        "token": token
    }), 201


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({"error": "Missing credentials"}), 400

    user = User.query.filter_by(username=username).first()

    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"error": "Invalid credentials"}), 401

    # ✅ FIX HERE
    token = create_access_token(identity=str(user.id))

    return jsonify({
        "token": token
    }), 200
