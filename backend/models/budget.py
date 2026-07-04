# backend/models/budget.py

from datetime import datetime
from extensions import db

class Budget(db.Model):
    __tablename__ = "budgets"

    id = db.Column(db.Integer, primary_key=True)

    # format: "YYYY-MM" (example: "2025-12")
    month = db.Column(db.String(7), nullable=False)

    amount = db.Column(db.Float, nullable=False)
    notes = db.Column(db.String(255))

    # relations
    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    category_id = db.Column(
        db.Integer,
        db.ForeignKey("categories.id", ondelete="CASCADE"),
        nullable=False
    )

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # relationships
    category = db.relationship(
        "Category",
        backref=db.backref("budgets", lazy=True, cascade="all, delete")
    )

    __table_args__ = (
        db.UniqueConstraint(
            "user_id",
            "category_id",
            "month",
            name="uq_user_category_month"
        ),
    )

    def to_dict(self):
        return {
            "id": self.id,
            "month": self.month,
            "amount": self.amount,
            "notes": self.notes,
            "user_id": self.user_id,
            "category_id": self.category_id,
            "category_name": self.category.name if self.category else None,
        }
