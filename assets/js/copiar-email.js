// =============================================
// COPIAR E-MAIL
// Qualquer botão com a classe .copiar-email e o atributo
// data-email copia o endereço e mostra "Copiado!" por 2 s.
// Também preenche o ano atual no rodapé (.footer-ano).
// =============================================

async function copiarTexto(texto) {

    // 1) API moderna (exige contexto seguro: https ou localhost)
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(texto);
            return;
        } catch {
            // permissão negada: tenta o método antigo abaixo
        }
    }

    // 2) Plano B para navegadores antigos / permissão negada
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();

    const ok = document.execCommand("copy");
    campo.remove();

    if (!ok) throw new Error("Cópia não suportada");
}

function iniciarCopiarEmail() {

    document.querySelectorAll(".copiar-email").forEach(botao => {

        const rotulo = botao.querySelector(".copiar-texto");
        const icone = botao.querySelector("i");
        const textoOriginal = rotulo.textContent;
        let temporizador;

        botao.addEventListener("click", async () => {

            const email = botao.dataset.email;

            try {
                await copiarTexto(email);
                rotulo.textContent = "Copiado!";
                botao.classList.add("copiado");
                if (icone) icone.className = "fa-solid fa-check";
            } catch {
                // Se não der para copiar, abre o app de e-mail
                window.location.href = `mailto:${email}`;
                return;
            }

            clearTimeout(temporizador);
            temporizador = setTimeout(() => {
                rotulo.textContent = textoOriginal;
                botao.classList.remove("copiado");
                if (icone) icone.className = "fa-regular fa-copy";
            }, 2000);
        });
    });

    document.querySelectorAll(".footer-ano").forEach(el => {
        el.textContent = new Date().getFullYear();
    });
}

document.addEventListener("DOMContentLoaded", iniciarCopiarEmail);
