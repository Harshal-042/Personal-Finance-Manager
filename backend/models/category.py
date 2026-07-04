from extensions import db
from datetime import datetime

class Category(db.Model):
    __tablename__ = "categories"

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(120), nullable=False)

    # "Income" or "Expense"
    type = db.Column(db.String(10), nullable=False)

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    user = db.relationship(
        "User",
        backref=db.backref("categories", lazy=True, cascade="all, delete")
    )

    # ✅ CORRECT uniqueness
    __table_args__ = (
        db.UniqueConstraint(
            "user_id",
            "name",
            "type",
            name="uq_user_category_type"
        ),
    )
