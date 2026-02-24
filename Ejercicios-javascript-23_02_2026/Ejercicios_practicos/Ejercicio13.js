const prompt = require("prompt-sync")();

let num1 = Number(prompt("Ingrese el primer número: "));
let num2 = Number(prompt("Ingrese el segundo número: "));
let codigo = Number(
  prompt("Ingrese el código (1=Suma, 2=Multiplicación, 3=División): "),
);

let resultado;

switch (codigo) {
  case 1:
    resultado = num1 + num2;
    console.log("Resultado de la suma: " + resultado);
    break;

  case 2:
    resultado = num1 * num2;
    console.log("Resultado de la multiplicación: " + resultado);
    break;

  case 3:
    if (num2 !== 0) {
      resultado = num1 / num2;
      console.log("Resultado de la división: " + resultado);
    } else {
      console.log("Error: No se puede dividir entre cero");
    }
    break;

  default:
    console.log("Código inválido");
}
