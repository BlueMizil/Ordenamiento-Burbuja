window.alert("Ingresa 3 números");

let numeros = [];

numeros.push(parseFloat(prompt("Ingrese el primer número:")));
numeros.push(parseFloat(prompt("Ingrese el segundo número:")));
numeros.push(parseFloat(prompt("Ingrese el tercer número:")));

let huboIntercambio;

do {
    huboIntercambio = false;
    for (let i = 0; i < numeros.length - 1; i++) {
        if (numeros[i] > numeros[i + 1]) {
            let temporal = numeros[i];
            numeros[i] = numeros[i + 1];
            numeros[i + 1] = temporal;
            huboIntercambio = true;
        }
    }   
} while (huboIntercambio);


let menor = numeros[0];
let mayor = numeros[numeros.length - 1];

if (menor === mayor) {
    document.write("Los 3 números son iguales" + menor);
} else {
    document.write("El Mayor es: " + mayor + "<br>");
    document.write("El Menor es: " + menor);
} 