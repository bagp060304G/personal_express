const Personal = require("../models/personal.model");

const valoresVacios = {
  nombre: "",
  edad: "",
  ciudad: "",
  telefono: "",
  sexo: "",
  email: "",
  fechanac: "",
  salario: "",
  profesion: ""
};

async function renderizar(res, { status = 200, datos = valoresVacios, error = null, guardado = false }) {
  let personas = [];
  try {
    personas = await Personal.listar();
  } catch (err) {
    console.error(err);
    status = 500;
    error = error || "No se pudo conectar con MySQL. Revisa las variables de entorno en Railway.";
  }
  res.status(status).render("index", {
    datos: { ...valoresVacios, ...datos },
    personas,
    error,
    guardado
  });
}

exports.mostrarFormulario = (req, res) => {
  renderizar(res, { guardado: req.query.guardado === "1" });
};

exports.guardar = async (req, res) => {
  const datos = {
    nombre: (req.body.nombre || "").trim(),
    edad: (req.body.edad || "").trim(),
    ciudad: (req.body.ciudad || "").trim(),
    telefono: (req.body.telefono || "").trim(),
    sexo: (req.body.sexo || "").trim(),
    email: (req.body.email || "").trim(),
    fechanac: (req.body.fechanac || "").trim(),
    salario: (req.body.salario || "").trim(),
    profesion: (req.body.profesion || "").trim()
  };

  const edadNum = Number(datos.edad);
  const salarioNum = Number(datos.salario);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!datos.nombre || datos.nombre.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe un nombre (máximo 100 letras)." });
  }
  if (datos.edad === "" || !Number.isInteger(edadNum) || edadNum < 0 || edadNum > 120) {
    return renderizar(res, { status: 400, datos, error: "La edad debe ser un número entero entre 0 y 120." });
  }
  if (!datos.ciudad || datos.ciudad.length > 80) {
    return renderizar(res, { status: 400, datos, error: "Escribe una ciudad válida (máximo 80 caracteres)." });
  }
  if (!datos.telefono || datos.telefono.length > 20) {
    return renderizar(res, { status: 400, datos, error: "Escribe un teléfono válido (máximo 20 caracteres)." });
  }
  if (!["Masculino", "Femenino", "Otro"].includes(datos.sexo)) {
    return renderizar(res, { status: 400, datos, error: "Selecciona una opción válida para el sexo." });
  }
  if (!emailRegex.test(datos.email) || datos.email.length > 120) {
    return renderizar(res, { status: 400, datos, error: "Escribe un correo electrónico válido." });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datos.fechanac)) {
    return renderizar(res, { status: 400, datos, error: "Selecciona una fecha de nacimiento válida." });
  }
  if (datos.salario === "" || Number.isNaN(salarioNum) || salarioNum < 0) {
    return renderizar(res, { status: 400, datos, error: "El salario debe ser un número positivo." });
  }
  if (!datos.profesion || datos.profesion.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe una profesión (máximo 100 caracteres)." });
  }

  try {
    await Personal.crear({
      ...datos,
      edad: edadNum,
      salario: salarioNum
    });
    res.redirect("/?guardado=1");
  } catch (err) {
    console.error(err);
    renderizar(res, {
      status: 500,
      datos,
      error: "No se pudo guardar en MySQL. Inténtalo de nuevo."
    });
  }
};