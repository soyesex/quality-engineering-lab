const fs = require("node:fs");
const path = require("node:path");

const data = fs.readFileSync(path.join(__dirname, 'results.json'), "utf-8")
const results = JSON.parse(data);

function countByModule(arr) {
    let obj = {};

    for (let i = 0; i < arr.length; i++) {
        const module = arr[i].module;
        if (obj.hasOwnProperty(module)) {
            obj[module] = obj[module] + 1; 
        } else {
            obj[module] = 1;
        }
    }

    return obj;
};

console.log(countByModule(results));

function getSlowest(arr) {

    const newArr = arr.filter(function(n) {
        // Paso 1: Obtener el total menos los skipped
        return n.status != "skipped";
    });

    // Paso 2: Obtener la cantidad total sin skipped
    const total = newArr.length;

    // Paso 3: Manejar si el array viene vacio
    if (total === 0) return null;

    let slowest = newArr[0];
    for (let i = 0; i < newArr.length; i++) {
        slowest.durationMs < newArr[i].durationMs ? slowest = newArr[i] : null;
        // si hay empate, queda la primera
    }

    return slowest;
};

console.log(getSlowest(results));

function getSuccessRate(arr) {
    const newArr = arr.filter(function(n) {
        // Paso 1: Obtener el total menos los skipped
        return n.status != "skipped";
    });

    // Paso 2: Obtener la cantidad total sin skipped
    const total = newArr.length;

    // Paso 3: Manejar si el array viene vacio
    if (total === 0) return null;

    const newArr2 = newArr.filter(function(n) {
        // Paso 4: Calcular el porcentaje
        return n.status == "passed";
    });

    // Paso 5: Obtener la cantidad total con passed
    const totalPass = newArr2.length;

    // Paso 6: Calcular porcentaje
    return (totalPass / total) * 100; 
};

console.log(getSuccessRate(results));

function getFailedIds(arr) {
    const newArr = arr.filter(function(n) {
        return n.status == "failed";
    });

    return newArr.map(function(n) {
        return n["id"];
    });
};

console.log(getFailedIds(results));