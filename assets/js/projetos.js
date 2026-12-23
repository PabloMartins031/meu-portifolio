// =============================================
// PROJETOS: abrir descrição com toque
// No desktop a descrição abre com o mouse (CSS :hover).
// Em telas de toque não existe hover, então um toque no card abre/fecha.
// =============================================

function iniciarCardsProjetos() {

    const semHover = window.matchMedia("(hover: none)").matches;

    if (!semHover) return;

    document.querySelectorAll(".project-card").forEach(card => {

        card.addEventListener("click", (event) => {

            // Deixa os links (GitHub etc.) funcionarem normalmente
            if (event.target.closest("a")) return;

            card.classList.toggle("open");

        });

    });

}

document.addEventListener("DOMContentLoaded", iniciarCardsProjetos);
