# Skill: validar NIF (DNI, NIE y CIF)

## Cuándo usarla
Siempre que la aplicación reciba un NIF, ya sea de la entidad (ficha) o de un donante (alta).

## Qué debe hacer
1. Normalizar el valor: quitar espacios y pasar a mayúsculas.
2. Identificar el formato:
   - **DNI**: 8 dígitos y una letra (`12345678Z`).
   - **NIE**: una letra X, Y o Z, 7 dígitos y una letra (`X1234567L`).
   - **CIF**: una letra inicial de la lista permitida, 7 dígitos y un carácter de control (`B12345674`).
3. Para DNI y NIE, comprobar la letra de control:
   - En el NIE, sustituir X por 0, Y por 1 y Z por 2 antes de calcular.
   - Calcular el resto de dividir el número entre 23.
   - Buscar la letra en la posición de ese resto en la cadena `TRWAGMYFPDXBNJZSQVHLCKE`.
   - La letra debe coincidir con la del NIF.
4. Para CIF, comprobar solo el formato. La letra inicial debe estar en `ABCDEFGHJNPQRSUVW` y el carácter de control puede ser un dígito o una letra de `A` a `J`.
5. Si no es válido, devolver un mensaje comprensible en español, por ejemplo: "El NIF no tiene un formato válido."

## Ejemplos ficticios
| Valor | Resultado | Motivo |
|---|---|---|
| `12345678Z` | Válido | 12345678 mod 23 = 14, letra Z |
| `00000001R` | Válido | 1 mod 23 = 1, letra R |
| `X1234567L` | Válido | NIE, X pasa a 0 |
| `B12345674` | Válido | CIF con formato correcto |
| `12345678A` | No válido | La letra de control es Z, no A |
| `Z1234567` | No válido | Falta la letra final |

## Limitaciones
- El CIF no se valida con el dígito de control, solo el formato. Debe indicarse en el README.
- Esta skill no comprueba que el NIF exista ni pertenezca a una persona real.

## Criterios de revisión
- [ ] Acepta DNI, NIE y CIF válidos.
- [ ] Rechaza una letra de control incorrecta.
- [ ] No acepta valores vacíos ni con caracteres no permitidos.
- [ ] El mensaje de error está en español y junto al campo.
