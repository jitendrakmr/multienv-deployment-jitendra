import os
from datetime import datetime, timezone
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_pymongo import PyMongo
from bson import ObjectId
from bson.errors import InvalidId

ENVIRONMENT = os.getenv("ENVIRONMENT", "Development")
PORT = int(os.getenv("PORT", "3001"))
MONGO_URI = os.getenv("MONGO_URI")
if not MONGO_URI:
    raise RuntimeError("MONGO_URI environment variable is required")

app = Flask(__name__)
app.config["MONGO_URI"] = MONGO_URI
CORS(app)
mongo = PyMongo(app)

def serialize(ticket):
    return {
        "id": str(ticket["_id"]),
        "title": ticket.get("title", ""),
        "description": ticket.get("description", ""),
        "completed": bool(ticket.get("completed", False)),
        "created_at": ticket.get("created_at").isoformat() if ticket.get("created_at") else None
    }

@app.get("/health")
def health():
    try:
        mongo.db.command("ping")
        return jsonify(status="ok", environment=ENVIRONMENT, database="connected"), 200
    except Exception:
        app.logger.exception("Database health check failed")
        return jsonify(status="degraded", environment=ENVIRONMENT, database="disconnected"), 503

@app.get("/api/tickets")
def get_tickets():
    try:
        tickets = [serialize(item) for item in mongo.db.tickets.find().sort("created_at", -1)]
        return jsonify(tasks=tickets, environment=ENVIRONMENT), 200
    except Exception:
        app.logger.exception("Unable to list tickets")
        return jsonify(error="Unable to retrieve tickets"), 500

@app.post("/api/tickets")
def create_ticket():
    body = request.get_json(silent=True) or {}
    title = str(body.get("title", "")).strip()
    description = str(body.get("description", "")).strip()
    if not title:
        return jsonify(error="title is required"), 400
    ticket = {
        "title": title,
        "description": description,
        "completed": False,
        "created_at": datetime.now(timezone.utc)
    }
    try:
        result = mongo.db.tickets.insert_one(ticket)
        ticket["_id"] = result.inserted_id
        return jsonify(ticket=serialize(ticket), environment=ENVIRONMENT), 201
    except Exception:
        app.logger.exception("Unable to create ticket")
        return jsonify(error="Unable to create ticket"), 500

@app.patch("/api/tickets/<ticket_id>")
def update_ticket(ticket_id):
    try:
        oid = ObjectId(ticket_id)
    except InvalidId:
        return jsonify(error="invalid ticket id"), 400
    body = request.get_json(silent=True) or {}
    if "completed" not in body:
        return jsonify(error="completed field is required"), 400
    result = mongo.db.tickets.update_one({"_id": oid}, {"$set": {"completed": bool(body["completed"])}})
    if result.matched_count == 0:
        return jsonify(error="ticket not found"), 404
    item = mongo.db.tickets.find_one({"_id": oid})
    return jsonify(ticket=serialize(item), environment=ENVIRONMENT), 200

@app.delete("/api/tickets/<ticket_id>")
def delete_ticket(ticket_id):
    try:
        oid = ObjectId(ticket_id)
    except InvalidId:
        return jsonify(error="invalid ticket id"), 400
    result = mongo.db.tickets.delete_one({"_id": oid})
    if result.deleted_count == 0:
        return jsonify(error="ticket not found"), 404
    return jsonify(message="ticket deleted", environment=ENVIRONMENT), 200

@app.get("/")
def index():
    return jsonify(service=f"{ENVIRONMENT} ticket API", endpoint="/api/tickets", health="/health")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=PORT, debug=False)
