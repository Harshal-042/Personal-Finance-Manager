from extensions import db
from datetime import datetime


class Transaction(db.Model):
    __tablename__ = "transactions"

    id = db.Column(db.Integer, primary_key=True)

    # Stored as YYYY-MM-DD string
    date = db.Column(db.String(10), nullable=False)

    # Description / source of income or expense
    desc = db.Column(db.String(255), nullable=False)

    # Amount
    amt = db.Column(db.Float, nullable=False)

    # Income or Expense
    tx_type = db.Column(db.String(20), nullable=False)

    # Category stored as plain text (NO FK)
    cat = db.Column(db.String(120), nullable=True)

    # User who owns this transaction
    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    def to_dict(self):
        return {
            "id": self.id,
            "date": self.date,
            "desc": self.desc,
            "amt": self.amt,
            "type": self.tx_type,
            "cat": self.cat,
            "user_id": self.user_id,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
