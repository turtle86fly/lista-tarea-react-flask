from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from dotenv import load_dotenv
from pymongo import MongoClient
from bson import ObjectId

app = Flask(__name__)
CORS(app)

# Cargar variables de entorno
load_dotenv()

# Obtener conexión con MongoDB
MONGO_URI = os.getenv("MONGO_URI")

# Conectar con MongoDB
client = MongoClient(MONGO_URI)

# Seleccionar base de datos
db = client["todo_list_dw"]

# Seleccionar colección
coleccion = db["tareas"]


# GET: Obtener todas las tareas
@app.route("/tareas", methods=["GET"])
def obtener_tareas():

    tareas = list(coleccion.find())

    for tarea in tareas:
        tarea["id"] = str(tarea["_id"])
        del tarea["_id"]

    return jsonify(tareas)


# POST: Agregar una nueva tarea
@app.route("/tareas", methods=["POST"])
def crear_tarea():

    datos = request.get_json()

    if not datos or "titulo" not in datos:
        return jsonify({
            "error": "titulo obligatorio"
        }), 400

    titulo = datos["titulo"].strip()

    if titulo == "":
        return jsonify({
            "error": "el titulo no puede estar vacio"
        }), 400

    nuevaTarea = {
        "titulo": titulo,
        "completado": False
    }

    resultado = coleccion.insert_one(nuevaTarea)

    nuevaTarea["id"] = str(resultado.inserted_id)

    # Evita el error de ObjectId no serializable
    del nuevaTarea["_id"]

    return jsonify(nuevaTarea), 201


# PATCH: Actualizar una tarea
@app.route("/tareas/<id>", methods=["PATCH"])
def actualizar_tarea(id):

    datos = request.get_json()

    resultado = coleccion.update_one(
        {
            "_id": ObjectId(id)
        },
        {
            "$set": datos
        }
    )

    if resultado.matched_count == 0:
        return jsonify({
            "error": "tarea no encontrada"
        }), 404

    tarea = coleccion.find_one({
        "_id": ObjectId(id)
    })

    tarea["id"] = str(tarea["_id"])
    del tarea["_id"]

    return jsonify(tarea), 200


# TEST: Comprobar conexión con MongoDB
@app.route("/testdb")
def testdb():

    try:
        client.admin.command("ping")

        return jsonify({
            "mensaje": "Conexión exitosa en MongoDB"
        }), 200

    except Exception as error:
        return jsonify({
            "error": str(error)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)