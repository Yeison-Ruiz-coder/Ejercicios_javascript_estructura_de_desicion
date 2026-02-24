const prompt = require("prompt-sync")();

let mes = Number(prompt("Ingrese el número del mes (1-12): "));
let año = Number(prompt("Ingrese el año: "));

let dias;

switch (mes) {

    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        dias = 31;
        break;

    case 4: case 6: case 9: case 11:
        dias = 30;
        break;

    case 2:
        // Verificar año bisiesto
        if ((año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0)) {
            dias = 29;
        } else {
            dias = 28;
        }
        break;

    default:
        console.log("Mes inválido");
        process.exit();
}

console.log("El mes tiene " + dias + " días.");