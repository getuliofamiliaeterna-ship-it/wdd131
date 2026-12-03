const parametros = new URLSearchParams(window.location.search);
const idsValidos = ["fc-1888", "fc-2050", "fs-1987", "ac-2000", "jj-1969"];
const classificacao = parametros.get("classificacao");
const dataInstalacao = parametros.get("instalacao");
const envioValido = idsValidos.includes(parametros.get("produto")) &&
    ["1", "2", "3", "4", "5"].includes(classificacao) &&
    dataInstalacao && /^\d{4,}-\d{2}-\d{2}$/.test(dataInstalacao) &&
    Number.isFinite(Date.parse(dataInstalacao));

const mensagem = document.querySelector("#mensagem");
const total = document.querySelector("#total-avaliacoes");
const chave = "wdd131-total-avaliacoes";

try {
    let contador = Number(localStorage.getItem(chave)) || 0;
    if (envioValido) {
        contador += 1;
        localStorage.setItem(chave, String(contador));
        mensagem.textContent = "Obrigado! Sua avaliação foi concluída com sucesso.";
        document.querySelector("#titulo-confirmacao").textContent = "Avaliação concluída!";
    } else {
        mensagem.textContent = "Nenhuma avaliação válida foi enviada. Volte ao formulário para começar.";
    }
    total.textContent = contador;
} catch (erro) {
    mensagem.textContent = envioValido
        ? "Avaliação concluída, mas não foi possível salvar o contador neste navegador."
        : "Nenhuma avaliação válida foi enviada. O armazenamento está indisponível.";
    total.textContent = "Indisponível";
}

document.querySelector("#ano-atual").textContent = new Date().getFullYear();
document.querySelector("#ultima-modificacao").textContent = document.lastModified;
