const fs = require("node:fs");
const path = require("node:path");
const { countByModule, getSlowest, getSuccessRate, getFailedIds } = require('./analyzer');

const data = fs.readFileSync(path.join(__dirname, 'results.json'), "utf-8")
const results = JSON.parse(data);

console.log(countByModule(results));

console.log(getSlowest(results));

console.log(getSuccessRate(results));

console.log(getFailedIds(results));
