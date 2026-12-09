// ==========================================
// CATEGORIAS DOS TEMPLOS
// ==========================================

const categoriasCatalogo = [
    {
        valor: "dedicado",
        titulo: "Templos dedicados",
        data: "dedicacao"
    },
    {
        valor: "em-construcao",
        titulo: "Templos em construção",
        data: "inicioConstrucao"
    },
    {
        valor: "anunciado",
        titulo: "Templos anunciados",
        data: "anuncio"
    }
];

// ==========================================
// CONTROLE DAS IMAGENS
// ==========================================

const imagensLocais = new Set([
    "sao-paulo",
    "recife",
    "porto-alegre",
    "campinas",
    "curitiba",
    "manaus",
    "fortaleza",
    "rio-de-janeiro",
    "belem",
    "brasilia",
    "salvador",
    "belo-horizonte"
]);

const fontesImagens = {
    "sao-paulo": "https://www.churchofjesuschrist.org/media/image/sao-paulo-brazil-temple-lds-e2ed87c?lang=eng",
    "recife": "https://www.churchofjesuschrist.org/media/image/recife-brazil-temple-lds-74d57ce?lang=eng",
    "porto-alegre": "https://www.churchofjesuschrist.org/media/image/porto-alegre-brazil-temple-lds-4e35ef2?lang=eng",
    "campinas": "https://www.churchofjesuschrist.org/media/image/campinas-brazil-temple-morning-67be83e?lang=eng",
    "curitiba": "https://www.churchofjesuschrist.org/media/image/curitiba-brazil-temple-lds-4a92921?lang=eng",
    "manaus": "https://www.churchofjesuschrist.org/media/image/manaus-brazil-temple-lds-1960ac6?lang=eng",
    "fortaleza": "https://www.churchofjesuschrist.org/media/image/exterior-fortaleza-temple-bc05b10?lang=eng",
    "rio-de-janeiro": "https://www.churchofjesuschrist.org/media/image/rio-de-janeiro-brazil-temple-001db73?lang=eng",
    "belem": "https://www.churchofjesuschrist.org/media/image/belem-brazil-temple-exterior-588d3a2?lang=eng",
    "brasilia": "https://www.churchofjesuschrist.org/media/image/20230330_082949_BLima_BrasiliaTemple_Exteriors_DSC00563.-e187eb4?lang=eng",
    "salvador": "https://www.churchofjesuschrist.org/temples/details/salvador-brazil-temple?lang=por",
    "belo-horizonte": "https://www.churchofjesuschrist.org/temples/details/belo-horizonte-brazil-temple?lang=por"
};

const imagensPublicas = new Set([
    "sao-paulo",
    "recife",
    "porto-alegre",
    "campinas",
    "curitiba",
    "manaus",
    "fortaleza",
    "rio-de-janeiro",
    "belem",
    "brasilia",
    "salvador",
    "belo-horizonte"
]);

const ambienteLocal = [
    "localhost",
    "127.0.0.1"
].includes(location.hostname);

// ==========================================
// ESTADOS BRASILEIROS
// ==========================================

const estadosCatalogo = {
    AL: "Alagoas",
    AM: "Amazonas",
    BA: "Bahia",
    CE: "Ceará",
    DF: "Distrito Federal",
    ES: "Espírito Santo",
    GO: "Goiás",
    MG: "Minas Gerais",
    MS: "Mato Grosso do Sul",
    PA: "Pará",
    PB: "Paraíba",
    PE: "Pernambuco",
    PI: "Piauí",
    PR: "Paraná",
    RJ: "Rio de Janeiro",
    RN: "Rio Grande do Norte",
    RS: "Rio Grande do Sul",
    SC: "Santa Catarina",
    SP: "São Paulo"
};

// ==========================================
// NORMALIZAÇÃO DA PESQUISA
// ==========================================

function normalizarBusca(valor) {

    return valor.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// ==========================================
// FORMATAÇÃO DAS DATAS
// ==========================================

function formatarDataTemplo(data) {

    if (!data) return "Ainda não realizada";

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}

// ==========================================
// CRIAÇÃO DOS ELEMENTOS HTML
// ==========================================

function criarElementoTemplo(tag, texto, classe) {

    const elemento = document.createElement(tag);

    if (texto !== undefined) {
        elemento.textContent = texto;
    }

    if (classe) {
        elemento.className = classe;
    }

    return elemento;
}

// ==========================================
// CRIAÇÃO DOS CARTÕES
// ==========================================

function criarCartaoTemplo(templo, categoria) {

    const cartao = criarElementoTemplo(
        "article",
        undefined,
        "cartao-templo"
    );

    cartao.append(
        criarElementoTemplo("h4", templo.nome)
    );

    // Controle das imagens disponíveis

    const avisoImagem = criarElementoTemplo(
        "p",
        "Consulte a página oficial para ver imagens e informações.",
        "sem-imagem"
    );

    const podeExibir =
        imagensPublicas.has(templo.id) ||
        (ambienteLocal && imagensLocais.has(templo.id));

    if (podeExibir) {

        const figura = document.createElement("figure");

        const imagem = document.createElement("img");

        imagem.src = `imagens/templos/${templo.id}.webp`;

        imagem.alt = `Imagem externa de ${templo.nome}`;

        imagem.loading = "lazy";

        imagem.addEventListener("error", () => {
            figura.replaceWith(avisoImagem);
        });

        const linkImagem = document.createElement("a");

        linkImagem.href = fontesImagens[templo.id] ?? templo.fonte;
        linkImagem.target = "_blank";
        linkImagem.rel = "noopener noreferrer";

        linkImagem.append(imagem);

        figura.append(linkImagem);

        cartao.append(figura);

    } else {

        cartao.append(avisoImagem);
    }

    // Informações principais

    cartao.append(

        criarElementoTemplo(
            "p",
            `${templo.cidade} — ${templo.estado} | ${templo.regiao}`
        ),

        criarElementoTemplo(
            "p",
            `Situação: ${categoria.titulo}`
        ),

        criarElementoTemplo(
            "p",
            `Anúncio: ${formatarDataTemplo(templo.anuncio)}`
        )
    );

    // Data de início da construção

    if (templo.inicioConstrucao) {

        cartao.append(
            criarElementoTemplo(
                "p",
                `Início da construção: ${formatarDataTemplo(templo.inicioConstrucao)}`
            )
        );
    }

    // Data da dedicação

    if (templo.dedicacao) {

        cartao.append(
            criarElementoTemplo(
                "p",
                `Dedicação: ${formatarDataTemplo(templo.dedicacao)}`
            )
        );
    }

    // Link para a fonte oficial

    const fonte = criarElementoTemplo(
        "a",
        "Consultar informações oficiais"
    );

    fonte.href = templo.fonte;

    cartao.append(fonte);

    cartao.append(criarAreaRelatos(templo));

    return cartao;

}

// ==========================================
// PESQUISA, FILTROS E ORDENAÇÃO
// ==========================================

function atualizarCatalogo() {

    const pesquisa = document.querySelector("#pesquisa");

    const filtro = document.querySelector("#filtro-situacao");

    const ordem = document.querySelector("#ordenacao");

    const catalogo = document.querySelector("#catalogo-templos");

    const resumo = document.querySelector("#resumo-templos");

    const termo = normalizarBusca(pesquisa.value);

    const resultados = templos.filter(templo => {

        const texto = normalizarBusca(
            `${templo.nome} ${templo.cidade} ${templo.estado} ${estadosCatalogo[templo.estado] ?? ""} ${templo.regiao}`
        );

        return texto.includes(termo) &&
            (
                filtro.value === "todos" ||
                templo.situacao === filtro.value
            );

    });

    catalogo.replaceChildren();

    resumo.textContent =
        `${resultados.length} de ${templos.length} templos encontrados.`;

    // Caso nenhum templo seja encontrado

    if (!resultados.length) {

        catalogo.append(
            criarElementoTemplo(
                "p",
                "Nenhum templo encontrado."
            )
        );

        return;
    }

    // Organização por categoria

    categoriasCatalogo.forEach(categoria => {

        const grupo = resultados.filter(
            t => t.situacao === categoria.valor
        );

        if (!grupo.length) return;

        // Ordenação cronológica

        grupo.sort((a, b) => {

            const comparacao =
                (a[categoria.data] ?? "")
                    .localeCompare(b[categoria.data] ?? "");

            return ordem.value === "recentes"
                ? -comparacao
                : comparacao;
        });

        // Criação da seção de cada categoria

        const secao = criarElementoTemplo(
            "section",
            undefined,
            "grupo-templos"
        );

        const grade = criarElementoTemplo(
            "div",
            undefined,
            "grade-templos"
        );

        secao.append(
            criarElementoTemplo(
                "h3",
                `${categoria.titulo} (${grupo.length})`
            )
        );

        // Geração dos cartões

        grupo.forEach(templo => {

            grade.append(
                criarCartaoTemplo(templo, categoria)
            );
        });

        secao.append(grade);

        catalogo.append(secao);

    });
}

// ==========================================
// INICIALIZAÇÃO DO CATÁLOGO
// ==========================================

function iniciarCatalogo() {

    if (!document.querySelector("#catalogo-templos")) {
        return;
    }

    document.querySelector("#pesquisa")
        .addEventListener("input", atualizarCatalogo);

    document.querySelector("#filtro-situacao")
        .addEventListener("change", atualizarCatalogo);

    document.querySelector("#ordenacao")
        .addEventListener("change", atualizarCatalogo);

    atualizarCatalogo();
}

// ==========================================
// ARMAZENAMENTO DOS RELATOS POR TEMPLO
// ==========================================

function chaveRelatos(temploId) {
    return `wdd131-projeto-relatos-${temploId}`;
}

function lerRelatosTemplo(temploId) {

    const relatos = JSON.parse(
        localStorage.getItem(chaveRelatos(temploId)) ?? "[]"
    );

    if (!Array.isArray(relatos)) {
        throw new Error("Formato de relatos inválido.");
    }

    return relatos;
}

// ==========================================
// ÁREA INDIVIDUAL DE PARTICIPAÇÃO
// ==========================================

function criarAreaRelatos(templo) {

    const area = criarElementoTemplo(
        "details", undefined, "area-relatos"
    );

    const resumo = criarElementoTemplo(
        "summary", "Histórias de fé e experiências"
    );

    const formulario = document.createElement("form");
    const apelido = document.createElement("input");
    const mensagem = document.createElement("textarea");

    const rotuloApelido = criarElementoTemplo(
        "label", "Apelido (opcional)"
    );

    const rotuloMensagem = criarElementoTemplo(
        "label", "Seu relato *"
    );

    const enviar = criarElementoTemplo(
        "button", "Registrar relato", "botao"
    );

    const retorno = criarElementoTemplo(
        "p", undefined, "retorno-relatos"
    );

    const lista = criarElementoTemplo(
        "ul", undefined, "lista-relatos"
    );

    // Configuração dos campos

    apelido.type = "text";
    apelido.id = `apelido-${templo.id}`;
    apelido.maxLength = 40;

    rotuloApelido.htmlFor = apelido.id;

    mensagem.id = `relato-${templo.id}`;
    mensagem.required = true;
    mensagem.maxLength = 500;
    mensagem.rows = 4;

    rotuloMensagem.htmlFor = mensagem.id;

    enviar.type = "submit";

    retorno.setAttribute("role", "status");

    // Montagem do formulário

    formulario.append(
        rotuloApelido,
        apelido,
        rotuloMensagem,
        mensagem,
        criarElementoTemplo("small", "Até 500 caracteres."),
        enviar
    );

    area.append(
        resumo,

        criarElementoTemplo(
            "p",
            "Qual é a importância deste templo para você, sua família e sua comunidade?"
        ),

        criarElementoTemplo(
            "p",
            "Os relatos ficam apenas neste navegador. Evite informações pessoais ou confidenciais.",
            "aviso-privacidade"
        ),

        formulario,
        retorno,

        criarElementoTemplo(
            "h5", "Relatos registrados"
        ),

        lista
    );

    // ==========================================
    // EXIBIÇÃO DOS RELATOS
    // ==========================================

    function mostrarRelatos() {

        lista.replaceChildren();

        try {

            const relatos = lerRelatosTemplo(templo.id);

            if (!relatos.length) {

                lista.append(
                    criarElementoTemplo(
                        "li", "Nenhum relato registrado."
                    )
                );

                return;
            }

            relatos.forEach(relato => {

                const item = document.createElement("li");

                const excluir = criarElementoTemplo(
                    "button", "Excluir relato", "botao"
                );

                excluir.type = "button";

                item.append(

                    criarElementoTemplo(
                        "strong", `${relato.apelido}`
                    ),

                    criarElementoTemplo(
                        "small",
                        new Date(relato.data)
                            .toLocaleDateString("pt-BR")
                    ),

                    criarElementoTemplo(
                        "p", relato.mensagem
                    ),

                    excluir
                );

                // Exclusão individual do relato

                excluir.addEventListener("click", () => {

                    if (!window.confirm(
                        "Excluir este relato?"
                    )) return;

                    try {

                        const restantes =
                            lerRelatosTemplo(templo.id)
                                .filter(r => r.id !== relato.id);

                        if (restantes.length) {

                            localStorage.setItem(
                                chaveRelatos(templo.id),
                                JSON.stringify(restantes)
                            );

                        } else {

                            localStorage.removeItem(
                                chaveRelatos(templo.id)
                            );
                        }

                        mostrarRelatos();

                        retorno.textContent =
                            "Relato excluído.";

                    } catch (erro) {

                        retorno.textContent =
                            "Não foi possível excluir o relato.";
                    }

                });

                lista.append(item);

            });

        } catch (erro) {

            lista.append(
                criarElementoTemplo(
                    "li",
                    "Não foi possível recuperar os relatos."
                )
            );
        }
    }

    // ==========================================
    // REGISTRO DE UM NOVO RELATO
    // ==========================================

    formulario.addEventListener("submit", evento => {

        evento.preventDefault();

        const texto = mensagem.value.trim();

        if (!texto ||
            texto.length > 500 ||
            apelido.value.length > 40) {

            retorno.textContent =
                "Confira o tamanho do apelido e escreva um relato válido.";

            return;
        }

        try {

            const relatos = lerRelatosTemplo(templo.id);

            relatos.push({

                id: crypto.randomUUID(),

                apelido: apelido.value.trim() || "Anônimo",

                mensagem: texto,

                data: new Date().toISOString()

            });

            localStorage.setItem(
                chaveRelatos(templo.id),
                JSON.stringify(relatos)
            );

            formulario.reset();

            mostrarRelatos();

            retorno.textContent =
                "Relato registrado neste navegador.";

        } catch (erro) {

            retorno.textContent =
                "Não foi possível salvar o relato.";
        }

    });

    mostrarRelatos();

    return area;
}

iniciarCatalogo();