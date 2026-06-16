# Matriz de pruebas de regresión

| ID prueba | Caso | Datos de entrada | Resultado esperado | Resultado obtenido | Estado | Evidencia |
|---|---|---|---|---|---|---|
| PR-001 | Carga inicial | Abrir `index.html` | La página carga sin errores críticos en consola | Carga correctamente | Aprobada | captura_01_inicio.png |
| PR-002 | Nombre inválido | Nombre: `Al` | El sistema muestra error de nombre | Muestra error | Aprobada | captura_nombre.png |
| PR-003 | Teléfono inválido | Teléfono: `123` | El sistema muestra error de teléfono | Muestra error | Aprobada | captura_telefono.png |
| PR-004 | Edad menor | Edad: `10` | El sistema muestra error de edad | Muestra error | Aprobada | captura_edad_menor.png |
| PR-005 | Edad mayor | Edad: `81` | El sistema muestra error de edad | Muestra error | Aprobada | captura_edad_mayor.png |
| PR-006 | Asistencia inválida | Asistencia: `120` | El sistema muestra error de asistencia | Muestra error | Aprobada | captura_asistencia.png |
| PR-007 | Registro válido certificado | Asistencia 80, actividades 3 | Estado `Certificado` | Estado Certificado | Aprobada | captura_certificado.png |
| PR-008 | Registro válido seguimiento | Asistencia 60, actividades 2 | Estado `En seguimiento` | Estado En seguimiento | Aprobada | captura_seguimiento.png |
| PR-009 | Registro que requiere refuerzo | Asistencia 40, actividades 1 | Estado `Requiere refuerzo` | Estado Requiere refuerzo | Aprobada | captura_refuerzo.png |
| PR-010 | Pruebas automatizadas | Abrir `tests.html` | Mejoran o aprueban las pruebas | Tests aprobados | Aprobada | captura_tests.png |

## Resultado general

- Total pruebas ejecutadas: 10
- Total aprobadas: 10
- Total fallidas: 0
- Observaciones: Después de aplicar las correcciones, las validaciones, clasificación, cupos sugeridos e indicadores funcionan correctamente.
