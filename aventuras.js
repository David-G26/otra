const paginaDiv = document.getElementById("pagina");
const btnAnterior = document.getElementById("anterior");
const btnSiguiente = document.getElementById("siguiente");
const contadorPagina = document.getElementById("contadorPagina");

const paginas = [
  // Portada inicial
  {
    tipo: "portada",
    titulo: "Libro de Aventuras",
    subtitulo: "Cartas que viajan entre Perú y Argentina",
    contenido: `<p class="instruccion">Dale al botón "Siguiente" para empezar la historia.</p>`
  },

  // Primera historia (10 páginas) con tu texto 2 (porque esa es la que empieza con "Desde que nos despedimos...")
  {
    tipo: "historia",
    texto: `Desde que nos despedimos aquella noche, Ángela, mi corazón se llenó de un vacío enorme que ninguna distancia pudo llenar. Cada segundo sin ti parecía eterno, pero tu voz en mis mensajes era el único refugio que me mantenía fuerte.`
  },
  {
    tipo: "historia",
    texto: `Cada mensaje tuyo era un rayo de luz atravesando la distancia que nos separa. Angela, tu sonrisa se volvió mi motor, y aunque estábamos lejos, sentía que te tenía cerca en cada palabra que me escribías.`
  },
  {
    tipo: "historia",
    texto: `Imagino tus ojos, Angela, tan cerca que pudiera tocar la mirada y perderme en ella. Sueño con el día en que el tiempo y los kilómetros desaparezcan, y podamos vivir cada instante juntos sin límites.`
  },
  {
    tipo: "historia",
    texto: `Las horas se vuelven eternas, los días parecen siglos sin tu abrazo cálido que me hace sentir en casa. Pero aún así, guardo cada recuerdo y cada promesa como un tesoro invaluable.`
  },
  {
    tipo: "historia",
    texto: `Pero hay magia en nuestras palabras, un puente invisible que une Perú y Argentina. Ese hilo de amor nos mantiene conectados, resistiendo el paso del tiempo y la distancia.`
  },
  {
    tipo: "historia",
    texto: `Sueño con el día en que nuestras manos se entrelacen, sin pantallas ni fronteras, y pueda susurrarte al oído lo mucho que te amo, Angela, mi princesa fuerte y valiente.`
  },
  {
    tipo: "historia",
    texto: `Cada estrella que veo en el cielo es una promesa de que pronto estaremos juntos, compartiendo risas, sueños y ese amor que nació más allá de las fronteras.`
  },
  {
    tipo: "historia",
    texto: `No importa la distancia, porque te llevo conmigo en cada latido, Angela. Eres la razón por la que cada día vale la pena, y por la que nunca dejo de creer en nuestro destino.`
  },
  {
    tipo: "historia",
    texto: `Finalmente, aquel día llegó: te abracé fuerte, sintiendo tu piel y tu aliento, y en ese instante supe que todo el esfuerzo había valido la pena. Angela, mi amor, estamos juntos.`
  },
  {
    tipo: "historia",
    texto: `Y con un beso sellamos un sueño cumplido, el inicio de nuestra eternidad juntos. Nada podrá separarnos ahora, porque nuestro amor es más fuerte que cualquier distancia.`
  },

  // Página final primera historia
  {
    tipo: "final",
    titulo: "Fin de la primera historia",
    contenido: `<p class="instruccion">Gracias por leer esta historia. Dale a "Siguiente" para descubrir la próxima aventura.</p>`
  },

  // Portada segunda historia
  {
    tipo: "portada",
    titulo: "Nueva Historia",
    subtitulo: "Un amor que desafía la distancia",
    contenido: `<p class="instruccion">Pulsa "Siguiente" para sumergirte en esta nueva historia.</p>`
  },

  // Segunda historia (10 páginas) con tu texto 1 (la que empieza con "David y Ángela, separados por mares...")
  {
    tipo: "historia",
    texto: `David y Ángela, separados por mares y montañas, guardaban un secreto que nadie podía entender: un amor que desafiaba el tiempo y la distancia.`
  },
  {
    tipo: "historia",
    texto: `A pesar del tiempo y los kilómetros, su amor crecía fuerte y puro, más allá de toda lógica y razón. Cada día sin verse era una prueba que superaban con paciencia y ternura.`
  },
  {
    tipo: "historia",
    texto: `Cada noche, bajo el mismo cielo estrellado, se susurraban promesas que solo ellos entendían, soñando con el día en que finalmente podrían abrazarse sin miedo ni despedidas.`
  },
  {
    tipo: "historia",
    texto: `Las lágrimas de distancia se mezclaban con sonrisas al leer sus cartas llenas de sueños y planes compartidos, dibujando un futuro lleno de esperanza y felicidad.`
  },
  {
    tipo: "historia",
    texto: `El dolor de no poder abrazarse se transformaba en esperanza y fuerza para seguir adelante, porque sabían que cada sacrificio valdría la pena al estar juntos.`
  },
  {
    tipo: "historia",
    texto: `Hasta que un día, la espera terminó y las fronteras dejaron de ser barreras, cuando David tomó un avión con el corazón lleno de amor y la ilusión de volver a verla.`
  },
  {
    tipo: "historia",
    texto: `David voló hasta Argentina, con el corazón en la mano y mil latidos de amor en su pecho, listo para cerrar la distancia que tanto los había separado.`
  },
  {
    tipo: "historia",
    texto: `Al verse, las palabras sobraban: un abrazo cálido, un beso dulce, el fin de la soledad y el comienzo de un nuevo capítulo en sus vidas, juntos por fin.`
  },
  {
    tipo: "historia",
    texto: `Por fin juntos, sin distancia, sin espera, solo ellos y un futuro prometedor por delante, con promesas que cumplir y un amor que nunca dejaría de crecer.`
  },
  {
    tipo: "historia",
    texto: `Así termina esta historia, con el amor venciendo al tiempo y a la distancia, para siempre, porque cuando dos almas están destinadas, ningún obstáculo las separa.(Al menos, en esta historia sí te pude abrazar y besar, mi princesa :c)`
  },
];

let paginaActual = 0;

function mostrarPagina(index) {
  const pagina = paginas[index];

  // Construir contenido según tipo
  let html = "";
  if (pagina.tipo === "portada") {
    html = `<h1>${pagina.titulo}</h1><h2>${pagina.subtitulo}</h2>${pagina.contenido}`;
  } else if (pagina.tipo === "historia") {
    html = `<p>${pagina.texto}</p>`;
  } else if (pagina.tipo === "final") {
    html = `<h2>${pagina.titulo}</h2>${pagina.contenido}`;
  }

  paginaDiv.innerHTML = html;

  // Mostrar u ocultar botones segun página
  btnAnterior.classList.toggle("oculto", index === 0);
  btnSiguiente.classList.toggle("oculto", index === paginas.length - 1);

  // Actualizar contador
  contadorPagina.textContent = `Página ${index + 1} de ${paginas.length}`;
}

// Eventos botones
btnAnterior.addEventListener("click", () => {
  if (paginaActual > 0) {
    paginaActual--;
    mostrarPagina(paginaActual);
  }
});

btnSiguiente.addEventListener("click", () => {
  if (paginaActual < paginas.length - 1) {
    paginaActual++;
    mostrarPagina(paginaActual);
  }
});

// Mostrar primera página al cargar
mostrarPagina(paginaActual);
