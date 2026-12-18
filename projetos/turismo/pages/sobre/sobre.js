
document.addEventListener("DOMContentLoaded", () => {

  const body = document.body;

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

    document.body.classList.remove("carregando");
  }, 350);
}

if (document.readyState === "complete") {
  finalizarPreloader();
} else {
  window.addEventListener("load", finalizarPreloader, { once: true });
  setTimeout(finalizarPreloader, 4500);
}


  // ==========================================
  // ANIMAÇÃO DA HERO
  // ==========================================

  function iniciarAnimacaoHero() {
    const elementos = [
      ".sobre-hero-etiqueta",
      ".sobre-hero-texto h1",
      ".sobre-hero-texto p",
      ".sobre-hero-scroll"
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

    if (linhaHero) {
      linhaHero.animate(
        [
          { width: "0%" },
          { width: "100%" }
        ],
        {
          duration: 1200,
          easing: "ease-out",
          fill: "forwards"
        }
      );
    }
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
      const menuAberto = menu.classList.contains("aberto");

      if (menuAberto) {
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

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) fecharMenu();
    });
  }


  // ==========================================
  // ANIMAÇÃO DAS SEÇÕES AO ROLAR
  // ==========================================

  const elementosRevelar = document.querySelectorAll(
    ".secao-cabecalho, .historia-texto, .historia-imagens, .proposito-introducao, .proposito-item, .valores-introducao, .valor-item, .brasil-conteudo, .compromisso-titulo, .compromisso-texto, .cta-conteudo"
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
      rootMargin: "0px 0px -45px 0px"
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


  // ==========================================
  // FECHAR MENU AO CLICAR FORA
  // ==========================================

  document.addEventListener("click", event => {
    if (!menu || !menuToggle) return;

    const clicouNoMenu = menu.contains(event.target);
    const clicouNoBotao = menuToggle.contains(event.target);

    if (!clicouNoMenu && !clicouNoBotao) {
      fecharMenu();
    }
  });

});
