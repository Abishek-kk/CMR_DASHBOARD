from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.employee import Employee
from app.models.refresh_token import RefreshToken
from werkzeug.security import check_password_hash
import uuid
from datetime import datetime, timedelta

bp = Blueprint("auth", __name__, url_prefix="/api/auth")

# ----------------------------
# LOGIN
# ----------------------------
@bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    user = Employee.query.filter_by(email=email).first()

    if not user or not user.check_password(password):
        return jsonify({"message": "Invalid email or password"}), 401

    # tokens
    access_token = str(uuid.uuid4())
    refresh_token = str(uuid.uuid4())

    expires_at = datetime.utcnow() + timedelta(days=7)
    token = RefreshToken(token=refresh_token, user_id=user.id, expires_at=expires_at)
    db.session.add(token)
    db.session.commit()

    return jsonify({
        "access_token": access_token,
        "refresh_token": refresh_token,
        "user": user.to_dict()
    }), 200


# ----------------------------
# REFRESH TOKEN
# ----------------------------
@bp.route("/refresh", methods=["POST"])
def refresh():
    data = request.get_json()
    rt = data.get("refresh_token")

    stored = RefreshToken.query.filter_by(token=rt).first()

    if not stored:
        return jsonify({"message": "Invalid refresh token"}), 401

    if stored.expires_at < datetime.utcnow():
        return jsonify({"message": "Refresh token expired"}), 401

    new_access = str(uuid.uuid4())

    return jsonify({"access_token": new_access}), 200
