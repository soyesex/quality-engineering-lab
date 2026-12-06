# Diagnóstico inicial — QA Automation / SDET

**Fecha:** 2026-12-06 · **Estudiante:** Johan · **Versión:** 1.0

## Contexto y alcance

Diagnóstico conversacional de 22 preguntas. Evalúa el razonamiento expresado, no la ejecución autónoma ni la calidad del repositorio laboral. Los estados son hipótesis revisables, no certificaciones ni una evaluación de contratación. No se revisó código real. Se prioriza JavaScript/TypeScript y Playwright por su aplicación profesional.

## Perfil de partida

- Experiencia previa con C# en el SENA, Python/Pytest en prácticas y JavaScript/TypeScript posteriormente.
- Experiencia reportada en QA manual, API/E2E y construcción de una suite de alrededor de 2.000 pruebas con asistencia de IA.
- Buen criterio para priorizar riesgos, organizar automatización reutilizable y proponer estrategias de ejecución.
- Brecha principal: la capacidad de diseñar soluciones supera por ahora la comprensión demostrada de algunos fundamentos de programación. La autonomía práctica todavía debe verificarse.
- Meta: consolidar un perfil SDET capaz de diseñar, implementar, depurar y defender técnicamente sus soluciones.

## Resultados y evidencias

| Área | Evidencia de las respuestas | Pendiente / siguiente paso |
|---|---|---|
| Estrategia | Propuso mapear flujos críticos, consultar expertos y priorizar por impacto. | Formalizar riesgos, cobertura, coste y criterios de salida. |
| Pirámide | Distribuyó seis escenarios entre unit, API y E2E con criterio adecuado. | Component/integration testing y evitar duplicación innecesaria. |
| Arquitectura | Reutilización de clases y centralización de selectores; mencionó fixtures. | Comprobar código propio; desacoplar autenticación, evitar abstracciones excesivas. |
| Flaky tests | Identificó timeouts, dependencia de datos, colisiones, trazas y breakpoints. | Reproducción controlada, métricas, retries, clasificación y análisis de causa raíz. |
| Concurrencia | Experiencia reportada con conflictos de tokens; propuso cleanup. | Evitar dependencias entre tests, aislar cuentas, registros y workers; race conditions. |
| CI/CD | Propuso etiquetas critical/smoke/regression y ejecuciones selectivas y programadas. | Implementar un pipeline, quality gates, selección por impacto. |
| Métricas | Mencionó defectos detectados, ahorro manual y cobertura de negocio. | Definir denominadores, línea base, ROI, cobertura y coste de mantenimiento. |
| API | Consideró auth, multitenancy, tipos, campos, duplicados e inyección. | Reglas de negocio, idempotencia, transacciones, concurrencia y efectos secundarios. |
| Performance | Propuso usuarios concurrentes y medir tiempos y errores; sin experiencia reportada. | k6, perfiles de carga, percentiles, throughput y cuellos de botella. |
| Contratos | Reportó comprobaciones de respuestas contra JSON. | Identificar si son snapshots, schemas o contratos; probar compatibilidad consumidor/proveedor. |
| Seguridad | Propuso llamar al endpoint con un rol no autorizado y comparar roles. | Autorización por objeto/tenant, escalamiento, permisos y OWASP. |
| Cleanup | Identificó try/finally para intentar limpiar al fallar assertions. | Fixtures con teardown, creación parcial, fallos de cleanup y aislamiento. |
| Agentes QA | Propuso fases, formatos de salida, herramientas, guardrails, checklists y evaluación humana. | Assertions deterministas, evidencia, sandbox, permisos efectivos y prompt injection. |
| Playwright | Identificó selectores robustos, POM, i18n y assertions débiles. | baseURL, auto-waiting, web-first assertions, eventos, fixtures y sesión. |
| JS asíncrono | Acertó A,C,B con setTimeout; confundió dos ejercicios async/await; entendió luego el riesgo de omitir await, las promesas y la dependencia entre operaciones. | Reconstruir y explicar ejemplos sin ayuda; event loop, callbacks, manejo de errores, Promise.all y allSettled. |

## Prioridades iniciales

1. Fundamentos de JavaScript, lectura de código y TypeScript.
2. Asincronía, promesas y sincronización; aplicar a Playwright.
3. Playwright, arquitectura verificable y gestión de datos.
4. Métricas, CI/CD, contratos, performance y seguridad.
5. Agentic Quality Engineering después de consolidar los fundamentos.

## Duda explícita por resolver

**Cuándo conviene que las pruebas que crean datos validen directamente la BD y cómo deberían limpiar sus propios registros.** Johan tiene muchos tests así. Investigar cuándo es mejor validar por API/UI, cuándo la persistencia es parte del contrato, cómo aislar datos, evitar borrar registros ajenos, garantizar intento de cleanup, manejar fallos parciales y distinguir rollback de transacciones de procesos separados. Practicar únicamente sobre datos sintéticos y entornos de prueba.

## Criterio de salida del diagnóstico

Una habilidad no se considera dominada por reconocer su nombre, haberla usado con IA o contestar una pregunta conceptual. Hace falta una evidencia autónoma reproducible y explicación de sus límites. Ver ROADMAP.md y PROGRESS.md.
