const prompt = require("prompt-sync")();

let numero1 = Number(prompt("Ingrese un número: "));

let numero2 = Number(prompt("Ingrese otro número: "));

if (numero1 % numero2 === 0) {
    console.log(numero1 + " es divisor de " + numero2);
} else {
    console.log(numero1 + " no es divisor de " + numero2);
}