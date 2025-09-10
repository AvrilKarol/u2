class Person {
  #cellphone;
  constructor(firstName, lastName, age, weight, height, hobbies, cellphone) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.weight = weight;
    this.height = height;
    this.hobbies = hobbies;
    this.#cellphone = cellphone;
  }
  sayHello() {
    console.log("Hola");
  }

  introduce() {
    console.log(
      `Hola, me llamo ${this.firstName} ${this.lastName}, tengo ${this.age} años, peso ${this.weight} kg, mido ${this.height} m y me gusta ${this.hobbies}`
    );
  }
  showCellphone() {
    return this.#cellphone;
  }
}

let person1 = new Person(
  "Paul",
  "Lopéz",
  22,
  71,
  1.72,
  ["correr", "leer", "escuchar música"],
  "987654321"
);

console.log(person1);

console.log(person1.firstName);

console.log("Métodos");

console.log(person1.introduce);

person1.sayHello();
person1.introduce();

console.log(person1.showCellphone());
