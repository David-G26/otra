let puntaje = 0;
let frases = [
    "Eres mi cielo estrellado ✨",
    "Te amo más que a las estrellas 💜",
    "Mi universo favorito eres tú 🌌",
    "Tus ojos brillan más que el cosmos 🌠",
    "Mi planeta favorito tiene tu nombre 🪐",
    "Eres mi constelación preferida 🌟",
    "En cada galaxia te encontraría 💫",
    "Eres mi noche más bonita 🌙",
    "Te pienso más que a las estrellas fugaces 🌠",
    "Mi luz en la oscuridad eres tú 💜",
    // Frases extra
    "Eres la estrella que ilumina mi vida 💜",
    "Mis sueños orbitan alrededor de ti 🌙",
    "Quiero perderme en tu galaxia 💫",
    "Eres el Big Bang de mi corazón 💥",
    "Mi amor por ti es infinito ♾",
    "Tú eres mi sistema solar completo ☀️",
    "Si fueras planeta, serías habitable 💜",
    "Viajaría por el espacio solo por verte 🚀",
    "Eres mi agujero negro favorito (me atrapas) 🖤",
    "Cada latido mío es una supernova 💥"
];

const poemaEspecial = `
Si te tuviera aquí, piel con piel,
mis dedos recorrerían cada rincón,
besar tus labios hasta hacerte arder,
susurrarte al oído mi obsesión.

Te ataría al deseo con cada caricia,
mordiendo tu cuello sin compasión,
haría que el tiempo pierda su prisa,
llenando tus noches de mi pasión.

Y aunque ahora sólo pueda imaginar,
cada noche sueño con lo prohibido,
con tus gemidos que quiero escuchar,
y el paraíso de tenerte conmigo.
`;

let intervalo;

document.getElementById("comenzarBtn").addEventListener("click", () => {
    document.getElementById("instrucciones").style.display = "none";
    iniciarJuego();
});

function iniciarJuego() {
    intervalo = setInterval(crearFrase, 1000);
}

function crearFrase() {
    let fraseTexto = frases[Math.floor(Math.random() * frases.length)];
    let puntosFrase = Math.floor(Math.random() * 10) + 1;

    let frase = document.createElement("div");
    frase.className = "frase";
    frase.textContent = fraseTexto + ` (+${puntosFrase})`;

    frase.style.left = Math.random() * (window.innerWidth - 150) + "px";
    frase.style.top = Math.random() * (window.innerHeight - 150) + "px";

    frase.onclick = () => {
        puntaje += puntosFrase;
        document.getElementById("puntaje").textContent = "Puntos: " + puntaje;
        explosionCorazones(frase);
        frase.remove();
    };

    document.getElementById("juego").appendChild(frase);

    setTimeout(() => frase.remove(), 4000);
}

function canjearPremio(tipo, costo) {
    if (puntaje < costo) {
        alert("No tienes suficientes puntos");
        return;
    }
    puntaje -= costo;
    document.getElementById("puntaje").textContent = "Puntos: " + puntaje;
    
    let titulo = "";
    let contenido = "";
    let extraHTML = "";

    if (tipo === "fraseEspecial") {
        titulo = "💖 Frase Especial";
        contenido = "Te deseo de una forma que no puedo decir aquí 🔥💜";
    } else if (tipo === "preguntaEspecial") {
        titulo = "❓ Pregunta Especial";
        contenido = "Tienes derecho a preguntarme lo que quieras y no puedo negarme.";
    } else if (tipo === "poemaEspecial") {
        titulo = "💌 Poema Especial";
        contenido = poemaEspecial.replace(/\n/g, "<br>");
        extraHTML = `<button onclick="copiarPoema()">Copiar Poema 📋</button>`;
    } else if (tipo === "sorpresa") {
        titulo = "🎁 Premio Sorpresa";
        contenido = "Toma captura y canjéalo en IG 💜";
    }

    document.getElementById("tituloPremio").innerHTML = titulo;
    document.getElementById("contenidoPremio").innerHTML = contenido + "<br><br>" + extraHTML;
    document.getElementById("premioModal").style.display = "block";
}

function cerrarModal() {
    document.getElementById("premioModal").style.display = "none";
}

// Botón para abrir/cerrar tienda
const toggleTiendaBtn = document.getElementById("toggleTiendaBtn");
const tienda = document.getElementById("tienda");

toggleTiendaBtn.addEventListener("click", () => {
    if (tienda.style.display === "none" || tienda.style.display === "") {
        tienda.style.display = "block";
    } else {
        tienda.style.display = "none";
    }
});

function cerrarTienda() {
    tienda.style.display = "none";
}

function copiarPoema() {
    navigator.clipboard.writeText(poemaEspecial.trim())
        .then(() => alert("Poema copiado al portapapeles 😊"))
        .catch(() => alert("Error al copiar el poema 😢"));
}

// Efecto de explosión de corazones
function explosionCorazones(elemento) {
    const numCorazones = 15;
    for(let i = 0; i < numCorazones; i++) {
        let corazon = document.createElement("div");
        corazon.textContent = "💜";
        corazon.style.position = "absolute";

        // Colocar en la posición de la frase (convertir a números)
        const rect = elemento.getBoundingClientRect();
        corazon.style.left = rect.left + rect.width/2 + "px";
        corazon.style.top = rect.top + rect.height/2 + "px";

        corazon.style.fontSize = (Math.random() * 20 + 10) + "px";
        corazon.style.pointerEvents = "none";
        corazon.style.opacity = 1;
        corazon.style.userSelect = "none";
        corazon.style.zIndex = 1000;
        document.body.appendChild(corazon);

        let angle = Math.random() * 2 * Math.PI;
        let distance = Math.random() * 100 + 50;

        let dx = Math.cos(angle) * distance;
        let dy = Math.sin(angle) * distance;

        corazon.animate([
            { transform: "translate(0, 0) scale(1)", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: "ease-out"
        });

        setTimeout(() => corazon.remove(), 800);
    }
}
