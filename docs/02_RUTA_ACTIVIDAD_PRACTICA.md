# Ruta de la actividad práctica

## Momento 1: reconocimiento

Abre el proyecto y responde en tu cuaderno o bitácora:

1. ¿Cuál es el propósito del formulario?

   **Respuesta:** El formulario permite registrar participantes en talleres comunitarios. Antes de guardar cada registro, valida que los datos sean correctos, completos y no duplicados. También permite filtrar, exportar y eliminar registros. Es una práctica que integra tres conceptos: validación de formularios, integridad de datos y experiencia de usuario (UX). Los datos se guardan en `localStorage` del navegador y pueden exportarse en JSON o CSV.

2. ¿Qué campos son obligatorios?

   **Respuesta:** Los campos marcados con `*` en el formulario son obligatorios:
   - Nombre completo (mínimo 2 palabras, sin números, mínimo 6 caracteres)
   - Documento (entre 6 y 12 dígitos, solo números)
   - Edad (entre 13 y 80 años)
   - Celular (exactamente 10 dígitos, debe iniciar por 3)
   - Correo electrónico (formato válido: nombre@dominio.com)
   - Municipio o vereda (mínimo 3 caracteres, no puede ser solo números)
   - Taller de interés (selección obligatoria)
   - Modalidad (presencial, virtual o mixta)
   - Horario preferido (selección obligatoria)
   - Aceptación de condiciones académicas (checkbox)

   El único campo opcional es Observaciones.

3. ¿Qué archivo contiene las reglas de validación?

   **Respuesta:** El archivo `js/validators.js` contiene todas las reglas de validación. Incluye funciones para validar cada campo individualmente (nombre, documento, edad, celular, correo, municipio, selecciones, observaciones, checkbox) y una función principal `validateForm` que las reúne todas. También incluye `validateDuplicates` para detectar registros repetidos por documento, correo o celular.

4. ¿Qué archivo controla los estilos visuales?

   **Respuesta:** El archivo `css/styles.css` controla todos los estilos visuales: colores, tamaños, distribución, estados válido/inválido, diseño responsive y modo oscuro mediante variables CSS.

5. ¿Dónde se guardan los registros?

   **Respuesta:** Los registros se guardan en el `localStorage` del navegador, usando la clave `"semana13_registros_talleres"`. Los datos se convierten a formato JSON antes de guardarse. Solo existen en el navegador del estudiante, no se envían a ningún servidor ni base de datos externa. El archivo `js/storage.js` es quien gestiona esta capa de almacenamiento.

## Momento 2: pruebas iniciales

Ejecuta el formulario sin modificar código y prueba:

| Prueba | Dato de entrada | Resultado esperado |
|---|---|---|
| Formulario vacío | Clic en validar sin escribir | Deben aparecer errores. |
| Edad inválida | 10 | Debe rechazar por edad mínima. |
| Celular inválido | 300abc | Debe rechazar letras. |
| Correo inválido | prueba.com | Debe pedir formato válido. |
| Registro válido | Datos correctos | Debe guardar en tabla. |
| Registro duplicado | Mismo documento/correo/celular | Debe rechazar duplicado. |

## Momento 3: intervención del código

Realiza mínimo tres cambios:

### Cambio obligatorio 1: validación

Modifica `js/validators.js`.

Ejemplos:

- Hacer más claro el mensaje de error del documento.
- Impedir símbolos en municipio.
- Cambiar la edad máxima.
- Exigir que el nombre tenga al menos dos palabras.

### Cambio obligatorio 2: UX visual

Modifica `css/styles.css`.

Ejemplos:

- Mejorar contraste de errores.
- Ajustar tamaño de botones.
- Cambiar estilos de `.is-valid` o `.is-invalid`.
- Mejorar diseño en celular.

### Cambio obligatorio 3: datos o estructura

Modifica `index.html` o `js/data.js`.

Ejemplos:

- Agregar una opción de taller.
- Agregar una sugerencia de municipio.
- Mejorar un texto de ayuda.
- Agregar una sección informativa.

## Momento 4: pruebas después de modificar

Después de modificar, repite pruebas y completa `evidencias/MATRIZ_PRUEBAS.md`.

## Momento 5: entrega

Entrega:

- Proyecto modificado en ZIP.
- Capturas en la carpeta `capturas/`.
- Matriz de pruebas diligenciada.
- Bitácora diligenciada.
- Informe final.
