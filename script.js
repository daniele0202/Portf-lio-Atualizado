document.addEventListener("DOMContentLoaded", () => {
  // =====================================
  // MENU RESPONSIVO
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    const fecharMenu = () => {
      nav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    };

    menuToggle.addEventListener("click", () => {
      const aberto = nav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(aberto));

      menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu",
      );
    });

    // Fechar menu ao clicar em um link
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", fecharMenu);
    });

    // Fechar menu ao clicar fora dele
    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("active") &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        fecharMenu();
      }
    });

    // Fechar menu ao aumentar a tela
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        fecharMenu();
      }
    });
  }

  // =====================================
  // ANIMAÇÕES AO ROLAR A PÁGINA
  // =====================================

  const elementos = document.querySelectorAll(
    ".section-title, .about-content, .project-card, .skill-card, .contact-card",
  );

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if ("IntersectionObserver" in window && !movimentoReduzido) {
    elementos.forEach((elemento) => {
      elemento.classList.add("reveal");
    });

    const observador = new IntersectionObserver(
      (entradas, observadorAtual) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");

            observadorAtual.unobserve(entrada.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      },
    );

    elementos.forEach((elemento) => {
      observador.observe(elemento);
    });
  }

  // =====================================
  // BOTÃO VOLTAR AO TOPO
  // =====================================

  const botaoTopo = document.createElement("button");

  botaoTopo.type = "button";
  botaoTopo.className = "back-to-top";
  botaoTopo.innerHTML = "&#8593;";

  botaoTopo.setAttribute("aria-label", "Voltar ao topo");

  document.body.appendChild(botaoTopo);

  // Mostrar botão ao rolar a página
  const atualizarBotao = () => {
    botaoTopo.classList.toggle("show", window.scrollY > 450);
  };

  window.addEventListener("scroll", atualizarBotao, { passive: true });

  atualizarBotao();

  // Ação do botão
  botaoTopo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: movimentoReduzido ? "auto" : "smooth",
    });
  });

  // =====================================
  // ANO AUTOMÁTICO NO RODAPÉ
  // =====================================

  const ano = document.querySelector("[data-current-year]");

  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
});
