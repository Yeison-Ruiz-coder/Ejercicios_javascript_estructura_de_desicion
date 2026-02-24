const prompt = require("prompt-sync")();

let num1 = parseInt(prompt("Ingrese el primer número: "));
let num2 = parseInt(prompt("Ingrese el segundo número: "));
let operador = prompt("Ingrese el operador (+, -, *, /, %): ");

if (operador === "+") {
    console.log("Resultado:", num1 + num2);
}
else if (operador === "-") {
    console.log("Resultado:", num1 - num2);
}
else if (operador === "*") {
    console.log("Resultado:", num1 * num2);
}
else if (operador === "/") {
    if (num2 !== 0) {
        console.log("Resultado:", num1 / num2);
    } else {
        console.log("Error: No se puede dividir entre 0");
    }
}
else if (operador === "%") {
    console.log("Resultado:", num1 % num2);
}
else {
    console.log("Operador no válido");
}