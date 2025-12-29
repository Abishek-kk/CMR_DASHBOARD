# app/routes/website.py
from flask import Blueprint, jsonify, request
from app.models.task import Task
from app.extensions import db

website_bp = Blueprint("website", __name__)

@website_bp.route("/website/tasks", methods=["GET"])
def get_website_tasks():
    tasks = Task.query.filter_by(team="Website").all()
    return jsonify([t.to_dict() for t in tasks]), 200

@website_bp.route("/website/task/<int:task_id>/assign", methods=["PUT"])
def assign_website(task_id):
    data = request.get_json() or {}
    t = Task.query.get(task_id)
    if not t: return jsonify({"error":"Task not found"}), 404
    t.employee_id = data.get("employee_id")
    t.status = "In Progress"
    db.session.commit()
    return jsonify({"message":"Assigned"}), 200
