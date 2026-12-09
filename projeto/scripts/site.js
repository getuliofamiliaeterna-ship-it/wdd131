// ==========================================
// CONFIGURAÇÃO DO ARMAZENAMENTO LOCAL
// ==========================================

const CHAVE_PARTICIPACOES = "wdd131-projeto-participacoes";

// ==========================================
// ANO AUTOMÁTICO DO RODAPÉ
// ==========================================

function atualizarAno() {
    const ano = document.querySelector("#ano-atual");

    if (ano) {
        ano.textContent = `${new Date().getFullYear()}`;
    }
}

// ==========================================
// ESTATÍSTICAS DINÂMICAS
// ==========================================

function atualizarEstatisticas() {

    if (!document.querySelector("#total-templos") ||
        typeof templos === "undefined") {
        return;
    }

    const totais = {
        "total-templos": templos.length,

        "total-dedicados": templos.filter(
            t => t.situacao === "dedicado"
        ).length,

        "total-construcao": templos.filter(
            t => t.situacao === "em-construcao"
        ).length,

        "total-anunciados": templos.filter(
            t => t.situacao === "anunciado"
        ).length
    };

    Object.entries(totais).forEach(([id, quantidade]) => {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = `${quantidade}`;
        }

    });
}

// ==========================================
// RECUPERAÇÃO DAS PARTICIPAÇÕES
// ==========================================

function lerParticipacoes() {

    const registros = JSON.parse(
        localStorage.getItem(CHAVE_PARTICIPACOES) ?? "[]"
    );

    if (!Array.isArray(registros)) {
        throw new Error("Formato de armazenamento inválido.");
    }

    return registros;
}

// ==========================================
// FORMULÁRIO DE PARTICIPAÇÃO
// ==========================================

function iniciarParticipacao() {

    const formulario = document.querySelector(
        "#formulario-participacao"
    );

    if (!formulario) return;

    const tema = document.querySelector("#tema-participacao");

    const mensagem = document.querySelector(
        "#mensagem-participacao"
    );

    const retorno = document.querySelector(
        "#retorno-participacao"
    );

    const botao = document.querySelector(
        "#enviar-participacao"
    );

    // Botão para excluir as participações gerais

    const limpar = document.createElement("button");

    limpar.type = "button";
    limpar.className = "botao";
    limpar.textContent = "Apagar minhas participações";

    retorno.before(limpar);

    // Evento de envio do formulário

    formulario.addEventListener("submit", evento => {

        evento.preventDefault();

        const texto = mensagem.value.trim();

        if (!tema.value || !texto || texto.length > 500) {

            retorno.textContent =
                "Selecione um tema e escreva uma mensagem válida.";

            return;
        }

        try {

            const registros = lerParticipacoes();

            registros.push({
                tema: tema.value,
                mensagem: texto,
                data: new Date().toISOString()
            });

            localStorage.setItem(
                CHAVE_PARTICIPACOES,
                JSON.stringify(registros)
            );

            formulario.reset();

            retorno.textContent =
                `Participação registrada neste navegador. Total: ${registros.length}.`;

        } catch (erro) {

            retorno.textContent =
                "Não foi possível salvar a participação neste navegador.";

        }
    });

    // Exclusão das participações gerais

    limpar.addEventListener("click", () => {

        if (!window.confirm(
            "Apagar todas as participações gerais deste navegador?"
        )) return;

        try {

            localStorage.removeItem(CHAVE_PARTICIPACOES);

            retorno.textContent =
                "Participações gerais apagadas deste navegador.";

        } catch (erro) {

            retorno.textContent =
                "Não foi possível apagar as participações.";

        }
    });

    botao.disabled = false;
}

// ==========================================
// INICIALIZAÇÃO DAS FUNCIONALIDADES
// ==========================================

atualizarAno();
atualizarEstatisticas();
iniciarParticipacao();