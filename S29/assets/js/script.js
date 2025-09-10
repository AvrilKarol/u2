let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(numbers);

let size = numbers.length;
console.log(`El tamaños del array es ${size}`);
console.log(`Primer elemennto del arreglo: ${numbers[0] }`);
console.log(`Ultimo elemento del arreglo: ${numbers[numbers.length - 1]}`);


let fruits = ["fresa", "uva", "mango", "sandía", "pera"];
console.log(fruits);




let num1 = 18;
console.log(num1);


num1 +=1;
console.log(num1);



console.log("EMPIEZA EL BUCLE");
for (let i = 1; i <= 10; i++) {
    console.log("EMPIEZA LA ITERACIÓN");
    console.log(`valor de i = ${i}`);
    console.log("HOLA");
    console.log("FIN DE LA ITERACIÓM (i se actualiza)");
    console.log("--------------");
}


console.log("NUMEROS DEL 0 AL 26");
for (let i = 0; i <= 26; i+=3){
    console.log(i);
}


for (let i=10; i>= -10; i --){
    console.log(i);
}


console.log("NUMEROS DEL 15 AL 75");
let iterator = 15;
while (iterator <=75){
    console.log(iterator);
    iterator +=5;
}



console.log("Iterar un arrglo")
let words = ["hola", "conejo", "agua", "pantalla", "saludo", "arroz"]
console.log(words);

for (let i = 0; i <= words.length - 1; i++ ){
    console.log(i);
    console.log(words[i]);
    
}
