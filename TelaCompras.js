window.onload = function() {
    let imagemDestino = document.querySelector(".imagemcomprar");
    let nomeProdutoDestino = document.querySelector(".NomeProduto");
    let PrecoProdutodestino = document.querySelector(".precocomprar");
    let DescProdutoDestino = document.querySelector(".desccomprar");

    let imagemSrc = localStorage.getItem("imagemSrc");
    let imagemAlt = localStorage.getItem("imagemAlt");
    let nomeProduto = localStorage.getItem("nomeProduto");
    let PrecoProduto = localStorage.getItem("PrecoProduto");
    let DescProduto = localStorage.getItem("DescProduto");

    if (imagemDestino && imagemSrc) {
        imagemDestino.src = imagemSrc;
        imagemDestino.alt = imagemAlt || "Imagem do produto";
    }

    if (nomeProdutoDestino && nomeProduto) {
        nomeProdutoDestino.textContent = nomeProduto;
    }
    if(PrecoProdutodestino && PrecoProduto){
        PrecoProdutodestino.textContent = PrecoProduto;
    }
    if(DescProdutoDestino && DescProduto){
        DescProdutoDestino.textContent = DescProduto;
    }

};
function adicionar() {
    let imagemSrc = localStorage.getItem("imagemSrc");
    let imagemAlt = localStorage.getItem("imagemAlt") || "Imagem do produto";
    let nomeProduto = localStorage.getItem("nomeProduto");
    let precoProduto = localStorage.getItem("PrecoProduto");

    // Obtém os produtos já armazenados no localStorage
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Cria um objeto do produto
    let produto = {
        imagemSrc: imagemSrc,
        imagemAlt: imagemAlt,
        nomeProduto: nomeProduto,
        precoProduto: precoProduto
    };

    // Adiciona o novo produto à lista de produtos no carrinho
    carrinho.push(produto);

    // Salva o carrinho atualizado no localStorage
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    // Aplica destaque ao ícone do carrinho
let icone = document.getElementById("icon_carrinho");
icone.classList.add("destacado");

// Remove o destaque após um tempo
setTimeout(() => {
    icone.classList.remove("destacado");
}, 800);

    
}

// Adiciona o evento de clique ao botão "adicionar ao carrinho"
document.getElementById("addcarrinho").addEventListener("click", adicionar);




