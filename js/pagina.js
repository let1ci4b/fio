import { iniciarAcessibilidade } from './acessibilidade.js?v=8';
iniciarAcessibilidade();
const num = document.body.dataset.whats, msg = encodeURIComponent(document.body.dataset.msg || '');
document.querySelectorAll('.js-whats').forEach(a => { a.href = `https://wa.me/${num}?text=${msg}`; });

document.querySelectorAll('.js-ano').forEach(e => { e.textContent = new Date().getFullYear(); });
