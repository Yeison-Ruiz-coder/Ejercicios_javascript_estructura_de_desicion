const prompt = require("prompt-sync")();

let angulo= Number(prompt("Ingrese un ángulo: "));

if (angulo > 90){
    console.log("El ángulo es obtuso");
}else if (angulo === 90){
    console.log("El ángulo es recto");
}else if (angulo < 90 && angulo > 0){
    console.log("El ángulo es agudo");
}