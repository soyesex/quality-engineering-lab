# Quality Engineering Lab — Ruta de aprendizaje

**Versión:** 1.0 · **Inicio:** 2026-12-06 · **Dedicación propuesta:** 110 minutos por sesión, 5 días por semana.

## Objetivo

Consolidar fundamentos de programación y desarrollar un framework de calidad con JavaScript/TypeScript y Playwright que Johan pueda explicar, modificar y depurar por sí mismo. Los ejercicios pequeños enseñan conceptos; el proyecto central los integra. Las 12 semanas iniciales son una estimación, no una fecha límite: si una habilidad no se consolida, se ajusta el calendario. Los temas avanzados pueden extenderse más allá de las 12 semanas.

## Cómo estudiar cada concepto

1. **Recuperar (10 min):** resolver una pregunta anterior sin notas.
2. **Investigar (20 min):** identificar el problema, leer documentación oficial y tomar una nota breve con un ejemplo propio.
3. **Experimentar (20 min):** predecir qué hará un fragmento, ejecutarlo, modificar una variable y explicar la diferencia.
4. **Resolver (40 min):** escribir código para un reto sin recibir la solución. Si hay bloqueo, reducirlo a un ejemplo mínimo, leer el error, consultar documentación y pedir una pista específica solo si hace falta.
5. **Registrar (10 min):** guardar código, hallazgos, errores y enlace al commit en PROGRESS.md.
6. **Demostrar (10 min):** explicar sin notas y resolver una variante breve. Programar repasos a +1, +3, +7 y +15 días como pauta ajustable.

No es obligatorio terminar un concepto por sesión. Se puede dividir una sesión o un reto. La IA actúa como tutora/revisora; las pruebas de autonomía se hacen sin generación de soluciones ni autocompletado de IA. Se permite documentación oficial durante la implementación, pero la explicación de recuperación se hace sin notas.

### Escala de dominio

- **NE:** no evaluado; no se conoce el nivel.
- **D:** desconocido declarado o evidencia de que falta la base.
- **P:** familiaridad o comprensión parcial.
- **C:** comprensión conceptual demostrada; falta evidencia práctica autónoma.
- **A:** aplicación autónoma demostrada mediante ejercicio reproducible y explicación.
- **R:** retención confirmada en una variante posterior; puede explicar decisiones, límites y errores.

Para alcanzar A: predecir un ejemplo, escribir una solución funcional, probar un caso límite y explicar su funcionamiento y tradeoffs sin ayuda generativa. Para R: resolver una variante días después. Marcar cada estado en PROGRESS.md con evidencia. El punto de partida no certifica dominio.

## Itinerario orientativo

| Fase | Semanas | Enfoque | Entregable |
|---|---|---|---|
| 1 | 1–2 | JS fundamental y lectura de código | Analizador de resultados de pruebas por consola |
| 2 | 3–4 | JS asíncrono, errores, concurrencia | Simulador de flujos API y recolección de resultados |
| 3 | 5–6 | TypeScript y diseño | Cliente API tipado, factories y modelos |
| 4 | 7–9 | Playwright y aislamiento | Framework E2E/API con fixtures, sesiones y cleanup |
| 5 | 10–12 | Calidad y entrega continua | Pipeline, reportes y primeros experimentos de performance, contratos y seguridad |
| Extensión | Según dominio | Profundización y agentes | Métricas maduras, pruebas no funcionales y agente verificable |

## Temario maestro (IDs permanentes)

Los IDs permiten referenciar conceptos desde notas, commits y sesiones. No se exige estudiar los temas de cada bloque estrictamente en orden; los prerrequisitos sí importan. PROGRESS.md contiene el estado de cada ID.

### JavaScript y TypeScript — prioridad alta

- JS-01 — Tipos de datos y coerción
- JS-02 — Scope, let/const y closures
- JS-03 — Objetos y prototipos
- JS-04 — Funciones, parámetros y retorno
- JS-05 — Arrow functions y callbacks
- JS-06 — Arrays y métodos funcionales (map/filter/reduce/sort)
- JS-07 — Clases e interfaces
- JS-08 — Generics en TypeScript
- JS-09 — Manejo de excepciones (try/catch/finally)
- JS-10 — Promesas y sus estados
- JS-11 — Async/await
- JS-12 — Promise.all
- JS-13 — Promise.allSettled
- JS-14 — Event Loop
- JS-15 — Call Stack
- JS-16 — Microtasks y Macrotasks
- JS-17 — Race conditions
- JS-18 — Lectura y comprensión de código
- JS-19 — Sincronización de eventos
- JS-20 — Módulos, import/export y npm
- JS-21 — Tipos, unions, narrowing y tipos de retorno TS
- JS-22 — Destructuring, spread y referencias/mutación

### Playwright — prioridad alta

- PW-01 — Auto-waiting y actionability
- PW-02 — Web-first Assertions
- PW-03 — Locators, getByRole, getByTestId e i18n
- PW-04 — Configuración, baseURL y proyectos
- PW-05 — Fixtures personalizadas y scopes
- PW-06 — Browser Contexts
- PW-07 — Sesiones y storageState
- PW-08 — Interceptación de peticiones
- PW-09 — Sincronización de respuestas HTTP
- PW-10 — Workers y ejecución paralela
- PW-11 — Retries
- PW-12 — Debugging: trace, inspector, breakpoints
- PW-13 — Component Testing
- PW-14 — Page Object Model y composición
- PW-15 — APIRequestContext y pruebas API

### Gestión de datos — prioridad alta

- DATA-01 — Test Data Management
- DATA-02 — Data Factories
- DATA-03 — Setup y Teardown
- DATA-04 — Fixtures con cleanup y errores parciales
- DATA-05 — Independencia entre pruebas
- DATA-06 — Aislamiento entre workers
- DATA-07 — Aislamiento multi-tenant
- DATA-08 — Verificación directa en BD vs API/UI
- DATA-09 — Transacciones y rollback
- DATA-10 — Idempotencia
- DATA-11 — Integridad referencial
- DATA-12 — Datos residuales y estrategias de limpieza

### Métricas y estrategia — prioridad media

- QUAL-01 — Code Coverage
- QUAL-02 — Business Flow Coverage
- QUAL-03 — Branch Coverage
- QUAL-04 — Mutation Testing
- QUAL-05 — Defect Escape Rate
- QUAL-06 — Flakiness Rate
- QUAL-07 — Automation ROI
- QUAL-08 — Coste de mantenimiento
- QUAL-09 — Diseño sistemático: equivalencia, límites y tablas de decisión
- QUAL-10 — Risk-Based Testing y priorización
- QUAL-11 — Pirámide y selección por capas
- QUAL-12 — Criterios de salida y trazabilidad

### API y Contract Testing — prioridad media

- API-01 — Schema Validation
- API-02 — Snapshot Testing
- API-03 — Consumer-Driven Contracts
- API-04 — Pact
- API-05 — Reglas de negocio y casos límite
- API-06 — Concurrencia de peticiones
- API-07 — Integridad transaccional
- API-08 — Compatibilidad entre versiones
- API-09 — HTTP, códigos de estado y efectos secundarios

### Performance Testing — prioridad media

- PERF-01 — k6
- PERF-02 — Load Testing
- PERF-03 — Stress Testing
- PERF-04 — Spike Testing
- PERF-05 — Soak Testing
- PERF-06 — Throughput
- PERF-07 — Latencia p95 y p99
- PERF-08 — Cuellos de botella
- PERF-09 — Observabilidad
- PERF-10 — Diseño de patrones de carga
- PERF-11 — Umbrales y análisis de errores

### Security Testing — prioridad media

- SEC-01 — Autenticación vs autorización
- SEC-02 — RBAC
- SEC-03 — Privilege Escalation
- SEC-04 — BOLA e IDOR
- SEC-05 — OWASP Top 10
- SEC-06 — SQL Injection
- SEC-07 — Gestión de tokens
- SEC-08 — Validación de permisos y matriz de roles

### CI/CD y DevOps — prioridad media

- CI-01 — Implementación de pipelines
- CI-02 — Quality Gates
- CI-03 — Test Impact Analysis
- CI-04 — Scheduled Testing y etiquetas
- CI-05 — Entornos aislados
- CI-06 — Docker aplicado a testing
- CI-07 — Artefactos y reportes

### Agentic Quality Engineering — prioridad posterior

- AI-01 — Structured Outputs
- AI-02 — Deterministic Assertions
- AI-03 — Agent Evaluation
- AI-04 — Human-in-the-loop
- AI-05 — Sandboxing
- AI-06 — Least Privilege
- AI-07 — Prompt Injection
- AI-08 — Evidence-based Reporting
- AI-09 — LLM Observability
- AI-10 — Context Engineering
- AI-11 — Orquestación de agentes, tool calling y MCP

## Laboratorios y proyecto integrador

### Fase 1 — Analizador de resultados

Crear un programa CLI que consuma resultados JSON sintéticos de pruebas. Aprender funciones, objetos, arrays, métodos funcionales, módulos y manejo de datos. Añadir pruebas del propio analizador. Caso límite: ejecución vacía, duraciones inválidas, estados desconocidos, nombres repetidos. No utilizar datos ni reportes confidenciales del trabajo.

### Fase 2 — Simulador asíncrono

Simular peticiones con promesas y demoras controladas; después usar una API local. Crear paciente y doctor independientemente y agendar una cita solo cuando existan ambos. Comparar tiempos secuenciales/concurrentes, estudiar rechazos, Promise.allSettled, eventos, race conditions y cleanup. Construir un registro de eventos para demostrar el orden real de ejecución.

### Fase 3 — Cliente API tipado

Migrar módulos a TypeScript con configuración estricta. Crear modelos, funciones reutilizables, tipos de resultado, validación de datos externos, factories y cliente HTTP. Probar errores y explicar cuándo una abstracción aporta valor. TypeScript verifica tipos en compilación; no sustituye validación de respuestas en runtime.

### Fase 4 — Framework Playwright

Seleccionar una aplicación de demostración local o de código abierto que tenga UI, API, autenticación y persistencia; no hace falta construir el producto. Evaluar opciones al comenzar esta fase. Si no tiene multitenancy o reglas de negocio adecuadas, simularlas en una API local pequeña. Trabajar únicamente con datos sintéticos.

Construir pruebas API y E2E, locators, page objects, fixtures, sesiones, datos únicos, cleanup y ejecución paralela. Incluir fallos intencionales para comprobar teardown y comprobar si los tests detectan regresiones reales. Comparar validación UI/API contra BD y documentar el criterio de selección. El objetivo es un conjunto pequeño de pruebas fiables, no maximizar el contador de tests.

### Fase 5 — Quality Engineering

Añadir pipeline que ejecute pruebas críticas en PR y regresión programada; reportes de cobertura de flujos, flakiness y tiempos. Realizar experimentos de contrato, autorización y rendimiento en entorno autorizado y aislado. Definir umbrales razonados, recolectar métricas y distinguir fallos de la aplicación, del test y del entorno.

### Extensión — Agente QA

Agregar un agente limitado a un entorno de pruebas con permisos mínimos. Exigir evidencia y assertions verificables, registrar coste y evaluar falsos positivos/negativos con un conjunto de casos conocidos. No compartir credenciales, información de pacientes ni datos privados del empleador con herramientas externas.

## Recursos de consulta

Referencias sugeridas para investigar, no una lista de cursos que haya que completar. Consultar la sección pertinente a cada reto:

- JavaScript: MDN, https://developer.mozilla.org/es/docs/Web/JavaScript
- Node.js: https://nodejs.org/docs/latest/api/
- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- Playwright: https://playwright.dev/docs/intro
- k6: https://grafana.com/docs/k6/latest/
- Pact: https://docs.pact.io/
- OWASP: https://owasp.org/ y https://owasp.org/www-project-api-security/
- GitHub Actions: https://docs.github.com/actions

## Sesión S001 — Primera misión (lista para comenzar)

**Objetivo:** leer funciones y callbacks, manipular arrays de objetos, convertir requisitos en pequeños pasos. No hace falta dominar `reduce` hoy.

1. Verificar `node --version`. Crear `exercises/javascript/s001-analyzer/`.
2. Crear `results.json` con estos datos sintéticos:

```json
[
  {"id":"T01","module":"auth","status":"passed","durationMs":120},
  {"id":"T02","module":"patients","status":"failed","durationMs":900},
  {"id":"T03","module":"auth","status":"passed","durationMs":250},
  {"id":"T04","module":"appointments","status":"failed","durationMs":1600},
  {"id":"T05","module":"patients","status":"passed","durationMs":300},
  {"id":"T06","module":"appointments","status":"skipped","durationMs":0}
]
```

3. Investigar qué son una función, un parámetro, un valor de retorno y un callback. Predecir qué recibe y devuelve el callback de `filter`. Escribir dos ejemplos mínimos y ejecutarlos. Puedes comenzar con el array directamente en un `.js` para no bloquearte con lectura de archivos; cargar JSON después.
4. Escribir `analyzer.js` y obtener los IDs de tests fallidos, porcentaje de éxito entre pruebas ejecutadas (excluir skipped), test ejecutado más lento, y conteos por módulo. Separar responsabilidades en funciones pequeñas. No pedir la implementación a la IA.
5. Validar resultados esperados: fallidos T02 y T04; éxito 60% (3 de 5); más lento T04 con 1600 ms; 2 casos en cada módulo. Para una lista vacía, mostrar que no hubo pruebas ejecutadas en lugar de dividir por cero. Si queda tiempo, variar el dataset y agregar tests con `node:assert/strict`.
6. Explicar sin notas cómo se decide qué elementos conserva `filter`, qué diferencia hay entre devolver un valor e imprimirlo y por qué excluir skipped del denominador elegido. Guardar evidencia y actualizar PROGRESS.md. El porcentaje elegido es una definición de este ejercicio, no una norma universal de reporting.

**Si falta tiempo:** dividir S001 en dos sesiones. No avanzar por cumplir un cronograma; avanzar con comprensión. Próximo reto: transformar y agrupar resultados usando `map` y `reduce`, compararlos con bucles y verificar un caso nuevo.

## Protocolo para retomar el estudio con cualquier tutor

Al iniciar un chat nuevo, compartir ROADMAP.md, PROGRESS.md y, si se requiere contexto del diagnóstico, DIAGNOSTIC.md. Indicar la última sesión y compartir únicamente el código relevante, sin secretos. Solicitar:

> Actúa como tutor de ingeniería de software. Lee los documentos y continúa desde la próxima sesión indicada en PROGRESS.md. Haz primero una pregunta de recuperación si hay repasos pendientes. Plantea un reto acotado, con requisitos, entradas y criterios de aceptación, sin darme la solución. Pídeme predecir resultados y escribir código propio; si me bloqueo, dame pistas graduales y referencias. Evalúa mi explicación y mi código, distingue comprensión conceptual de implementación autónoma y al cerrar entrega los cambios exactos que debo aplicar a PROGRESS.md. Haz una pregunta a la vez. No marques conceptos como dominados sin evidencia. Si falta un archivo o un resultado, dilo.

Para Claude Code: además, indicar que no modifique ni genere la solución durante la evaluación; puede inspeccionar el código, sugerir pistas y comentar defectos. Al cerrar la sesión, revisar cambios con git diff antes de guardarlos. El seguimiento permanente depende del repositorio, no de la memoria del chat.
