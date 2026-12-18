
document.addEventListener("DOMContentLoaded", () => {

  const body = document.body;

  // ==========================================
  // PRELOADER
  // ==========================================

  const preloader = document.querySelector(".preloader");
  const carregando = document.querySelector(".preloader-carregando");
  const barra = document.querySelector(".preloader-linha");

  let progresso = 0;
  let finalizado = false;

  const intervalo = setInterval(() => {
    if (finalizado) return;

    progresso = Math.min(progresso + Math.floor(Math.random() * 8) + 3, 90);

    if (carregando) carregando.textContent = `${progresso}%`;
    if (barra) barra.style.transform = `scaleX(${progresso / 100})`;
  }, 100);

  function finalizarPreloader() {
    if (finalizado) return;

    finalizado = true;
    clearInterval(intervalo);

    progresso = 100;

    if (carregando) carregando.textContent = "100%";
    if (barra) barra.style.transform = "scaleX(1)";

    setTimeout(() => {
      if (preloader) {
        preloader.classList.add("finalizado");

        setTimeout(() => {
          preloader.remove();
        }, 700);
      }

      body.classList.remove("carregando");
      animarHero();
    }, 350);
  }

  if (document.readyState === "complete") {
    setTimeout(finalizarPreloader, 400);
  } else {
    window.addEventListener("load", finalizarPreloader, { once: true });
    setTimeout(finalizarPreloader, 4500);
  }


  // ==========================================
  // ANIMAÇÃO DA HERO
  // ==========================================

  function animarHero() {
    const elementos = [
      ".hero-etiqueta",
      ".hero-conteudo h1",
      ".hero-conteudo p",
      ".hero-link"
    ];

    elementos.forEach((seletor, index) => {
      const elemento = document.querySelector(seletor);

      if (!elemento) return;

      elemento.animate(
        [
          {
            opacity: 0,
            transform: "translateY(35px)"
          },
          {
            opacity: 1,
            transform: "translateY(0)"
          }
        ],
        {
          duration: 900,
          delay: index * 130,
          easing: "cubic-bezier(.22,.8,.2,1)",
          fill: "both"
        }
      );
    });
  }


  // ==========================================
  // MENU MOBILE
  // ==========================================

  const menuToggle = document.querySelector("#menuToggle");
  const menu = document.querySelector("#menu");
  const linksMenu = menu ? menu.querySelectorAll("a") : [];

  function abrirMenu() {
    if (!menu || !menuToggle) return;

    menu.classList.add("aberto");
    menuToggle.classList.add("ativo");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu");
    body.classList.add("menu-aberto");
  }

  function fecharMenu() {
    if (!menu || !menuToggle) return;

    menu.classList.remove("aberto");
    menuToggle.classList.remove("ativo");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    body.classList.remove("menu-aberto");
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      if (menu.classList.contains("aberto")) {
        fecharMenu();
      } else {
        abrirMenu();
      }
    });

    linksMenu.forEach(link => {
      link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") fecharMenu();
    });

    document.addEventListener("click", event => {
      if (!menu.contains(event.target) && !menuToggle.contains(event.target)) {
        fecharMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) fecharMenu();
    });
  }


  // ==========================================
  // FILTROS DOS DESTINOS
  // ==========================================

  const filtros = document.querySelectorAll(".filtro");
  const destinos = document.querySelectorAll(".destino-card");
  const mensagemVazia = document.querySelector(".filtro-vazio");

  filtros.forEach(filtro => {
    filtro.addEventListener("click", () => {

      const categoria = filtro.dataset.filtro;

      filtros.forEach(item => {
        item.classList.remove("ativo");
      });

      filtro.classList.add("ativo");

      let quantidadeVisivel = 0;

      destinos.forEach(destino => {
        const categoriaDestino = destino.dataset.categoria;
        const deveMostrar = categoria === "todos" || categoriaDestino === categoria;

        destino.classList.toggle("oculto", !deveMostrar);

        if (deveMostrar) {
          quantidadeVisivel++;
        }
      });

      if (mensagemVazia) {
        mensagemVazia.hidden = quantidadeVisivel !== 0;
      }

    });
  });


  // ==========================================
  // REVELAR ELEMENTOS AO ROLAR
  // ==========================================

  const elementosRevelar = document.querySelectorAll(
    ".secao-cabecalho, .introducao-grid, .destinos-topo, .destino-card, .experiencias-conteudo, .cta-grid"
  );

  elementosRevelar.forEach(elemento => {
    elemento.classList.add("revelar");
  });

  if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver((entradas, observer) => {

      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observer.unobserve(entrada.target);
        }
      });

    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    elementosRevelar.forEach(elemento => {
      observador.observe(elemento);
    });

  } else {

    elementosRevelar.forEach(elemento => {
      elemento.classList.add("visivel");
    });

  }


  // ==========================================
  // ANO AUTOMÁTICO
  // ==========================================

  const ano = document.querySelector("[data-ano]");

  if (ano) {
    ano.textContent = new Date().getFullYear();
  }


  // ==========================================
  // VOLTAR AO TOPO
  // ==========================================

  const voltarTopo = document.querySelector("[data-voltar-topo]");

  if (voltarTopo) {
    voltarTopo.addEventListener("click", event => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

});
