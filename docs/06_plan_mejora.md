# Plan de mejora

## Objetivo del plan

**Objetivo:**
Mejorar la calidad, estabilidad y claridad del proyecto Verificador de participación comunitaria mediante corrección de bugs, validaciones más confiables y documentación técnica completa.

## Acciones de mejora

| ID | Mejora propuesta | Relación con bug o necesidad | Prioridad | Responsable | Criterio de aceptación | Evidencia esperada |
|---|---|---|---|---|---|---|
| PM-001 | Fortalecer validación de teléfono | BUG-001 | Alta | Sara Nikol Salgado Villada | Rechaza teléfonos que no tengan 10 dígitos | Captura validación teléfono |
| PM-002 | Corregir reglas de clasificación | BUG-003 y BUG-004 | Alta | Sara Nikol Salgado Villada | Tests de clasificación pasan | Captura tests.html |
| PM-003 | Mejorar indicadores | BUG-006 | Alta | Sara Nikol Salgado Villada | Contadores reflejan estados reales | Captura indicadores |
| PM-004 | Documentar bugs y correcciones | Necesidad de QA | Media | Sara Nikol Salgado Villada | Documentos completos | Archivos docs completos |
| PM-005 | Agregar almacenamiento local en próxima versión | Mejora futura | Baja | Sara Nikol Salgado Villada | Registros persisten al recargar | Nueva versión |

## Mejoras sugeridas por pares

| Compañero/equipo que sugirió | Recomendación recibida | ¿Se aplicó? | Justificación |
|---|---|---|---|
| Sara Nikol Salgado Villada | Revisar validación de teléfono y edad | Sí | Se corrigieron condiciones de validación |
| Sara Nikol Salgado Villada | Ejecutar `tests.html` después de corregir | Sí | Se usó como prueba de regresión |
| Sara Nikol Salgado Villada | Documentar bugs con prioridad | Sí | Se completó registro priorizado |

## Reflexión final

**Respuesta:**
El error más importante encontrado fue la clasificación incorrecta de participantes, porque afectaba directamente el propósito del sistema. Aprendí que depurar de forma sistemática significa reproducir el error, leer la consola, revisar la lógica, corregir una parte y volver a probar. La retroalimentación de pares ayudó a mirar el proyecto con más cuidado y a priorizar errores que afectan más al usuario. En una próxima entrega probaría primero los casos límite, como asistencia 80, edad 12, edad 80 y teléfonos inválidos, porque esos detalles suelen generar errores lógicos difíciles de notar.
