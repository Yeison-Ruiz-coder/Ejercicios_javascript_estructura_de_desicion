const prompt = require("prompt-sync")();

let num1 = Number(prompt("Ingrese el primer número: "));
let num2 = Number(prompt("Ingrese el segundo número: "));

if (num1 < num2) {
    console.log("El menor es: " + num1);
} 
else if (num2 < num1) {
    console.log("El menor es: " + num2);
} 
else {
    console.log("Ambos números son iguales");
}