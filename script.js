// animação suave ao carregar

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// mensagem do formulário

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

    form.reset();

});