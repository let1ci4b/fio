// fio — comportamento da página (nível 2: GSAP + ScrollTrigger locais)
import { iniciarAcessibilidade } from './acessibilidade.js?v=8';

iniciarAcessibilidade();

// WhatsApp: número e mensagem num lugar só (atributos do <body>)
const num = document.body.dataset.whats;
const msg = encodeURIComponent(document.body.dataset.msg || '');
document.querySelectorAll('.js-whats').forEach(a => { a.href = `https://wa.me/${num}?text=${msg}`; });

const reduzido = document.documentElement.classList.contains('reduzido');

// abertura: no celular a foto é mais alta que larga em proporção, então o recorte fica só na sobrancelha
const mapa = document.querySelector('.mapa');
const celular = matchMedia('(max-width: 1023px)');
function recorte() {
  if (!mapa) return;
  mapa.setAttribute('viewBox', celular.matches ? '150 170 860 420' : '0 0 1376 768');
  mapa.setAttribute('preserveAspectRatio', celular.matches ? 'xMidYMid meet' : 'xMidYMin slice');
  mapa.querySelector('image').setAttribute('href', celular.matches ? 'img/abertura-1376.webp' : 'img/abertura-2752.webp');
}
recorte(); celular.addEventListener('change', recorte);
const g = window.gsap;

// navegação que some ao descer e volta ao subir
const topo = document.querySelector('.topo');
if (!reduzido) {
  let ultimo = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - ultimo) > 8) { topo.classList.toggle('escondido', y > ultimo && y > 200); ultimo = y; }
  }, { passive: true });
}

// arco do "Como funciona": passa pelos três pontos das notas (início, ponto alto, cauda)
const fios = document.querySelector('.fios');
function desenharFios() {
  if (!fios || getComputedStyle(fios).display === 'none') return;
  // posições sem transformações (as notas entram com deslocamento animado)
  const [a, b, c] = [...document.querySelectorAll('.nota-ponto')].map(p => {
    const n = p.parentElement; return { x: n.offsetLeft + p.offsetLeft + p.offsetWidth / 2, y: n.offsetTop + p.offsetTop + p.offsetHeight / 2 };
  });
  const d = `M${a.x} ${a.y} C ${a.x + (b.x - a.x) * .35} ${b.y - (a.y - b.y) * .15}, ${b.x - (b.x - a.x) * .4} ${b.y}, ${b.x} ${b.y} C ${b.x + (c.x - b.x) * .4} ${b.y}, ${c.x - (c.x - b.x) * .35} ${b.y - (c.y - b.y) * .15}, ${c.x} ${c.y}`;
  const p = fios.querySelector('.fio-curva');
  p.setAttribute('d', d);
  if (p.style.strokeDasharray) { const L = p.getTotalLength(); const prog = 1 - (parseFloat(p.style.strokeDashoffset) || 0) / (parseFloat(p.style.strokeDasharray) || L); p.style.strokeDasharray = L; p.style.strokeDashoffset = L * (1 - prog); }
}
desenharFios();
addEventListener('resize', desenharFios);
document.fonts?.ready.then(desenharFios);

function tracar(el) { const c = el.getTotalLength(); el.style.strokeDasharray = c; el.style.strokeDashoffset = c; return c; }

if (!reduzido && g) {
  g.registerPlugin(window.ScrollTrigger);
  const grande = matchMedia('(min-width: 1024px)').matches;

  // título: palavras sobem

  // a linha que mede: guias, pontos e o arco
  const guias = [...document.querySelectorAll('.guia')];
  const marcas = [...document.querySelectorAll('.marca')];
  const arco = document.querySelector('.arco');
  guias.forEach(gu => { const c = gu.getTotalLength(); g.set(gu, { strokeDasharray: '8 10', opacity: 0, attr: { 'data-c': c } }); });
  tracar(arco);
  g.set(marcas, { opacity: 0, scale: .4, transformOrigin: '50% 100%', transformBox: 'fill-box' });

  // ao chegar, a página "mede" a sobrancelha: guias, pontos e arco, uma vez
  const tl = g.timeline({ delay: .9 });
  tl.to({}, { duration: .1 });
  [0, 1, 2].forEach(i => {
    tl.to(guias[i], { opacity: .9, duration: .12, ease: 'power2.out' })
      .to(marcas[i], { opacity: 1, scale: 1, duration: .08, ease: 'back.out(2)' }, '<.04');
  });
  tl.to(arco, { strokeDashoffset: 0, duration: .2, ease: 'power2.inOut' })
    .to(guias, { opacity: .55, duration: .08 }, '<.1');
  tl.timeScale(.35);

  // abertura em movimento
  const foto = document.querySelector('.mapa image');
  const cartao = document.querySelector('.abertura-cartao');
  // chegada: a foto se aproxima devagar enquanto a linha mede
  g.fromTo(foto, { scale: 1.14, transformOrigin: '41% 37%' }, { scale: 1.04, duration: 2.6, ease: 'power3.out' });
  // respiração lenta e contínua da foto (quase imperceptível)
  g.to(foto, { scale: 1.07, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.6 });

  const texto = [...document.querySelectorAll('.abertura-texto .rotulo, .abertura-texto .h1, .abertura-corpo, .abertura-acoes')];
  document.documentElement.classList.add('hero-anim');
  if (grande) {
    // transição: a abertura fica parada; o cartão encolhe até virar um quadro com topo em arco à direita
    // e o título, o texto e o botão entram à esquerda. Depois a página segue normalmente.
    g.set(texto, { opacity: 0, x: -40 });
    const tt = g.timeline({ scrollTrigger: { trigger: '.abertura', start: 'top top', end: 'bottom bottom', scrub: .8 } });
    tt.to('.guias, .arco, .marca, .abertura-legenda, .abertura-marca', { opacity: 0, duration: .15, ease: 'none' }, 0)
      .to(cartao, { left: () => innerWidth * .53, top: () => innerHeight * .12, width: () => innerWidth * .41, height: () => innerHeight * .76,
        borderRadius: '320px 320px 24px 24px', duration: .6, ease: 'power2.inOut' }, 0)
      .to('.mapa', { scale: 1.25, transformOrigin: '42% 38%', duration: .6, ease: 'power2.inOut' }, 0)
      .to(texto, { opacity: 1, x: 0, stagger: .07, duration: .3, ease: 'power2.out' }, .35)
      .to({}, { duration: .15 });
  } else {
    // celular: o cartão abre como uma cortina de baixo para cima, a foto se aproxima,
    // a linha mede e o texto sobe palavra por palavra
    g.fromTo(cartao, { clipPath: 'inset(100% 0% 0% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.1, ease: 'expo.out', delay: .15 });
    g.fromTo(texto, { opacity: 0, y: 28 }, { opacity: 1, y: 0, stagger: .1, duration: .9, ease: 'power3.out', delay: .7 });
    g.from('.abertura .palavra', { yPercent: 80, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out', delay: .8 });
    // ao rolar: o cartão vira um arco, encolhe um pouco e a foto se aproxima; as linhas somem
    const tm = g.timeline({ scrollTrigger: { trigger: cartao, start: 'top top', end: 'bottom top', scrub: .6 } });
    tm.to(cartao, { scale: .9, borderRadius: '200px 200px 22px 22px', ease: 'none' }, 0)
      .to('.mapa', { scale: 1.2, transformOrigin: '45% 40%', ease: 'none' }, 0)
      .to('.guias, .arco, .marca', { opacity: 0, ease: 'none', duration: .5 }, 0);
  }

  // fios do "Como funciona"
  if (!grande) g.utils.toArray('.nota').forEach(n => g.from(n, { opacity: 0, x: -24, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%', once: true } }));
  if (grande) {
    const curva = document.querySelector('.fio-curva');
    tracar(curva);
    const tc = g.timeline({ scrollTrigger: { trigger: '.n2', start: 'top 85%', end: 'bottom 45%', scrub: .6 } });
    tc.to(curva, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0)
      .from('.n1', { opacity: 0, y: 24, duration: .3 }, 0)
      .from('.n2', { opacity: 0, y: 24, duration: .3 }, .35)
      .from('.n3', { opacity: 0, y: 24, duration: .3 }, .7);
  }

  // pontilhados do cardápio
  g.utils.toArray('.item').forEach((it, i) => {
    g.from(it, { opacity: 0, y: 12, duration: .6, ease: 'power2.out', delay: (i % 8) * .05, scrollTrigger: { trigger: it, start: 'top 90%', once: true } });
  });

  // fotos que aparecem
  g.utils.toArray('.revela').forEach(f => {
    g.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: f, start: 'top 85%', once: true } });
    g.from(f.querySelector('img'), { scale: 1.04, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: f, start: 'top 85%', once: true } });
  });


  addEventListener('load', () => { desenharFios(); window.ScrollTrigger.refresh(); });
} else {
  document.querySelectorAll('.revela').forEach(f => { f.style.opacity = 1; });
}

document.querySelectorAll('.js-ano').forEach(e => { e.textContent = new Date().getFullYear(); });
