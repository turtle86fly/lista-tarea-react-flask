function Tarea({ tarea, actualizarTarea }) {
  return (
    <div>
      <input
        type="checkbox"
        checked={tarea.completado || false}
        onChange={() => actualizarTarea(tarea.id)}
      />

      <span
        style={{
          textDecoration: tarea.completado
            ? "line-through"
            : "none",
        }}
      >
        {tarea.titulo}
      </span>
    </div>
  );
}

export default Tarea;