
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // CONFIGURAÇÕES GERAIS
  // ==========================================

  const temGSAP = typeof gsap !== "undefined";
  const temScrollTrigger = temGSAP && typeof ScrollTrigger !== "undefined";

  if (temScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const DURACAO_PRELOADER = 2;
  const DURACAO_HERO = 5;
  const DURACAO_TRANSICAO = 0.8;

  // ==========================================
  // PRELOADER
  // ==========================================

  function iniciarPreloader() {
    const preloader = document.querySelector(".preloader");
    const barra = document.querySelector(".preloader-linha");
    const porcentagem = document.querySelector(".preloader-carregando");

    if (!preloader) return;

    if (!temGSAP) {
      if (barra) barra.style.transform = "scaleX(1)";
      if (porcentagem) porcentagem.textContent = "100%";

      setTimeout(() => {
        preloader.classList.add("preloader-finalizado");
        preloader.remove();
      }, DURACAO_PRELOADER * 1000);

      return;
    }

    const inicio = performance.now();

    if (barra) {
      gsap.set(barra, {
        scaleX: 0,
        transformOrigin: "left center"
      });

      gsap.to(barra, {
        scaleX: 1,
        duration: DURACAO_PRELOADER,
        ease: "power1.inOut",
        onUpdate: function () {
          const progresso = Math.round(this.progress() * 100);

          if (porcentagem) {
            porcentagem.textContent = `${progresso}%`;
          }
        },
        onComplete: () => {
          if (porcentagem) porcentagem.textContent = "100%";

          gsap.to(preloader, {
            yPercent: -100,
            duration: 0.7,
            delay: 0.1,
            ease: "power3.inOut",
            onComplete: () => preloader.remove()
          });
        }
      });

    } else {
      gsap.to(preloader, {
        yPercent: -100,
        duration: 0.7,
        delay: DURACAO_PRELOADER,
        ease: "power3.inOut",
        onComplete: () => preloader.remove()
      });
    }
  }

  // ==========================================
  // HERO — CARROSSEL DE DESTINOS
  // ==========================================

  const hero = document.querySelector("#hero");
  const fundos = document.querySelector("#fundos");
  const progressoHero = document.querySelector("#progressoHero");

  const titulo = document.querySelector("#titulo");
  const local = document.querySelector("#local");
  const descricao = document.querySelector("#desc");

  const cards = [...document.querySelectorAll(".hero-card")];

  let destinoAtual = 0;
  let animacaoProgresso = null;
  let animacaoTroca = null;
  let temporizadorFallback = null;
  let trocandoDestino = false;

  // ==========================================
  // DADOS DOS DESTINOS
  // ==========================================

  function obterDadosDestino(card) {
    const imagem = card.querySelector("img");
    const nome = card.querySelector("strong");
    const numero = card.querySelector("span");

    return {
      imagem: imagem?.getAttribute("src") || "",
      nome: nome?.textContent.trim() || "",
      numero: numero?.textContent.trim() || "",
      local: card.dataset.local || nome?.textContent.trim() || "",
      descricao: card.dataset.descricao || ""
    };
  }

  // ==========================================
  // CRIAR FUNDOS DO CARROSSEL
  // ==========================================

  function criarFundos() {
    if (!fundos) return;

    fundos.innerHTML = "";

    cards.forEach((card, indice) => {
      const dados = obterDadosDestino(card);

      const fundo = document.createElement("div");

      fundo.className = "hero-fundo";
      fundo.style.backgroundImage = `url("${dados.imagem}")`;
      fundo.style.opacity = indice === 0 ? "1" : "0";
      fundo.style.zIndex = indice === 0 ? "1" : "0";

      fundos.appendChild(fundo);
    });
  }

  // ==========================================
  // ATUALIZAR CARDS
  // ==========================================

  function atualizarCards(indice) {
    cards.forEach((card, i) => {
      card.classList.toggle("ativo", i === indice);

      card.setAttribute(
        "aria-pressed",
        i === indice ? "true" : "false"
      );
    });
  }

  // ==========================================
  // ATUALIZAR CONTEÚDO DO HERO
  // ==========================================

  function atualizarConteudoHero(indice) {
    if (!cards[indice]) return;

    const dados = obterDadosDestino(cards[indice]);

    if (titulo) titulo.textContent = dados.nome;
    if (local) local.textContent = dados.local;
    if (descricao) descricao.textContent = dados.descricao;

    atualizarCards(indice);
  }

  // ==========================================
  // PARAR PROGRESSO
  // ==========================================

  function pararProgressoHero() {
    if (animacaoProgresso) {
      animacaoProgresso.kill();
      animacaoProgresso = null;
    }

    clearTimeout(temporizadorFallback);
    temporizadorFallback = null;
  }

  // ==========================================
  // INICIAR PROGRESSO
  // ==========================================

  function iniciarProgressoHero() {
    pararProgressoHero();

    if (!progressoHero || !cards.length) return;

    if (!temGSAP) {
      progressoHero.style.transition = "none";
      progressoHero.style.width = "0%";

      requestAnimationFrame(() => {
        progressoHero.style.transition =
          `width ${DURACAO_HERO * 1000}ms linear`;

        progressoHero.style.width = "100%";
      });

      temporizadorFallback = setTimeout(() => {
        proximoDestino();
      }, DURACAO_HERO * 1000);

      return;
    }

    gsap.set(progressoHero, {
      width: "0%"
    });

    animacaoProgresso = gsap.to(progressoHero, {
      width: "100%",
      duration: DURACAO_HERO,
      ease: "none",
      onComplete: () => {
        proximoDestino();
      }
    });
  }

  // ==========================================
  // TROCAR DESTINO — VERSÃO CORRIGIDA
  // ==========================================

  function trocarDestino(indice) {
    if (!cards.length || trocandoDestino) return;

    const novoIndice = (indice + cards.length) % cards.length;

    if (novoIndice === destinoAtual) return;

    trocandoDestino = true;

    pararProgressoHero();

    const fundosHero = fundos?.querySelectorAll(".hero-fundo");

    const fundoAtual = fundosHero?.[destinoAtual];
    const novoFundo = fundosHero?.[novoIndice];

    // ------------------------------------------
    // FALLBACK SEM GSAP
    // ------------------------------------------

    if (!temGSAP) {
      destinoAtual = novoIndice;

      if (fundoAtual) fundoAtual.style.opacity = "0";
      if (novoFundo) novoFundo.style.opacity = "1";

      atualizarConteudoHero(destinoAtual);

      trocandoDestino = false;

      iniciarProgressoHero();

      return;
    }

    // ------------------------------------------
    // ELEMENTOS DE TEXTO
    // ------------------------------------------

    const elementosTexto = [
      local,
      titulo,
      descricao
    ].filter(Boolean);

    if (animacaoTroca) {
      animacaoTroca.kill();
      animacaoTroca = null;
    }

    // ------------------------------------------
    // TIMELINE PRINCIPAL
    // ------------------------------------------

    animacaoTroca = gsap.timeline({
      onComplete: () => {

        destinoAtual = novoIndice;

        if (fundoAtual) {
          fundoAtual.style.zIndex = "0";
        }

        if (novoFundo) {
          novoFundo.style.zIndex = "1";
        }

        trocandoDestino = false;
        animacaoTroca = null;

        iniciarProgressoHero();
      }
    });

    // 1. Desaparecer textos antigos

    animacaoTroca.to(elementosTexto, {
      opacity: 0,
      y: 18,
      duration: 0.3,
      stagger: 0.04,
      ease: "power2.in"
    }, 0);

    // 2. Iniciar transição das imagens

    if (fundoAtual && novoFundo) {

      animacaoTroca.set(novoFundo, {
        zIndex: 2
      }, 0);

      animacaoTroca.to(novoFundo, {
        opacity: 1,
        duration: DURACAO_TRANSICAO,
        ease: "power2.inOut"
      }, 0);

      animacaoTroca.to(fundoAtual, {
        opacity: 0,
        duration: DURACAO_TRANSICAO,
        ease: "power2.inOut"
      }, 0);
    }

    // 3. Atualizar informações do novo destino
    // Acontece depois que os textos antigos desaparecem.

    animacaoTroca.add(() => {
      destinoAtual = novoIndice;

      atualizarConteudoHero(destinoAtual);

    }, 0.32);

    // 4. Revelar novos textos

    animacaoTroca.fromTo(elementosTexto, {
      opacity: 0,
      y: -12
    }, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: "power3.out"
    }, 0.35);
  }

  // ==========================================
  // PRÓXIMO DESTINO
  // ==========================================

  function proximoDestino() {
    if (!cards.length) return;

    trocarDestino((destinoAtual + 1) % cards.length);
  }

  // ==========================================
  // SELECIONAR DESTINO
  // ==========================================

  function selecionarDestino(indice) {
    if (indice === destinoAtual || trocandoDestino) return;

    trocarDestino(indice);
  }

  // ==========================================
  // INICIALIZAÇÃO DO CARROSSEL
  // ==========================================

  if (hero && fundos && cards.length) {

    criarFundos();

    atualizarConteudoHero(0);

    cards.forEach((card, indice) => {
      card.addEventListener("click", () => {
        selecionarDestino(indice);
      });
    });

    iniciarProgressoHero();
  }

  // ==========================================
  // MENU RESPONSIVO
  // ==========================================

  const menuToggle = document.querySelector("#menuToggle");
  const menu = document.querySelector("#menu");

  function fecharMenu() {
    menuToggle?.classList.remove("ativo");
    menu?.classList.remove("ativo");

    menuToggle?.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-aberto");
  }

  menuToggle?.addEventListener("click", () => {
    const aberto = menu?.classList.toggle("ativo");

    menuToggle.classList.toggle("ativo", Boolean(aberto));

    menuToggle.setAttribute(
      "aria-expanded",
      aberto ? "true" : "false"
    );

    document.body.classList.toggle(
      "menu-aberto",
      Boolean(aberto)
    );
  });

  menu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
      fecharMenu();
    }
  });

  // ==========================================
  // FAVORITO
  // ==========================================

  const favorito = document.querySelector(".favorito");

  favorito?.addEventListener("click", () => {
    const ativo = favorito.classList.toggle("ativo");

    favorito.setAttribute(
      "aria-pressed",
      ativo ? "true" : "false"
    );

    const icone = favorito.querySelector("svg");

    if (icone) {
      icone.style.fill = ativo ? "currentColor" : "none";
    }
  });

  // ==========================================
  // LENIS — SCROLL SUAVE
  // ==========================================

  let lenis = null;

  if (typeof Lenis !== "undefined") {

    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5
    });

    if (temScrollTrigger) {

      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((tempo) => {
        lenis.raf(tempo * 1000);
      });

      gsap.ticker.lagSmoothing(0);

    } else {

      function animarLenis(tempo) {
        lenis.raf(tempo);

        requestAnimationFrame(animarLenis);
      }

      requestAnimationFrame(animarLenis);
    }
  }

  // ==========================================
  // LINKS INTERNOS
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", evento => {

      const seletor = link.getAttribute("href");

      if (!seletor || seletor === "#") return;

      const destino = document.querySelector(seletor);

      if (!destino) return;

      evento.preventDefault();

      if (lenis) {

        lenis.scrollTo(destino, {
          offset: -20
        });

      } else {

        destino.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // ==========================================
  // ANIMAÇÕES DE ENTRADA
  // ==========================================

  if (temScrollTrigger) {

    // Cabeçalhos das seções

    gsap.utils.toArray(".secao-cabecalho").forEach(elemento => {

      gsap.from(elemento, {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: elemento,
          start: "top 85%",
          once: true
        }
      });

    });

    // Conteúdo sobre

    gsap.utils.toArray(".sobre-conteudo").forEach(elemento => {

      gsap.from(elemento, {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: elemento,
          start: "top 80%",
          once: true
        }
      });

    });

    // Imagem da equipe

    gsap.utils.toArray(".sobre-equipe").forEach(elemento => {

      gsap.from(elemento, {
        scale: 0.92,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",

        scrollTrigger: {
          trigger: elemento,
          start: "top 85%",
          once: true
        }
      });

    });

    // Cards de destinos

    gsap.utils.toArray(".destino-card").forEach((elemento, indice) => {

      gsap.from(elemento, {
        y: 55,
        opacity: 0,
        duration: 0.9,
        delay: indice * 0.08,
        ease: "power3.out",

        scrollTrigger: {
          trigger: elemento,
          start: "top 88%",
          once: true
        }
      });

    });

    // Cards de viajantes

    gsap.utils.toArray(".viajante-card").forEach((elemento, indice) => {

      gsap.from(elemento, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: indice * 0.07,
        ease: "power3.out",

        scrollTrigger: {
          trigger: elemento,
          start: "top 90%",
          once: true
        }
      });

    });

    // Cards de experiências

    gsap.utils.toArray(".experiencia-card").forEach((elemento, indice) => {

      gsap.from(elemento, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        delay: indice * 0.08,
        ease: "power3.out",

        scrollTrigger: {
          trigger: elemento,
          start: "top 88%",
          once: true
        }
      });

    });

    // Cards de depoimentos

    gsap.utils.toArray(".depoimento-card").forEach((elemento, indice) => {

      gsap.from(elemento, {
        y: 45,
        opacity: 0,
        duration: 0.9,
        delay: indice * 0.1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: elemento,
          start: "top 88%",
          once: true
        }
      });

    });

    // Revelação gradual dos textos

    gsap.utils.toArray(".texto-revelar").forEach(elemento => {

      gsap.fromTo(elemento, {
        color: "#a6aaa3"
      }, {
        color: "#ffffff",
        duration: 1.5,
        ease: "none",

        scrollTrigger: {
          trigger: elemento,
          start: "top 85%",
          end: "bottom 55%",
          scrub: 1
        }
      });

    });

  }

  // ==========================================
  // ZOOM DISCRETO NAS IMAGENS
  // ==========================================

  document.querySelectorAll(".destino-card, .experiencia-card").forEach(card => {

    const imagem = card.querySelector("img");

    if (!imagem || !temGSAP) return;

    card.addEventListener("mouseenter", () => {

      gsap.to(imagem, {
        scale: 1.045,
        duration: 0.7,
        ease: "power2.out"
      });

    });

    card.addEventListener("mouseleave", () => {

      gsap.to(imagem, {
        scale: 1,
        duration: 0.7,
        ease: "power2.out"
      });

    });

  });

  // ==========================================
  // ANO AUTOMÁTICO
  // ==========================================

  document.querySelectorAll("[data-ano]").forEach(elemento => {

    elemento.textContent = new Date().getFullYear();

  });

  // ==========================================
  // VOLTAR AO TOPO
  // ==========================================

  document.querySelectorAll("[data-voltar-topo], .voltar-topo").forEach(botao => {

    botao.addEventListener("click", evento => {

      evento.preventDefault();

      if (lenis) {

        lenis.scrollTo(0);

      } else {

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

      }

    });

  });

  // ==========================================
  // ATUALIZAÇÃO DO SCROLLTRIGGER
  // ==========================================

  if (temScrollTrigger) {

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });

  }

  // ==========================================
  // INICIAR PRELOADER
  // ==========================================

  iniciarPreloader();

});
