function openEnvelope() {
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letterScreen");

    // Evita abrir la carta varias veces
    if (letter.classList.contains("show")) {
        return;
    }

    // Abre el sobre
    envelope.classList.add("open");

    // Muestra la carta después de la animación
    setTimeout(() => {
        letter.classList.add("show");
    }, 1100);
}

function closeLetter() {
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letterScreen");

    // Cierra la carta
    letter.classList.remove("show");

    // Cierra el sobre
    envelope.classList.remove("open");
}
