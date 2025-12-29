from flask import Blueprint, jsonify
from app.models.employee import Employee

employees_bp = Blueprint('employees', __name__)

@employees_bp.route("/api/employees", methods=["GET"])
def get_all_employees():
    employees = Employee.query.all()
    return jsonify([
        {
            "emp_id": emp.emp_id,
            "name": emp.name,
            "role": emp.role,
            "team": emp.team
        }
        for emp in employees
    ])
