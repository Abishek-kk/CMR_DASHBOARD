# app/routes/campaign.py
from flask import Blueprint, jsonify, request
from app.models.task import Task
from app.extensions import db

campaign_bp = Blueprint("campaign", __name__)

@campaign_bp.route("/campaign/tasks", methods=["GET"])
def get_campaign_tasks():
    tasks = Task.query.filter_by(team="Campaign").all()
    return jsonify([t.to_dict() for t in tasks]), 200

@campaign_bp.route("/campaign/task/<int:task_id>/assign", methods=["PUT"])
def assign_campaign(task_id):
    data = request.get_json() or {}
    t = Task.query.get(task_id)
    if not t: return jsonify({"error":"Task not found"}), 404
    t.employee_id = data.get("employee_id")
    t.status = "In Progress"
    db.session.commit()
    return jsonify({"message":"Assigned"}), 200
