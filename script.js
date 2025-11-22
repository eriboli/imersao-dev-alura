let dados = [];
//let cardContainer = document.querySelector(".card-container"); //Added by Gemini

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function renderizarCards(dados) {
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.ano}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
            `;
        cardContainer.appendChild(article);
    }
}

const cardContainer = document.querySelector('.card-container');
const campoBusca = document.querySelector('input[type="text"]');
let artigos = [];

async function carregarDados() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error('Erro ao carregar os dados: ' + response.statusText);
        }
        artigos = await response.json();
        exibirCards(artigos);
    } catch (error) {
        console.error('Falha na requisição:', error);
        cardContainer.innerHTML = '<p>Não foi possível carregar os artigos. Tente novamente mais tarde.</p>';
    }
}

function exibirCards(listaDeArtigos) {
    cardContainer.innerHTML = '';

    if (listaDeArtigos.length === 0) {
        cardContainer.innerHTML = '<p>Nenhum artigo encontrado para o termo buscado.</p>';
        return;
    }

    listaDeArtigos.forEach(artigo => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <h2>${artigo.nome}</h2>
            <p>${artigo.ano}</p>
            <p>${artigo.descricao}</p>
            <a href="${artigo.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(card);
    });
}

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    if (!termoBusca) {
        exibirCards(artigos);
        return;
    }

    const resultadoBusca = artigos.filter(artigo => 
        artigo.nome.toLowerCase().includes(termoBusca) || 
        artigo.descricao.toLowerCase().includes(termoBusca)
    );

    exibirCards(resultadoBusca);
}

// Adiciona um listener para buscar ao pressionar Enter no campo de busca
campoBusca.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        iniciarBusca();
    }
});

// Carrega os dados iniciais quando a página é carregada
document.addEventListener('DOMContentLoaded', carregarDados);

