import { useState, useEffect } from "react";
import "./App.css";
import Tarea from "./Components/Tarea";

function App() {
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  // GET: Obtener tareas desde MongoDB
  useEffect(() => {
    obtenerTareas();
  }, []);

  async function obtenerTareas() {
    try {
      const respuesta = await fetch(
        "http://127.0.0.1:5000/tareas"
      );

      if (!respuesta.ok) {
        throw new Error("Error al obtener las tareas");
      }

      const datos = await respuesta.json();

      console.log("Tareas recibidas:", datos);
      setTareas(datos);

    } catch (error) {
      console.error("Error al obtener tareas:", error);
    }
  }

  // POST: Guardar una nueva tarea en MongoDB
  async function agregarTarea() {
    if (nuevaTarea.trim() === "") return;

    const nueva = {
      titulo: nuevaTarea.trim(),
    };

    try {
      const respuesta = await fetch(
        "http://127.0.0.1:5000/tareas",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(nueva),
        }
      );

      if (!respuesta.ok) {
        throw new Error("Error al guardar la tarea");
      }

      await obtenerTareas();
      setNuevaTarea("");

    } catch (error) {
      console.error("Error:", error);
      alert("No se pudo guardar la tarea");
    }
  }

  // PATCH: Actualizar solamente la tarea seleccionada
  async function actualizarTarea(id) {
    const tarea = tareas.find((t) => t.id === id);

    if (!tarea) return;

    try {
      const respuesta = await fetch(
        `http://127.0.0.1:5000/tareas/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completado: !tarea.completado,
          }),
        }
      );

      if (!respuesta.ok) {
        throw new Error("Error al actualizar la tarea");
      }

      await obtenerTareas();

    } catch (error) {
      console.error("Error al actualizar:", error);
      alert("No se pudo actualizar la tarea");
    }
  }

  return (
    <div>
      <h1>Lista de tareas</h1>

      <p>
        Proyecto de <code>Desarrollo WEB II</code> por{" "}
        <code>Jonathan Mercado Hernandez</code>
      </p>

      <input
        type="text"
        placeholder="Escribe nueva tarea"
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />

      <button onClick={agregarTarea}>
        Agregar
      </button>

      <div>
        {tareas.map((tarea) => (
          <Tarea
            key={tarea.id}
            tarea={tarea}
            actualizarTarea={actualizarTarea}
          />
        ))}
      </div>
    </div>
  );
}

export default App;