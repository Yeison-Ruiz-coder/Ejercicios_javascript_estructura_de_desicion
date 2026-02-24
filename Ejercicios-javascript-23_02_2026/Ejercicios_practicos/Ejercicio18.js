const prompt = require("prompt-sync")();

let n1 = Number(prompt("Ingrese el primer número: "));
let n2 = Number(prompt("Ingrese el segundo número: "));
let n3 = Number(prompt("Ingrese el tercer número: "));

if (n1 <= n2 && n2 <= n3) {
    console.log("Los números están en orden numerico.");
} else {
    console.log("Los números NO están en orden numerico.");
}