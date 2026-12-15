# Reglas del proyecto: Donaciones con certificado fiscal

## Idioma
- Toda la interfaz, comentarios y documentación en español.
- Código (nombres de variables y funciones) en español, sin tildes ni eñes en identificadores.

## Accesibilidad (WCAG 2.1 AA) — obligatoria en cada pantalla
- Todo debe poder usarse solo con teclado. No usar elementos con clic que no sean botones o enlaces.
- Foco visible en todos los elementos interactivos (clase `:focus-visible`).
- Contraste mínimo 4,5:1 para texto normal.
- Cada campo de formulario tiene `<label>` asociado con `for`.
- Errores junto al campo, con `aria-invalid="true"` y `aria-describedby`, y resumen con `role="alert"`.
- Un único `<h1>` por página, encabezados en orden lógico (sin saltar de h1 a h3).
- `<html lang="es">` en la página.
- Imágenes con `alt`; las decorativas, con `alt=""`.
- Al cambiar de vista, el foco va al `<h1>` de la nueva vista.

## Diseño responsive
- Funciona desde 320 px de ancho sin desplazamiento horizontal.
- Botones y campos con área táctil de al menos 44 × 44 px.
- Las tablas se muestran apiladas en pantallas menores de 640 px.

## Protección de datos (RGPD, LOPDGDD, LSSI)
- Enlaces a "Aviso legal" y "Política de privacidad" en el pie de todas las páginas.
- La casilla de consentimiento de los formularios de donantes nunca está marcada por defecto.
- Solo se piden los datos necesarios para emitir el certificado.
- Los listados muestran el NIF parcialmente oculto. El certificado muestra el NIF completo.
- Los textos legales son orientativos y así se indica en la aplicación.
- Solo datos ficticios en `data/`. Nunca NIF ni datos personales reales.

## Seguridad y código
- Ninguna contraseña, clave API ni secreto en el repositorio.
- Escapar siempre el contenido introducido por el usuario antes de insertarlo en el HTML (función `esc`).
- Funciones pequeñas, una responsabilidad por función, sin dependencias externas.
- Comentarios explicando el "porqué" de las reglas legales (por ejemplo, el artículo 24 de la Ley 49/2002).
