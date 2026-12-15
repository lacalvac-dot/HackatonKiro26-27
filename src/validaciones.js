// Funciones puras de validación y formato. No dependen del DOM,
// por eso se pueden probar con Node (ver tests/validaciones.test.js).

function nifValido(valor) {
  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  const nif = String(valor).trim().toUpperCase();
  let numero;

  if (/^\d{8}[A-Z]$/.test(nif)) {
    numero = nif.slice(0, 8);                                      // DNI
  } else if (/^[XYZ]\d{7}[A-Z]$/.test(nif)) {
    numero = { X: "0", Y: "1", Z: "2" }[nif[0]] + nif.slice(1, 8); // NIE
  } else {
    // CIF: solo se comprueba el formato (limitación documentada en el README).
    return /^[ABCDEFGHJNPQRSUVW]\d{7}[0-9A-J]$/.test(nif);
  }
  return letras[Number(numero) % 23] === nif[8];
}

// Devuelve el importe como número o null si no es válido.
function importeValido(valor) {
  const texto = String(valor).trim().replace(",", ".");
  return /^\d+(\.\d{1,2})?$/.test(texto) && Number(texto) > 0 ? Number(texto) : null;
}

// Deja visibles solo los últimos cuatro caracteres del NIF.
function ocultarNif(nif) {
  return "*".repeat(Math.max(nif.length - 4, 0)) + nif.slice(-4);
}

// Convierte AAAA-MM-DD en DD/MM/AAAA.
function formatearFecha(fechaISO) {
  return fechaISO.split("-").reverse().join("/");
}
