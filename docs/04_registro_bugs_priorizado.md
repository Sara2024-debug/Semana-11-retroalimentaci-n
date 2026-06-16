# Registro de bugs priorizado

## Escala sugerida

**Severidad:** Crítica, Alta, Media, Baja.  
**Prioridad:** P1, P2, P3, P4.  
**Estado:** Abierto, En corrección, Corregido, Pendiente, No reproducible.

| ID | Título del bug | Tipo de error | Archivo / línea aproximada | Pasos para reproducir | Resultado esperado | Resultado obtenido | Evidencia | Severidad | Prioridad | Estado |
|---|---|---|---|---|---|---|---|---|---|---|
| BUG-001 | Validación de teléfono incorrecta | Validación | app.js / validarDatos | Ingresar teléfono `123` | Mostrar error | No validaba correctamente | captura_consola_inicial.png | Alta | P1 | Corregido |
| BUG-002 | Validación de edad imposible | Lógico | app.js / validarDatos | Ingresar edad 10 u 81 | Mostrar error | La condición usaba `&&` | captura_bug_edad.png | Alta | P1 | Corregido |
| BUG-003 | Clasificación certificado excluía asistencia 80 | Lógico | app.js / clasificarParticipante | Asistencia 80 y 3 actividades | Certificado | No certificaba límite 80 | captura_tests_fail.png | Alta | P1 | Corregido |
| BUG-004 | Seguimiento usaba OR en vez de AND | Lógico | app.js / clasificarParticipante | Asistencia 90 y 1 actividad | Requiere refuerzo | Clasificaba como seguimiento | captura_tests_fail.png | Alta | P1 | Corregido |
| BUG-005 | Switch sin break | Control de flujo | app.js / calcularCupoSugerido | Taller huerta | Cupo 20 | Caía al default | captura_bug_cupo.png | Media | P2 | Corregido |
| BUG-006 | Filtro de certificados usaba asignación | Lógico | app.js / actualizarIndicadores | Registrar varios participantes | Contar certificados reales | Convertía estados a certificado | captura_indicadores.png | Alta | P1 | Corregido |
| BUG-007 | Formulario no detenía envío | Evento | app.js / manejarEnvio | Enviar formulario | No recargar página | Podía recargar | captura_formulario.png | Alta | P1 | Corregido |
| BUG-008 | Valores numéricos se leían como texto | Tipo de dato | app.js / leerFormulario | Registrar edad/asistencia | Comparar como números | Riesgo de resultados inconsistentes | captura_codigo.png | Media | P2 | Corregido |

## Priorización final

| Orden | ID del bug | Justificación técnica | Riesgo si no se corrige |
|---|---|---|---|
| 1 | BUG-007 | Bloquea el uso correcto del formulario | La página puede recargarse y perder datos |
| 2 | BUG-001 | Afecta datos de contacto del usuario | Se guardan teléfonos inválidos |
| 3 | BUG-003 | Afecta la clasificación principal del sistema | Participantes válidos quedan mal clasificados |
