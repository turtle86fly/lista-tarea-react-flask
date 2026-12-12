from flask import Flask,jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

tareas = [
    {"id": 1, "titulo": "leer documentacion php", "completado": False},
    {"id": 2, "titulo": "aprender react", "completado": False},
    {"id": 3, "titulo": "ir al gym", "completado": False},
    {"id": 4, "titulo": "comprar regalos para intercambio de regalos", "completado": False},
    {"id": 5, "titulo": "crear repositorio para mi app", "completado": False}

]

@app.route('/tareas')
def obtener_tareas():
    return jsonify(tareas)


@app.route('/tareas/<int:id>')
def obtener_tarea(id):
    for tarea in tareas:
        if tarea['id'] == id:
             return jsonify(tarea)   

    return jsonify({"mensaje": "tarea no encontrada"}), 404

   


if __name__ == '__main__':
    app.run(debug=True)

    