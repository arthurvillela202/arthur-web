
// Menu para celulares

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

function fecharMenu() {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
}

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const aberto = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", aberto);

        menuToggle.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            fecharMenu();
        }
    });

}


// Animações durante a rolagem

const elementos = document.querySelectorAll(
    ".section-heading, .service-card, " +
    ".benefits-content, .benefit-item, " +
    ".process-step, .process-footer, " +
    ".contact-content, .contact-info"
);

if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(
        (entradas) => {

            entradas.forEach((entrada) => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("visible");

                    observador.unobserve(entrada.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    elementos.forEach((elemento) => {

        elemento.classList.add("reveal");
        observador.observe(elemento);

    });

}
