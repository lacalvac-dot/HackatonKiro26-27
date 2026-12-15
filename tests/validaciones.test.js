// Ejecutar desde la raíz del repositorio con: node --test tests/validaciones.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Carga src/validaciones.js en un contexto aislado y expone sus funciones.
const ruta = path.join(__dirname, "..", "src", "validaciones.js");
const contexto = {};
vm.createContext(contexto);
vm.runInContext(fs.readFileSync(ruta, "utf8"), contexto);
const { nifValido, importeValido, ocultarNif, formatearFecha } = contexto;

test("NIF: acepta DNI, NIE y CIF con formato y control correctos", () => {
  assert.equal(nifValido("12345678Z"), true);   // DNI ficticio
  assert.equal(nifValido("X1234567L"), true);   // NIE ficticio
  assert.equal(nifValido("B12345674"), true);   // CIF ficticio (solo formato)
});

test("NIF: rechaza una letra de control incorrecta", () => {
  assert.equal(nifValido("12345678A"), false);
  assert.equal(nifValido("X1234567A"), false);
});

test("NIF: rechaza formatos incorrectos y valores vacíos", () => {
  assert.equal(nifValido(""), false);
  assert.equal(nifValido("12345678"), false);
  assert.equal(nifValido("Z1234567"), false);
  assert.equal(nifValido("ABC"), false);
});

test("NIF: ignora espacios y mayúsculas en minúscula", () => {
  assert.equal(nifValido("  12345678z "), true);
});

test("Importe: acepta euros con coma o punto", () => {
  assert.equal(importeValido("150"), 150);
  assert.equal(importeValido("150,50"), 150.5);
  assert.equal(importeValido("150.5"), 150.5);
});

test("Importe: rechaza cero, negativos, texto y más de dos decimales", () => {
  assert.equal(importeValido("0"), null);
  assert.equal(importeValido("-5"), null);
  assert.equal(importeValido("10.123"), null);
  assert.equal(importeValido("abc"), null);
  assert.equal(importeValido(""), null);
});

test("NIF oculto: deja visibles solo los cuatro últimos caracteres", () => {
  assert.equal(ocultarNif("12345678Z"), "*****678Z");
});

test("Fecha: convierte AAAA-MM-DD en DD/MM/AAAA", () => {
  assert.equal(formatearFecha("2026-01-15"), "15/01/2026");
});
