const btnToggle = document.getElementById('toggleMensaje');
const mensaje = document.getElementById('mensajeTexto');

btnToggle.addEventListener('click', () => {
  const isVisible = mensaje.classList.toggle('mostrar');

  btnToggle.textContent = isVisible
    ? '💌 Ocultar mensaje'
    : '💌 Mostrar mensaje';

  btnToggle.setAttribute('aria-expanded', isVisible);
  mensaje.setAttribute('aria-hidden', !isVisible);
});
