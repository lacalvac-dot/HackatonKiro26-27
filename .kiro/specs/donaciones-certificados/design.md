# Diseño técnico: Donaciones con certificado fiscal

## Arquitectura
Aplicación de una sola página sin servidor ni base de datos:
- `src/index.html`: estructura y navegación.
- `src/styles.css`: estilos, responsive e impresión.
- `src/app.js`: lógica, validaciones, rutas y persistencia.
- `data/demo.json`: datos ficticios para la demo.

Los datos se guardan en `localStorage` del navegador. Es suficiente para un prototipo y se indica como limitación en el README.

## Rutas (navegación con hash)
| Ruta | Vista |
|---|---|
| `#entidad` | Ficha de la entidad |
| `#donantes` | Alta y listado de donantes |
| `#donaciones` | Registro y listado de donaciones |
| `#certificado/ID` | Certificado imprimible de una donación |
| `#legal` | Aviso legal |
| `#privacidad` | Política de privacidad |

## Modelo de datos
```
Entidad    { denominacion, nif, acogida }
Donante    { id, nombre, nif, domicilio, fechaConsentimiento }
Donacion   { id, donanteId, fecha (AAAA-MM-DD), importe (número), formaPago }
```
El identificador de donación tiene la forma `DON-AAAA-NNNN`, con un número correlativo por año.

## Validaciones
- **NIF**: DNI (8 dígitos + letra con control módulo 23), NIE (X/Y/Z + 7 dígitos + letra) o CIF (letra + 7 dígitos + control; solo se valida el formato).
- **Importe**: número mayor que cero con hasta dos decimales. Admite coma o punto.
- **Fecha**: obligatoria y no posterior a hoy.
- **Ficha de la entidad**: si no está acogida a la Ley 49/2002, no se emite ningún certificado.

## Certificado
Contiene: identificación de la entidad (denominación y NIF), identificación de la persona donante (nombre, NIF y domicilio), fecha, importe, forma de pago, mención del mecenazgo, carácter irrevocable e identificador de la donación. Al imprimir se ocultan la navegación y los botones.

## Accesibilidad y responsive
Se aplican las reglas de `.kiro/steering/proyecto.md`. En móvil, las tablas se muestran apiladas, mostrando cada etiqueta con `data-label`.
