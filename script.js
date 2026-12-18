 document.addEventListener('DOMContentLoaded', () => {
  if (typeof kursor !== 'undefined') new kursor({ type: 2, color: "#BB6FFF", removeDefaultCursor: true });
});
 
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('transparent', window.scrollY > 60);
}, { passive: true });
 
/* ─── HAMBURGER / MOBILE NAV ─── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
 
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    // Bloqueia scroll do body enquanto menu está aberto
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });
 
  // Fecha ao clicar em qualquer link dentro do mobile nav
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
 
  // Fecha ao clicar fora do menu
  document.addEventListener('click', (e) => {
    if (mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !hamburger.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

 
/* ─── REVEAL ON SCROLL ─── */
const revealEls = document.querySelectorAll('.project-card, .stat-item, .experiencia-img, .about-text, .cert-card');
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
 
revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity .6s ease ${(i % 6) * 0.08}s, transform .6s ease ${(i % 6) * 0.08}s`;
  ro.observe(el);
});
 
/* ─── ANIMAÇÃO HERO ─── */
['comeco-title', 'comeco-sub', 'comeco-actions'].forEach((cls, idx) => {
  const el = document.querySelector(`.${cls}`);
  if (!el) return;
  const delay = [0.2, 0.45, 0.65][idx];
  el.style.cssText += `opacity:0;transform:translateY(30px);transition:opacity .9s ease ${delay}s,transform .9s ease ${delay}s`;
  window.addEventListener('load', () => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
});


/* ─── REVELAÇÃO INTERATIVA DO CAPACETE ─── */
const heroReveal = document.querySelector('#heroReveal');
const imagemCapacete = heroReveal?.querySelector('.hero-imagem-capacete');

if (heroReveal && imagemCapacete) {
  let mouseX = 50;
  let mouseY = 50;
  let atualX = 50;
  let atualY = 50;
  let raio = 0;
  let raioAlvo = 0;
  let animacao;

  function animarReveal() {
    atualX += (mouseX - atualX) * 0.12;
    atualY += (mouseY - atualY) * 0.12;
    raio += (raioAlvo - raio) * 0.10;

    const mascara = `radial-gradient(circle ${raio}px at ${atualX}% ${atualY}%, #000 0%, #000 55%, transparent 100%)`;

    imagemCapacete.style.webkitMaskImage = mascara;
    imagemCapacete.style.maskImage = mascara;

    if (Math.abs(raioAlvo - raio) > 0.5 || Math.abs(mouseX - atualX) > 0.1 || Math.abs(mouseY - atualY) > 0.1) {
      animacao = requestAnimationFrame(animarReveal);
    } else {
      cancelAnimationFrame(animacao);
      animacao = null;
    }
  }

  heroReveal.addEventListener('pointermove', (e) => {
    const rect = heroReveal.getBoundingClientRect();

    mouseX = ((e.clientX - rect.left) / rect.width) * 100;
    mouseY = ((e.clientY - rect.top) / rect.height) * 100;
    raioAlvo = 140;

    if (!animacao) animacao = requestAnimationFrame(animarReveal);
  });

  heroReveal.addEventListener('pointerleave', () => {
    raioAlvo = 0;

    if (!animacao) animacao = requestAnimationFrame(animarReveal);
  });
}

 
/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const t = document.querySelector(this.getAttribute('href'));
    if (t) {
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' });
    }
  });
});

  const overlay  = document.getElementById('certModal');
  const modalImg = document.getElementById('certModalImg');
  const btnClose = document.getElementById('certModalClose');

  document.querySelectorAll('.cert-card[data-cert]').forEach(card => {
    card.addEventListener('click', () => {
      modalImg.src = card.dataset.cert;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const fechar = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  btnClose.addEventListener('click', fechar);
  overlay.addEventListener('click', e => { if (e.target === overlay) fechar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });

/* ─── PRELOADER ─── */
window.addEventListener("load", () => {

  const preloader = document.getElementById("preloader");

  setTimeout(() => {

      preloader.classList.add("hide");

      setTimeout(() => {

          preloader.style.display = "none";

      }, 700);

  }, 2000);

});


/* ─── TEXT REVEAL COM GSAP ─── */

document.addEventListener("DOMContentLoaded", () => {

  // Verifica se o GSAP e o ScrollTrigger estão disponíveis
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP ou ScrollTrigger não foram carregados.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const paragraph = document.querySelector(".ex-desc");

  if (!paragraph) return;

  // Separa o texto em palavras
  const text = paragraph.textContent.trim();
  const words = text.split(/(\s+)/);

  paragraph.innerHTML = "";

  words.forEach(word => {

    if (/^\s+$/.test(word)) {
      paragraph.appendChild(document.createTextNode(word));
      return;
    }

    const span = document.createElement("span");
    span.classList.add("ex-word");
    span.textContent = word;

    paragraph.appendChild(span);

  });

  const wordsElements = paragraph.querySelectorAll(".ex-word");

  // Animação vinculada à rolagem
  gsap.to(wordsElements, {
    color: "#ffffff",
    stagger: 0.12,
    ease: "none",

    scrollTrigger: {
      trigger: paragraph,
      start: "top 85%",
      end: "bottom 45%",
      scrub: 1
    }
  });

});
