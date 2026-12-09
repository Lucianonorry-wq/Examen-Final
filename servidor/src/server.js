const express = require("express");
const cors = require("cors");

const server = express();

server.use(cors());
server.use(express.json());

let materias = [
  { id: 1, nombre: "Programación", cupo: 2 },
  { id: 2, nombre: "Base de Datos", cupo: 3 },
  { id: 3, nombre: "Matemática", cupo: 1 }
];

let inscripciones = [];

server.get("/api/materias", function (req, res) {
  res.json(materias);
});

server.get("/api/inscripciones", function (req, res) {
  res.json(inscripciones);
});

server.post("/api/inscripciones", function (req, res) {
  const dni = req.body.dni;
  const nombre = req.body.nombre;
  const apellido = req.body.apellido;
  const materiaNombre = req.body.materia;

  if (!dni || !nombre || !apellido || !materiaNombre) {
    return res.json({ error: "Faltan datos obligatorios" });
  }

  const materia = materias.find(function (m) {
    return m.nombre === materiaNombre;
  });

  if (materia.cupo <= 0) {
    return res.json({ error: "No hay más cupo" });
  }

  const existe = inscripciones.find(function (i) {
    return i.dni === dni && i.materia === materiaNombre;
  });

  if (existe !== undefined) {
    return res.json({ error: "El alumno ya está inscripto" });
  }

  materia.cupo = materia.cupo - 1;

  const nueva = {
    id: inscripciones.length + 1,
    dni: dni,
    nombre: nombre,
    apellido: apellido,
    materia: materiaNombre
  };

  inscripciones.push(nueva);
  res.json(nueva);
});

server.listen(3000, function () {
  console.log("Servidor escuchando en puerto 3000");
});