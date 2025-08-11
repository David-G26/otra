const cajaNotas = document.getElementById('cajaNotas');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('closeModalBtn');

const mensajes = [
  "Eres mi razón para sonreír cada día 💖",
  "Cada pensamiento contigo me hace volar ✨",
  "Tus mensajes son mi tesoro más preciado 💌",
  "Amarte es lo más dulce que me ha pasado 🍯",
  "Cada día contigo es un poema de amor 📜",
  "Eres mi dulce suspiro y mi paz interior 🌸",
  "Quiero llenar tus días de abrazos y risas 🤗",
  "Tus palabras me abrazan el alma sin verte 💞",
  "Contigo aprendí el verdadero significado de amar 💕",
  "Eres la melodía que alegra mi corazón 🎶"
];

// Función para crear las notas
function crearNotas() {
  for (let i = 0; i < mensajes.length; i++) {
    const nota = document.createElement('div');
    nota.classList.add('nota');

    // Crear frente y atrás
    const frente = document.createElement('div');
    frente.classList.add('front');
    frente.textContent = `Nota ${i + 1}`;

    const atras = document.createElement('div');
    atras.classList.add('back');
    atras.textContent = mensajes[i];

    nota.appendChild(frente);
    nota.appendChild(atras);

    // Evento para girar la nota al hacer click
    nota.addEventListener('click', () => {
      if (!nota.classList.contains('flipped')) {
        nota.classList.add('flipped');
      }
    });

    cajaNotas.appendChild(nota);
  }

  // Crear la nota 11 especial
  const nota11 = document.createElement('div');
  nota11.classList.add('nota');

  const frente11 = document.createElement('div');
  frente11.classList.add('front');
  frente11.textContent = 'Nota 11';

  const atras11 = document.createElement('div');
  atras11.classList.add('back');
  atras11.textContent = 'Cada día sumará una notita más ❤️';

  nota11.appendChild(frente11);
  nota11.appendChild(atras11);

  // Al hacer click en la nota 11, se abre el modal en lugar de girar
  nota11.addEventListener('click', () => {
    modal.style.display = 'flex';
  });

  cajaNotas.appendChild(nota11);
}

// Cerrar el modal al hacer click en el botón
closeModalBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Mostrar el modal al cargar la página
window.onload = () => {
  crearNotas();
  modal.style.display = 'flex';
};
