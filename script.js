const btn = document.getElementById("btn");
const foto = document.getElementById("foto");
const mensaje = document.getElementById("mensaje");
const musica = document.getElementById("musica");

let imagenes = [
  "foto1.png",
  "foto2.png",
  "foto3.png",
  "foto4.png",
  "foto5.png",
  "foto6.png"
];

let textos = [
  "A ver… empezamos 😂",
  "Esta foto explica muchas cosas 🤨",
  "Aquí ya estabas sospechosa 😏",
  "Momento histórico JAJA 🤣",
  "Confirmamos el caso…",
  "Eres un desastre… pero mi favorita 💖😂"
];

let i = 0;

btn.addEventListener("click", () => {
  musica.play();

  btn.style.display = "none";

  mostrar();
});

function mostrar() {
  if (i < imagenes.length) {

    foto.style.opacity = "0";

    setTimeout(() => {
      foto.src = imagenes[i];
      mensaje.textContent = textos[i];

      foto.style.opacity = "1";
      foto.style.transform = "scale(1)";

      i++;
      setTimeout(mostrar, 2000);
    }, 400);

  }
}