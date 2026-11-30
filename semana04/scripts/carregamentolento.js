document.querySelector("#ano-atual").textContent = new Date().getFullYear();
document.querySelector("#ultima-modificacao").textContent = document.lastModified;
document.querySelectorAll("main img").forEach(imagem => {
    const mostrar = () => imagem.classList.add("carregada");
    if (imagem.complete && imagem.naturalWidth > 0) mostrar();
    else imagem.addEventListener("load", mostrar, { once: true });
});
