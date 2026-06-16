// 1) Importamos Express
const express = require("express");

// 2) Creamos la aplicación
const app = express();

// --- Datos de prueba (en memoria, sin base de datos) ---
const empleados = [
  { id: 1, nombre: "Juan",   sector: "Ventas",    sueldo: 850000 },
  { id: 2, nombre: "María",  sector: "Sistemas",  sueldo: 1200000 },
  { id: 3, nombre: "Carlos", sector: "Ventas",    sueldo: 700000 },
  { id: 4, nombre: "Lucía",  sector: "Sistemas",  sueldo: 1500000 },
  { id: 5, nombre: "Sofía",  sector: "Marketing", sueldo: 950000 },
];

// 3) Definimos el puerto donde va a escuchar
const PORT = 3000;

// 4) Definimos una RUTA: cuando alguien entre a "/" respondemos un texto
//    req = pedido (request)   |   res = respuesta (response)
app.get("/", (req, res) => {
  res.send("¡Hola Mundo desde Express!");
});

//Parte A — Rutas que devuelven texto y JSON)/////////////////////////////////////////////////////////
//1)
app.get("/saludos", (req, res) => {
    res.send("bienvenido a base de datos II")
});

//2)
app.get("/empleados", (req, res) => {
    res.json(empleados)
});

//3)
app.get("/empleados/cantidad", (req, res) => {
    res.send(`hay ${empleados.length} empleados cargados`)
});

//Parte B — Parámetros de ruta (:id)/////////////////////////////////////////////////////////
//4)
app.get("/empleados/:id", (req, res) => {
  const id = Number(req.params.id);          // viene como texto → lo paso a número
  const emp = empleados.find((e) => e.id === id);
  if (emp) {
    res.json(emp);
  } else {
    res.send("Empleado no encontrado");
  }
});

//5)
app.get("/saludo/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  res.send(`¡Hola, ${nombre}!`);
});

//Parte C — Filtrar y calcular
//6))
app.get("/empleados/sector/:sector", (req, res) => {
  const sector = req.params.sector;
  const resultado = empleados.filter((e) => e.sector === sector);
  res.json(resultado);
});
// 7)
app.get("/sueldos/total", (req, res) => {
  const total = empleados.reduce((acumulado, e) => acumulado + e.sueldo, 0);
  res.send(`El sueldo total es ${total}`);
});

//8)
app.get("/sueldos/promedio", (req, res) => {
  const total = empleados.reduce((acumulado, e) => acumulado + e.sueldo, 0);
  const promedio = total / empleados.length;
  res.send(`El sueldo promedio total es ${promedio}`);
});
//Parte D — Query strings (opcional)///////////////////////////////////////////////
//9)
app.get("/buscar", (req, res) => {
  const nombre = req.query.nombre;
  const emp = empleados.find((e) => e.nombre === nombre);
  res.json(emp || { error: "No encontrado" });
});

//
//11)

app.get("/reporte", (req, res) => {
  const cantidadEmpleados = empleados.length;
  const sueldoTotal = empleados.reduce((acumulado, e) => acumulado + e.sueldo, 0);
  const sueldoPromedio = sueldoTotal / cantidadEmpleados;
 
  const reporte = {
    cantidadEmpleados,
    sueldoTotal,
    sueldoPromedio,
  };
 
  res.json(reporte);
});

// 5) Encendemos el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});