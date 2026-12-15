# Skill: certificado individual de donación

## Cuándo usarla
Cuando la aplicación genere el certificado de una donación en dinero, en pantalla o para imprimir.

## Requisitos de contenido
El certificado debe incluir, como mínimo, lo que pide el reto con base en el artículo 24 de la Ley 49/2002:
1. Identificación de la **entidad**: denominación y NIF.
2. Identificación de la **persona donante**: nombre o razón social, NIF y domicilio fiscal.
3. Mención de que la entidad está incluida entre las **entidades beneficiarias del mecenazgo**.
4. **Fecha** y **importe** de la donación.
5. Mención del **carácter irrevocable** de la donación.
6. **Identificador único** de la donación (formato `DON-AAAA-NNNN`), para poder localizarla.

## Reglas de generación
- Si la ficha de la entidad **no** está acogida a la Ley 49/2002, no se genera ningún certificado. Se muestra un aviso explicativo.
- El NIF completo aparece en el certificado. En los listados de la aplicación se muestra parcialmente oculto.
- La forma de pago se incluye como dato informativo.
- El certificado muestra solo los datos de la donación seleccionada.
- Al imprimir, se ocultan la navegación, el pie y los botones.

## Formato de salida
- Página imprimible con un título `h1` que incluya el identificador de la donación.
- Secciones con encabezados `h2`: Entidad beneficiaria, Persona donante, Donación.
- Importes en euros con formato español (por ejemplo, 50,00 €).
- Fechas en formato DD/MM/AAAA.

## Texto de referencia
> [Entidad] está incluida entre las entidades beneficiarias del mecenazgo, conforme a la Ley 49/2002, de régimen fiscal de las entidades sin fines lucrativos y de los incentivos fiscales al mecenazgo.
>
> La donación tiene carácter irrevocable.

## Advertencias
- Los textos son orientativos. Deben revisarse con el artículo 24 de la Ley 49/2002 en el BOE antes de cualquier uso real.
- El certificado no sustituye a la verificación de la entidad ante la Agencia Tributaria.
- Ningún dato del certificado puede ser real en la demo: usar solo datos ficticios.

## Criterios de revisión
- [ ] Aparecen los seis elementos de contenido.
- [ ] Sin ficha acogida, no se genera el certificado y se muestra el aviso.
- [ ] La impresión no muestra navegación ni botones.
- [ ] Los datos de la demo son ficticios.
