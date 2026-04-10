import {
  Piano,
  Guitarra,
  Tambor,
  Circulo,
  Cuadrado,
  Foto,
  Video,
  Leon,
  Vaca,
  EmailNotificador,
  SMSNotificador,
  NaveAtaque, 
  NaveDefensa, 
  combate 
} from "./exp.js";

// EX 6
const piano = new Piano();
const guitarra = new Guitarra();
const tambor = new Tambor();

const instrumentos = document.getElementById("instrumentos");
const somInstrumento = document.getElementById("somInstrumento");

instrumentos.innerHTML = `
  <div class="card" onclick="tocarPiano()">
    <img src="./piano.png" class="img-card" alt="piano">
    <p>piano</p>
  </div>

  <div class="card" onclick="tocarGuitarra()">
    <img src="./guitarra.png" class="img-card" alt="guitarra">
    <p>guitarra</p>
  </div>

  <div class="card" onclick="tocarTambor()">
    <img src="./tambor.png" class="img-card" alt="tambor">
    <p>tambor</p>
  </div>
`;

window.tocarPiano = function () {
  somInstrumento.textContent = piano.tocar();
};

window.tocarGuitarra = function () {
  somInstrumento.textContent = guitarra.tocar();
};

window.tocarTambor = function () {
  somInstrumento.textContent = tambor.tocar();
};

// EX 7
window.mostrarCirculo = function () {
  const c = new Circulo(3);
  document.getElementById("resultadoForma").textContent = c.obterArea();
};

window.mostrarQuadrado = function () {
  const q = new Cuadrado(4);
  document.getElementById("resultadoForma").textContent = q.obterArea();
};

// EX 8
window.mostrarFoto = function () {
  const foto = new Foto();
  document.getElementById("resultadoPublicacion").textContent = foto.mostrarContenido();
};

window.mostrarVideo = function () {
  const video = new Video();
  document.getElementById("resultadoPublicacion").textContent = video.mostrarContenido();
};

// EX 9
window.mostrarLeon = function () {
  const leon = new Leon();
  document.getElementById("resultadoAnimal").textContent = leon.comer();
};

window.mostrarVaca = function () {
  const vaca = new Vaca();
  document.getElementById("resultadoAnimal").textContent = vaca.comer();
};

// EX 10
window.mostrarEmail = function () {
  const email = new EmailNotificador();
  document.getElementById("resultadoNotificador").textContent =
    email.enviar("Olá por email");
};

window.mostrarSMS = function () {
  const sms = new SMSNotificador();
  document.getElementById("resultadoNotificador").textContent =
    sms.enviar("Olá por SMS");
};

window.iniciarCombate = function () {
  const naveA = new NaveAtaque("Star Destroyer", 100);
  const naveB = new NaveDefensa("X-Wing", 120);

  combate(naveA, naveB, (ganador) => {
    document.getElementById("resultadoCombate").textContent =
      "🏆 Ganador: " + ganador;
  });
};