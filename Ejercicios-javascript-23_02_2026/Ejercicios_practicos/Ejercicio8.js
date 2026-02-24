const prompt = require("prompt-sync")();

let DIA = Number(prompt("Ingrese un número del 1 al 7: "));

switch (DIA) {
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miércoles");
        break;
    case 4:
        console.log("Jueves");
        break;
    case 5:
        console.log("Viernes");
        break;
    case 6:
        console.log("Sábado");
        break;
    case 7:
        console.log("Domingo");
        break;  
    default:
        console.log("Número inválido. Ingrese un número del 1 al 7.");
}