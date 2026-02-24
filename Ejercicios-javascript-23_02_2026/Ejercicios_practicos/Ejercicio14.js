const prompt = require("prompt-sync")();

let num = Number(prompt("Ingrese un número entero: "));

// 1️ Si es 30 o mayor, o negativo
if (num >= 30 || num < 0) {
    console.log("El número es 30 o mayor, o es negativo.");
}

// 2️ Si es 0 o 1
else if (num === 0) {
    console.log("cero");
}
else if (num === 1) {
    console.log("unidad");
}

// 3️ Si es potencia de 2
else if ((num & (num - 1)) === 0) {
    console.log("Es potencia de 2");
}

// 4️ Verificar si es primo
else {
    let esPrimo = true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            esPrimo = false;
            break;
        }
    }

    if (esPrimo) {
        console.log("Es número primo");
    } else {
        console.log("Es número compuesto");
    }
}