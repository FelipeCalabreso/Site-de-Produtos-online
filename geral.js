window.onload = function() {
    let carrinhoDestino = document.querySelector(".conteudocarrinho");

    // Obtém os produtos armazenados no localStorage
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    if (carrinhoDestino) {
      if (carrinho.length === 0) {
    let vazioMsg = document.createElement("p");
    vazioMsg.textContent = "Seu carrinho está vazio";
    vazioMsg.classList.add("mensagem-vazio");
    carrinhoDestino.appendChild(vazioMsg);
    return; // impede o restante do código de executar
}
        carrinho.forEach((produto, index) => {
          
            // Cria a div do novo item com classe específica
            let novoItem = document.createElement("div");
            novoItem.classList.add("item-carrinho");

            // Cria a div para abrigar a imagem com classe "backimagem"
            let backImagem = document.createElement("div");
            backImagem.classList.add("backimagem");

            // Cria a imagem do produto e a insere dentro da div "backimagem"
            let img = document.createElement("img");
            img.src = produto.imagemSrc;
            img.alt = produto.imagemAlt;
            img.classList.add("carrinho-imagem");

            backImagem.appendChild(img); // Adiciona imagem à div "backimagem"

            // Cria o nome do produto com classe específica
            let nome = document.createElement("p");
            nome.textContent = produto.nomeProduto;
            nome.classList.add("carrinho-nome");

            // Cria o preço do produto com classe específica
            let preco = document.createElement("p");
            preco.textContent = `${produto.precoProduto}`;
            preco.classList.add("carrinho-preco");

            // Cria o botão de remover com classe específica
            let botaoRemover = document.createElement("button");
            botaoRemover.textContent = "x";
            botaoRemover.classList.add("btn-remover");

            // Adiciona evento para remover o produto do carrinho
            botaoRemover.addEventListener("click", function() {
                removerItemCarrinho(index);
            });

            // Adiciona os elementos dentro da nova div
            novoItem.appendChild(backImagem); // Adiciona a div "backimagem"
            novoItem.appendChild(nome);
            novoItem.appendChild(preco);
            novoItem.appendChild(botaoRemover);

            // Adiciona o novo item à div do carrinho
            carrinhoDestino.appendChild(novoItem);
            // Também adiciona os dados no recibo
           let recibo = document.getElementById("recibo");
           if (recibo) {
           let linhaRecibo = document.createElement("p");
           linhaRecibo.textContent = `${produto.nomeProduto} - ${produto.precoProduto}`;
          linhaRecibo.classList.add("linha-recibo"); // opcional para estilizar
          recibo.appendChild(linhaRecibo);
}
        });
        // Calcula o total dos preços
let total = carrinho.reduce((soma, produto) => {
    // Remove caracteres não numéricos e converte para número
    let precoNumerico = parseFloat(produto.precoProduto.replace(/[^\d.,]/g, '').replace(',', '.'));
    return soma + precoNumerico;
}, 0);

// Exibe o total formatado no elemento "precototal"
let precoTotalElemento = document.getElementById("precototal");
if (precoTotalElemento) {
    precoTotalElemento.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
} else {
    console.error("Erro: não foi possível encontrar o elemento 'precototal'.");
}
    } else {
        console.error("Erro: não foi possível encontrar a div do carrinho.");
    }
};
// Função para remover um item do carrinho
function removerItemCarrinho(index) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Remove o item pelo índice
    carrinho.splice(index, 1);

    // Atualiza o localStorage
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    // Atualiza visualmente o total
    

    // Recarrega a página
    window.location.reload();
}
function finalizar() {
    // Limpa o carrinho do localStorage
    localStorage.removeItem("carrinho");
    // Limpa o conteúdo do recibo
  // Remove apenas os elementos com a classe "linha-recibo"
document.querySelectorAll(".linha-recibo").forEach(elemento => {
    elemento.remove();
});

    // Atualiza a interface, se necessário (pode recarregar ou limpar a div)
    let carrinhoDestino = document.querySelector(".conteudocarrinho");
    if (carrinhoDestino) {
        carrinhoDestino.innerHTML = "";
    }

    // Atualiza o valor total para R$ 0,00
    let precoTotalElemento = document.getElementById("precototal");
    if (precoTotalElemento) {
        precoTotalElemento.textContent = "Total: R$ 0,00";
    }
    
    // Exibe o alerta de sucesso
    alert("Compra feita com sucesso!");
    // Se o carrinho foi finalizado, exibe a mensagem de carrinho vazio
if (carrinhoDestino) {
    let vazioMsg = document.createElement("p");
    vazioMsg.textContent = "Seu carrinho está vazio";
    vazioMsg.classList.add("mensagem-vazio");
    carrinhoDestino.appendChild(vazioMsg);
}
}









  




