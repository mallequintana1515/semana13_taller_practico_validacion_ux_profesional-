# Informe final de entrega

## 1. Descripción del proyecto

Explica brevemente qué hace el proyecto.

Respuesta: El proyecto es una aplicación web llamada **Registro inteligente de talleres comunitarios**. Permite registrar participantes en talleres comunitarios mediante un formulario con validación en tiempo real. Antes de guardar cada registro, el sistema verifica que todos los campos obligatorios estén correctamente diligenciados, que no existan duplicados por documento, correo o celular, y que los datos tengan el formato esperado. Los registros se almacenan en `localStorage` del navegador y pueden filtrarse, exportarse en JSON o CSV, y eliminarse. La aplicación también incluye modo oscuro, barra de progreso del formulario, resumen en vivo y estadísticas básicas.

## 2. Cambios realizados

Describe mínimo tres cambios realizados en el código.

| Cambio | Archivo modificado | Explicación técnica |
|---|---|---|
| Implementación de modo oscuro con variables CSS | `css/styles.css` | Se agregaron variables CSS bajo el selector `html[data-theme="dark"]` para cambiar colores de fondo, texto, bordes y superficies. Todos los componentes (paneles, formulario, tabla, botones, estadísticas) usan `var(--surface)` y `var(--text)` para adaptarse dinámicamente al tema activo. |
| Creación del archivo de gestión de tema | `js/theme.js` (archivo nuevo) | Se creó un módulo JavaScript que detecta la preferencia del sistema operativo (`prefers-color-scheme`), guarda la elección del usuario en `localStorage` bajo la clave `tema`, aplica el atributo `data-theme` al elemento `html` y actualiza el ícono del botón al cambiar entre temas. |
| Agregar botón de cambio de tema en el topbar | `index.html` | Se añadió un botón con `id="themeToggle"` en la barra de navegación superior con atributo `aria-label` para accesibilidad. El botón muestra el ícono 🌙 en modo claro y ☀️ en modo oscuro. |
| Mejora de estilos para campos de formulario en modo oscuro | `css/styles.css` | Los inputs, selects y textareas tenían fondo blanco fijo. Se agregaron reglas específicas para `html[data-theme="dark"]` que asignan `background: var(--surface)` y `color: var(--text)` para que los campos sean legibles en tema oscuro. |
| Actualización de botones secundarios para modo oscuro | `css/styles.css` | Los botones con clase `.button--secondary` usaban fondo claro que no contrastaba en modo oscuro. Se añadieron reglas para invertir el esquema de color cuando el tema oscuro está activo. |
| Mejora del fondo gradiente en modo oscuro | `css/styles.css` | El gradiente del body usaba tonos azules claros. Se reemplazó por un degradado de azul marino y púrpura oscuro (`#0f1419` a `#1a1040`) para dar profundidad visual en modo oscuro. |

## 3. Validaciones revisadas o mejoradas

Explica qué validaciones probaste o modificaste.

Respuesta: Se revisaron y probaron todas las validaciones del archivo `js/validators.js`. Las validaciones funcionales confirmadas son: (1) Nombre completo: rechaza campos vacíos, nombres con menos de 6 caracteres, nombres con números y nombres con menos de 2 palabras. (2) Documento: solo acepta números entre 6 y 12 dígitos. (3) Edad: solo acepta enteros entre 13 y 80 años. (4) Celular: exige exactamente 10 dígitos que inicien por 3, rechaza letras y símbolos. (5) Correo: valida formato con @ y dominio mediante expresión regular. (6) Municipio: mínimo 3 caracteres, no puede ser solo números. (7) Duplicados: compara documento, correo y celular contra registros existentes en localStorage y rechaza si ya existe alguno igual.

## 4. Mejoras de UX

Explica qué elemento visual, mensaje o interacción mejoraste.

Respuesta: La mejora principal de UX fue la implementación del modo oscuro. Esto permite que los usuarios que trabajan en ambientes con poca luz o que prefieren interfaces oscuras puedan usar la aplicación sin fatiga visual. El sistema detecta automáticamente la preferencia del sistema operativo y recuerda la elección del usuario entre sesiones usando localStorage. Adicionalmente, se verificó que todos los mensajes de error sean específicos por campo, indicando exactamente qué está mal y cómo corregirlo. La barra de progreso del formulario también mejora la UX al mostrar visualmente cuántos campos han sido completados.

## 5. Pruebas realizadas

Resume las pruebas más importantes.

Respuesta: Se realizaron las siguientes pruebas manuales sobre el formulario:

| Prueba | Dato ingresado | Resultado observado |
|---|---|---|
| Formulario vacío | Clic en validar sin escribir | Aparecieron mensajes de error debajo de cada campo obligatorio |
| Edad inválida | 10 | El sistema rechazó con el mensaje "La edad mínima permitida es 13 años" |
| Celular inválido | 300abc | El sistema rechazó con el mensaje "El celular no debe contener letras, espacios ni símbolos" |
| Correo inválido | prueba.com | El sistema rechazó con el mensaje "El correo debe tener un formato válido" |
| Registro válido | Datos del ejemplo válido | El registro se guardó correctamente y apareció en la tabla |
| Registro duplicado | Mismo documento ya guardado | El sistema rechazó con el mensaje "Ya existe un registro con este documento" |
| Modo oscuro | Clic en botón de tema | La interfaz cambió a modo oscuro correctamente y se mantuvo al recargar |

## 6. Evidencias anexas

Lista las capturas entregadas.

1. Captura del formulario con errores de validación visibles.
2. Captura del registro exitoso guardado en la tabla.
3. Captura del mensaje de rechazo por duplicado.
4. Captura del formulario en modo oscuro.
5. Captura de la tabla de registros con estadísticas.

## 7. Reflexión final

¿Qué harías para convertir este proyecto en una aplicación profesional con backend y base de datos?

Respuesta: Para convertir este proyecto en una aplicación profesional se necesitarían los siguientes pasos: (1) Crear un servidor backend con Node.js, Python o Java que reciba los datos del formulario mediante una API REST. (2) Repetir todas las validaciones en el servidor, ya que las del navegador pueden ser saltadas por usuarios malintencionados. (3) Conectar el backend a una base de datos real como PostgreSQL o MySQL para guardar los registros de forma permanente y segura, en lugar de localStorage. (4) Implementar autenticación para que solo usuarios autorizados puedan ver o exportar los registros. (5) Usar HTTPS para cifrar los datos en tránsito. (6) Agregar pruebas automatizadas que verifiquen las validaciones sin necesidad de hacerlo manualmente cada vez. (7) Implementar un sistema de logs para registrar errores y auditar cambios en los datos.
