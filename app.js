/* Lógica del soundboard. No necesitas editar este archivo:
   los botones se agregan en sonidos.js */

const colores = ["#ff6b57", "#ffc233", "#2fbf9b", "#5b8def", "#c86bfa", "#ff7eb6"];
const tablero = document.getElementById("tablero");
const aviso = document.getElementById("aviso");
const btnDetener = document.getElementById("detener");

document.getElementById("titulo").textContent = AJUSTES.titulo;
document.getElementById("subtitulo").textContent = AJUSTES.subtitulo;
document.title = AJUSTES.titulo;

const enReproduccion = new Set();
let temporizadorAviso;

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 2500);
}

function crearBoton(sonido, indice) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "tecla";
  boton.style.setProperty("--color", sonido.color || colores[indice % colores.length]);
  boton.style.setProperty("--texto", sonido.texto || "#ffffff");
  boton.setAttribute("aria-label", sonido.nombre);

  const emoji = document.createElement("span");
  emoji.className = "emoji";
  emoji.textContent = sonido.emoji || "🔊";
  emoji.setAttribute("aria-hidden", "true");

  const nombre = document.createElement("span");
  nombre.className = "nombre";
  nombre.textContent = sonido.nombre;

  boton.append(emoji, nombre);

  // Audio precargado: así suena casi al instante al tocar
  const audio = new Audio(sonido.archivo);
  audio.preload = "auto";
  audio.load();

  audio.addEventListener("error", () => {
    boton.classList.add("roto");
  });

  boton.addEventListener("click", () => {
    let reproductor = audio;

    if (AJUSTES.superponer && !audio.paused) {
      reproductor = audio.cloneNode();
    } else {
      audio.currentTime = 0;
    }

    reproductor.dataset.boton = boton.dataset.id;
    enReproduccion.add(reproductor);
    btnDetener.disabled = false;
    boton.classList.add("sonando");

    reproductor.addEventListener("ended", () => terminar(reproductor, boton), { once: true });

    const intento = reproductor.play();
    if (intento && intento.catch) {
      intento.catch(() => {
        terminar(reproductor, boton);
        mostrarAviso(`No se pudo reproducir "${sonido.nombre}". Revisa el nombre del archivo.`);
      });
    }
  });

  return boton;
}

function terminar(reproductor, boton) {
  enReproduccion.delete(reproductor);
  if (![...enReproduccion].some((r) => r.dataset.boton === boton.dataset.id)) {
    boton.classList.remove("sonando");
  }
  if (enReproduccion.size === 0) btnDetener.disabled = true;
}

SONIDOS.forEach((sonido, i) => {
  const boton = crearBoton(sonido, i);
  boton.dataset.id = i;
  tablero.appendChild(boton);
});

if (SONIDOS.length === 0) {
  tablero.innerHTML = '<p class="vacio">Aún no hay botones. Agrégalos en sonidos.js.</p>';
}

btnDetener.addEventListener("click", () => {
  enReproduccion.forEach((r) => {
    r.pause();
    r.currentTime = 0;
  });
  enReproduccion.clear();
  document.querySelectorAll(".tecla.sonando").forEach((b) => b.classList.remove("sonando"));
  btnDetener.disabled = true;
});
