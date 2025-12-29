# app/models/task.py
from app.extensions import db
import json

class Task(db.Model):
    __tablename__ = "tasks"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    activity_code = db.Column(db.String(50), unique=True, nullable=False)
    # referencing clients.client_id (unique)
    client_id = db.Column(db.String(10), db.ForeignKey("clients.client_id"), nullable=False)
    team = db.Column(db.String(50), nullable=False)
    employee_id = db.Column(db.String(20), db.ForeignKey("employees.id"))
    status = db.Column(db.String(50), default="Pending")
    content_type = db.Column(db.String(50))
    amount = db.Column(db.Integer)
    minutes = db.Column(db.Integer)
    is_web_work = db.Column(db.Boolean, default=False)
    web_completion_json = db.Column(db.Text)  # JSON: {"Website": true, "SEO": false}

    def to_dict(self):
        return {
            "id": self.id,
            "activityCode": self.activity_code,
            "clientID": self.client_id,
            "team": self.team,
            "assignedEmployee": self.employee_id,
            "status": self.status,
            "contentType": self.content_type,
            "amount": self.amount,
            "minutes": self.minutes,
            "isWebWork": self.is_web_work,
            "webCompletionStatus": json.loads(self.web_completion_json) if self.web_completion_json else {}
        }
