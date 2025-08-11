document.querySelectorAll(".flor").forEach(flor => {
    flor.addEventListener("click", () => {
        const mensaje = flor.getAttribute("data-mensaje");
        const mensajeDiv = document.getElementById("mensaje");
        mensajeDiv.textContent = mensaje;
        mensajeDiv.classList.remove("mensaje-oculto");
    });
});
