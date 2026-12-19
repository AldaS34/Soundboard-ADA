/* ==========================================================
   LISTA DE SONIDOS  ←  AQUÍ AGREGAS, QUITAS Y EDITAS BOTONES
   ==========================================================

   Cada botón es una línea con este formato:

   { nombre: "Texto del botón", emoji: "😂", archivo: "sounds/archivo.mp3", color: "#ff7a59" },

   - nombre:  lo que se lee en el botón.
   - emoji:   el dibujito del botón (puedes poner cualquier emoji).
   - archivo: ruta del audio. Guarda los audios en la carpeta "sounds"
              y escribe el nombre EXACTO (mayúsculas, minúsculas y extensión).
   - color:   color del botón en formato hexadecimal (#rrggbb).
              (opcional: si lo omites se usa un color automático)
   - texto:   (opcional) color del texto: "#fff" o "#1b1030".
              Usa "#1b1030" en colores claros como el amarillo.

   Para AGREGAR un botón: copia una línea, pégala debajo y cambia los datos.
   Para QUITAR uno: borra su línea (o ponle // al inicio para desactivarla).
   Cuida que cada línea termine con coma.
   ========================================================== */

const SONIDOS = [
  { nombre: "Calajo", emoji: "🔔", archivo: "sounds/audio 1.m4a", color: "#ff6b57" },
  { nombre: "Ponte a jalar", emoji: "🧳", archivo: "sounds/audio2.m4a", color: "#ffc233", texto: "#1b1030" },
  { nombre: "Callese", emoji: "🔇", archivo: "sounds/audio3.m4a", color: "#2fbf9b" },
  { nombre: "Disparo", emoji: "🔫", archivo: "sounds/audio4.m4a", color: "#2fbf9b" },
  { nombre: "Gargaras", emoji: "🥛", archivo: "sounds/audio5.m4a", color: "#2fbf9b" },
  { nombre: "Marrano", emoji: "🐖", archivo: "sounds/audio6.m4a", color: "#2fbf9b" },
  { nombre: "No te enojes", emoji: "", archivo: "sounds/audio7.m4a", color: "#2fbf9b" },
  { nombre: "Cotorreo", emoji: "🗣️", archivo: "sounds/audio8.m4a", color: "#2fbf9b" },
  { nombre: "Grillo", emoji: "🦗", archivo: "sounds/audio9.m4a", color: "#2fbf9b" },
  { nombre: "Faaaahhh", emoji: "🗣️", archivo: "sounds/audio10.m4a", color: "#2fbf9b" },
  { nombre: "Waaaah", emoji: "📢", archivo: "sounds/audio11.m4a", color: "#2fbf9b" },
  { nombre: "hola", emoji: "😀", archivo: "sounds/audio12.m4a", color: "#2fbf9b" },
  { nombre: "Renta", emoji: "😎", archivo: "sounds/audio13.m4a", color: "#2fbf9b" },
  { nombre: "tiruriru", emoji: "💀", archivo: "sounds/audio14.m4a", color: "#2fbf9b" },
  { nombre: "Chapulin", emoji: "🦗", archivo: "sounds/audio15.m4a", color: "#2fbf9b" },
  { nombre: "Decepcion", emoji: "😔", archivo: "sounds/audio16.m4a", color: "#2fbf9b" },
  { nombre: "No", emoji: "🙅", archivo: "sounds/audio17.m4a", color: "#2fbf9b" },
  { nombre: "Haha", emoji: "🤣", archivo: "sounds/audio18.m4a", color: "#2fbf9b" },

  // Agrega tus botones debajo de esta línea:

];

/* ==========================================================
   AJUSTES GENERALES
   ========================================================== */

const AJUSTES = {
  titulo: "Soundboard",                // título de la página
  subtitulo: "Toca un botón para que suene",
  // true  = si tocas un botón mientras suena, se superpone con el anterior
  // false = si lo tocas de nuevo, el sonido reinicia desde el principio
  superponer: false,
};
