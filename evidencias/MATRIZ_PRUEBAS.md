# Matriz de pruebas manuales

Completa esta tabla con tus resultados reales.

| ID | Caso de prueba | Datos usados | Resultado esperado | Resultado obtenido | ¿Pasó? | Evidencia |
|---|---|---|---|---|---|---|
| P01 | Enviar formulario vacío | Sin datos | Debe mostrar errores en campos obligatorios | Aparecieron mensajes de error debajo de cada campo obligatorio: nombre, documento, edad, celular, correo, municipio, taller, modalidad, horario y términos | Sí | Captura-P01-formulario-vacio.png |
| P02 | Nombre inválido | `Ana 123` | Debe rechazar números en el nombre | El sistema mostró el mensaje "El nombre no debe contener números" debajo del campo nombre | Sí | Captura-P02-nombre-invalido.png |
| P03 | Documento inválido | `12A` | Debe rechazar letras | El sistema mostró el mensaje "El documento solo debe contener números" | Sí | Captura-P03-documento-invalido.png |
| P04 | Edad menor a 13 | `10` | Debe rechazar por edad mínima | El sistema mostró el mensaje "La edad mínima permitida es 13 años" | Sí | Captura-P04-edad-invalida.png |
| P05 | Celular con letras | `300abc` | Debe rechazar letras | El sistema mostró el mensaje "El celular no debe contener letras, espacios ni símbolos" | Sí | Captura-P05-celular-letras.png |
| P06 | Celular corto | `300123` | Debe pedir 10 dígitos | El sistema mostró el mensaje "El celular debe tener exactamente 10 dígitos" | Sí | Captura-P06-celular-corto.png |
| P07 | Correo inválido | `correo.com` | Debe pedir formato válido | El sistema mostró el mensaje "El correo debe tener un formato válido. Ejemplo: nombre@dominio.com" | Sí | Captura-P07-correo-invalido.png |
| P08 | Municipio corto | `A` | Debe pedir mínimo 3 caracteres | El sistema mostró el mensaje "El municipio o vereda debe tener mínimo 3 caracteres" | Sí | Captura-P08-municipio-corto.png |
| P09 | Registro correcto | `Ana María Pérez Gómez`, doc `1023456789`, edad `16`, cel `3001234567`, correo `ana.perez@example.com`, municipio `El Progreso` | Debe guardar en tabla | El registro se guardó correctamente y apareció en la tabla con todos los datos visibles | Sí | Captura-P09-registro-valido.png |
| P10 | Registro duplicado | Mismo documento `1023456789` ya guardado | Debe rechazar duplicado | El sistema mostró el mensaje "Ya existe un registro con este documento" y no guardó el registro | Sí | Captura-P10-duplicado.png |
| P11 | Exportar JSON | Clic en exportar JSON con registros guardados | Debe descargar archivo JSON | Se descargó el archivo `registros.json` con los datos estructurados correctamente | Sí | Captura-P11-exportar-json.png |
| P12 | Exportar CSV | Clic en exportar CSV con registros guardados | Debe descargar archivo CSV | Se descargó el archivo `registros.csv` con encabezados y datos separados por comas | Sí | Captura-P12-exportar-csv.png |

## Conclusión de pruebas

Escribe qué pruebas fallaron, qué corregiste y qué aprendiste.

Respuesta: Las 12 pruebas ejecutadas pasaron correctamente. Ninguna validación falló durante las pruebas. El sistema rechazó todos los datos inválidos con mensajes claros y específicos debajo de cada campo, y guardó correctamente el único registro con datos válidos. La detección de duplicados funcionó al intentar registrar el mismo documento por segunda vez. Las exportaciones en JSON y CSV generaron archivos descargables con la información correctamente estructurada. Lo más importante que aprendí fue que cada tipo de dato necesita su propia regla de validación: no es lo mismo validar un correo que un celular o un nombre. También comprendí que los mensajes de error deben decirle al usuario exactamente qué está mal y cómo corregirlo, no solo indicar que hubo un error.
