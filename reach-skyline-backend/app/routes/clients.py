from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.client import Client
import json
from datetime import datetime

bp = Blueprint("clients", __name__, url_prefix="/api/clients")


# -----------------------------
# GET ALL CLIENTS
# -----------------------------
@bp.route("", methods=["GET"])
def get_clients():
    clients = Client.query.all()
    result = []

    for c in clients:
        result.append({
            "id": c.id,
            "clientID": c.client_id,
            "clientName": c.client_name,
            "industry": c.industry,
            "deliveryDate": str(c.delivery_date),
            "phone": c.phone,
            "email": c.email
        })

    return jsonify(result), 200


# -----------------------------
# CREATE CLIENT REQUEST
# -----------------------------
@bp.route("", methods=["POST"])
def create_client():
    try:
        data = request.get_json(force=True)

        client_name = data.get("clientName")
        if not client_name:
            return jsonify({"success": False, "message": "clientName required"}), 400

        # Auto-generate client ID
        last = Client.query.order_by(Client.id.desc()).first()
        new_id = f"C{(last.id + 1) if last else 1:03}"

        delivery_date = None
        if data.get("deliveryDate"):
            try:
                delivery_date = datetime.fromisoformat(data["deliveryDate"]).date()
            except:
                pass

        client = Client(
            client_id=new_id,
            client_name=client_name,
            industry=data.get("industry"),
            phone=data.get("phone"),
            email=data.get("email"),
            delivery_date=delivery_date,
            requirements_json=json.dumps(data.get("requirements") or {}),
            activity_codes_json=json.dumps({})
        )

        db.session.add(client)
        db.session.commit()

        return jsonify({
            "success": True,
            "clientID": new_id,
            "requestID": client.id
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"success": False, "message": f"Create client failed: {e}"}), 500
