const numeros = [4, 10, 20, 9];

let resultado = numeros.filter(function (n) {
    return n * 2;
});

console.log(resultado);

resultado = numeros.map(function(n) {
    return n * 2;
});

console.log(resultado);

resultado = numeros.filter(function(n) {
    return n < 10;
});

console.log(resultado);