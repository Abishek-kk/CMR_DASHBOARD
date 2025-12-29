# app/routes/seo.py
from flask import Blueprint, jsonify, request
from app.models.task import Task
from app.extensions import db

seo_bp = Blueprint("seo", __name__)

@seo_bp.route("/seo/tasks", methods=["GET"])
def get_seo_tasks():
    tasks = Task.query.filter_by(team="SEO").all()
    return jsonify([t.to_dict() for t in tasks]), 200

@seo_bp.route("/seo/task/<int:task_id>/assign", methods=["PUT"])
def assign_seo(task_id):
    data = request.get_json() or {}
    t = Task.query.get(task_id)
    if not t: return jsonify({"error":"Task not found"}), 404
    t.employee_id = data.get("employee_id")
    t.status = "In Progress"
    db.session.commit()
    return jsonify({"message":"Assigned"}), 200
