const formulario = document.getElementById("formBusca");
const campoNome = document.getElementById("nome");
const container = document.getElementById("personagens");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nome = campoNome.value.trim();

    if (!nome) {
        mensagem.textContent = "Digite um personagem!";
        return;
    }

    container.innerHTML = "";
    mensagem.textContent = "Carregando...";

    try {
        const resposta = await axios.get(
            "https://dragonball-api.com/api/characters",
            {
                params: {
                    name: nome
                }
            }
        );

        const personagens = resposta.data;

        if (personagens.length === 0) {
            mensagem.textContent = "Nenhum personagem encontrado!";
            return;
        }

        mensagem.textContent = "";

        personagens.forEach((personagem) => {

            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${personagem.image}" alt="${personagem.name}">
                <h2>${personagem.name}</h2>
                <p>Raça: ${personagem.race}</p>
                <p>Ki: ${personagem.ki}</p>
            `;

            container.appendChild(card);
        });

    } catch (erro) {
        mensagem.textContent = "Erro ao consultar a API!";
        console.log(erro);
    }
});