/*
  Semana 11 - Proyecto a revisar
  Verificador de participación comunitaria
  Archivo corregido despues del proceso de QA.
*/

const estadoAplicacion = {
  registros: []
};

function normalizarTexto(valor) {
  return String(valor || "").trim();
}

function obtenerElemento(id) {
  return document.getElementById(id);
}

function validarDatos(datos) {
  const errores = [];

  const nombre = normalizarTexto(datos.nombre);
  const telefono = normalizarTexto(datos.telefono);
  const edad = Number(datos.edad);
  const asistencia = Number(datos.asistencia);
  const actividades = Number(datos.actividades);
  const taller = normalizarTexto(datos.taller);

  if (nombre.length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
  }

  if (!/^\d{10}$/.test(telefono)) {
    errores.push("El teléfono debe tener exactamente 10 dígitos numéricos.");
  }

  if (Number.isNaN(edad) || edad < 12 || edad > 80) {
    errores.push("La edad debe estar entre 12 y 80 años.");
  }

  if (Number.isNaN(asistencia) || asistencia < 0 || asistencia > 100) {
    errores.push("La asistencia debe estar entre 0 y 100.");
  }

  if (Number.isNaN(actividades) || actividades < 0 || actividades > 5) {
    errores.push("Las actividades completadas deben estar entre 0 y 5.");
  }

  if (taller === "") {
    errores.push("Debe seleccionar un taller.");
  }

  return errores;
}

function clasificarParticipante(datos) {
  const asistencia = Number(datos.asistencia);
  const actividades = Number(datos.actividades);

  if (asistencia >= 80 && actividades >= 3) {
    return "Certificado";
  }

  if (asistencia >= 60 && actividades >= 2) {
    return "En seguimiento";
  }

  return "Requiere refuerzo";
}

function calcularCupoSugerido(taller) {
  switch (taller) {
    case "huerta":
      return 20;
    case "programacion":
      return 15;
    case "emprendimiento":
      return 25;
    default:
      return 10;
  }
}

function crearRegistro(datos) {
  const registro = {
    id: estadoAplicacion.registros.length + 1,
    nombre: normalizarTexto(datos.nombre),
    telefono: normalizarTexto(datos.telefono),
    edad: Number(datos.edad),
    asistencia: Number(datos.asistencia),
    actividades: Number(datos.actividades),
    taller: datos.taller,
    estado: clasificarParticipante(datos),
    cupoSugerido: calcularCupoSugerido(datos.taller)
  };

  estadoAplicacion.registros.push(registro);
  return registro;
}

function obtenerClaseEstado(estado) {
  if (estado === "Certificado") return "ok";
  if (estado === "En seguimiento") return "warn";
  return "bad";
}

function obtenerNombreTaller(taller) {
  switch (taller) {
    case "huerta":
      return "Huerta escolar";
    case "programacion":
      return "Programación básica";
    case "emprendimiento":
      return "Emprendimiento comunitario";
    default:
      return taller || "No definido";
  }
}

function obtenerCuerpoTabla() {
  return (
    obtenerElemento("tabla-body") ||
    obtenerElemento("tablaBody") ||
    obtenerElemento("cuerpoTabla") ||
    obtenerElemento("tabla-registros")
  );
}

function agregarFila(registro) {
  const tbody = obtenerCuerpoTabla();

  if (!tbody) {
    console.error("No se encontró el cuerpo de la tabla. Revisa el id del tbody en index.html.");
    return;
  }

  tbody.innerHTML += `
    <tr>
      <td>${registro.id}</td>
      <td>${registro.nombre}</td>
      <td>${obtenerNombreTaller(registro.taller)}</td>
      <td>${registro.asistencia}%</td>
      <td>${registro.actividades}</td>
      <td><span class="badge ${obtenerClaseEstado(registro.estado)}">${registro.estado}</span></td>
      <td>${registro.cupoSugerido}</td>
    </tr>
  `;
}

function actualizarIndicadores() {
  const totalRegistros = obtenerElemento("total-registros");
  const totalCertificados = obtenerElemento("total-certificados");
  const totalSeguimiento = obtenerElemento("total-seguimiento");

  const certificados = estadoAplicacion.registros.filter(function (registro) {
    return registro.estado === "Certificado";
  }).length;

  const seguimiento = estadoAplicacion.registros.filter(function (registro) {
    return registro.estado === "En seguimiento";
  }).length;

  if (totalRegistros) totalRegistros.textContent = estadoAplicacion.registros.length;
  if (totalCertificados) totalCertificados.textContent = certificados;
  if (totalSeguimiento) totalSeguimiento.textContent = seguimiento;
}

function mostrarErrores(errores) {
  const panel = obtenerElemento("mensajes");

  if (!panel) return;

  panel.className = "messages error";
  panel.innerHTML =
    "<strong>Revisa los siguientes puntos:</strong><ul>" +
    errores.map((error) => `<li>${error}</li>`).join("") +
    "</ul>";
}

function mostrarExito(registro) {
  const panel = obtenerElemento("mensajes");

  if (!panel) return;

  panel.className = "messages success";
  panel.textContent = `Registro creado para ${registro.nombre}. Estado: ${registro.estado}.`;
}

function leerFormulario() {
  return {
    nombre: obtenerElemento("nombre").value,
    telefono: obtenerElemento("telefono").value,
    edad: obtenerElemento("edad").value,
    asistencia: obtenerElemento("asistencia").value,
    actividades: obtenerElemento("actividades").value,
    taller: obtenerElemento("taller").value
  };
}

function manejarEnvio(evento) {
  evento.preventDefault();

  const datos = leerFormulario();
  const errores = validarDatos(datos);

  if (errores.length > 0) {
    mostrarErrores(errores);
    return;
  }

  const registro = crearRegistro(datos);

  agregarFila(registro);
  actualizarIndicadores();
  mostrarExito(registro);

  const form = obtenerElemento("form-registro");
  if (form) form.reset();
}

function limpiarFormulario() {
  const form = obtenerElemento("form-registro");
  const panel = obtenerElemento("mensajes");

  if (form) form.reset();

  if (panel) {
    panel.className = "messages";
    panel.textContent = "";
  }
}

function generarResumen(registros) {
  return registros.map((registro) => registro.nombre).join(", ");
}

document.addEventListener("DOMContentLoaded", function () {
  const form = obtenerElemento("form-registro");
  const btnLimpiar = obtenerElemento("btn-limpiar");

  if (form) {
    form.addEventListener("submit", manejarEnvio);
  }

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", limpiarFormulario);
  }
});

window.QAApp = {
  normalizarTexto,
  validarDatos,
  clasificarParticipante,
  calcularCupoSugerido,
  crearRegistro,
  generarResumen
};