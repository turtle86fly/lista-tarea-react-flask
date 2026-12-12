import { useState, useEffect } from "react";
import "./App.css";
import Tarea from "./Components/Tarea";

function App() {
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/tareas")
      .then((response) => response.json())
      .then((data) => {
        console.log("Tareas recibidas:", data);
        setTareas(data);
      })
      .catch((error) => console.error("Error:", error));
  }, []);

  function agregarTarea() {
    if (nuevaTarea.trim() === "") return;

    console.log("Nueva tarea:", nuevaTarea);

    const nueva = {
      id: Date.now(),
      titulo: nuevaTarea,
    };

    setTareas([...tareas, nueva]);

    setNuevaTarea("");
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
            titulo={tarea.titulo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;