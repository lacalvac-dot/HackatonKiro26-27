# Guion del pitch (3 minutos)

Objetivo: que el jurado entienda a quién ayuda la aplicación, qué problema resuelve, cómo la construiste con Kiro y qué falta por hacer. Ensaya en voz alta y cronometra. Aproximadamente 120 palabras por minuto.

## 0:00 – 0:30 · El problema
"Muchas ONG pequeñas dedican horas a preparar a mano los certificados de sus donantes. Y una persona que no recibe su certificado no puede deducirse su donación en el IRPF."

## 0:30 – 1:00 · A quién ayuda
"Esta aplicación está pensada para dos personas: la responsable de una ONG, que registra donaciones con poco personal, y la donante, que necesita su certificado para la declaración de la renta."

## 1:00 – 1:45 · La demo
Enseña, en este orden, y sin improvisar:
1. La ficha de la entidad, y que la aplicación avisa si la entidad no está acogida a la Ley 49/2002.
2. El alta de un donante, con el NIF oculto en el listado y la casilla de consentimiento sin marcar.
3. El registro de una donación, con su identificador `DON-AAAA-NNNN`.
4. El certificado, y la impresión sin navegación ni botones.

"Todos los datos de la demo son ficticios."

## 1:45 – 2:20 · Cómo lo construimos con Kiro
Cuenta el proceso, no solo el resultado:
- Partimos de especificaciones: requisitos, diseño y lista de tareas.
- Definimos reglas de proyecto (steering) para accesibilidad WCAG 2.1 AA, diseño responsive y protección de datos, para que se aplicaran en cada pantalla.
- Creamos skills para la validación de NIF y para el contenido del certificado.
- Implementamos tarea a tarea y revisamos cada paso contra la especificación.
- Añadimos tests para las validaciones.

## 2:20 – 2:45 · Impacto y límites
"Es un prototipo y somos conscientes de sus límites: los datos se guardan en el navegador, el CIF solo se valida en formato y los textos legales son orientativos y deben revisarse. El siguiente paso sería una vista pública para la donante y la descarga en PDF."

## 2:45 – 3:00 · Cierre
"Lo que hace esta aplicación es sencillo, pero quita trabajo a quien ya tiene poco tiempo y hace que la donante reciba su certificado a tiempo. Gracias."

---

## Preguntas que puede hacer el jurado

**¿Este certificado es válido ante Hacienda?**
Reproduce los datos que exige el artículo 24 de la Ley 49/2002, pero el texto es orientativo. Una entidad real debe revisarlo y verificar su acogida al mecenazgo.

**¿Qué pasa con los datos personales?**
Se guardan solo en el navegador. La casilla de consentimiento está sin marcar, los listados ocultan el NIF y los datos de la demo son ficticios.

**¿Por qué no usáis una base de datos?**
Es un prototipo local, sin servicios externos. Para una ONG real haría falta un backend con autenticación, y así lo indicamos en las limitaciones.

**¿Qué harías en la siguiente versión?**
Una vista pública para la donante, la descarga en PDF, el certificado anual y las donaciones periódicas.

**¿Cómo habéis usado Kiro?**
Cuenta las specs, el steering, las skills y las tareas. Si te preguntan algo concreto, enseña el fichero correspondiente del repositorio.

## Consejos de presentación
- Lleva la demo ya cargada, con los datos de ejemplo, para no perder tiempo.
- Ten una versión en vídeo por si falla la conexión o el equipo.
- Ambos miembros de la pareja deben poder responder preguntas (si aplica).
