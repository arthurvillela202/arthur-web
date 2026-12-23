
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


/* ======================================
   ANIMAÇÕES COM GSAP E SCROLLTRIGGER
====================================== */

(() => {

    if (typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined") return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    gsap.registerPlugin(ScrollTrigger);

    // Títulos das seções

    gsap.utils.toArray(".section-heading").forEach(titulo => {

        gsap.from(titulo, {
            opacity: 0,
            y: 45,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
                trigger: titulo,
                start: "top 90%",
                once: true
            }
        });

    });

    // Cartões de serviços

    gsap.utils.toArray(".service-card").forEach(card => {

        gsap.from(card, {
            opacity: 0,
            y: 55,
            scale: 0.92,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true
            }
        });

    });

    // Benefícios

    gsap.utils.toArray(".benefit-item").forEach(item => {

        gsap.from(item, {
            opacity: 0,
            x: -25,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 90%",
                once: true
            }
        });

    });

    // Etapas de trabalho

    gsap.utils.toArray(".process-step").forEach(etapa => {

        gsap.from(etapa, {
            opacity: 0,
            y: 35,
            scale: 0.95,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
                trigger: etapa,
                start: "top 90%",
                once: true
            }
        });

    });

    // Seção de contato

    gsap.utils.toArray(
        ".contact-content, .contact-info, " +
        ".benefits-content, .process-footer"
    ).forEach(elemento => {

        gsap.from(elemento, {
            opacity: 0,
            y: 40,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: elemento,
                start: "top 90%",
                once: true
            }
        });

    });

})();

    
/* ======================================
   PARTÍCULAS INTERATIVAS
====================================== */

(() => {

    const canvas = document.getElementById("particles-canvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const hero = canvas.closest(".hero");

    const reduzirMovimento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let largura;
    let altura;
    let particulas = [];

    const mouse = {
        x: null,
        y: null,
        raio: 150
    };

    function redimensionar() {

        largura = canvas.clientWidth;
        altura = canvas.clientHeight;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = largura * dpr;
        canvas.height = altura * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        criarParticulas();

        if (reduzirMovimento) desenhar();

    }

    class Particula {

        constructor() {

            this.x = Math.random() * largura;
            this.y = Math.random() * altura;

            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;

            this.tamanho = Math.random() * 1.8 + 0.5;

        }

        atualizar() {

            this.x += this.vx;
            this.y += this.vy;

            if (this.x > largura) this.x = 0;
            if (this.x < 0) this.x = largura;

            if (this.y > altura) this.y = 0;
            if (this.y < 0) this.y = altura;

            if (mouse.x !== null) {

                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;

                const distancia = Math.hypot(dx, dy);

                if (distancia < mouse.raio && distancia > 0) {

                    const forca = 1 - distancia / mouse.raio;

                    this.x += (dx / distancia) * forca * 1.5;
                    this.y += (dy / distancia) * forca * 1.5;

                }

            }

        }

        desenhar() {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.tamanho,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "rgba(145, 186, 255, 0.7)";
            ctx.fill();

        }

    }

    function criarParticulas() {

        particulas = [];

        const quantidade = largura < 768 ? 35 : 100;

        for (let i = 0; i < quantidade; i++) {

            particulas.push(new Particula());

        }

    }

    function conectarParticulas() {

        for (let i = 0; i < particulas.length; i++) {

            for (let j = i + 1; j < particulas.length; j++) {

                const a = particulas[i];
                const b = particulas[j];

                const distancia = Math.hypot(
                    a.x - b.x,
                    a.y - b.y
                );

                if (distancia < 120) {

                    const opacidade = (1 - distancia / 120) * 0.25;

                    ctx.beginPath();

                    ctx.strokeStyle =
                        `rgba(145, 186, 255, ${opacidade})`;

                    ctx.lineWidth = 0.7;

                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);

                    ctx.stroke();

                }

            }

        }

    }

    function desenhar() {

        ctx.clearRect(0, 0, largura, altura);

        particulas.forEach(particula => {

            if (!reduzirMovimento) {
                particula.atualizar();
            }

            particula.desenhar();

        });

        conectarParticulas();

    }

    function animar() {

        desenhar();

        if (!reduzirMovimento) {
            requestAnimationFrame(animar);
        }

    }

    hero.addEventListener("pointermove", event => {

        if (event.pointerType !== "mouse") return;

        const rect = canvas.getBoundingClientRect();

        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;

    });

    hero.addEventListener("pointerleave", () => {

        mouse.x = null;
        mouse.y = null;

    });

    new ResizeObserver(redimensionar).observe(hero);

    redimensionar();
    animar();

})();

/* ======================================
   EFEITO DE DIGITAÇÃO
====================================== */

(() => {

    const texto = document.getElementById("typing-text");

    if (!texto) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const frases = [
        "Desenvolvo sites para empresas.",
        "Crio experiências digitais.",
        "Modernizo sua presença online.",
        "Transformo ideias em sites."
    ];

    let fraseAtual = 0;
    let letraAtual = frases[0].length;
    let apagando = true;

    function digitar() {

        const frase = frases[fraseAtual];

        if (apagando) {
            letraAtual--;
        } else {
            letraAtual++;
        }

        texto.textContent = frase.substring(0, letraAtual);

        let velocidade = apagando ? 35 : 65;

        if (!apagando && letraAtual === frase.length) {

            apagando = true;
            velocidade = 2500;

        } else if (apagando && letraAtual === 0) {

            apagando = false;
            fraseAtual = (fraseAtual + 1) % frases.length;
            velocidade = 350;

        }

        setTimeout(digitar, velocidade);

    }

    setTimeout(digitar, 2500);

})();

/* ======================================
   PROGRESSO DA ROLAGEM
====================================== */

(() => {

    const barra = document.getElementById("scroll-progress");

    if (!barra) return;

    let agendado = false;

    function atualizarProgresso() {

        const altura =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progresso = altura > 0
            ? Math.min(1, Math.max(0, window.scrollY / altura))
            : 0;

        barra.style.transform = `scaleX(${progresso})`;

        agendado = false;

    }

    window.addEventListener("scroll", () => {

        if (!agendado) {

            requestAnimationFrame(atualizarProgresso);
            agendado = true;

        }

    }, { passive: true });

    window.addEventListener("resize", atualizarProgresso);

    atualizarProgresso();

})();

/* ======================================
   CARTÕES INTERATIVOS MOBILE
====================================== */

(() => {

    const cards = document.querySelectorAll(".service-card");

    cards.forEach(card => {

        let tempo;

        function iluminar(event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--touch-x", `${x}px`);
            card.style.setProperty("--touch-y", `${y}px`);

            card.classList.add("card-active");

        }

        card.addEventListener("pointermove", event => {

            if (event.pointerType === "mouse") {
                iluminar(event);
            }

        });

        card.addEventListener("pointerdown", event => {

            iluminar(event);

            const rect = card.getBoundingClientRect();

            const ripple = document.createElement("span");

            ripple.className = "card-ripple";

            ripple.style.left =
                `${event.clientX - rect.left - 6}px`;

            ripple.style.top =
                `${event.clientY - rect.top - 6}px`;

            card.appendChild(ripple);

            setTimeout(() => ripple.remove(), 800);

            clearTimeout(tempo);

            tempo = setTimeout(() => {

                card.classList.remove("card-active");

            }, 700);

        });

        card.addEventListener("pointerleave", () => {

            card.classList.remove("card-active");

        });

        card.addEventListener("pointercancel", () => {

            card.classList.remove("card-active");

        });

    });

})();
