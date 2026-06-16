# Correcciones aplicadas

| ID bug relacionado | Archivo modificado | Descripción de la corrección | Fragmento o explicación técnica | Prueba realizada | Resultado |
|---|---|---|---|---|---|
| BUG-001 | proyecto_a_revisar/js/app.js | Se corrigió validación de teléfono | Se usó expresión regular `/^\d{10}$/` | Teléfono `123` | Muestra error |
| BUG-002 | proyecto_a_revisar/js/app.js | Se corrigió validación de edad | Se cambió a `edad < 12 || edad > 80` | Edad 10 y 81 | Muestra error |
| BUG-003 | proyecto_a_revisar/js/app.js | Se ajustó límite de certificado | Se usó `asistencia >= 80` | Asistencia 80 y 3 actividades | Estado Certificado |
| BUG-004 | proyecto_a_revisar/js/app.js | Se corrigió seguimiento | Se usó `asistencia >= 60 && actividades >= 2` | Asistencia 90 y 1 actividad | Requiere refuerzo |
| BUG-005 | proyecto_a_revisar/js/app.js | Se corrigió switch de cupos | Se retornó directamente por caso | Taller huerta | Cupo 20 |
| BUG-006 | proyecto_a_revisar/js/app.js | Se corrigió filtro de certificados | Se cambió `=` por `===` | Registrar varios estados | Indicadores correctos |
| BUG-007 | proyecto_a_revisar/js/app.js | Se agregó `preventDefault()` | Evita recarga del formulario | Enviar registro válido | Permanece en la página |
| BUG-008 | proyecto_a_revisar/js/app.js | Se convirtieron datos numéricos | `Number()` en edad, asistencia y actividades | Pruebas automatizadas | Pasa tests |

## Resumen técnico

**Respuesta:**
Después de aplicar las correcciones, el sistema valida mejor los datos del formulario, clasifica correctamente a los participantes, calcula cupos sugeridos según el taller y actualiza los indicadores sin alterar los estados. También se corrigió el envío del formulario para evitar recargas y se expusieron funciones necesarias para ejecutar pruebas automatizadas en `tests.html`.

## Riesgos que quedaron pendientes

**Respuesta:**
Quedan como mejora futura agregar almacenamiento local, opción de eliminar registros individuales y mensajes más detallados para cada taller. No son errores críticos, pero mejorarían la experiencia del usuario.
