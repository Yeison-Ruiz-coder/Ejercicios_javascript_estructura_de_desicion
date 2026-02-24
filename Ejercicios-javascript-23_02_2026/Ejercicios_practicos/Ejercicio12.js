const prompt = require("prompt-sync")();

let num1 = Number(prompt("Ingrese el primer número: "));
let num2 = Number(prompt("Ingrese el segundo número: "));
let operacion = prompt("Ingrese la operación (+, -, *, /): ");

let resultado;

switch (operacion) {
  case "+":
    resultado = num1 + num2;
    break;

  case "-":
    resultado = num1 - num2;
    break;

  case "*":
    resultado = num1 * num2;
    break;

  case "/":
    if (num2 !== 0) {
      resultado = num1 / num2;
    } else {
      console.log("Error: No se puede dividir por cero.");
      resultado = "Error";
    }
    break;
  default:
    console.log("Operación no válida.");
    resultado = "Error";
}

console.log(num1 + " " + operacion + " " + num2 + " = " + resultado);