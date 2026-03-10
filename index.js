// arrays
const palos = ["♥","♦","♣","♠"];
const numeros = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

// función random
function obtenerRandom(array){
  let indice = Math.floor(Math.random() * array.length);
  return array[indice];
}

// función generar carta
function generarCarta(){

  let palo = obtenerRandom(palos);
  let numero = obtenerRandom(numeros);

  let top = document.querySelector(".top");
  let number = document.querySelector(".number");
  let bottom = document.querySelector(".bottom");
  let card = document.querySelector(".card");

  // contenido
  top.textContent = palo;
  number.textContent = numero;
  bottom.textContent = palo;

  // estilo de la carta
  card.style.width = "200px";
  card.style.height = "300px";
  card.style.backgroundColor = "white";
  card.style.borderRadius = "12px";
  card.style.border = "2px solid black";
  card.style.position = "relative";
  card.style.fontFamily = "serif";
  card.style.boxShadow = "4px 4px 10px rgba(0,0,0,0.4)";

  // centrar carta
  card.style.margin = "auto";

  // posición de elementos
  top.style.position = "absolute";
  top.style.top = "10px";
  top.style.left = "15px";
  top.style.fontSize = "30px";

  number.style.position = "absolute";
  number.style.top = "50%";
  number.style.left = "50%";
  number.style.transform = "translate(-50%, -50%)";
  number.style.fontSize = "70px";

  bottom.style.position = "absolute";
  bottom.style.bottom = "10px";
  bottom.style.right = "15px";
  bottom.style.transform = "rotate(180deg)";
  bottom.style.fontSize = "30px";

  // color de palo
  if(palo === "♥" || palo === "♦"){
    card.style.color = "red";
  }else{
    card.style.color = "black";
  }

  // fondo verde tipo mesa de poker
  document.body.style.backgroundColor = "green";

  // centrar vertical y horizontal
  document.body.style.display = "flex";
  document.body.style.justifyContent = "center";
  document.body.style.alignItems = "center";
  document.body.style.height = "100vh";
}

window.onload = function(){
  generarCarta();
};

function saludar(nombre, apellido){
  console.log("Hola, " + nombre + " " + apellido + "!");
}   