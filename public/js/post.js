const API_URL = `https://blog-tecnologia-ifup.onrender.com`


const token = localStorage.getItem('token')

document.getElementById("postFormulario").addEventListener("submit", async function (event) {
    event.preventDefault()

    const form = document.getElementById("postFormulario")

    const formData = new FormData(form)

    const response = await fetch(`${API_URL}/posts/criar_post`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: formData
    })

    const resultado = await response.json()

    const mensagem = document.getElementById("mensagem")

    if(response.ok){
        mensagem.textContent = resultado.data.message
        mensagem.style.color = "green";

        setTimeout(() => {
            window.location.href = "/"
        }, 1500)
    } else{
        if(resultado.erros) {
            mensagem.innerHTML = resultado.errors.map(erro => erro.mensagem).join("<br>")
        } else{
            mensagem.textContent = resultado.error
        }

        mensagem.style.color = "red"
    }
})

async function carregarCategorias() {
    const response = await fetch(`${API_URL}/categoria/`)

    if (!response.ok) {
        throw new Error("Erro ao carregar categorias")
    }

    const resposta = await response.json()


    const select = document.getElementById("categoria")

    resposta.data.forEach(categoria => {
        const option = document.createElement("option")
        option.value = categoria.id

        option.textContent = categoria.nome
        select.appendChild(option)
    });
}

carregarCategorias()