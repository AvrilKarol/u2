console.log("holi");

let word = "Palabra";

let fruits = ["Manzana", "Pera", "Naranja"];

function saludar() {
  console.log("hola");
}

let name = prompt("Ingresa tu nombre");
console.log(`Buenas noches ${name}`);

let num1 = parseInt(prompt("Ingresa un numero"));
let num2 = parseInt(prompt("Ingresa otro numero"));

console.log(`${num1} + ${num2} = ${num1 + num2}`);

let numero = parseInt(prompt("Ingresa un numero"));
if (numero % 2 === 0) {
  console.log("El numero es par");
} else {
  console.log("El numero es impar");
}
