const { countByModule, getSlowest, getSuccessRate, getFailedIds } = require('./analyzer');
const assert = require("node:assert/strict");

// Datos fijos del test: no dependen de results.json
const testData = [
    { id: "T01", module: "auth",         status: "passed",  durationMs: 120 },
    { id: "T02", module: "patients",     status: "failed",  durationMs: 900 },
    { id: "T03", module: "auth",         status: "passed",  durationMs: 250 },
    { id: "T04", module: "appointments", status: "failed",  durationMs: 1600 },
    { id: "T05", module: "patients",     status: "passed",  durationMs: 300 },
    { id: "T06", module: "appointments", status: "skipped", durationMs: 0 }
];

assert.deepStrictEqual(countByModule(testData), { auth: 2, patients: 2, appointments: 2 }); // arrays y objetos
assert.deepStrictEqual(getSlowest(testData), {  id: 'T04', module: 'appointments', status:'failed', durationMs: 1600 });
assert.strictEqual(getSuccessRate([]), null); // números, textos, null
assert.strictEqual(getSuccessRate(testData), 60);
assert.deepStrictEqual(getFailedIds(testData), [ 'T02', 'T04' ]);

console.log("Todos los tests pasaron");