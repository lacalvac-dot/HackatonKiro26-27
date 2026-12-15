# Donaciones con certificado fiscal

Prototipo web para que una ONG registre donaciones en dinero y emita certificados imprimibles
para deducción en el IRPF (Ley 49/2002, artículo 24).

## Requisitos

- Python 3 (o cualquier otro servidor estático).

## Cómo arrancarla

Desde la **raíz del repositorio** (la carpeta que contiene `src/` y `data/`):

```bash
python -m http.server 8000
```

En Windows, si `python` no funciona, usa `py -m http.server 8000`.

Abre en el navegador: `http://localhost:8000/src/`

> No abras `index.html` con doble clic: el navegador bloquea la carga de `data/demo.json`
> desde un archivo local, y el botón de demo no funcionará.

## Demo

1. Ve a **Entidad** y pulsa **Cargar datos de demo**.
2. Revisa los donantes en **Donantes** (los NIF aparecen parcialmente ocultos).
3. En **Donaciones**, abre el certificado de cualquier donación y pulsa **Imprimir certificado**.

## Funcionalidades (núcleo obligatorio)

- Ficha de la entidad, con validación de NIF.
- Alta de donantes, con casilla de consentimiento sin marcar.
- Registro de donaciones en dinero, con identificador correlativo `DON-AAAA-NNNN`.
- Certificado imprimible con los datos exigidos por el artículo 24 de la Ley 49/2002.

## Lista de comprobación de accesibilidad (WCAG 2.1 AA)

- [ ] Todas las funciones se usan solo con teclado.
- [ ] El foco es visible en todos los elementos interactivos.
- [ ] El contraste del texto es de al menos 4,5:1.
- [ ] Todos los campos tienen etiqueta visible.
- [ ] Los errores aparecen junto al campo y se anuncian con `role="alert"`.
- [ ] Hay un único `h1` por página y los encabezados están en orden.
- [ ] La página declara `lang="es"`.
- [ ] Al cambiar de vista, el foco pasa al título.
- [ ] Probado con zoom del 200 %.
- [ ] Probado con un lector de pantalla (NVDA, VoiceOver o Narrador).

## Lista de comprobación de diseño responsive

- [ ] Sin desplazamiento horizontal a 320 px de ancho.
- [ ] Botones y campos de al menos 44 × 44 px.
- [ ] Las tablas se muestran apiladas en móvil.
- [ ] Probado en escritorio y en vista móvil (herramientas de desarrollador del navegador).
- [ ] El certificado se imprime sin navegación ni botones.

## Protección de datos

- Enlaces a aviso legal y política de privacidad en todas las páginas.
- Casilla de consentimiento sin marcar en el alta de donantes.
- Los listados muestran el NIF parcialmente oculto.
- Los datos se guardan solo en el navegador (`localStorage`); "Borrar todos los datos" los elimina.
- Todos los datos de `data/` son ficticios.
- Los textos legales son orientativos y deben revisarse antes de un uso real.

## Limitaciones conocidas

- Los datos no se guardan en un servidor: cada navegador tiene los suyos.
- La validación de CIF comprueba el formato, pero no el dígito de control.
- No hay inicio de sesión: es un prototipo de demostración.

## Estructura

```
.kiro/          Especificaciones, reglas (steering) y skills de Kiro
src/            Aplicación (HTML, CSS, JavaScript)
data/           Datos ficticios para la demo
docs/           Documentación adicional
images/         Logotipos del evento
```

## Skills de Kiro

Las skills están en `.kiro/skills/`:
- `validar-nif.md`: reglas de validación de DNI, NIE y CIF.
- `certificado-donacion.md`: contenido y formato del certificado (artículo 24 de la Ley 49/2002).
