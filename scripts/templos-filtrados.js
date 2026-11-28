
const menuButton = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');

menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );

    menuButton.textContent = isOpen ? '✕' : '☰';
});

document.querySelector('#ano-atual').textContent = new Date().getFullYear();

document.querySelector('#ultima-modificacao').textContent = document.lastModified;


function exibirTemplos(lista) {
    const galeria = document.querySelector(".galeria");
    galeria.replaceChildren();

    lista.forEach((templo) => {
        const cartao = document.createElement("article");
        cartao.classList.add("cartao-templo");

        const titulo = document.createElement("h2");
        titulo.textContent = templo.nomeDoTemplo;

        const local = document.createElement("p");
        local.textContent = `Localização: ${templo.localizacao}`;

        const data = document.createElement("p");
        data.textContent = `Consagração: ${templo.consagracao}`;

        const area = document.createElement("p");
        area.textContent = `Área: ${templo.area.toLocaleString("pt-BR")} pés²`;

        const imagem = document.createElement("img");
        imagem.src = templo.urlDaImagem;
        imagem.alt = `Vista do Templo de ${templo.nomeDoTemplo}`;
        imagem.loading = "lazy";

        cartao.append(titulo, local, data, area, imagem);
        galeria.appendChild(cartao);
    });
}

exibirTemplos(templos);


document.querySelectorAll("#navigation a[data-filtro]").forEach((link) => {
    link.addEventListener("click", (evento) => {
        evento.preventDefault();
        const filtro = link.dataset.filtro;
        let lista = templos;

        if (filtro === "antigos") {
            lista = templos.filter(templo => Number(templo.consagracao.slice(0, 4)) < 1900);
        } else if (filtro === "novos") {
            lista = templos.filter(templo => Number(templo.consagracao.slice(0, 4)) > 2000);
        } else if (filtro === "grandes") {
            lista = templos.filter(templo => templo.area > 90000);
        } else if (filtro === "pequenos") {
            lista = templos.filter(templo => templo.area < 10000);
        }

        exibirTemplos(lista);
    });
});

