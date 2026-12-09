import { useState } from "react";

function App() {
  const [materias, setMaterias] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [dni, setDni] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [materia, setMateria] = useState("");
  const [mensaje, setMensaje] = useState("");

  const consultarMaterias = async () => {
    const respuesta = await fetch("http://localhost:3000/api/materias");
    const datos = await respuesta.json();
    setMaterias(datos);
  };

  const consultarInscripciones = async () => {
    const respuesta = await fetch("http://localhost:3000/api/inscripciones");
    const datos = await respuesta.json();
    setInscripciones(datos);
  };

  const inscribir = async (evento) => {
    evento.preventDefault();
    setMensaje("");

    const respuesta = await fetch("http://localhost:3000/api/inscripciones", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ dni, nombre, apellido, materia })
    });

    const datos = await respuesta.json();

    if (datos.error) {
      setMensaje(datos.error);
      return;
    }

    setInscripciones([...inscripciones, datos]);
    consultarMaterias();
    setDni("");
    setNombre("");
    setApellido("");
    setMateria("");
  };

  return (
    <main>
      <h1>Inscripción a Materias</h1>

      <button onClick={consultarMaterias}>Consultar Materias</button>
      <ul>
        {materias.map((m) => (
          <li key={m.id}>
            {m.nombre} — Cupo: {m.cupo}
          </li>
        ))}
      </ul>

      <form onSubmit={inscribir}>
        <input
          placeholder="DNI"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
          required
        />
        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          placeholder="Apellido"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
          required
        />
        <select
          value={materia}
          onChange={(e) => setMateria(e.target.value)}
          required
        >
          <option value="">Elegir materia</option>
          {materias.map((m) => (
            <option key={m.id} value={m.nombre}>
              {m.nombre}
            </option>
          ))}
        </select>
        <button type="submit">Inscribir</button>
      </form>

      {mensaje !== "" && <p>{mensaje}</p>}

      <button onClick={consultarInscripciones}>Ver Inscripciones</button>
      <ul>
        {inscripciones.map((i) => (
          <li key={i.id}>
            {i.dni} - {i.nombre} {i.apellido} ({i.materia})
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;