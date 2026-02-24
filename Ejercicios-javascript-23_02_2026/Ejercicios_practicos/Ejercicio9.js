const prompt = require("prompt-sync")();

let num1 = Number(prompt("Ingrese un número."));

let num2 = Number(prompt("Ingrese otro número."));


if (num1 > num2){
    console.log("El primer número es mayor");
}else if (num2 > num1){
    console.log("El primer número es el mas pequeño");
}else{
    console.log("Ambos números son iguales");
}