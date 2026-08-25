// BOTÓN MODO OSCURO

const modoBtn = document.getElementById("modoBtn");

modoBtn.addEventListener("click", function () {

    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {

        modoBtn.textContent = "☀️";

    } else {

        modoBtn.textContent = "🌙";

    }

});


// PROYECTOS

function mostrarProyecto(nombre) {

    alert(
        "Has seleccionado: " +
        nombre +
        "\n\nPróximamente podrás ver más información."
    );

}


// FORMULARIO

const formulario = document.getElementById("contactForm");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    alert(
        "Gracias " +
        nombre +
        ". Tu mensaje fue enviado correctamente."
    );

    formulario.reset();

});