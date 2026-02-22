const niveles = [
  {
    titulo: "Nivel 1: Fundamentos",
    preguntas: [
      { texto: "¿Cuál es la función principal de un recurso didáctico?",
        opciones: ["Transmitir información", "Facilitar el aprendizaje", "Sustituir al docente", "Decorar la clase"],
        correcta: 1 }
    ]
  },
  {
    titulo: "Nivel 2: Evolución",
    preguntas: [
      { texto: "¿Qué recurso apareció primero?",
        opciones: ["Computadora", "Pizarra", "Internet", "Retroproyector"],
        correcta: 1 }
    ]
  },
  // ... niveles 3 a 6 con más preguntas ...
];

let nivelActual = 0;
let preguntaActual = 0;

function mostrarPregunta() {
  if (nivelActual < niveles.length) {
    const nivel = niveles[nivelActual];
    document.getElementById("nivel").innerText = nivel.titulo;
    const p = nivel.preguntas[preguntaActual];
    document.getElementById("pregunta").innerText = p.texto;
    const opcionesDiv = document.getElementById("opciones");
    opcionesDiv.innerHTML = "";
    p.opciones.forEach((opcion, i) => {
      const btn = document.createElement("button");
      btn.innerText = opcion;
      btn.onclick = () => respuesta(i);
      opcionesDiv.appendChild(btn);
    });
  } else {
    document.getElementById("juego").style.display = "none";
    document.getElementById("sopa").style.display = "block";
    dibujarSopa();
  }
}

function respuesta(i) {
  const p = niveles[nivelActual].preguntas[preguntaActual];
  if (i === p.correcta) {
    document.getElementById("resultado").innerText = "✅ Correcto";
  } else {
    document.getElementById("resultado").innerText = "❌ Incorrecto";
  }
}

function siguientePregunta() {
  const nivel = niveles[nivelActual];
  if (preguntaActual < nivel.preguntas.length - 1) {
    preguntaActual++;
  } else {
    nivelActual++;
    preguntaActual = 0;
  }
  mostrarPregunta();
}

// --- Sopa de letras ---
const grid = [
  "F U N D A M E N T O S".split(" "),
  "D I D A C T I C O X X".split(" "),
  "T E C N O L O G I A X".split(" "),
  "I N T E R N E T X X X".split(" ")
];

function dibujarSopa() {
  const canvas = document.getElementById("sopaCanvas");
  const ctx = canvas.getContext("2d");
  ctx.font = "20px Arial";
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      ctx.fillText(grid[r][c], c * 20 + 10, r * 30 + 30);
    }
  }
}

mostrarPregunta();
