console.log("Hello, world!");

let fruits = ["fresa", "mango", "mandarina", "uva", "sandía"];
console.log(fruits);

console.log("PUSH");
fruits.push("kiwi");
console.log(fruits);

console.log("POP");
fruits.pop();
console.log(fruits);

console.log("UNSHIFT");
fruits.unshift("kiwi");
console.log(fruits);

console.log("SHIFT");
fruits.shift();
console.log(fruits);

console.log("INCLUDES");
console.log(fruits.includes("mango"));
console.log(fruits.includes("uva"));

console.log("INDEXOF");
console.log(fruits.indexOf("mango"));
console.log(fruits.indexOf("uva"));

console.log("JOIN");
console.log(fruits.join(" - "));

let randomArray = ["HOLA", 12, 25.5, true, "palabra"];
console.log(randomArray.join());

console.log("SLICE");
let alicedFruits = fruits.slice(1);
console.log(alicedFruits);
console.log(fruits);

console.log("SPLICE");
fruits.splice(2);
console.log(fruits);

let nums = [1, 2, 3, 4, 5];
console.log(nums);
let numsMap = nums.map((num) => num * 2);
console.log(numsMap);

let numsToSring = nums.map((x) => `Número ${x}`);
console.log(numsToSring);

let FilteredNums = nums.filter((x) => x % 2 === 0);
console.log(FilteredNums);
