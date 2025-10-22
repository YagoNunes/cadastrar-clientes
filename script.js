const baseURL = "https://crudcrud.com/api/e039e7535a1346c890bf0f1f31fdb969/clientes";

const form = document.getElementById("form-cliente");
const lista = document.getElementById("lista-clientes");

// --- Cadastrar Cliente ---
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nome || !email) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const resposta = await fetch(baseURL, {
            method: "POST", //→ Estamos enviando dados para criar um novo recurso no servidor.
            headers: { "Content-Type": "application/json" }, //Diz ao servidor que estamos enviando dados em formato JSON.
            body: JSON.stringify({ nome, email }), //Converte o objeto { nome, email } em JSON para enviar na requisição.
        });

        if (resposta.ok) {
            console.log("Cliente cadastrado!");
            form.reset();//Limpa todos os campos do formulário, deixando-o vazio.
            listarClientes();//Presumivelmente é uma função que atualiza a lista de clientes na tela, refletindo o novo cadastro.
        } else {
            console.error("Erro ao cadastrar cliente.");
        }
    } catch (erro) {
        console.error("Erro de conexão:", erro);
    }
});

// --- Listar Clientes ---
async function listarClientes() { // async indica que essa é uma função assincrona
    lista.innerHTML = "<li>Carregando...</li>";

    try {
        const resposta = await fetch(baseURL); 
        //await faz o JavaScript esperar a resposta sem travar a página.
        //fetch Faz uma requisição HTTP para a URL da API (baseURL).
        const clientes = await resposta.json();

        lista.innerHTML = "";

        clientes.forEach((cliente) => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span>${cliente.nome} - ${cliente.email}</span>
                <button class="excluir" data-id="${cliente._id}">Excluir</button>
            `;
            lista.appendChild(li);
        });

    } catch (erro) {
        console.error("Erro ao listar clientes:", erro);
        lista.innerHTML = "<li>Erro ao carregar lista.</li>";
    }
}

// --- Excluir Cliente ---
lista.addEventListener("click", async (e) => {
    if (e.target.classList.contains("excluir")) {
        const id = e.target.getAttribute("data-id");
        if (confirm("Deseja excluir este cliente?")) {
            try {
                const resposta = await fetch(`${baseURL}/${id}`, { method: "DELETE" });
                if (resposta.ok) {
                    listarClientes();
                } else {
                    console.error("Erro ao excluir cliente.");
                }
            } catch (erro) {
                console.error("Erro de conexão:", erro);
            }
        }
    }
});

// --- Carrega lista ao iniciar ---
listarClientes();
