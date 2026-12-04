const campo = document.querySelector("#capfav");
const botao = document.querySelector("#botao");
const lista = document.querySelector("#lista");
const aviso = document.querySelector("#aviso");
const chave = "wdd131-s05-capitulos";

let arrayCapitulos = obterListaDeCapitulos() || [];
arrayCapitulos.forEach(capitulo => exibirLista(capitulo));

botao.addEventListener("click", adicionarCapitulo);
campo.addEventListener("keydown", evento => {
    if (evento.key === "Enter") adicionarCapitulo();
});

function adicionarCapitulo() {
    const capitulo = campo.value.trim();
    if (capitulo !== "") {
        exibirLista(capitulo);
        arrayCapitulos.push(capitulo);
        definirListaDeCapitulos();
        campo.value = "";
    }
    campo.focus();
}

function exibirLista(item) {
    const li = document.createElement("li");
    const texto = document.createElement("span");
    texto.textContent = item;
    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.textContent = "❌";
    botaoExcluir.classList.add("delete");
    botaoExcluir.setAttribute("aria-label", `Excluir ${item}`);
    li.append(texto, botaoExcluir);
    lista.appendChild(li);

    botaoExcluir.addEventListener("click", () => {
        const indice = Array.from(lista.children).indexOf(li);
        excluirCapitulo(item, indice);
        li.remove();
        campo.focus();
    });
}

function definirListaDeCapitulos() {
    try {
        localStorage.setItem(chave, JSON.stringify(arrayCapitulos));
        aviso.textContent = "";
    } catch {
        aviso.textContent = "Não foi possível salvar no navegador.";
    }
}

function obterListaDeCapitulos() {
    try {
        const salvos = JSON.parse(localStorage.getItem(chave));
        return Array.isArray(salvos) ? salvos.filter(item => typeof item === "string") : null;
    } catch {
        aviso.textContent = "Não foi possível recuperar os capítulos salvos.";
        return null;
    }
}

function excluirCapitulo(capitulo, indice) {
    // O texto está separado do botão: não é necessário remover o símbolo ❌.
    // A posição distingue capítulos repetidos, mantendo a exclusão individual.
    arrayCapitulos = arrayCapitulos.filter((item, posicao) => item !== capitulo || posicao !== indice);
    definirListaDeCapitulos();
}
