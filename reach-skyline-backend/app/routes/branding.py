# app/routes/branding.py
from flask import Blueprint, jsonify, request
from app.models.task import Task
from app.extensions import db

branding_bp = Blueprint("branding", __name__)

@branding_bp.route("/branding/tasks", methods=["GET"])
def get_branding_tasks():
    tasks = Task.query.filter_by(team="Branding").all()
    return jsonify([t.to_dict() for t in tasks]), 200

@branding_bp.route("/branding/task/<int:task_id>/assign", methods=["PUT"])
def assign_branding(task_id):
    data = request.get_json() or {}
    t = Task.query.get(task_id)
    if not t: return jsonify({"error":"Task not found"}), 404
    t.employee_id = data.get("employee_id")
    t.status = "In Progress"
    db.session.commit()
    return jsonify({"message":"Assigned"}), 200
