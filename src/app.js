"use strict";

// ---------- Constantes ----------
const CLAVE_STORAGE = "donaciones-cfp-v1";
const FORMAS_PAGO = ["Transferencia bancaria", "Domiciliación bancaria", "Tarjeta", "Efectivo"];
const LETRAS_DNI = "TRWAGMYFPDXBNJZSQVHLCKE";
const VISTAS = ["entidad", "donantes", "donaciones", "certificado", "legal", "privacidad"];

const $ = (selector) => document.querySelector(selector);

// ---------- Estado y persistencia ----------
function estadoVacio() {
  return { entidad: null, donantes: [], donaciones: [] };
}

function cargarEstado() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || estadoVacio();
  } catch {
    return estadoVacio();
  }
}

let estado = cargarEstado();

function guardarEstado() {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(estado));
}

// ---------- Utilidades ----------
// Escapa el texto del usuario antes de insertarlo en el HTML (evita inyección de código).
function esc(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

function hoyISO() {
  const ahora = new Date();
  return new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

function ocultarNif(nif) {
  return "*".repeat(Math.max(nif.length - 4, 0)) + nif.slice(-4);
}

function formatearFecha(fechaISO) {
  return fechaISO.split("-").reverse().join("/");
}

function formatearImporte(importe) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(importe);
}

// ---------- Validaciones ----------
function nifValido(valor) {
  const nif = valor.trim().toUpperCase();
  let numero;

  if (/^\d{8}[A-Z]$/.test(nif)) {
    numero = nif.slice(0, 8);                                      // DNI
  } else if (/^[XYZ]\d{7}[A-Z]$/.test(nif)) {
    numero = { X: "0", Y: "1", Z: "2" }[nif[0]] + nif.slice(1, 8); // NIE
  } else {
    // CIF: se comprueba el formato. El dígito de control no se verifica (limitación documentada).
    return /^[ABCDEFGHJNPQRSUVW]\d{7}[0-9A-J]$/.test(nif);
  }
  return LETRAS_DNI[Number(numero) % 23] === nif[8];
}

// Devuelve el importe como número o null si no es válido.
function importeValido(valor) {
  const texto = String(valor).trim().replace(",", ".");
  return /^\d+(\.\d{1,2})?$/.test(texto) && Number(texto) > 0 ? Number(texto) : null;
}

// ---------- Componentes de formulario ----------
function campo({ id, etiqueta, valor = "", tipo = "text", requerido = true, ayuda = "", extra = "" }) {
  const describedby = ayuda ? `ayuda-${id} err-${id}` : `err-${id}`;
  return `
    <div class="campo">
      <label for="${id}">${etiqueta}${requerido ? " (obligatorio)" : ""}</label>
      ${ayuda ? `<p id="ayuda-${id}" class="ayuda">${ayuda}</p>` : ""}
      <input id="${id}" name="${id}" type="${tipo}" value="${esc(valor)}"
             ${requerido ? "required" : ""} aria-describedby="${describedby}" ${extra}>
      <p id="err-${id}" class="error"></p>
    </div>`;
}

// Marca los errores en el formulario y en el resumen. Devuelve true si no hay errores.
function pintarErrores(form, errores) {
  form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  form.querySelectorAll("[aria-invalid]").forEach((e) => e.removeAttribute("aria-invalid"));

  const campos = Object.keys(errores);
  for (const nombre of campos) {
    const input = form.querySelector(`#${nombre}`);
    const error = form.querySelector(`#err-${nombre}`);
    if (input) input.setAttribute("aria-invalid", "true");
    if (error) error.textContent = errores[nombre];
  }

  form.querySelector(".resumen-errores").textContent =
    campos.length ? `Revisa ${campos.length} campo(s) del formulario.` : "";

  if (campos.length) form.querySelector(`#${campos[0]}`)?.focus();
  return campos.length === 0;
}

// ---------- Vistas ----------
function vistaEntidad() {
  const e = estado.entidad || {};
  return `
    <h1 tabindex="-1">Ficha de la entidad</h1>
    <form id="form-entidad" novalidate>
      <div class="resumen-errores" role="alert"></div>
      ${campo({ id: "denominacion", etiqueta: "Denominación de la entidad", valor: e.denominacion || "" })}
      ${campo({ id: "nif", etiqueta: "NIF de la entidad", valor: e.nif || "",
                ayuda: "DNI, NIE o CIF. Ejemplo ficticio: G00000007" })}
      <div class="campo casilla">
        <input id="acogida" name="acogida" type="checkbox" ${e.acogida ? "checked" : ""}>
        <label for="acogida">La entidad está acogida al régimen fiscal de la Ley 49/2002 (mecenazgo)</label>
        <p id="err-acogida" class="error"></p>
      </div>
      <button type="submit">Guardar ficha</button>
      <p class="estado" role="status"></p>
    </form>

    <h2>Datos de la aplicación</h2>
    <p class="ayuda">Los datos se guardan solo en este navegador.</p>
    <button type="button" id="cargar-demo" class="secundario">Cargar datos de demo</button>
    <button type="button" id="borrar-todo" class="secundario">Borrar todos los datos</button>`;
}

function vistaDonantes() {
  const filas = estado.donantes.map((d) => `
    <tr>
      <th scope="row" data-label="Nombre">${esc(d.nombre)}</th>
      <td data-label="NIF">${esc(ocultarNif(d.nif))}</td>
      <td data-label="Domicilio">${esc(d.domicilio)}</td>
    </tr>`).join("");

  const listado = estado.donantes.length
    ? `<table>
         <caption>Donantes dados de alta</caption>
         <thead><tr><th scope="col">Nombre</th><th scope="col">NIF</th><th scope="col">Domicilio</th></tr></thead>
         <tbody>${filas}</tbody>
       </table>`
    : `<p>Todavía no hay donantes dados de alta.</p>`;

  return `
    <h1 tabindex="-1">Donantes</h1>
    <h2>Alta de donante</h2>
    <form id="form-donante" novalidate>
      <div class="resumen-errores" role="alert"></div>
      ${campo({ id: "nombre", etiqueta: "Nombre y apellidos o razón social" })}
      ${campo({ id: "nif", etiqueta: "NIF", ayuda: "DNI, NIE o CIF. Ejemplo ficticio: 12345678Z" })}
      ${campo({ id: "domicilio", etiqueta: "Domicilio fiscal" })}
      <div class="campo casilla">
        <input id="consentimiento" name="consentimiento" type="checkbox">
        <label for="consentimiento">
          He leído la información sobre protección de datos y acepto que mis datos se traten
          para emitir certificados fiscales (obligatorio).
        </label>
        <p id="err-consentimiento" class="error"></p>
      </div>
      <p class="ayuda">
        Responsable: la entidad. Finalidad: emitir certificados de donación.
        Más información en la <a href="#privacidad">política de privacidad</a>.
      </p>
      <button type="submit">Dar de alta</button>
      <p class="estado" role="status"></p>
    </form>
    <h2>Listado</h2>
    ${listado}`;
}

function vistaDonaciones() {
  if (!estado.donantes.length) {
    return `
      <h1 tabindex="-1">Donaciones</h1>
      <p>Primero da de alta a un donante en la sección <a href="#donantes">Donantes</a>.</p>`;
  }

  const opcionesDonante = estado.donantes
    .map((d) => `<option value="${esc(d.id)}">${esc(d.nombre)}</option>`).join("");
  const opcionesPago = FORMAS_PAGO.map((f) => `<option>${esc(f)}</option>`).join("");

  const filas = [...estado.donaciones]
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .map((don) => {
      const donante = estado.donantes.find((d) => d.id === don.donanteId);
      return `
        <tr>
          <th scope="row" data-label="Identificador">${esc(don.id)}</th>
          <td data-label="Donante">${esc(donante ? donante.nombre : "—")}</td>
          <td data-label="Fecha">${formatearFecha(don.fecha)}</td>
          <td data-label="Importe">${formatearImporte(don.importe)}</td>
          <td data-label="Forma de pago">${esc(don.formaPago)}</td>
          <td data-label="Certificado"><a href="#certificado/${esc(don.id)}">Ver certificado<span class="sr-only"> de ${esc(don.id)}</span></a></td>
        </tr>`;
    }).join("");

  const listado = estado.donaciones.length
    ? `<table>
         <caption>Donaciones registradas</caption>
         <thead><tr>
           <th scope="col">Identificador</th><th scope="col">Donante</th><th scope="col">Fecha</th>
           <th scope="col">Importe</th><th scope="col">Forma de pago</th><th scope="col">Certificado</th>
         </tr></thead>
         <tbody>${filas}</tbody>
       </table>`
    : `<p>Todavía no hay donaciones registradas.</p>`;

  return `
    <h1 tabindex="-1">Donaciones</h1>
    <h2>Registrar donación</h2>
    <form id="form-donacion" novalidate>
      <div class="resumen-errores" role="alert"></div>
      <div class="campo">
        <label for="donante">Donante (obligatorio)</label>
        <select id="donante" name="donante" required aria-describedby="err-donante">
          <option value="">Elige un donante</option>
          ${opcionesDonante}
        </select>
        <p id="err-donante" class="error"></p>
      </div>
      ${campo({ id: "fecha", etiqueta: "Fecha de la donación", tipo: "date",
                valor: hoyISO(), extra: `max="${hoyISO()}"` })}
      ${campo({ id: "importe", etiqueta: "Importe en euros", valor: "",
                ayuda: "Ejemplo: 150 o 150,50", extra: 'inputmode="decimal"' })}
      <div class="campo">
        <label for="formaPago">Forma de pago (obligatorio)</label>
        <select id="formaPago" name="formaPago" required>${opcionesPago}</select>
      </div>
      <button type="submit">Registrar donación</button>
      <p class="estado" role="status"></p>
    </form>
    <h2>Listado</h2>
    ${listado}`;
}

function vistaCertificado(id) {
  const e = estado.entidad;
  if (!e) {
    return `
      <h1 tabindex="-1">Certificado</h1>
      <p>Primero completa la <a href="#entidad">ficha de la entidad</a>.</p>`;
  }
  if (!e.acogida) {
    return `
      <h1 tabindex="-1">Certificado no disponible</h1>
      <p role="alert">La entidad no está acogida a la Ley 49/2002, por lo que no se pueden emitir
      certificados. Revisa la <a href="#entidad">ficha de la entidad</a>.</p>`;
  }

  const don = estado.donaciones.find((d) => d.id === id);
  const donante = don && estado.donantes.find((d) => d.id === don.donanteId);
  if (!don || !donante) {
    return `
      <h1 tabindex="-1">Certificado no encontrado</h1>
      <p>No existe una donación con ese identificador. Revisa el <a href="#donaciones">listado de donaciones</a>.</p>`;
  }

  return `
    <article class="certificado" aria-labelledby="titulo-certificado">
      <h1 id="titulo-certificado" tabindex="-1">Certificado de donación ${esc(don.id)}</h1>
      <h2>Entidad beneficiaria</h2>
      <p>Denominación: ${esc(e.denominacion)}<br>NIF: ${esc(e.nif)}</p>
      <h2>Persona donante</h2>
      <p>Nombre o razón social: ${esc(donante.nombre)}<br>
         NIF: ${esc(donante.nif)}<br>
         Domicilio fiscal: ${esc(donante.domicilio)}</p>
      <h2>Donación</h2>
      <p>Fecha: ${formatearFecha(don.fecha)}<br>
         Importe: ${formatearImporte(don.importe)}<br>
         Forma de pago: ${esc(don.formaPago)}</p>
      <p>${esc(e.denominacion)} está incluida entre las entidades beneficiarias del mecenazgo,
         conforme a la Ley 49/2002, de régimen fiscal de las entidades sin fines lucrativos
         y de los incentivos fiscales al mecenazgo.</p>
      <p>La donación tiene carácter irrevocable.</p>
      <p class="ayuda">Documento generado con datos ficticios. Orientativo: revisar el contenido
         del artículo 24 de la Ley 49/2002 antes de un uso real.</p>
    </article>
    <button type="button" id="imprimir" class="no-imprimir">Imprimir certificado</button>`;
}

function vistaLegal() {
  return `
    <h1 tabindex="-1">Aviso legal</h1>
    <p>Texto orientativo que debe revisar y completar la entidad antes de un uso real.</p>
    <p>Titular: la entidad indicada en la ficha. Esta aplicación es un prototipo educativo
       que utiliza datos ficticios.</p>`;
}

function vistaPrivacidad() {
  return `
    <h1 tabindex="-1">Política de privacidad</h1>
    <p>Texto orientativo que debe revisar la entidad antes de un uso real.</p>
    <ul>
      <li><strong>Responsable:</strong> la entidad indicada en la ficha.</li>
      <li><strong>Finalidad:</strong> gestionar las donaciones y emitir certificados fiscales.</li>
      <li><strong>Base jurídica:</strong> obligación legal (Ley 49/2002) y consentimiento de la persona donante.</li>
      <li><strong>Datos:</strong> nombre, NIF y domicilio fiscal de cada donante.</li>
      <li><strong>Derechos:</strong> acceso, rectificación, supresión y resto de derechos reconocidos por el RGPD,
          que se ejercen ante la entidad.</li>
      <li><strong>Almacenamiento:</strong> en este prototipo, los datos solo se guardan en el navegador.</li>
    </ul>`;
}

// ---------- Acciones ----------
function guardarEntidad(evento) {
  evento.preventDefault();
  const form = evento.target;
  const denominacion = form.denominacion.value.trim();
  const nif = form.nif.value.trim().toUpperCase();

  const errores = {};
  if (!denominacion) errores.denominacion = "Escribe la denominación de la entidad.";
  if (!nif) errores.nif = "Escribe el NIF de la entidad.";
  else if (!nifValido(nif)) errores.nif = "El NIF no tiene un formato válido.";

  if (!pintarErrores(form, errores)) return;

  estado.entidad = { denominacion, nif, acogida: form.acogida.checked };
  guardarEstado();
  form.querySelector(".estado").textContent = "Ficha guardada correctamente.";
}

function guardarDonante(evento) {
  evento.preventDefault();
  const form = evento.target;
  const nombre = form.nombre.value.trim();
  const nif = form.nif.value.trim().toUpperCase();
  const domicilio = form.domicilio.value.trim();

  const errores = {};
  if (!nombre) errores.nombre = "Escribe el nombre o la razón social.";
  if (!nif) errores.nif = "Escribe el NIF.";
  else if (!nifValido(nif)) errores.nif = "El NIF no tiene un formato válido.";
  if (!domicilio) errores.domicilio = "Escribe el domicilio fiscal.";
  if (!form.consentimiento.checked) {
    errores.consentimiento = "Marca la casilla de consentimiento para dar de alta al donante.";
  }

  if (!pintarErrores(form, errores)) return;

  estado.donantes.push({
    id: "D" + Date.now().toString(36),
    nombre,
    nif,
    domicilio,
    fechaConsentimiento: hoyISO(),
  });
  guardarEstado();
  redibujar("Donante dado de alta correctamente.");
}

function guardarDonacion(evento) {
  evento.preventDefault();
  const form = evento.target;
  const donanteId = form.donante.value;
  const fecha = form.fecha.value;
  const importe = importeValido(form.importe.value);

  const errores = {};
  if (!donanteId) errores.donante = "Elige un donante.";
  if (!fecha) errores.fecha = "Escribe la fecha de la donación.";
  else if (fecha > hoyISO()) errores.fecha = "La fecha no puede ser posterior a hoy.";
  if (importe === null) errores.importe = "El importe debe ser un número mayor que cero, con hasta dos decimales.";

  if (!pintarErrores(form, errores)) return;

  const anio = fecha.slice(0, 4);
  const numero = estado.donaciones.filter((d) => d.id.startsWith(`DON-${anio}-`)).length + 1;
  const id = `DON-${anio}-${String(numero).padStart(4, "0")}`;

  estado.donaciones.push({ id, donanteId, fecha, importe, formaPago: form.formaPago.value });
  guardarEstado();
  redibujar(`Donación registrada con el identificador ${id}.`);
}

async function cargarDemo() {
  if (!confirm("Esto sustituirá los datos guardados en este navegador. ¿Continuar?")) return;
  try {
    const respuesta = await fetch("../data/demo.json");
    if (!respuesta.ok) throw new Error("respuesta no válida");
    estado = await respuesta.json();
    guardarEstado();
    redibujar("Datos de demo cargados.");
  } catch {
    redibujar("No se han podido cargar los datos de demo. Arranca la aplicación con un servidor local (ver README).");
  }
}

function borrarTodo() {
  if (!confirm("Se borrarán todos los datos de este navegador. ¿Continuar?")) return;
  estado = estadoVacio();
  guardarEstado();
  redibujar("Datos borrados.");
}

// Vuelve a pintar la vista actual y muestra un mensaje de estado.
function redibujar(mensaje) {
  ruta();
  const estadoVista = $(".estado");
  if (estadoVista) estadoVista.textContent = mensaje;
}

// ---------- Eventos y rutas ----------
function enlazarEventos(vista) {
  if (vista === "entidad") {
    $("#form-entidad").addEventListener("submit", guardarEntidad);
    $("#cargar-demo").addEventListener("click", cargarDemo);
    $("#borrar-todo").addEventListener("click", borrarTodo);
  }
  if (vista === "donantes") $("#form-donante").addEventListener("submit", guardarDonante);
  if (vista === "donaciones") $("#form-donacion")?.addEventListener("submit", guardarDonacion);
  if (vista === "certificado") $("#imprimir")?.addEventListener("click", () => window.print());
}

function ruta() {
  // El enlace "Saltar al contenido" solo mueve el foco, sin cambiar de vista.
  if (location.hash === "#contenido") {
    $("#contenido").focus();
    return;
  }

  const partes = location.hash.slice(1).split("/");
  const vista = VISTAS.includes(partes[0]) ? partes[0] : "entidad";
  const parametro = partes[1];

  const vistas = {
    entidad: vistaEntidad,
    donantes: vistaDonantes,
    donaciones: vistaDonaciones,
    certificado: () => vistaCertificado(parametro),
    legal: vistaLegal,
    privacidad: vistaPrivacidad,
  };

  $("#contenido").innerHTML = vistas[vista]();

  // Marca la sección activa en la navegación.
  document.querySelectorAll(".cabecera nav a").forEach((enlace) => {
    if (enlace.getAttribute("href") === `#${vista}`) {
      enlace.setAttribute("aria-current", "page");
    } else {
      enlace.removeAttribute("aria-current");
    }
  });

  enlazarEventos(vista);
  window.scrollTo(0, 0);
  $("#contenido h1")?.focus(); // El foco va al título de la nueva vista.
}

window.addEventListener("hashchange", ruta);
ruta();
