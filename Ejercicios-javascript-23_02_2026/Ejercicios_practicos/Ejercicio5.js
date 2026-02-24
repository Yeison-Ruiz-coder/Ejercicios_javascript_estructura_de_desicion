const prompt = require("prompt-sync")();

let dia = Number(prompt("Ingrese el día: "));
let mes = Number(prompt("Ingrese el mes: "));
let año = Number(prompt("Ingrese el año: "));

// Determinar días del mes
let diasMes;

switch (mes) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        diasMes = 31;
        break;

    case 4: case 6: case 9: case 11:
        diasMes = 30;
        break;

    case 2:
        // Año bisiesto
        if ((año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0)) {
            diasMes = 29;
        } else {
            diasMes = 28;
        }
        break;

    default:
        console.log("Mes inválido");
        process.exit();
}

// Calcular día siguiente
dia++;

if (dia > diasMes) {
    dia = 1;
    mes++;

    if (mes > 12) {
        mes = 1;
        año++;
    }
}

console.log("La fecha del día siguiente es: " + dia + "/" + mes + "/" + año);