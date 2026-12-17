
const API_URL = `https://blog-tecnologia-ifup.onrender.com`;

const slug = new URLSearchParams(window.location.search).get("slug");

const cards = document.getElementById("cards");
const nomeCategoria = document.getElementById("nomeCategoria");
const quantidadePosts = document.getElementById("quantidadePosts");

async function carregarCategoria() {
    try {
        if (!slug) {
            throw new Error("Categoria não informada");
        }

        const response = await fetch(`${API_URL}/categoria/${slug}`);
        const resultado = await response.json();

        if (!response.ok) {
            throw new Error(resultado.error || "Erro ao buscar categoria");
        }

        const categoria = resultado.data;

        nomeCategoria.textContent = categoria.nome;

        const publicacoes = categoria.publicacoes;

        quantidadePosts.textContent =
            `${publicacoes.length} publicação(ões)`;

        cards.innerHTML = "";

        if (publicacoes.length === 0) {
            cards.textContent = "Ainda não existem publicações nesta categoria.";
            return;
        }

        publicacoes.forEach(post => {
            const card = document.createElement("article");
            card.classList.add("post-card");

            const imagem = document.createElement("img");
            imagem.src = post.imagem || "https://placehold.co/600x350?text=DevBlog";
            imagem.alt = post.titulo;

            const titulo = document.createElement("h3");
            titulo.textContent = post.titulo;

            const descricao = document.createElement("p");
            descricao.textContent = post.descricao;

            const data = document.createElement("span");
            data.textContent = new Date(post.criadoEm).toLocaleDateString("pt-BR");

            card.append(imagem, titulo, descricao, data);

            cards.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        nomeCategoria.textContent = "Não foi possível carregar a categoria.";
        cards.textContent = error.message;
    }
}

carregarCategoria();
