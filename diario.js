const contenido = document.getElementById('contenido');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const paginaActual = document.getElementById('paginaActual');

let pagina = 1;
const totalPaginas = 20;

// Textos: poemas largos, cartas y mensajes tiernos
const textos = [
  // Poemas largos (ejemplo)
  `Poema 1:<br><br>En tus ojos brilla la luna,<br>y en tu sonrisa el sol despierta.<br>Eres mi dulce fortuna,<br>mi amor que nunca se cierra.<br><br>Contigo aprendí a volar,<br>y en tu abrazo quiero estar,<br>mi princesa sin igual,<br>mi sueño hecho realidad.`,
  
  `Poema 2:<br><br>Las estrellas susurran tu nombre,<br>el viento lleva tu perfume.<br>Eres la melodía que me mueve,<br>mi todo, mi cielo, mi lume.<br><br>En cada latido, en cada suspiro,<br>te llevo conmigo, mi amor, mi giro.`,

  // Cartas
  `Carta 1:<br><br>Mi amor, cada día que pasa siento que te amo más. Tus palabras, tu risa, y hasta tu forma de enojarte me enamoran más.<br><br>Gracias por ser mi compañera de vida, mi inspiración y mi paz.<br><br>Siempre tuyo, David.`,

  `Carta 2:<br><br>Querida Ángela,<br>no hay un solo instante que no piense en ti.<br>Tu ternura y fuerza iluminan mi camino.<br><br>Espero algún día poder abrazarte sin distancia.<br><br>Con todo mi amor, David.`,

  // Mensajes tiernos
  `Mensaje 1:<br><br>Buenos días, mi berrinchuda hermosa. Espero que hoy tengas mil sonrisas para regalar.<br><br>Te amo muchísimo.`,

  `Mensaje 2:<br><br>Pinsheshita, cada momento contigo es un regalo que atesoro en el alma.<br><br>Gracias por ser mi todo.`,

  // Más poemas
  `Poema 3:<br><br>Tu voz es mi canción favorita,<br>tu risa mi melodía eterna.<br>En tus brazos encuentro el hogar,<br>y en tu amor, mi vida entera.`,

  // Más cartas
  `Carta 3:<br><br>Amada Ángela,<br>cuando pienso en ti, mi corazón late con fuerza y alegría.<br>Eres el sol que ilumina mis días y la luna que calma mis noches.<br><br>Te prometo cuidarte siempre.<br><br>David.`,

  // Más mensajes
  `Mensaje 3:<br><br><br><br>Mi amor por ti crece cada día.`,

  // Más textos para llenar hasta 19
  `Poema 4:<br><br>En el jardín de tus ojos,<br>florecen mis sueños y esperanzas.<br>Tu sonrisa es la brisa suave,<br>que acaricia mi alma cada día.`,

  `Carta 4:<br><br>Mi princesa,<br>este diario es un pequeño reflejo de lo mucho que te amo.<br>Gracias por ser mi compañera en esta aventura llamada vida.<br><br>Con amor, David.`,

  `Mensaje 4:<br><br>Contar estrellas contigo es mi plan perfecto para esta noche.<br>Te amo más de lo que las palabras pueden decir.`,

  `Poema 5:<br><br>Eres el fuego que enciende mi alma,<br>la luz que nunca se apaga.<br>Contigo, la vida es magia,<br>mi amor, mi dulce fragancia.`,

  `Carta 5:<br><br>Ángela,<br>solo quiero que sepas que cada día a tu lado es un regalo.<br>Gracias por ser tú.<br><br>David.`,

  `Mensaje 5:<br><br>Mi berrinchuda hermosa, cada día a tu lado es un sueño.<br>Te adoro.`,

  `Poema 6:<br><br>En cada latido siento tu presencia,<br>mi amor por ti no tiene ausencia.<br>Eres mi sol, mi paz y mi guía,<br>mi todo, mi alegría.`,

  `Carta 6:<br><br>Para mi pinsheshita,<br>no hay distancia que pueda apagar lo que siento.<br>Siempre te llevo en mi corazón.<br><br>David.`,

  `Mensaje 6:<br><br>Buenos días, mi amor. Solo quería recordarte que eres lo mejor que me ha pasado.`,
];

// Función para mezclar textos (Fisher-Yates)
function mezclar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Mezclamos los textos para que se muestren en orden aleatorio
mezclar(textos);

// Portada fija en la página 1
const portada = `
  <h2>Cositas que no puse en las otras páginas porque no sabía cómo, pero igual quiero que las leas 💌</h2>
  <p>Este diario es un pedacito de mi corazón, lleno de poemas, cartas y mensajes solo para ti, mi princesa.</p>
`;

// Función para mostrar página según número
function mostrarPagina(n) {
  paginaActual.textContent = `${n} / ${totalPaginas}`;
  if (n === 1) {
    contenido.innerHTML = portada;
  } else {
    // Mostrar textos mezclados de la página 2 a la 20 (índice 0 a 18)
    contenido.innerHTML = textos[n - 2];
  }
}

// Eventos para botones
prevBtn.addEventListener('click', () => {
  if (pagina > 1) {
    pagina--;
    mostrarPagina(pagina);
  }
});

nextBtn.addEventListener('click', () => {
  if (pagina < totalPaginas) {
    pagina++;
    mostrarPagina(pagina);
  }
});

// Mostrar la página inicial
mostrarPagina(pagina);
