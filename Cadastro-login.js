let card = document.querySelector(".card");
let loginButton = document.querySelector(".loginButton")
let cadastroButton = document.querySelector(".cadastroButton")

loginButton.onclick = () => {
    card.classList.remove("cadastroActive");
    card.classList.add("loginActive");
}

cadastroButton.onclick = () => {
    card.classList.remove("loginActive");
    card.classList.add("cadastroActive");
}

document.getElementById("btnEntrar").addEventListener("click", function() {
    event.preventDefault();
    console.log("Botão clicado!");
    window.location.href = "PaginaPrincipal.html";
});
