console.log("archivo vinculado");


function imprimeNumeros(){
 console.log(1);
 console.log(2);
 console.log(3);
 console.log(4);
 console.log(5);
 console.log(6);
 console.log(7);
 console.log(8);
 console.log(9);
 console.log(10);
}

imprimeNumeros();


function addTwoNumbers(x,y) {
    console.log(`Primer parametro: ${x}`);
    console.log(`Segundo parametro: ${y}`);

    let result = x + y;

    console.log(`El resultado de ${x} + ${y} = ${result}`);
}

let num1 = 33;
let num2 = 28;
addTwoNumbers(num1, num2);


console.log("RETORNO DE VALORES");

function greet(nameForGreet) {
    let message = (`Hola ${nameForGreet}, espero tengas un buen dia`);

    return message;
}

let name = 'Avril';

let greetMessage = greet(name);

console.log(greetMessage);

console.log(greet ('name'));


function multiplayTwoNumbers(a, b){
    console.log(`Factor 1 -> ${a}`);
    console.log(`Factor 2 -> ${b}`);

    let result = a*b;
    let message = `${a} x ${b} - ${result}`;

    return message;
};
 console.log(multiplayTwoNumbers(value1, value2));


