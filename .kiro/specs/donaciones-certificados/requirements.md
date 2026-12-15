# Documento de requisitos: Donaciones económicas con certificado fiscal

## Introducción

Aplicación web para que una ONG registre las donaciones en dinero que recibe y emita certificados fiscales válidos, de modo que las personas donantes puedan deducirse la donación en el IRPF según la Ley 49/2002 de régimen fiscal de las entidades sin fines lucrativos y de los incentivos fiscales al mecenazgo.

La aplicación debe funcionar en local, sin backend obligatorio, y usar datos ficticios en la demo.

## Glosario

- **Aplicación**: la aplicación web de gestión de donaciones.
- **Entidad**: la ONG o entidad social que recibe las donaciones.
- **Donante**: persona física o jurídica que realiza una donación.
- **Donación**: aportación económica en dinero realizada por un donante a la entidad.
- **Certificado**: documento imprimible que acredita una donación para su deducción fiscal.
- **NIF**: número de identificación fiscal del donante o de la entidad.
- **Mecenazgo**: régimen de la Ley 49/2002 aplicable a las entidades beneficiarias.

## Alcance

Esta especificación cubre el **núcleo obligatorio** del reto. Las mejoras (certificado anual, exportación a PDF, donaciones periódicas e histórico por donante) y el desafío (simulador de deducción y exportación para el modelo 182) quedan fuera de este documento y se especificarán después.

## Requisitos

### Requisito 1: Ficha de la entidad

**Historia de usuario:** Como responsable de la ONG, quiero registrar los datos de mi entidad, para que aparezcan correctamente en los certificados.

#### Criterios de aceptación

1. THE Aplicación SHALL permitir introducir la denominación de la Entidad, su NIF y si está acogida al régimen fiscal de la Ley 49/2002.
2. THE Aplicación SHALL exigir que la denominación y el NIF de la Entidad estén rellenos antes de guardar la ficha.
3. THE Aplicación SHALL validar el formato del NIF de la Entidad y mostrar un mensaje de error comprensible si no es válido.
4. WHEN la Entidad no está acogida a la Ley 49/2002, THE Aplicación SHALL impedir la emisión de certificados y mostrar un aviso explicativo.
5. THE Aplicación SHALL mostrar los datos de la ficha de la Entidad en la cabecera de cada certificado.

### Requisito 2: Alta de donantes

**Historia de usuario:** Como responsable de la ONG, quiero dar de alta a los donantes con sus datos fiscales, para poder emitir certificados a su nombre.

#### Criterios de aceptación

1. THE Aplicación SHALL permitir registrar un donante con nombre y apellidos o razón social, NIF y domicilio fiscal.
2. THE Aplicación SHALL exigir nombre o razón social, NIF y domicilio fiscal para guardar un donante.
3. THE Aplicación SHALL validar el formato del NIF del donante y mostrar un mensaje de error comprensible si no es válido.
4. THE Aplicación SHALL mostrar la lista de donantes dados de alta.
5. THE Aplicación SHALL mostrar en los listados el NIF del donante parcialmente oculto, dejando visibles solo los últimos cuatro caracteres.

### Requisito 3: Registro de donaciones en dinero

**Historia de usuario:** Como responsable de la ONG, quiero registrar cada donación recibida, para llevar un control fiable de los ingresos.

#### Criterios de aceptación

1. THE Aplicación SHALL permitir registrar una donación asociada a un donante existente, con fecha, importe y forma de pago.
2. THE Aplicación SHALL admitir como forma de pago, al menos, transferencia bancaria, domiciliación, tarjeta y efectivo.
3. THE Aplicación SHALL exigir que el importe sea un número mayor que cero, con hasta dos decimales.
4. THE Aplicación SHALL exigir una fecha válida que no sea posterior a la fecha actual.
5. WHEN se guarda una donación, THE Aplicación SHALL asignarle un identificador único y correlativo que se usará en el certificado.
6. THE Aplicación SHALL mostrar la lista de donaciones con donante, fecha, importe y forma de pago.

### Requisito 4: Certificado individual imprimible

**Historia de usuario:** Como donante, quiero recibir un certificado de mi donación, para poder deducirla en mi declaración del IRPF.

#### Criterios de aceptación

1. WHEN el usuario solicita el certificado de una donación, THE Aplicación SHALL generar una página imprimible con el certificado de esa donación.
2. THE Aplicación SHALL incluir en el certificado el NIF y los datos de identificación de la persona donante y de la Entidad.
3. THE Aplicación SHALL incluir en el certificado la mención de que la Entidad está incluida entre las entidades beneficiarias del mecenazgo.
4. THE Aplicación SHALL incluir en el certificado la fecha y el importe de la donación.
5. THE Aplicación SHALL incluir en el certificado la mención del carácter irrevocable de la donación.
6. THE Aplicación SHALL incluir en el certificado el identificador único de la donación.
7. WHEN el certificado se imprime, THE Aplicación SHALL ocultar la navegación y los botones, mostrando solo el contenido del certificado.
8. IF la Entidad no está acogida a la Ley 49/2002, THEN THE Aplicación SHALL no generar el certificado.

### Requisito 5: Accesibilidad (WCAG 2.1 AA)

**Historia de usuario:** Como usuario con discapacidad o con dificultades de visión o de movilidad, quiero poder usar la aplicación sin barreras, para gestionar donaciones en igualdad de condiciones.

#### Criterios de aceptación

1. THE Aplicación SHALL permitir usar todas sus funciones solo con el teclado.
2. THE Aplicación SHALL mostrar un indicador de foco visible en todos los elementos interactivos.
3. THE Aplicación SHALL mantener un contraste mínimo de 4,5:1 entre el texto y su fondo.
4. THE Aplicación SHALL asociar una etiqueta visible y accesible a cada campo de formulario.
5. THE Aplicación SHALL proporcionar texto alternativo en todas las imágenes, o un texto vacío si la imagen es decorativa.
6. THE Aplicación SHALL usar encabezados ordenados jerárquicamente, con un único encabezado de nivel 1 por página.
7. THE Aplicación SHALL declarar el idioma de la página como español.
8. THE Aplicación SHALL mostrar los mensajes de error junto al campo afectado y anunciarlos a los lectores de pantalla.

### Requisito 6: Diseño responsive

**Historia de usuario:** Como usuario que accede desde el móvil, quiero que la aplicación se vea bien en cualquier pantalla, para gestionar donaciones desde donde esté.

#### Criterios de aceptación

1. THE Aplicación SHALL mostrarse correctamente en pantallas desde 320 px de ancho.
2. THE Aplicación SHALL no generar desplazamiento horizontal en ninguna resolución soportada.
3. THE Aplicación SHALL tener botones y campos con un área táctil de al menos 44 × 44 px.
4. THE Aplicación SHALL adaptar las tablas a pantallas pequeñas, mostrando la información de forma legible.

### Requisito 7: Protección de datos

**Historia de usuario:** Como donante, quiero saber qué datos se guardan y para qué, para confiar en la entidad.

#### Criterios de aceptación

1. THE Aplicación SHALL enlazar el aviso legal y la política de privacidad en todas las páginas.
2. THE Aplicación SHALL mostrar información básica sobre el tratamiento de datos en los formularios de alta de donantes.
3. THE Aplicación SHALL incluir una casilla de consentimiento sin marcar que el usuario debe activar para aceptar el tratamiento de datos.
4. THE Aplicación SHALL solicitar únicamente los datos necesarios para emitir el certificado.
5. THE Aplicación SHALL usar exclusivamente datos ficticios en la demo, sin NIF ni datos personales reales.

## Requisitos no funcionales

- La Aplicación SHALL funcionar en los navegadores modernos más usados sin instalar software adicional.
- La Aplicación SHALL no contener contraseñas, claves API ni secretos en el código fuente.
- Los textos legales generados son orientativos y deben revisarse antes de su uso real.
