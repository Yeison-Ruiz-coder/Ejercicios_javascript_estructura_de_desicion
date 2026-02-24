const prompt = require("prompt-sync")();

let distancia = Number(prompt("Ingrese la distancia en km: "));
let dias = Number(prompt("Ingrese el número de días de estancia: "));

let precioKm = 2.5;

// Precio base (ida y vuelta)
let precio = distancia * precioKm * 2;

// Aplicar descuento si cumple condiciones
if (dias > 7 && distancia > 800) {
    precio = precio * 0.7; // 30% descuento
}

console.log("El precio del billete es: " + precio + " euros");