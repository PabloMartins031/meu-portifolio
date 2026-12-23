// =============================================
// FORMULÁRIO DE CONTATO (Formspree)
// =============================================

const FORMSPREE_URL = "https://formspree.io/f/mwlkjddj";

function iniciarFormularioContato() {

    const formulario = document.querySelector("#contact-form");

    // Só roda na página que tem o formulário
    if (!formulario) return;

    const botao = formulario.querySelector('button[type="submit"]');
    const status = document.querySelector("#form-status");
    const textoBotao = botao.textContent.trim();

    // Mostra uma mensagem abaixo do formulário
    function mostrarStatus(mensagem, tipo) {
        status.textContent = mensagem;
        status.className = `form-status ${tipo}`;
    }

    formulario.addEventListener("submit", async (event) => {

        event.preventDefault();

        // =============================================
        // VALIDAÇÃO
        // =============================================

        const nome = formulario.querySelector("#nome").value.trim();
        const email = formulario.querySelector("#email");
        const mensagem = formulario.querySelector("#mensagem").value.trim();

        if (!nome || !email.value.trim() || !mensagem) {
            mostrarStatus("Preencha todos os campos.", "erro");
            return;
        }

        if (!email.checkValidity()) {
            mostrarStatus("Digite um email válido.", "erro");
            return;
        }

        // =============================================
        // ENVIO
        // =============================================

        botao.disabled = true;
        botao.textContent = "Enviando...";
        mostrarStatus("", "");

        try {

            const resposta = await fetch(FORMSPREE_URL, {
                method: "POST",
                body: new FormData(formulario),
                headers: { "Accept": "application/json" }
            });

            if (!resposta.ok) {
                const resultado = await resposta.json().catch(() => ({}));
                throw new Error(resultado.error || "Erro ao enviar mensagem.");
            }

            mostrarStatus("Mensagem enviada com sucesso! Retorno em breve.", "sucesso");
            formulario.reset();

        } catch (erro) {

            console.error("Erro no envio do formulário:", erro);

            mostrarStatus(
                "Não foi possível enviar a mensagem. Tente novamente ou fale comigo pelo WhatsApp.",
                "erro"
            );

        } finally {

            botao.disabled = false;
            botao.textContent = textoBotao;

        }
    });
}

document.addEventListener("DOMContentLoaded", iniciarFormularioContato);
