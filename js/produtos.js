const produtos = [
    { id: 1, nome: "Detroit: Become Human", preco: 119, imagem: "../img/detroit.jpg", link: "detroit.html"},
    { id: 2, nome: "Minecraft", preco: 99, imagem: "../img/mine.png", link: "Minecraft.html"},
    { id: 4, nome: "Slime Rancher", preco: 59.99, imagem: "../img/slime.png", link: "SlimeRancher.html"},
    { id: 5, nome: "The Binding of Isaac: Rebirth", preco: 98, imagem: "../img/tboi.jpg", link: "Tboi.html"},
    { id: 6, nome: "Five Nights at Freddy's: Security Breach", preco: 75, imagem: "../img/fnafsb.jpg", link: "FnafSB.html"},
    { id: 7, nome: "Risk of Rain 2", preco: 60, imagem: "../img/risk.png", link: "RiskofRain2.html"},
];

function renderizarProdutos() {
    const container = document.getElementById("lista-produtos");
    produtos.forEach(produto => {
        const col = document.createElement("div");
        col.className = "col-md-4";
        col.innerHTML = `
            <div class="card h-100 d-flex flex-column" style="height: 400px;">
                <a href="${produto.link}"> <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}" style="height: 380px; object-fit: cover;">
                <div class="card-body d-flex flex-column flex-grow-1">
                    <h5 class="card-title">${produto.nome}</h5>
                    <p class="card-text">R$ ${produto.preco.toFixed(2)}</p>
                    <div class="mt-auto">
                        <button class="btn btn-rosa w-100" onclick="adicionarCarrinho(${produto.id})">Adicionar ao Carrinho</button>
</div>
                </div>
            </div>
            <div style="margin-bottom: 5%;">
            </div>
        `;
        container.appendChild(col);
    });
}

function adicionarCarrinho(id) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    const produto = produtos.find(p => p.id === id);
    carrinho.push(produto);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Muito Obrigado!\nProduto foi adicionado ao carrinho!");
}

renderizarProdutos();
  
