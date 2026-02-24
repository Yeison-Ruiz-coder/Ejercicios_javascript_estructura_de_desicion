const prompt = require("prompt-sync")();

let peso = Number(prompt("Ingrese su peso en kg: "));


if (peso < 40) {
    console.log("Usted tiene un peso bajo de 40kg");
}else if (peso >= 40 && peso <= 50) {
    console.log("Usted tiene un peso normal entre 40kg y 50kg");
}else if (peso > 50 && peso < 60 ){
    console.log("Usted tiene un peso alto entre 50kg y 60kg");
}else if (peso >= 60) {
    console.log("Usted tiene un peso muy alto de 60kg o más");
}