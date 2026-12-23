// =============================================
// CERTIFICADOS: visualizar em janela (lightbox)
// "Ver certificado" e a miniatura abrem a imagem em uma janela
// na própria página. Sem JavaScript, o link continua abrindo em nova aba.
// =============================================

function iniciarLightboxCertificados() {

    const cards = document.querySelectorAll(".certificacao-card");

    if (!cards.length) return;

    // Monta a janela uma única vez
    const dialog = document.createElement("dialog");
    dialog.className = "cert-lightbox";
    dialog.setAttribute("aria-labelledby", "cert-lightbox-titulo");
    dialog.innerHTML = `
        <div class="cert-lightbox-header">
            <h3 id="cert-lightbox-titulo"></h3>
            <button type="button" class="cert-lightbox-fechar" aria-label="Fechar">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </div>
        <div class="cert-lightbox-corpo">
            <img alt="">
        </div>
        <div class="cert-lightbox-footer">
            <a target="_blank" rel="noopener noreferrer">
                <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                Abrir em nova aba
            </a>
        </div>
    `;
    document.body.appendChild(dialog);

    const titulo = dialog.querySelector("#cert-lightbox-titulo");
    const imagem = dialog.querySelector("img");
    const linkNovaAba = dialog.querySelector(".cert-lightbox-footer a");

    function abrir(card) {

        const link = card.querySelector(".certificacao-link");
        const nome = card.querySelector("h3").textContent.trim();
        const instituicao = card.querySelector(".certificacao-instituicao");
        const tipo = card.querySelector(".certificacao-tipo");

        // Ex.: "API Python · Infinity School · Módulo extra · 24 h"
        titulo.textContent = [nome, instituicao, tipo]
            .map(item => (typeof item === "string" ? item : item?.textContent.trim()))
            .filter(Boolean)
            .join(" · ");
        imagem.src = link.href;
        imagem.alt = `Certificado: ${nome}`;
        linkNovaAba.href = link.href;

        dialog.showModal();
        document.body.classList.add("lightbox-aberto");
    }

    function fechar() {
        dialog.close();
    }

    dialog.addEventListener("close", () => {
        document.body.classList.remove("lightbox-aberto");
        imagem.removeAttribute("src");
    });

    dialog.querySelector(".cert-lightbox-fechar").addEventListener("click", fechar);

    // Clicar fora da imagem (no fundo escuro) fecha
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) fechar();
    });

    cards.forEach(card => {

        const link = card.querySelector(".certificacao-link");
        const miniatura = card.querySelector(".certificacao-image");

        if (!link) return;

        link.addEventListener("click", (event) => {
            event.preventDefault();
            abrir(card);
        });

        if (miniatura) {
            miniatura.addEventListener("click", () => abrir(card));
        }
    });
}

document.addEventListener("DOMContentLoaded", iniciarLightboxCertificados);
