# Investigación guiada

Responde con tus propias palabras. Puedes consultar documentación, videos o tutoriales confiables.

## Preguntas técnicas

1. ¿Qué diferencia hay entre validación del lado del cliente y validación del lado del servidor?

   **Respuesta:** La validación del lado del cliente ocurre en el navegador, usando HTML y JavaScript, antes de enviar los datos. Es rápida y mejora la UX porque el usuario recibe errores inmediatamente sin esperar respuesta del servidor. La validación del lado del servidor ocurre en el backend, después de recibir los datos. Es obligatoria en sistemas reales porque el usuario puede desactivar JavaScript o manipular el navegador para saltarse las validaciones del cliente. Un sistema seguro debe tener ambas.

2. ¿Por qué no es suficiente validar solo con HTML?

   **Respuesta:** Las validaciones HTML (como `required`, `min`, `max`, `type`) pueden desactivarse fácilmente. Un usuario puede abrir las herramientas del navegador, eliminar el atributo `required` de un campo y enviar el formulario vacío. Además, HTML no puede verificar duplicados, aplicar reglas complejas como exigir dos palabras en el nombre, ni normalizar datos. Por eso se necesita JavaScript en el cliente y validación adicional en el servidor.

3. ¿Para qué sirve `localStorage`?

   **Respuesta:** `localStorage` es una API del navegador que permite guardar datos en formato clave-valor de forma persistente. Los datos se mantienen aunque se cierre el navegador o se recargue la página, a diferencia de `sessionStorage` que se borra al cerrar la pestaña. En este proyecto se usa para guardar los registros de participantes directamente en el computador del estudiante, sin necesidad de un servidor o base de datos.

4. ¿Qué riesgos tiene guardar información sensible en `localStorage`?

   **Respuesta:** `localStorage` no está cifrado y cualquier código JavaScript que se ejecute en la misma página puede acceder a él. Sus principales riesgos son: (1) ataques XSS (Cross-Site Scripting) donde un script malicioso roba los datos, (2) acceso físico al computador, ya que cualquier persona puede abrir las herramientas del navegador y ver los datos, (3) no tiene fecha de expiración automática, los datos permanecen indefinidamente. Por esto no se debe guardar contraseñas, tokens de sesión ni datos personales sensibles en `localStorage`.

5. ¿Qué es una expresión regular?

   **Respuesta:** Una expresión regular (regex) es un patrón de texto que permite buscar, validar o extraer cadenas de caracteres que cumplan una estructura específica. Por ejemplo, el patrón `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` verifica que un correo tenga formato válido con `@` y dominio. En `js/validators.js` se usan expresiones regulares para validar que el celular inicie por 3, que el nombre no tenga números y que el correo tenga formato correcto.

6. ¿Qué significa UX?

   **Respuesta:** UX significa User Experience o Experiencia de Usuario. Se refiere a cómo se siente una persona al interactuar con un sistema, aplicación o formulario. Una buena UX hace que el sistema sea fácil de entender, eficiente de usar y que guíe al usuario cuando comete errores. En formularios, la UX se mejora con mensajes de error claros debajo de cada campo, indicadores de progreso, textos de ayuda, retroalimentación visual (campos en verde o rojo) y diseño legible en cualquier dispositivo.

7. ¿Qué es accesibilidad web?

   **Respuesta:** La accesibilidad web es el conjunto de prácticas que permiten que personas con discapacidades visuales, auditivas, motoras o cognitivas puedan usar sitios y aplicaciones web. Se implementa usando etiquetas semánticas correctas (`label`, `fieldset`, `legend`), atributos como `aria-label`, `aria-describedby` y `aria-live` para lectores de pantalla, contraste de colores suficiente, navegación por teclado y textos alternativos en imágenes. En este proyecto se usa `aria-live="polite"` en los mensajes de error para que los lectores de pantalla los anuncien automáticamente.

8. ¿Por qué los mensajes de error deben ser claros?

   **Respuesta:** Un mensaje de error vago como "Error" o "Dato inválido" no le dice al usuario qué falló ni cómo corregirlo, lo que genera frustración y abandono del formulario. Un mensaje claro como "El celular debe tener exactamente 10 dígitos y no debe contener letras" permite que el usuario entienda exactamente qué está mal y cómo solucionarlo. Los mensajes claros reducen errores repetidos, mejoran la UX y hacen el sistema más inclusivo para personas con menos experiencia tecnológica.

9. ¿Qué es una prueba manual de software?

   **Respuesta:** Una prueba manual de software es cuando una persona ejecuta un sistema ingresando datos específicos para verificar que se comporta como se espera. No usa herramientas automáticas. El tester define casos de prueba (dato de entrada + resultado esperado), los ejecuta uno a uno y registra si el resultado fue el esperado o si encontró un fallo. En esta actividad se prueban casos como formulario vacío, edad inválida, celular con letras y registro duplicado, anotando el resultado observado en la matriz de pruebas.

10. ¿Qué significa depurar código?

    **Respuesta:** Depurar código (debugging) es el proceso de encontrar y corregir errores en un programa. Consiste en identificar dónde el código no se comporta como se espera, analizar la causa del problema y aplicar una solución. Las herramientas más usadas son la consola del navegador (F12), donde se pueden ver errores, advertencias y usar `console.log()` para imprimir valores en tiempo de ejecución. En este proyecto, si una validación no funciona correctamente, se depura revisando la función correspondiente en `js/validators.js` y probando con diferentes datos de entrada.

## Mini investigación aplicada

Formulario analizado: **Formulario de registro de SENA Virtual** (https://oferta.senasofiaplus.edu.co)

| Aspecto | Observación |
|---|---|
| Campos que solicita | Número de documento, tipo de documento, nombres, apellidos, correo electrónico, teléfono, municipio, programa de formación. |
| Validaciones que parece tener | Documento obligatorio y numérico, correo con formato válido, campos obligatorios marcados con *, selección obligatoria de programa y municipio. |
| Mensajes de error que muestra | Mensajes cortos debajo de cada campo como "Este campo es obligatorio" o "Ingrese un correo válido". |
| Qué mejoraría en su UX | Agregar indicador de progreso, mostrar el error en tiempo real mientras se escribe (no solo al enviar), mejorar contraste en móviles y agregar textos de ayuda más específicos por campo. |
| Datos que quedarían mal sin validación | Sin validar documento podrían guardarse letras o números muy cortos. Sin validar correo podrían guardarse correos sin @ que nunca recibirán notificaciones. Sin detectar duplicados el mismo estudiante podría inscribirse varias veces al mismo programa. |

## Producto esperado

Entrega un texto corto de 1 a 2 páginas o una tabla comparativa con tus respuestas.
