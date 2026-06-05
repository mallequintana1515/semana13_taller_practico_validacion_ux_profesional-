# Bitácora de aprendizaje

Completa esta bitácora mientras trabajas.

## Datos generales

- Nombre: mallerli quintana
- Fecha: 5 de junio de 2026
- Actividad: Semana 13 — Taller práctico de validación de formularios, integridad de datos y UX
- Integrantes, si aplica: mallerli quintana, doralba, yesica velez

## 1. Exploración inicial — Momento 1: Reconocimiento

### 1. ¿Cuál es el propósito del formulario?

Respuesta: El formulario permite registrar participantes en talleres comunitarios. Antes de guardar cada registro, valida que los datos sean correctos, completos y no duplicados. También permite filtrar, exportar y eliminar registros. Es una práctica que integra tres conceptos: validación de formularios, integridad de datos y experiencia de usuario (UX). Los datos se guardan en localStorage del navegador y pueden exportarse en JSON o CSV.

### 2. ¿Qué campos son obligatorios?

Respuesta: Los campos marcados con * en el formulario son obligatorios:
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

### 3. ¿Qué archivo contiene las reglas de validación?

Respuesta: El archivo `js/validators.js` contiene todas las reglas de validación. Incluye funciones para validar cada campo individualmente (nombre, documento, edad, celular, correo, municipio, selecciones, observaciones, checkbox) y una función principal `validateForm` que las reúne todas. También incluye `validateDuplicates` para detectar registros repetidos por documento, correo o celular.

### 4. ¿Qué archivo controla los estilos visuales?

Respuesta: El archivo `css/styles.css` controla todos los estilos visuales: colores, tamaños, distribución, estados válido/inválido, diseño responsive y modo oscuro mediante variables CSS.

### 5. ¿Dónde se guardan los registros?

Respuesta: Los registros se guardan en el `localStorage` del navegador, usando la clave `"semana13_registros_talleres"`. Los datos se convierten a formato JSON antes de guardarse. Solo existen en el navegador del estudiante, no se envían a ningún servidor ni base de datos externa. El archivo `js/storage.js` es quien gestiona esta capa de almacenamiento.

## 2. Archivos revisadoss

Marca los archivos que abriste y escribe qué función cumplen.

| Archivo | Lo revisé | Qué entendí |
|---|---|---|
| `index.html` | Sí | Define la estructura HTML del formulario, con campos para datos personales, datos del taller, y consentimiento. Contiene el botón de tema en el topbar. |
| `css/styles.css` | Sí | Controla todos los estilos visuales, colores, tamaños, distribución y estados (válido/inválido). Ahora incluye variables CSS para modo oscuro. |
| `js/data.js` | Sí | Guarda datos de opciones base: talleres, horarios, municipios y mensajes. Es una fuente centralizada de datos estáticos. |
| `js/validators.js` | Sí | Contiene las reglas de validación para cada campo: nombre, documento, edad, celular, correo, municipio, etc. |
| `js/storage.js` | Sí | Maneja la persistencia de datos usando localStorage: guarda, lee, elimina y exporta registros en JSON y CSV. |
| `js/ui.js` | Sí | Actualiza la interfaz visual: muestra errores, tabla de registros, estadísticas, resumen en vivo y notificaciones. |
| `js/app.js` | Sí | Coordina todos los archivos: conecta eventos del formulario, valida datos, llama a storage y ui. Es el orquestador. |
| `js/theme.js` | Sí | Archivo nuevo que gestiona el cambio entre modo claro y oscuro. Detecta preferencia del sistema y guarda la elección. |

## 3. Cambios realizados

| Cambio | Archivo | Por qué lo hice | Cómo lo probé |
|---|---|---|---|
| **Cambio 1:** Crear botón de tema en el topbar | `index.html` (línea 33-37) | Mejorar UX permitiendo que el usuario elija entre modo claro u oscuro según sus preferencias. Es accesible con atributo aria-label. | Verifiqué que el botón aparece en el topbar, tiene el ícono correcto (🌙), y está bien alineado con los otros elementos. |
| **Cambio 2:** Crear archivo de gestión de tema | `js/theme.js` (archivo nuevo) | Implementar la lógica para: (1) Detectar preferencia del sistema operativo, (2) Guardar la elección del usuario en localStorage, (3) Cambiar tema al hacer clic, (4) Aplicar tema al cargar página. | Probé haciendo clic repetidas veces. La página cambió de color. Recargué y el tema se mantuvo. La consola no mostró errores. |
| **Cambio 3:** Agregar estilos CSS para modo oscuro | `css/styles.css` (líneas 21-25) | Las variables CSS con prefijo `--` ahora tienen valores adicionales cuando `data-theme="dark"`. Esto incluye: fondo oscuro (#0f1419), texto claro (#e8ecf1), bordes oscuros. | Cambié a modo oscuro y verifiqué que: formulario es legible, botones son claros, tarjetas tienen buen contraste, campos de texto no desaparecen. |
| **Cambio 4:** Mejorar estilos del topbar en modo oscuro | `css/styles.css` (líneas 75-77) | El topbar necesitaba estilos específicos para que fuera visible en modo oscuro: fondo más oscuro y sombra ajustada. | En modo oscuro, el topbar es visible y el botón de tema contrasta bien. Las transiciones de color son suaves. |
| **Cambio 5:** Estilos para campos de formulario en modo oscuro | `css/styles.css` (líneas 443-453) | Los inputs, selects y textareas necesitaban fondo oscuro en modo dark para ser legibles. | Escribí en los campos en modo oscuro. El texto es visible, el placeholder es legible en color muted. |
| **Cambio 6:** Actualizar botones secundarios para modo oscuro | `css/styles.css` (líneas 487-490) | Los botones secundarios con fondo claro no eran visibles en modo oscuro. | Los botones secondary ahora tienen fondo oscuro en modo dark. El texto contrasta correctamente. |
| **Cambio 7:** Cargar script de tema primero | `index.html` (línea 539) | El archivo theme.js debe cargarse ANTES que los demás scripts para evitar parpadeo. Así detecta el tema antes de renderizar. | Recargué varias veces. No hay parpadeo. El tema se aplica instantáneamente. |
| **Cambio 8:** Mejorar fondo gradiente en modo oscuro | `css/styles.css` (body) | El gradiente original (azul) no se veía bien en modo oscuro. Agregué un degradado de azul marino y púrpura oscuro. | Cambié a modo oscuro y el fondo es bonito, elegante y no es plano. La página se ve profesional. |
| **Cambio 9:** Hacer paneles visibles en modo oscuro | `css/styles.css` (hero__content, panel, cards) | Todos los paneles tenían fondo blanco hardcodeado. Ahora usan `var(--surface)` en modo oscuro. | Escribí en el formulario en modo oscuro. Las tarjetas, paneles y campos de formulario son completamente visibles y legibles. |
| **Cambio 10:** Estilizar tablas en modo oscuro | `css/styles.css` (table, th, td) | La tabla tenía fondo blanco. En modo oscuro no se veía. Ahora el fondo es `var(--surface)`. | Agregué registros en modo oscuro. La tabla es completamente legible con filas diferenciadas y bordes claros. |
| **Cambio 11:** Mejorar estadísticas en modo oscuro | `css/styles.css` (.stat-card) | Las tarjetas de estadísticas tenían fondo muy claro (#fbfdff) que no contrastaba en modo oscuro. | En modo oscuro, cada estadística se ve clara con números grandes en azul. El contraste es perfecto. |
| **Cambio 12:** Actualizar badges y números en modo oscuro | `css/styles.css` (.badge, .concept-card__number) | Los badges usaban azul claro que no se veía. Ahora son azul brillante con texto blanco. | Probé la página completa en modo oscuro. Todos los elementos numerados y destacados brillan. |


## 4. Errores encontrados

| Error | Posible causa | Solución aplicada |
|---|---|---|
| Inicialmente no había enlace a theme.js en HTML | Olvidé cargar el script en index.html | Agregué `<script src="js/theme.js" defer></script>` antes que los otros scripts |
| Campos de formulario desaparecían en modo oscuro | El CSS de inputs usaba fondo blanco hardcodeado sin considerar tema | Agregué selectores `html[data-theme="dark"] input` con background: var(--surface) |
| El botón de tema no se veía al cambiar | Los estilos CSS del botón no actualizaban dinámicamente | Agregué transiciones suaves con `transition: all 0.3s ease` |
| **NUEVA:** Contenido invisible en modo oscuro (Cambio 8-12) | Muchos elementos tenían colores hardcodeados (blanco, azul claro) que no funcionaban en tema oscuro | Actualicé todos los elementos: paneles, tarjetas, tablas, badges, estadísticas con variables CSS dinámicas |
| **NUEVA:** Fondo plano y poco profesional en modo oscuro | El gradiente original (azul claro) no era adecuado para tema oscuro | Creé un gradiente elegante con azul marino y púrpura oscuro que da profundidad |

## 5. Reflexión final

### ¿Qué aprendiste sobre validación de formularios?

Respuesta: Aprendí que la validación no es solo verificar que los datos no estén vacíos. Implica reglas específicas para cada tipo de dato: el nombre debe tener 2+ palabras, el celular exactamente 10 dígitos, el documento entre 6-12, etc. También aprendí que los mensajes de error deben ser claros y específicos (no solo "Error") para que el usuario sepa cómo corregir. La validación se ejecuta en JavaScript ANTES de guardar, lo que protege la integridad de la base de datos.

### ¿Qué aprendiste sobre integridad de datos?

Respuesta: La integridad de datos no solo significa "información completa". Significa datos correctos, coherentes y útiles. Por ejemplo, en este proyecto se evita guardar registros duplicados revisando documento, correo y celular. También se normaliza la información (espacios extras, mayúsculas) para que sea consistente. Sin validación y verificación de duplicados, la base de datos tendría información basura que no sería confiable para tomar decisiones.

### ¿Qué aprendiste sobre experiencia de usuario UX?

Respuesta: La UX es mucho más que colores bonitos. Se trata de cómo el usuario interactúa con el sistema. En esta práctica descubrí que necesito: (1) Mostrar errores debajo de cada campo, no genéricos, (2) Dar retroalimentación visual (campos verdes si son válidos, rojos si son inválidos), (3) Una barra de progreso para que el usuario sepa cuánto falta, (4) Un resumen en vivo, (5) **Modo oscuro** para que los ojos no sufran si usan la aplicación de noche. Cada detalle mejora cómo se siente usar la aplicación.
