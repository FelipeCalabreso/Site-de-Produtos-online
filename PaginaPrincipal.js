    var radio = document.querySelector('.manual-btn')
    var cont = 1

document.getElementById('imagem-1').checked = true

setInterval(() => {
    proximaImg()
},4000)

function proximaImg(){
    cont++

    if(cont>3){
        cont=1
    }

    document.getElementById('imagem-'+cont).checked = true
}
function comprar(event) {
    let botaoClicado = event.target;
    let card = botaoClicado.closest(".card");

    if (card) {
        let imagemOriginal = card.querySelector(".imagemproduto");
        let nomeProduto = card.querySelector(".nomeproduto");
        let PrecoProduto = card.querySelector(".original");
        let DescProduto = card.querySelector(".descproduto");

        if (imagemOriginal) {
            localStorage.setItem("imagemSrc", imagemOriginal.src);
            localStorage.setItem("imagemAlt", imagemOriginal.alt);
        }

        if (nomeProduto) {
            localStorage.setItem("nomeProduto", nomeProduto.textContent);
        }
        if (PrecoProduto){
            localStorage.setItem("PrecoProduto", PrecoProduto.textContent);
        }
        if (DescProduto){
            localStorage.setItem("DescProduto", DescProduto.textContent);
        }
    }
       

    // Redireciona para a página de compras
    window.location.href = "TelaCompras.html";
}
function acinzentar(){
    let elementos = document.getElementsByClassName("precocheio");
    for(let i = 0; i < elementos.length; i++){
        elementos[i].classList.toggle("acinzentado"); // Alterna a classe
    }
}
document.querySelectorAll(".botaocateg").forEach((item, index) => {
    item.addEventListener("click", () => {
        let tituloId = "titulo" + (index + 1); // Gera o ID do elemento de destino
        let destino = document.getElementById(tituloId);
        destino.scrollIntoView({ behavior: "smooth" }); // Rolagem suave até o destino
    });
});











