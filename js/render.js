/* ============================================================
   render.js — gera os cards a partir dos dados (dados-html.js /
   dados-css.js), monta a sidebar de categorias e o realce de
   sintaxe. Cada demonstração vive num Shadow DOM próprio, para
   que o CSS do exemplo não vaze para a página (e vice-versa).
   ============================================================ */
'use strict';

window.Lab = (function () {

  /* ------------------------------ utilidades ------------------------------ */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function normalizar(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function slugify(s) {
    return normalizar(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
  }

  /* ------------------------------ realce de sintaxe ------------------------------ */
  function span(cls, texto) { return '<span class="tk-' + cls + '">' + esc(texto) + '</span>'; }

  function destacarCss(src) {
    let saida = '';
    let profundidade = 0;
    const re = /\/\*[\s\S]*?\*\/|"[^"]*"|'[^']*'|@[\w-]+|#[0-9a-fA-F]{3,8}\b|-?(?:\d+\.?\d*|\.\d+)[a-zA-Z%]*|[a-zA-Z-][\w-]*|[{}();:,>~+*.\[\]=^$|]|\s+|./g;
    let m;
    while ((m = re.exec(src))) {
      const t = m[0];
      if (/^\s+$/.test(t)) { saida += t; continue; }
      if (t.startsWith('/*')) { saida += span('com', t); continue; }
      if (t[0] === '"' || t[0] === "'") { saida += span('str', t); continue; }
      if (t[0] === '@') { saida += span('at', t); continue; }
      if (/^#[0-9a-fA-F]{3,8}$/.test(t)) { saida += span('num', t); continue; }
      if (/^-?(\d|\.\d)/.test(t)) { saida += span('num', t); continue; }
      if (/^[a-zA-Z-]/.test(t)) {
        const resto = src.slice(re.lastIndex);
        let cls;
        if (/^\s*\(/.test(resto)) cls = 'fun';
        else if (t.startsWith('--')) cls = 'var';
        else if (profundidade > 0) cls = /^\s*:[^:]/.test(resto) ? 'prop' : 'val';
        else cls = 'sel';
        saida += span(cls, t);
        continue;
      }
      if (t === '{') { profundidade++; saida += span('pont', t); continue; }
      if (t === '}') { profundidade--; saida += span('pont', t); continue; }
      saida += span('pont', t);
    }
    return saida;
  }

  function destacarHtml(src) {
    let saida = '';
    const re = /<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+/g;
    let m;
    while ((m = re.exec(src))) {
      const t = m[0];
      if (t.startsWith('<!--')) { saida += span('com', t); continue; }
      if (t.startsWith('<!')) { saida += span('at', t); continue; }
      if (t[0] === '<') {
        const tm = t.match(/^(<\/?)([a-zA-Z][\w-]*)([\s\S]*?)(\/?>)$/);
        if (!tm) { saida += esc(t); continue; }
        saida += span('pont', tm[1]) + span('tag', tm[2]);
        const ra = /([^\s"'=]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)|([^\s"'=]+)|(\s+)/g;
        let a;
        while ((a = ra.exec(tm[3]))) {
          if (a[1]) saida += span('attr', a[1]) + span('pont', a[2]) + span('str', a[3]);
          else if (a[4]) saida += span('attr', a[4]);
          else saida += a[5];
        }
        saida += span('pont', tm[4]);
        continue;
      }
      saida += esc(t);
    }
    return saida;
  }

  function destacar(src, lang) {
    return lang === 'html' ? destacarHtml(src) : destacarCss(src);
  }

  /* ------------------------------ CSS base das demonstrações ------------------------------
     Injetado em todo Shadow DOM: utilitários visuais compartilhados
     (quadradinhos coloridos, caixas, texto de exemplo) e respeito
     a prefers-reduced-motion. As variáveis --lab-* vêm da página. */
  const CSS_BASE_DEMO = [
    '*,*::before,*::after{box-sizing:border-box}',
    ':host{display:block;color:var(--lab-texto);font-size:15px;line-height:1.5}',
    '.linha{display:flex;gap:10px;align-items:center;flex-wrap:wrap}',
    '.q{width:40px;height:40px;border-radius:10px;flex:none;display:grid;place-items:center;color:#fff;font-weight:700;font-size:14px;font-family:inherit}',
    '.q1{background:var(--lab-indigo)}.q2{background:var(--lab-ciano)}.q3{background:var(--lab-ambar)}',
    '.q4{background:var(--lab-rosa)}.q5{background:var(--lab-verde)}',
    '.caixa{background:var(--lab-superficie-2);border:2px dashed var(--lab-borda-forte);border-radius:12px;padding:12px}',
    '.cartaozinho{background:var(--lab-superficie);border:1px solid var(--lab-borda);border-radius:12px;padding:12px 16px;box-shadow:0 1px 4px rgb(15 23 42/.08)}',
    '.suave{color:var(--lab-texto-2)}',
    '.nota{display:block;margin-top:10px;font-size:12.5px;color:var(--lab-texto-2)}',
    'button,input,select,textarea{font-family:inherit;font-size:inherit}',
    '@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}'
  ].join('\n');

  /* ------------------------------ montagem da demo ------------------------------ */
  function preencherDemo(palco, item) {
    const raiz = palco.shadowRoot || palco.attachShadow({ mode: 'open' });
    const demo = item.demo || {};
    raiz.innerHTML = '<style>' + CSS_BASE_DEMO + '\n' + (demo.css || '') + '</style>' + (demo.html || '');
    if (typeof demo.js === 'function') {
      try { demo.js(raiz); } catch (e) { console.error('Erro na demo de ' + item.nome, e); }
    }
    return raiz;
  }

  /* ------------------------------ card ------------------------------ */
  const ICONE_COPIAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';

  // Chips de "ingredientes": as tags e propriedades usadas num componente,
  // com link para o card correspondente. Cada entrada é uma string (o slug
  // é deduzido do texto) ou { t: 'texto', id: 'slug-do-card' }.
  function montarIngredientes(item) {
    const ing = item.ingredientes;
    if (!ing) return '';
    function chip(entrada, pagina) {
      const t = typeof entrada === 'string' ? entrada : entrada.t;
      const id = typeof entrada === 'string' ? slugify(t) : entrada.id;
      return '<a class="ing" href="' + pagina + '#' + id + '" title="Ver no laboratório"><code>' +
        esc(t) + '</code></a>';
    }
    let chips = '';
    (ing.html || []).forEach(function (e) { chips += chip(e, 'html.html'); });
    (ing.css || []).forEach(function (e) { chips += chip(e, 'css.html'); });
    return '<div class="ingredientes"><span class="ing-rotulo">🧩 Feito com:</span>' + chips + '</div>';
  }

  function criarCard(item, categoria, lang, idUsados) {
    let id = item.id || slugify(item.nome);
    while (idUsados.has(id)) id += '-2';
    idUsados.add(id);
    item._id = id;

    const card = document.createElement('article');
    card.className = 'card';
    card.id = id;
    card.dataset.busca = normalizar(
      item.nome + ' ' + (item.termos || '') + ' ' + categoria.nome + ' ' +
      String(item.descricao).replace(/<[^>]*>/g, '')
    );

    // Um card comum tem UM bloco de código; um componente tem DOIS (HTML + CSS)
    const blocos = [];
    if (item.codigoHtml) blocos.push({ rotulo: 'HTML', codigo: item.codigoHtml, lang: 'html' });
    if (item.codigoCss) blocos.push({ rotulo: 'CSS', codigo: item.codigoCss, lang: 'css' });
    if (!blocos.length) blocos.push({ rotulo: 'Código', codigo: item.codigo || '', lang: item.lang || lang });

    const blocosHtml = blocos.map(function (b) {
      return '<section class="painel painel-codigo" aria-label="Código de exemplo (' + b.rotulo + ')">' +
        '<div class="painel-rotulo"><span class="bolinha"></span>' + b.rotulo +
        '<button type="button" class="btn-copiar">' + ICONE_COPIAR + ' copiar</button></div>' +
        '<pre><code></code></pre>' +
        '</section>';
    }).join('');

    card.innerHTML =
      '<div class="card-topo">' +
      '<h3 class="card-titulo"><a href="#' + id + '"><code>' + esc(item.nome) + '</code></a></h3>' +
      '<span class="chip">' + categoria.icone + ' ' + esc(categoria.nome) + '</span>' +
      '</div>' +
      '<p class="card-desc">' + item.descricao + '</p>' +
      montarIngredientes(item) +
      '<div class="card-grade">' +
      '<div class="coluna-codigo">' + blocosHtml + '</div>' +
      '<section class="painel painel-resultado" aria-label="Resultado renderizado">' +
      '<div class="painel-rotulo"><span class="bolinha"></span>Resultado ao vivo</div>' +
      '<div class="palco"></div>' +
      '</section>' +
      '</div>' +
      (item.nota ? '<div class="card-nota">💡 ' + item.nota + '</div>' : '');

    const palco = card.querySelector('.palco');
    card.querySelectorAll('.coluna-codigo pre code').forEach(function (el, i) {
      blocos[i].el = el;
      blocos[i].temPh = /\{\{/.test(blocos[i].codigo);
      el.innerHTML = destacar(blocos[i].codigo, blocos[i].lang);
    });

    preencherDemo(palco, item);

    LabPlay.iniciar({
      item: item,
      palco: palco,
      blocos: blocos,
      remontarDemo: function () { preencherDemo(palco, item); },
      montarControles: function (caixa) {
        card.insertBefore(caixa, card.querySelector('.card-nota'));
      }
    });

    return card;
  }

  /* ------------------------------ montagem da página ------------------------------ */
  function montarPagina(categorias, dados, lang) {
    const alvoCards = document.getElementById('cards');
    const alvoNav = document.getElementById('nav-categorias');
    if (!alvoCards) return;

    const porCategoria = {};
    dados.forEach(function (item) {
      (porCategoria[item.categoria] = porCategoria[item.categoria] || []).push(item);
    });

    const idUsados = new Set();
    const fragNav = document.createDocumentFragment();
    const fragCards = document.createDocumentFragment();

    categorias.forEach(function (cat) {
      const itens = porCategoria[cat.id] || [];
      if (!itens.length) return;

      // link na sidebar
      const a = document.createElement('a');
      a.href = '#cat-' + cat.id;
      a.innerHTML = '<span class="cat-icone" aria-hidden="true">' + cat.icone + '</span>' +
        esc(cat.nome) + '<span class="qtd">' + itens.length + '</span>';
      fragNav.appendChild(a);

      // seção com os cards
      const secao = document.createElement('section');
      secao.className = 'secao-categoria';
      secao.id = 'cat-' + cat.id;
      secao.innerHTML =
        '<h2><span class="cat-icone" aria-hidden="true">' + cat.icone + '</span>' + esc(cat.nome) + '</h2>' +
        '<p class="cat-desc">' + cat.descricao + '</p>';
      const grade = document.createElement('div');
      grade.className = 'grade-cards';
      itens.forEach(function (item) {
        grade.appendChild(criarCard(item, cat, lang, idUsados));
      });
      secao.appendChild(grade);
      fragCards.appendChild(secao);
    });

    if (alvoNav) alvoNav.appendChild(fragNav);
    alvoCards.appendChild(fragCards);

    // contagem no topo da página
    const resumo = document.getElementById('resumo-contagem');
    if (resumo) {
      resumo.textContent = '✨ ' + dados.length + ' itens em ' + categorias.length + ' categorias — todos com exemplo ao vivo';
    }

    // rolar até a âncora (o conteúdo acabou de ser criado)
    rolarParaHash();
    window.addEventListener('hashchange', rolarParaHash);
  }

  function rolarParaHash() {
    if (!location.hash) return;
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    // Com content-visibility, as alturas se ajustam enquanto a página
    // rola — então corrigimos a posição até ela estabilizar.
    let tentativas = 0;
    let estaveis = 0;
    const intervalo = setInterval(function () {
      const desvio = el.getBoundingClientRect().top - 80; // scroll-padding-top do html
      if (Math.abs(desvio) > 6) {
        el.scrollIntoView({ behavior: 'instant', block: 'start' });
        estaveis = 0;
      } else {
        estaveis++;
      }
      if (++tentativas >= 25 || estaveis >= 5) clearInterval(intervalo);
    }, 120);
    el.scrollIntoView({ behavior: 'instant', block: 'start' });
    if (el.classList.contains('card')) {
      el.classList.remove('flash');
      void el.offsetWidth; // reinicia a animação
      el.classList.add('flash');
    }
  }

  /* ------------------------------ inicialização ------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    const pagina = document.body.dataset.pagina;
    if (pagina === 'html' && window.DADOS_HTML) {
      montarPagina(window.CATEGORIAS_HTML, window.DADOS_HTML, 'html');
    } else if (pagina === 'css' && window.DADOS_CSS) {
      montarPagina(window.CATEGORIAS_CSS, window.DADOS_CSS, 'css');
    } else if (pagina === 'componentes' && window.DADOS_COMPONENTES) {
      montarPagina(window.CATEGORIAS_COMPONENTES, window.DADOS_COMPONENTES, 'css');
    }
  });

  return { esc: esc, normalizar: normalizar, slugify: slugify, destacar: destacar };
})();
