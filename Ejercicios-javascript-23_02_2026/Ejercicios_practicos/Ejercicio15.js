const prompt = require("prompt-sync")();

let caracter = prompt("Ingrese un carácter: ");


caracter = caracter.charAt(0);

if ((caracter >= 'A' && caracter <= 'Z') || 
    (caracter >= 'a' && caracter <= 'z')) {

    console.log("Es un carácter alfabético");

} 
else if (caracter >= '0' && caracter <= '9') {

    console.log("Es un dígito");

} 
else if (".,;:!?".includes(caracter)) {

    console.log("Es un signo de puntuación");

} 
else {

    console.log("Es un carácter especial");
}