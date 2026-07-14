/* ============================================================
   ui.js — tema claro/escuro, menu no celular, botão copiar,
   scrollspy da sidebar e botão "voltar ao topo".
   ============================================================ */
'use strict';

(function () {

  /* ---------------- tema claro/escuro ---------------- */
  function iniciarTema() {
    document.querySelectorAll('.btn-tema').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const atual = document.documentElement.getAttribute('data-tema');
        const novo = atual === 'escuro' ? 'claro' : 'escuro';
        document.documentElement.setAttribute('data-tema', novo);
        try { localStorage.setItem('lab-tema', novo); } catch (e) { /* file:// pode bloquear */ }
      });
    });
  }

  /* ---------------- menu no celular ---------------- */
  function iniciarMenu() {
    const btn = document.querySelector('.btn-menu');
    const veu = document.querySelector('.veu');
    if (!btn) return;

    function alternar(aberto) {
      document.body.classList.toggle('menu-aberto', aberto);
      btn.setAttribute('aria-expanded', String(aberto));
    }
    btn.addEventListener('click', function () {
      alternar(!document.body.classList.contains('menu-aberto'));
    });
    if (veu) veu.addEventListener('click', function () { alternar(false); });

    // fechar ao escolher uma categoria
    document.addEventListener('click', function (e) {
      if (e.target.closest('.lateral a')) alternar(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') alternar(false);
    });
  }

  /* ---------------- botão copiar código ---------------- */
  function iniciarCopiar() {
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn-copiar');
      if (!btn) return;
      const pre = btn.closest('.painel-codigo').querySelector('pre');
      const texto = pre.innerText;

      function feito() {
        const original = btn.innerHTML;
        btn.classList.add('copiado');
        btn.textContent = '✓ copiado!';
        setTimeout(function () {
          btn.classList.remove('copiado');
          btn.innerHTML = original;
        }, 1400);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(feito, feito);
      } else {
        // caminho antigo (alguns navegadores em file://)
        const area = document.createElement('textarea');
        area.value = texto;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); } catch (err) { /* sem suporte */ }
        area.remove();
        feito();
      }
    });
  }

  /* ---------------- scrollspy: categoria ativa na sidebar ---------------- */
  function iniciarScrollspy() {
    const secoes = document.querySelectorAll('.secao-categoria');
    const nav = document.getElementById('nav-categorias');
    if (!secoes.length || !nav || !('IntersectionObserver' in window)) return;

    const links = {};
    nav.querySelectorAll('a').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });

    let ativo = null;
    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        const link = links[entrada.target.id];
        if (!link || link === ativo) return;
        if (ativo) ativo.classList.remove('ativo');
        ativo = link;
        link.classList.add('ativo');
      });
    }, { rootMargin: '-15% 0px -70% 0px' });

    secoes.forEach(function (s) { observador.observe(s); });
  }

  /* ---------------- voltar ao topo ---------------- */
  function iniciarVoltarTopo() {
    const btn = document.querySelector('.voltar-topo');
    if (!btn) return;
    let visivel = false;
    window.addEventListener('scroll', function () {
      const deve = window.scrollY > 600;
      if (deve !== visivel) {
        visivel = deve;
        btn.classList.toggle('visivel', deve);
      }
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0 });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    iniciarTema();
    iniciarMenu();
    iniciarCopiar();
    iniciarScrollspy();
    iniciarVoltarTopo();
  });
})();
