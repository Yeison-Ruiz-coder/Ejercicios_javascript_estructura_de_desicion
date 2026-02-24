let separador = "--------------------------------------";
console.log(separador);

//Condicionales
let condicionales = "Condicionales";
console.log(condicionales);

console.log(separador);

//Codicional simple
let CondicionalSimple = "Condicional simple";
console.log(CondicionalSimple);

let x = 1;
let y = 1;

if (x + y == 2) {
  console.log("La suma es correcta");
}

console.log(separador);

//Sentecia if simple
let sentenciaIfSimple = "Sentencia if simple";
console.log(sentenciaIfSimple);

let z = 35;

if (z > 20) {
  console.log("Se cumple la condición");
}

console.log(separador);

//Condicional compuesto
let condicionalCompuesto = "Condicional compuesto";
console.log(condicionalCompuesto);

let a = 1;
let b = 1;

if (a + b == 2) {
  console.log("La suma es correcta");
} else {
  console.log("La suma es incorrecta");
}

console.log(separador);

//Sentencia if-else
let sentenciaIfElse = "Sentencia if-else";
console.log(sentenciaIfElse);

if (1 + 1 == 2) {
  console.log("La suma es correcta");
} else {
  console.log("La suma es incorrecta");
}

console.log(separador);

//Condicional anidado
let condicionalAnidado = "Condicional anidado";
console.log(condicionalAnidado);

let desicion1 = true;
let desicion2 = true;
let desicion3 = false;

if (desicion1) {
  console.log("Instrucción V - Decisión 1 es verdadera");
} else {
  if (desicion2) {
    console.log("Instrucción V - Decisión 2 es verdadera");
  } else {
    if (desicion3) {
      console.log("Instrucción V - Decisión 3 es verdadera");
    } else {
      console.log("Instrucción F - Todas las decisiones son falsas");
    }
  }
}

console.log(separador);

//Sentencia if-else if
let sentenciaIfElseIf = "Sentencia if-else if";
console.log(sentenciaIfElseIf);

var condicion = 2;

if (condicion == 1) {
  console.log("1,Por eso me ejecuto");
} else if (condicion == 2) {
  console.log("2,Por eso me ejecuto");
} else {
  console.log("No es 1 ni 2, por eso me ejecuto");
}

console.log(separador);

//Sentencia switch
let sentenciaSwitch = "Sentencia switch";
console.log(sentenciaSwitch);

var nombre ="Pandebono";
switch (nombre) {
  case "Pepe":
    console.log("Hola Pepe");
    break;
    case "Luis":
      console.log("Hola Luis");
      break;
        case "Antonio":
          console.log("Hola Antonio");
          break;
            default:
                console.log("Ninguno de los nombres que pensamos ...  es " + nombre);
}

console.log(separador);

//Operador ternario
let operadorTernario = "Operador ternario";
console.log(operadorTernario);

var descuento = true ;
console.log("El pago son " + (descuento ? '20% de descuento' : '$50.000'));

console.log(separador);