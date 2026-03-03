const afiliadoID = "SEU_ID_AQUI"; // coloque seu ID do Mercado Livre

async function buscar() {
    const termo = document.getElementById("pesquisa").value;
    const container = document.getElementById("produtos");

    container.innerHTML = "Carregando...";

    try {
        const resposta = await fetch(`http://localhost:3000/produtos?q=${termo}`);
        const dados = await resposta.json();

        container.innerHTML = "";

        dados.results.slice(0, 12).forEach(produto => {
            container.innerHTML += `
                <div class="card">
                    <img src="${produto.thumbnail}" />
                    <h3>${produto.title}</h3>
                    <p>R$ ${produto.price}</p>
                    <a href="${produto.permalink}?_xid=${afiliadoID}" target="_blank">
                        Comprar
                    </a>
                </div>
            `;
        });

    } catch (erro) {
        container.innerHTML = "Erro ao buscar produtos.";
        console.log(erro);
    }
}