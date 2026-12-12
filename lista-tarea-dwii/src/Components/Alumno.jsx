function Alumno(props) {
    return (
        <div>
            <h3>{props.alumnoid}</h3>
            <h3>{props.nombre}</h3>
            <h3>{props.edad}</h3>
            <h3>{props.carrera}</h3>
        </div>
    )
}

export default Alumno;