let mainTitle = document.getElementById("main-title");
console.log(mainTitle);

console.log(mainTitle.innerText);

mainTitle.innerText = "Titulo cambiado dinamicamente";

console.log(mainTitle.innerText);

let mainTexts = document.getElementsByClassName("main-text");
console.log(mainTexts);

console.log(mainTexts[0].innerText);

mainTexts[0].innerText = "PARRADO CAMBIADO";

let subtitles = document.getElementsByTagName("h2");
console.log(subtitles);
console.log(subtitles[0].innerText);
console.log(subtitles[1].innerText);
console.log(subtitles[2].innerText);

let queryMainTitle = document.querySelector("#main-title");
console.log(queryMainTitle);

let queryMainTexts = document.querySelectorAll(".main-text");
console.log(queryMainTexts);

console.log("EVENTOS");
document.getElementById("main-button").addEventListener("click", function () {
  console.log("BOTON PRESIONADO");

  let currentBackground = document.body.style.backgroundColor;

  if (currentBackground == "lightblue") {
    document.body.style.backgroundColor = "white";
  } else {
    document.body.style.backgroundColor = "lightblue";
  }

  let magicNumber = document.querySelector("#magic-number").value;
  console.log(`Valor ingresado en el input: ${magicNumber}`);

  let greetPharagraph = document.querySelector("#greet");
  greetPharagraph.innerText = `Buenas noches ${magicNumber}`;
});
