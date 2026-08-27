document.querySelectorAll(".adicionar").forEach(function (botao) {

    botao.addEventListener("click", function () {

        botao.innerText = "Adicionado ✓";
        botao.style.backgroundColor = "#176b5b";

        setTimeout(function () {
            botao.innerText = "Adicionar ao carrinho";
            botao.style.backgroundColor = "#f29a4a";
        }, 1200);

    });

});

const filtros = document.querySelectorAll(".filtro input");
const pesquisa = document.querySelector("#pesquisa");
const totalProdutos = document.querySelector("#totalProdutos");
const ordenar = document.querySelector("#ordenar");
const produtos = document.querySelectorAll(".produto");
const listaProdutos = document.querySelector("#listaProdutos");

function filtrarProdutos() {

    if (!produtos.length) {
        return;
    }

    const categorias = Array.from(
        document.querySelectorAll('input[name="categoria"]:checked')
    ).map(function (item) {
        return item.value;
    });

    const pets = Array.from(
        document.querySelectorAll('input[name="pet"]:checked')
    ).map(function (item) {
        return item.value;
    });

    const texto = pesquisa ? pesquisa.value.toLowerCase() : "";
    const encontrados = [];

    produtos.forEach(function (produto) {

        const nome = produto.querySelector("h3").innerText.toLowerCase();
        const categoria = produto.dataset.categoria;
        const pet = produto.dataset.pet;

        const categoriaOk =
            categorias.length === 0 || categorias.includes(categoria);

        const petOk =
            pets.length === 0 || pets.includes(pet);

        const pesquisaOk =
            nome.includes(texto);

        if (categoriaOk && petOk && pesquisaOk) {
            produto.style.display = "block";
            encontrados.push(produto);
        } else {
            produto.style.display = "none";
        }

    });

    if (totalProdutos) {
        totalProdutos.innerText = encontrados.length;
    }
}

filtros.forEach(function (filtro) {
    filtro.addEventListener("change", filtrarProdutos);
});

if (pesquisa) {
    pesquisa.addEventListener("input", filtrarProdutos);
}

if (ordenar) {
    ordenar.addEventListener("change", function () {

        const lista = Array.from(produtos);

        if (ordenar.value === "menor") {
            lista.sort(function (a, b) {
                return Number(a.dataset.preco) - Number(b.dataset.preco);
            });
        }

        if (ordenar.value === "maior") {
            lista.sort(function (a, b) {
                return Number(b.dataset.preco) - Number(a.dataset.preco);
            });
        }

        lista.forEach(function (produto) {
            listaProdutos.appendChild(produto);
        });

    });
}

const formulario = document.querySelector("#formulario");

if (formulario) {

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const botao = formulario.querySelector(".botao-enviar");

        botao.innerText = "Mensagem enviada ✓";
        botao.style.backgroundColor = "#176b5b";

        formulario.reset();

        setTimeout(function () {
            botao.innerText = "Enviar mensagem";
            botao.style.backgroundColor = "#f29a4a";
        }, 1800);

    });

}
