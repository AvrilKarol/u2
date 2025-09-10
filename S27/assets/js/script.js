console.log("Hola")
let nombre = "Sol";
if (nombre. length > 7){
    console.log("Que nombre tan largo tienes.");
}

console.log("AHORA ESTOY FUERA DEL BLOQUE EMOCIOAL")


if (nombre.length <5){
    console.log("Tu nombre es corto");
}

console.log("reto 1");

if (nombre < 5) {
    console.log("Que nombre tan corto tienes")
}


nombre = "Alejandro"
if (nombre.length > 7) {
    console.log("Que nombre tan largo tienes.");
} else {
    console.log("Tu nombre no es muy largo.")
}

console.log("reto 3");
 let num1 = 18;
 let num2 = 81;


if (num1 > num2) {
    console.log("El primer número es mayor que el segundo.");
    console.log(`${num1} es mayor que ${num2}`);
} else if (num1 < num2) {
    console.log(`${num2} es mayor que ${num1}`);
    console.log("El segundo número es mayor que el primero.");
} else {
    console.log("Ambos números son iguales.");
}


console.log("ANIDACION")
edad = 16;
let estaEnUSA = false;
if (edad > 18){
    if(estaEnUSA)
} else {
    console.log("Es mayor de edad");
}



console.log("Switch Case");
let numeroMes = 18;


let numerodia = 3;
switch (numerodia){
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
        console.log("Día no válido");
        break;                 
    }