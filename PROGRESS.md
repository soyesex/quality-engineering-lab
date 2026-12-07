# Registro de progreso — Quality Engineering Lab

**Última actualización:** 2026-12-06 · **Sesiones prácticas completadas:** 1

Este archivo es la fuente de verdad del avance, junto con las evidencias del repositorio. Los estados iniciales derivan del diagnóstico conversacional, no de pruebas autónomas. S001 completada el 2026-12-06.

## Estado actual

- Fase: 1 — JavaScript fundamental.
- Próxima sesión: S002 — repaso sin notas de S001 (filter vs map, devolver vs imprimir, coerción del 0/undefined); cargar results.json desde archivo; tests con node:assert/strict; empezar reduce.
- Conceptos objetivo: JS-06 (reduce), JS-20 (cargar módulos/JSON), JS-18, repaso JS-01/04/05.
- Bloqueo conocido: lectura de funciones y asincronía; no saltar a Playwright avanzado antes de entenderlas.
- Duda pendiente: DATA-08 (BD), DATA-03/04 (cleanup) y DATA-06 (workers).
- Evidencias registradas: S001 (código propio con pistas graduales; todavía sin explicación sin notas ni variante posterior).

## Escala

NE = no evaluado · D = desconocido · P = parcial · C = comprensión conceptual · A = aplicación autónoma · R = retención comprobada.

C y P pueden tener origen en respuestas orales o experiencia reportada. A/R requieren evidencia reproducible. No modificar el estado sin una razón documentada.

## Inventario inicial


### JavaScript y TypeScript

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| JS-01 | Tipos de datos y coerción | P | S001, exercises/javascript/s001-analyzer/analyzer.js: entendió que 0/undefined cuentan como false y que '60%' > 50 da false; todavía confunde a veces lo que filter conserva. Repaso 2026-12-07 |
| JS-02 | Scope, let/const y closures | NE | — |
| JS-03 | Objetos y prototipos | P | — |
| JS-04 | Funciones, parámetros y retorno | C | S001, exercises/javascript/s001-analyzer/analyzer.js: corrigió un return faltante (undefined) con pista; separó cálculo (número/null) de presentación. Repaso 2026-12-07 |
| JS-05 | Arrow functions y callbacks | C | S001, exercises/javascript/s001-analyzer/analyzer.js: predijo cuántas veces corre el callback de filter; tras corrección, entendió que el callback debe devolver true/false. Repaso 2026-12-07 |
| JS-06 | Arrays y métodos funcionales (map/filter/reduce/sort) | P | S001, exercises/javascript/s001-analyzer/analyzer.js: filter + map + length, for para máximo y conteo con objeto. Confundió filter con map 2 veces. Sin reduce/sort aún. Repaso 2026-12-07 |
| JS-07 | Clases e interfaces | P | — |
| JS-08 | Generics en TypeScript | NE | — |
| JS-09 | Manejo de excepciones (try/catch/finally) | C | — |
| JS-10 | Promesas y sus estados | C | — |
| JS-11 | Async/await | P | — |
| JS-12 | Promise.all | C | — |
| JS-13 | Promise.allSettled | D | — |
| JS-14 | Event Loop | NE | — |
| JS-15 | Call Stack | NE | — |
| JS-16 | Microtasks y Macrotasks | NE | — |
| JS-17 | Race conditions | P | — |
| JS-18 | Lectura y comprensión de código | P | — |
| JS-19 | Sincronización de eventos | P | — |
| JS-20 | Módulos, import/export y npm | NE | — |
| JS-21 | Tipos, unions, narrowing y tipos de retorno TS | NE | — |
| JS-22 | Destructuring, spread y referencias/mutación | NE | — |

### Playwright

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| PW-01 | Auto-waiting y actionability | P | — |
| PW-02 | Web-first Assertions | NE | — |
| PW-03 | Locators, getByRole, getByTestId e i18n | C | — |
| PW-04 | Configuración, baseURL y proyectos | P | — |
| PW-05 | Fixtures personalizadas y scopes | P | — |
| PW-06 | Browser Contexts | NE | — |
| PW-07 | Sesiones y storageState | P | — |
| PW-08 | Interceptación de peticiones | NE | — |
| PW-09 | Sincronización de respuestas HTTP | P | — |
| PW-10 | Workers y ejecución paralela | P | — |
| PW-11 | Retries | P | — |
| PW-12 | Debugging: trace, inspector, breakpoints | C | — |
| PW-13 | Component Testing | NE | — |
| PW-14 | Page Object Model y composición | C | — |
| PW-15 | APIRequestContext y pruebas API | NE | — |

### Gestión de datos

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| DATA-01 | Test Data Management | P | — |
| DATA-02 | Data Factories | NE | — |
| DATA-03 | Setup y Teardown | P | — |
| DATA-04 | Fixtures con cleanup y errores parciales | P | — |
| DATA-05 | Independencia entre pruebas | P | — |
| DATA-06 | Aislamiento entre workers | P | — |
| DATA-07 | Aislamiento multi-tenant | C | — |
| DATA-08 | Verificación directa en BD vs API/UI | P | — |
| DATA-09 | Transacciones y rollback | NE | — |
| DATA-10 | Idempotencia | NE | — |
| DATA-11 | Integridad referencial | P | — |
| DATA-12 | Datos residuales y estrategias de limpieza | P | — |

### Métricas y estrategia

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| QUAL-01 | Code Coverage | D | — |
| QUAL-02 | Business Flow Coverage | C | — |
| QUAL-03 | Branch Coverage | NE | — |
| QUAL-04 | Mutation Testing | NE | — |
| QUAL-05 | Defect Escape Rate | NE | — |
| QUAL-06 | Flakiness Rate | D | — |
| QUAL-07 | Automation ROI | P | — |
| QUAL-08 | Coste de mantenimiento | D | — |
| QUAL-09 | Diseño sistemático: equivalencia, límites y tablas de decisión | NE | — |
| QUAL-10 | Risk-Based Testing y priorización | C | — |
| QUAL-11 | Pirámide y selección por capas | C | — |
| QUAL-12 | Criterios de salida y trazabilidad | NE | — |

### API y Contract Testing

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| API-01 | Schema Validation | P | — |
| API-02 | Snapshot Testing | P | — |
| API-03 | Consumer-Driven Contracts | D | — |
| API-04 | Pact | NE | — |
| API-05 | Reglas de negocio y casos límite | P | — |
| API-06 | Concurrencia de peticiones | P | — |
| API-07 | Integridad transaccional | NE | — |
| API-08 | Compatibilidad entre versiones | NE | — |
| API-09 | HTTP, códigos de estado y efectos secundarios | P | — |

### Performance Testing

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| PERF-01 | k6 | D | — |
| PERF-02 | Load Testing | P | — |
| PERF-03 | Stress Testing | D | — |
| PERF-04 | Spike Testing | D | — |
| PERF-05 | Soak Testing | D | — |
| PERF-06 | Throughput | D | — |
| PERF-07 | Latencia p95 y p99 | D | — |
| PERF-08 | Cuellos de botella | P | — |
| PERF-09 | Observabilidad | NE | — |
| PERF-10 | Diseño de patrones de carga | P | — |
| PERF-11 | Umbrales y análisis de errores | NE | — |

### Security Testing

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| SEC-01 | Autenticación vs autorización | C | — |
| SEC-02 | RBAC | C | — |
| SEC-03 | Privilege Escalation | NE | — |
| SEC-04 | BOLA e IDOR | NE | — |
| SEC-05 | OWASP Top 10 | NE | — |
| SEC-06 | SQL Injection | P | — |
| SEC-07 | Gestión de tokens | P | — |
| SEC-08 | Validación de permisos y matriz de roles | P | — |

### CI/CD y DevOps

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| CI-01 | Implementación de pipelines | NE | — |
| CI-02 | Quality Gates | NE | — |
| CI-03 | Test Impact Analysis | NE | — |
| CI-04 | Scheduled Testing y etiquetas | C | — |
| CI-05 | Entornos aislados | NE | — |
| CI-06 | Docker aplicado a testing | NE | — |
| CI-07 | Artefactos y reportes | P | — |

### Agentic Quality Engineering

| ID | Concepto | Estado | Evidencia / repaso |
|---|---|---|---|
| AI-01 | Structured Outputs | C | — |
| AI-02 | Deterministic Assertions | NE | — |
| AI-03 | Agent Evaluation | C | — |
| AI-04 | Human-in-the-loop | P | — |
| AI-05 | Sandboxing | NE | — |
| AI-06 | Least Privilege | P | — |
| AI-07 | Prompt Injection | NE | — |
| AI-08 | Evidence-based Reporting | P | — |
| AI-09 | LLM Observability | P | — |
| AI-10 | Context Engineering | C | — |
| AI-11 | Orquestación de agentes, tool calling y MCP | C | — |

## Diario de sesiones

| Sesión | Fecha | Tema / IDs | Evidencia | Resultado | Próxima acción |
|---|---|---|---|---|---|
| D000 | 2026-12-06 | Diagnóstico conversacional | DIAGNOSTIC.md | Completado; sin prueba autónoma | S001 |
| S001 | 2026-12-06 | Analizador: fallidas, tasa de éxito, más lenta, conteo por módulo (JS-01/04/05/06/18) | exercises/javascript/s001-analyzer/analyzer.js — `node analyzer.js` | 4/4 tareas con resultados esperados y casos límite (vacío, solo skipped, todas fallidas, empate). Código propio con pistas graduales. Pendiente: explicar sin notas, tests con node:assert, cargar JSON | S002 |

## Cola de repaso

Al terminar un ejercicio, registrar fechas de repaso a +1, +3, +7 y +15 días; cambiar el intervalo si no hay retención. No se han configurado recordatorios automáticos.

| ID | Última evidencia | Próximo repaso | Resultado |
|---|---|---|---|
| JS-01, JS-04, JS-05, JS-06 | S001 (2026-12-06) | 2026-12-07, 12-09, 12-13, 12-21 | — |

## Plantilla para cerrar cada sesión

Copiar y completar debajo. No actualizar A/R si la IA escribió la solución.

```text
Sesión y fecha:
IDs estudiados:
Objetivo de hoy:
Qué implementé sin asistencia generativa:
Qué predije y qué ocurrió:
Errores que encontré y cómo los resolví:
Explicación propia del concepto:
Caso límite verificado:
Ayuda recibida (documentación, pistas, revisión):
Evidencia (ruta de archivo, commit y comando de ejecución):
Cambios de estado (ID, anterior -> nuevo, razón):
Próximo repaso (fecha y variante):
Próxima sesión (objetivo concreto):
```

## Pendientes abiertos

- [x] S001: analizador de resultados con JavaScript (2026-12-06).
- [ ] Reforzar lectura de callbacks y funciones; evaluar async/await de nuevo con código autónomo.
- [ ] Diseñar un laboratorio de creación y eliminación de registros, comparar verificación de BD con validación por API y probar cleanup cuando falle una assertion.
- [ ] Pedido de Johan (2026-12-06): crear un manejo de errores propio (clase de error / interfaz) que pueda replicar en apps propias. Retomarlo al llegar a excepciones y clases.
- [ ] Elegir aplicación de prueba local al llegar a la fase Playwright.
- [ ] Guardar commits pequeños con evidencias y actualizar este archivo al final de cada sesión.
