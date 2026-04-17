const formulario = document.querySelector('#meu-formulario');

if (formulario) {
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        const nome = document.querySelector('#nome').value.trim();
        const email = document.querySelector('#email').value.trim();
        const mensagem = document.querySelector('#mensagem').value.trim();

        if (!nome || !email || !mensagem) {
            alert('Por favor, preencha todos os campos.');
        } else {
            alert('Mensagem enviada com sucesso!');
            formulario.reset();
        }
    });
}

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

if (toggleBtn) {
    toggleBtn.textContent = "☀️";

    toggleBtn.addEventListener("click", () => {
        body.classList.toggle("light-theme");

        if (body.classList.contains("light-theme")) {
            toggleBtn.textContent = "🌙"; 
        } else {
            toggleBtn.textContent = "☀️";
        }
    });
}

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

    const linksMenu = document.querySelectorAll("#menu a");

    linksMenu.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
        });
    });
}

const projetos = [
    {
        titulo: "Projeto 1: Site de Portfólio",
        descricao: "Sistema de cadastro de usuários com backend simples.",
        link: "https://github.com/natanaelsouzaaa26-svg/PORTFOLIO_NATANAEL"
    },
    {
        titulo: "Projeto 2: Aplicativo de Tarefas",
        descricao: "Site de e-commerce com carrinho de compras.",
        link: "https://github.com/natanaelsouzaaa26-svg/PORTFOLIO_NATANAEL"
    },
    {
        titulo: "Projeto 3: Site para Provedor",
        descricao: "Loja de roupas com catálogo e filtros.",
        link: "https://github.com/natanaelsouzaaa26-svg/PORTFOLIO_NATANAEL"
    }
];

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');

    if (!container) return;

    container.innerHTML = "";

    projetos.forEach(projeto => {
        const card = `
            <div class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank" class="link-projeto">
                    Ver Projeto no GitHub
                </a>
            </div>
        `;

        container.innerHTML += card;
    });
}

renderizarProjetos();