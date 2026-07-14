/* ============================================================
   dados-componentes.js — COMPONENTES PRONTOS do laboratório.

   Cada componente é um card com DOIS blocos de código (codigoHtml
   e codigoCss), a lista de "ingredientes" (tags e propriedades
   usadas, com link para os cards delas) e controles ao vivo.

   Para adicionar um novo componente, copie um objeto parecido e
   cole antes do marcador [ADICIONE-NOVOS-ITENS-AQUI].
   Campos extras em relação aos outros arquivos de dados:
   - codigoHtml / codigoCss   os dois blocos exibidos
   - ingredientes: { html: [...], css: [...] }
     cada entrada é 'texto' (o link é deduzido) ou { t, id }
   ============================================================ */
'use strict';

(function () {

  /* Imagem de exemplo embutida (SVG) — funciona offline */
  const FOTO = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#4F46E5"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs>' +
    '<rect width="320" height="200" fill="url(#g)"/>' +
    '<circle cx="72" cy="62" r="30" fill="#F59E0B"/>' +
    '<path d="M0 200 L112 92 L192 162 L252 112 L320 172 V200 Z" fill="rgba(255,255,255,.9)"/>' +
    '</svg>'
  );

  /* ============================ CATEGORIAS ============================ */
  window.CATEGORIAS_COMPONENTES = [
    { id: 'botoes', icone: '🔘', nome: 'Botões e ações',
      descricao: 'O que o usuário mais toca num site. Um bom botão convida ao clique — e responde com movimento.' },
    { id: 'cards', icone: '🃏', nome: 'Cards e mídia',
      descricao: 'Blocos que agrupam foto + texto + ação. A peça mais reutilizada da web moderna.' },
    { id: 'navegacao', icone: '🧭', nome: 'Navegação e conteúdo',
      descricao: 'Menus que acompanham a rolagem e blocos que abrem e fecham — o esqueleto da experiência.' },
    { id: 'feedback', icone: '📣', nome: 'Feedback e status',
      descricao: 'Componentes que conversam com o usuário: dicas, avisos, progresso e confirmações.' },
    { id: 'animados', icone: '🎢', nome: 'Letreiros e animações',
      descricao: 'Movimento puro: textos que passam, se escrevem sozinhos e dão vida à página.' }
  ];

  /* ============================ DADOS ============================ */
  window.DADOS_COMPONENTES = [

    /* ---------------------------------------------------------------
       BOTÕES E AÇÕES
       --------------------------------------------------------------- */
    {
      nome: 'Botão que flutua',
      categoria: 'botoes',
      termos: 'botao sombra sobe desce hover elevacao flutuante call to action',
      descricao: 'O clássico botão que <strong>sobe e ganha sombra</strong> quando o mouse chega perto — e afunda ao ser clicado. O segredo é o trio <code>:hover</code> + <code>transform</code> + <code>transition</code>.',
      ingredientes: {
        html: [{ t: '<button>', id: 'button' }],
        css: [
          { t: ':hover', id: 'hover' }, { t: ':active', id: 'active' },
          'transition', { t: 'transform: translate()', id: 'transform-translate' },
          'box-shadow', 'border-radius'
        ]
      },
      codigoHtml: '<button class="botao">\n  Comprar agora 🚀\n</button>',
      codigoCss: '.botao {\n  background: {{cor}};\n  color: white;\n  padding: 13px 26px;\n  border: none;\n  border-radius: {{raio}};\n  cursor: pointer;\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.botao:hover {\n  transform: translateY(-{{sobe}});\n  box-shadow: 0 16px 22px -8px rgba(0, 0, 0, 0.35);\n}\n.botao:active {\n  transform: translateY(-2px) scale(0.97);\n}',
      demo: {
        html: '<div style="padding:22px 8px"><button class="btn-voa">Comprar agora 🚀</button><span class="nota">🖱️ Passe o mouse, clique e segure…</span></div>',
        css: `.btn-voa{--cor:#4F46E5;--raio:14px;--sobe:8px;background:var(--cor);color:#fff;font-weight:700;font-size:15px;padding:13px 26px;border:none;border-radius:var(--raio);cursor:pointer;box-shadow:0 4px 10px -4px rgb(15 23 42/.35);transition:transform .2s ease,box-shadow .2s ease,border-radius .2s}
        .btn-voa:hover{transform:translateY(calc(-1 * var(--sobe)));box-shadow:0 calc(var(--sobe) + 10px) 22px -8px rgb(15 23 42/.4)}
        .btn-voa:active{transform:translateY(-2px) scale(.97)}`,
        alvo: '.btn-voa'
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor do botão', ph: 'cor', inicial: '#4F46E5' },
        { tipo: 'range', prop: '--raio', rotulo: 'border-radius', ph: 'raio', min: 0, max: 28, inicial: 14, unidade: 'px' },
        { tipo: 'range', prop: '--sobe', rotulo: 'quanto ele sobe', ph: 'sobe', min: 0, max: 18, inicial: 8, unidade: 'px' }
      ],
      nota: 'A transição vai <strong>no botão</strong> (não no :hover) — assim ele desce suave quando o mouse sai.'
    },
    {
      nome: 'Botão de curtir',
      categoria: 'botoes',
      termos: 'like coracao curtida favorito animacao pop rede social',
      descricao: 'O coração das redes sociais: clique e ele <strong>pula, muda de cor e soma +1</strong>. O pulo é uma animação de <code>scale</code> disparada por uma classe que o JavaScript liga e desliga.',
      ingredientes: {
        html: [{ t: '<button>', id: 'button' }, { t: '<span>', id: 'span' }, { t: '<script>', id: 'script' }],
        css: ['@keyframes', 'animation', { t: 'transform: scale()', id: 'transform-scale' }, 'transition', 'color']
      },
      codigoHtml: '<button class="curtir">\n  <span class="coracao">♥</span>\n  <span class="total">128</span>\n</button>\n\n<script>\n  botao.addEventListener("click", () => {\n    botao.classList.toggle("curtido");\n  });\n<\/script>',
      codigoCss: '.coracao {\n  color: #CBD5E1;\n  transition: color 0.2s;\n}\n.curtido .coracao {\n  color: {{cor}};\n  animation: pula 0.35s ease;\n}\n@keyframes pula {\n  40% { scale: {{pulo}}; }\n}',
      demo: {
        html: '<button class="curtir" type="button"><span class="coracao">♥</span><span class="total">128</span></button><span class="nota">👆 Clique para curtir (e descurtir).</span>',
        css: `.curtir{--cor:#EC4899;--pulo:1.7;display:inline-flex;align-items:center;gap:9px;background:var(--lab-superficie);border:1.5px solid var(--lab-borda-forte);border-radius:999px;padding:10px 20px;font-size:17px;font-weight:700;color:var(--lab-texto-2);cursor:pointer;transition:border-color .2s}
        .curtir:hover{border-color:var(--cor)}
        .coracao{color:#CBD5E1;font-size:22px;line-height:1;transition:color .2s;display:inline-block}
        .curtir.curtido{border-color:var(--cor)}
        .curtir.curtido .coracao{color:var(--cor);animation:pula .35s ease}
        @keyframes pula{40%{scale:var(--pulo)}}`,
        alvo: '.curtir',
        js: function (raiz) {
          const btn = raiz.querySelector('.curtir');
          const total = raiz.querySelector('.total');
          btn.addEventListener('click', function () {
            const curtiu = btn.classList.toggle('curtido');
            total.textContent = Number(total.textContent) + (curtiu ? 1 : -1);
          });
        }
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor da curtida', ph: 'cor', inicial: '#EC4899' },
        { tipo: 'range', prop: '--pulo', rotulo: 'altura do pulo (scale)', ph: 'pulo', min: 1.1, max: 2.5, passo: 0.1, inicial: 1.7 }
      ]
    },
    {
      nome: 'Interruptor (toggle)',
      categoria: 'botoes',
      termos: 'switch chave liga desliga toggle configuracao checkbox estilizado',
      descricao: 'Aquele botão de liga/desliga dos aplicativos. Por baixo é só um <code>&lt;input type="checkbox"&gt;</code> escondido — o visual inteiro é CSS reagindo ao <code>:checked</code>.',
      ingredientes: {
        html: [{ t: '<input>', id: 'input' }, { t: '<label>', id: 'label' }],
        css: [{ t: ':checked', id: 'checked' }, 'transition', 'border-radius', { t: 'position', id: 'position' }]
      },
      codigoHtml: '<label class="chave">\n  <input type="checkbox">\n  <span class="trilha"></span>\n  Modo noturno 🌙\n</label>',
      codigoCss: '.chave input {\n  position: absolute;\n  opacity: 0; /* some, mas continua funcionando */\n}\n.trilha {\n  width: calc({{tam}} * 2);\n  height: {{tam}};\n  background: #CBD5E1;\n  border-radius: 999px;\n  transition: background 0.25s;\n}\n/* a bolinha é um ::before que desliza */\ninput:checked + .trilha {\n  background: {{cor}};\n}',
      demo: {
        html: '<label class="chave"><input type="checkbox" checked><span class="trilha" aria-hidden="true"></span><span>Modo noturno 🌙</span></label>',
        css: `.chave{--cor:#4F46E5;--tam:28px;display:inline-flex;align-items:center;gap:12px;cursor:pointer;font-weight:600;position:relative}
        .chave input{position:absolute;opacity:0;width:1px;height:1px}
        .trilha{width:calc(var(--tam) * 2);height:var(--tam);background:#CBD5E1;border-radius:999px;position:relative;transition:background .25s;flex:none}
        .trilha::before{content:"";position:absolute;top:3px;left:3px;width:calc(var(--tam) - 6px);height:calc(var(--tam) - 6px);background:#fff;border-radius:50%;box-shadow:0 2px 5px rgb(15 23 42/.3);transition:translate .25s ease}
        .chave input:checked + .trilha{background:var(--cor)}
        .chave input:checked + .trilha::before{translate:var(--tam) 0}
        .chave input:focus-visible + .trilha{outline:3px solid var(--lab-ciano);outline-offset:2px}`,
        alvo: '.chave'
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor ligado', ph: 'cor', inicial: '#4F46E5' },
        { tipo: 'range', prop: '--tam', rotulo: 'tamanho', ph: 'tam', min: 20, max: 44, inicial: 28, unidade: 'px' }
      ],
      nota: 'O input não é <code>display: none</code> — só invisível. Assim o teclado e os leitores de tela continuam encontrando ele!'
    },

    /* ---------------------------------------------------------------
       CARDS E MÍDIA
       --------------------------------------------------------------- */
    {
      nome: 'Card que reage ao mouse',
      categoria: 'cards',
      termos: 'card hover elevacao zoom foto interativo produto post',
      descricao: 'O card que todo site tem: ao passar o mouse, ele <strong>levita</strong> e a foto dá um <strong>zoom suave</strong>. O zoom só não vaza porque a moldura tem <code>overflow: hidden</code>.',
      ingredientes: {
        html: [{ t: '<div>', id: 'div' }, { t: '<img>', id: 'img' }, { t: '<h1> a <h6>', id: 'h1-a-h6' }, { t: '<p>', id: 'p' }],
        css: [{ t: ':hover', id: 'hover' }, 'box-shadow', { t: 'transform: scale()', id: 'transform-scale' }, 'overflow', 'transition', 'border-radius']
      },
      codigoHtml: '<div class="card">\n  <div class="moldura">\n    <img src="foto.png" alt="Montanhas">\n  </div>\n  <div class="corpo">\n    <h3>Trilha nas montanhas</h3>\n    <p>Uma aventura de 3 dias…</p>\n  </div>\n</div>',
      codigoCss: '.card {\n  border-radius: 16px;\n  overflow: hidden;\n  transition: transform 0.25s, box-shadow 0.25s;\n}\n.card:hover {\n  transform: translateY(-{{sobe}});\n  box-shadow: 0 22px 34px -14px rgba(0, 0, 0, 0.4);\n}\n.moldura { overflow: hidden; }\n.moldura img { transition: transform 0.4s; }\n.card:hover .moldura img {\n  transform: scale({{zoom}});\n}',
      demo: {
        html: `<div style="padding:14px 4px"><div class="card-hover">
          <div class="moldura"><img src="${FOTO}" alt="Paisagem com montanhas"></div>
          <div class="corpo"><h4>Trilha nas montanhas</h4><p>Uma aventura de 3 dias pelos picos mais bonitos da serra.</p><span class="ler">Ler mais →</span></div>
        </div></div>`,
        css: `.card-hover{--sobe:8px;--zoom:1.12;width:240px;max-width:100%;background:var(--lab-superficie);border:1px solid var(--lab-borda);border-radius:16px;overflow:hidden;box-shadow:0 4px 10px -6px rgb(15 23 42/.25);transition:transform .25s ease,box-shadow .25s ease;cursor:pointer}
        .card-hover:hover{transform:translateY(calc(-1 * var(--sobe)));box-shadow:0 22px 34px -14px rgb(15 23 42/.45)}
        .moldura{overflow:hidden}
        .moldura img{display:block;width:100%;transition:transform .4s ease}
        .card-hover:hover .moldura img{transform:scale(var(--zoom))}
        .corpo{padding:14px 16px}
        .corpo h4{margin:0 0 4px;font-size:16px}
        .corpo p{margin:0 0 10px;font-size:13px;color:var(--lab-texto-2)}
        .ler{font-size:13px;font-weight:700;color:var(--lab-indigo)}`,
        alvo: '.card-hover'
      },
      controles: [
        { tipo: 'range', prop: '--sobe', rotulo: 'quanto levita', ph: 'sobe', min: 0, max: 20, inicial: 8, unidade: 'px' },
        { tipo: 'range', prop: '--zoom', rotulo: 'zoom da foto', ph: 'zoom', min: 1, max: 1.5, passo: 0.05, inicial: 1.12 }
      ]
    },
    {
      nome: 'Foto com legenda deslizante',
      categoria: 'cards',
      termos: 'imagem overlay legenda hover galeria portfolio revelar',
      descricao: 'Passe o mouse na foto e a legenda <strong>desliza de baixo para cima</strong>. A legenda vive escondida fora da moldura (<code>translateY(100%)</code>) e volta ao lugar no hover.',
      ingredientes: {
        html: [{ t: '<figure> e <figcaption>', id: 'figure-e-figcaption' }, { t: '<img>', id: 'img' }],
        css: [{ t: 'position', id: 'position' }, { t: 'transform: translate()', id: 'transform-translate' }, 'transition', 'overflow', { t: ':hover', id: 'hover' }]
      },
      codigoHtml: '<figure class="foto">\n  <img src="foto.png" alt="Montanhas">\n  <figcaption>\n    <strong>Pico das Nuvens</strong><br>\n    <small>foto de Ana Souza</small>\n  </figcaption>\n</figure>',
      codigoCss: '.foto {\n  position: relative;\n  overflow: hidden;\n  border-radius: 14px;\n}\n.foto figcaption {\n  position: absolute;\n  inset: auto 0 0 0;\n  padding: 14px;\n  color: white;\n  background: {{cor}};\n  transform: translateY(100%);\n  transition: transform {{vel}} ease;\n}\n.foto:hover figcaption {\n  transform: translateY(0);\n}',
      demo: {
        html: `<figure class="foto-legenda"><img src="${FOTO}" alt="Paisagem com montanhas e sol">
        <figcaption><strong>Pico das Nuvens</strong><br><small>foto de Ana Souza</small></figcaption></figure>
        <span class="nota">🖱️ Passe o mouse sobre a foto.</span>`,
        css: `.foto-legenda{--cor:#0F172A;--vel:.3s;position:relative;overflow:hidden;border-radius:14px;width:250px;max-width:100%;margin:0;cursor:pointer}
        .foto-legenda img{display:block;width:100%;transition:transform .5s ease}
        .foto-legenda:hover img{transform:scale(1.06)}
        .foto-legenda figcaption{position:absolute;inset:auto 0 0 0;padding:12px 14px;color:#fff;background:color-mix(in srgb,var(--cor) 88%,transparent);transform:translateY(100%);transition:transform var(--vel) ease}
        .foto-legenda:hover figcaption{transform:translateY(0)}`,
        alvo: '.foto-legenda'
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor da legenda', ph: 'cor', inicial: '#0F172A' },
        { tipo: 'range', prop: '--vel', rotulo: 'velocidade', ph: 'vel', min: 0.1, max: 1.2, passo: 0.1, inicial: 0.3, unidade: 's' }
      ]
    },

    /* ---------------------------------------------------------------
       NAVEGAÇÃO E CONTEÚDO
       --------------------------------------------------------------- */
    {
      nome: 'Menu fixo translúcido',
      categoria: 'navegacao',
      termos: 'navbar menu fixo sticky transparente blur vidro acompanha rolagem header',
      descricao: 'O menu que <strong>acompanha a rolagem</strong> com aquele efeito de vidro fosco: <code>position: sticky</code> gruda no topo e <code>backdrop-filter</code> desfoca o que passa por trás. <strong>Role a janelinha!</strong>',
      ingredientes: {
        html: [{ t: '<nav>', id: 'nav' }, { t: '<a>', id: 'a' }],
        css: [{ t: 'position', id: 'position' }, 'backdrop-filter', 'z-index', { t: 'Formatos de cor', id: 'formatos-de-cor' }]
      },
      codigoHtml: '<nav class="menu">\n  <strong>🚀 MeuSite</strong>\n  <a href="#">Início</a>\n  <a href="#">Sobre</a>\n  <a href="#">Contato</a>\n</nav>\n\n<main> …conteúdo da página… </main>',
      codigoCss: '.menu {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  gap: 16px;\n  padding: 12px 16px;\n  background: rgb(255 255 255 / {{alfa}});\n  backdrop-filter: blur({{blur}});\n  border-bottom: 1px solid #E2E8F0;\n}',
      demo: {
        html: `<div class="janela-site">
          <nav class="menu-site"><strong>🚀 MeuSite</strong><a>Início</a><a>Sobre</a><a>Contato</a></nav>
          <div class="pagina-fake">
            <p>Role este quadro para baixo ⬇ e repare no menu.</p>
            <div class="bloco b1"></div>
            <p>Ele fica grudado no topo, meio transparente…</p>
            <div class="bloco b2"></div>
            <p>…e desfoca tudo o que passa por trás dele. ✨</p>
            <div class="bloco b3"></div>
            <p>— fim —</p>
          </div>
        </div>`,
        css: `.janela-site{height:200px;overflow-y:auto;border:1.5px solid var(--lab-borda-forte);border-radius:14px;background:#F8FAFC;color:#0F172A}
        .menu-site{--alfa:60%;--blur:8px;position:sticky;top:0;z-index:10;display:flex;gap:14px;align-items:center;padding:10px 14px;background:rgb(255 255 255 / var(--alfa));backdrop-filter:blur(var(--blur));-webkit-backdrop-filter:blur(var(--blur));border-bottom:1px solid #E2E8F0;font-size:13.5px}
        .menu-site a{color:#475569;font-weight:600;cursor:pointer}
        .menu-site a:hover{color:#4F46E5}
        .pagina-fake{padding:14px}
        .pagina-fake p{margin:12px 0;font-size:13px;color:#475569}
        .bloco{height:64px;border-radius:10px}
        .b1{background:linear-gradient(135deg,#4F46E5,#06B6D4)}
        .b2{background:linear-gradient(135deg,#F59E0B,#EC4899)}
        .b3{background:linear-gradient(135deg,#22C55E,#06B6D4)}`,
        alvo: '.menu-site'
      },
      controles: [
        { tipo: 'range', prop: '--alfa', rotulo: 'transparência do fundo', ph: 'alfa', min: 0, max: 100, inicial: 60, unidade: '%' },
        { tipo: 'range', prop: '--blur', rotulo: 'desfoque (blur)', ph: 'blur', min: 0, max: 20, inicial: 8, unidade: 'px' }
      ],
      nota: 'Quanto <strong>menor</strong> a porcentagem, mais transparente o menu — e mais importante o blur fica para manter o texto legível.'
    },
    {
      nome: 'Acordeão de perguntas (FAQ)',
      categoria: 'navegacao',
      termos: 'faq acordeao perguntas respostas expandir details sanfona',
      descricao: 'Perguntas que abrem e fecham <strong>sem uma linha de JavaScript</strong> — o par <code>&lt;details&gt;</code>/<code>&lt;summary&gt;</code> já faz tudo; o CSS só deixa bonito (e gira a setinha).',
      ingredientes: {
        html: [{ t: '<details> e <summary>', id: 'details-e-summary' }],
        css: ['transition', { t: 'transform: rotate()', id: 'transform-rotate' }, '::before e ::after', 'border-radius']
      },
      codigoHtml: '<details class="pergunta">\n  <summary>Preciso instalar algo?</summary>\n  <p>Não! HTML e CSS rodam em\n     qualquer navegador. 🎉</p>\n</details>\n<details class="pergunta"> … </details>',
      codigoCss: '.pergunta {\n  border: 1.5px solid #E2E8F0;\n  border-radius: {{raio}};\n  padding: 14px 16px;\n}\n.pergunta[open] {\n  border-color: {{cor}};\n}\nsummary::after {\n  content: "▾";\n  float: right;\n  transition: transform 0.25s;\n}\n.pergunta[open] summary::after {\n  transform: rotate(180deg);\n}',
      demo: {
        html: `<div class="faq">
          <details class="pergunta" open><summary>Preciso instalar algo?</summary><p>Não! HTML e CSS rodam em qualquer navegador. 🎉</p></details>
          <details class="pergunta"><summary>É difícil aprender?</summary><p>Começando pelo básico e praticando, vai mais rápido do que você imagina.</p></details>
          <details class="pergunta"><summary>Posso criar um site de verdade?</summary><p>Pode — e este laboratório inteiro é feito só de HTML, CSS e JavaScript puro!</p></details>
        </div>`,
        css: `.faq{--cor:#4F46E5;--raio:12px;display:grid;gap:8px;max-width:330px}
        .pergunta{border:1.5px solid var(--lab-borda-forte);border-radius:var(--raio);padding:12px 15px;background:var(--lab-superficie);transition:border-color .2s}
        .pergunta summary{cursor:pointer;font-weight:700;font-size:14px;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px}
        .pergunta summary::-webkit-details-marker{display:none}
        .pergunta summary::after{content:"▾";color:var(--lab-texto-2);transition:transform .25s ease}
        .pergunta[open]{border-color:var(--cor)}
        .pergunta[open] summary{color:var(--cor)}
        .pergunta[open] summary::after{transform:rotate(180deg)}
        .pergunta p{margin:8px 0 0;font-size:13.5px;color:var(--lab-texto-2)}`,
        alvo: '.faq'
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor de destaque', ph: 'cor', inicial: '#4F46E5' },
        { tipo: 'range', prop: '--raio', rotulo: 'border-radius', ph: 'raio', min: 0, max: 22, inicial: 12, unidade: 'px' }
      ]
    },

    /* ---------------------------------------------------------------
       FEEDBACK E STATUS
       --------------------------------------------------------------- */
    {
      nome: 'Balão de dica (tooltip)',
      categoria: 'feedback',
      termos: 'tooltip dica balao hover ajuda popover title',
      descricao: 'Um balãozinho que surge ao passar o mouse. O texto mora num atributo <code>data-*</code> e vira visual com <code>content: attr(...)</code> num <code>::after</code> — zero JavaScript!',
      ingredientes: {
        html: [{ t: '<button>', id: 'button' }, { t: 'data-*', id: 'data' }],
        css: ['::before e ::after', { t: 'content', id: 'content' }, { t: 'position', id: 'position' }, 'transition', { t: ':hover', id: 'hover' }]
      },
      codigoHtml: '<button class="dica"\n        data-dica="Salva no seu perfil!">\n  💾 Salvar\n</button>',
      codigoCss: '.dica { position: relative; }\n.dica::after {\n  content: attr(data-dica);\n  position: absolute;\n  bottom: calc(100% + {{dist}});\n  left: 50%;\n  translate: -50% 4px;\n  background: {{cor}};\n  color: white;\n  padding: 6px 12px;\n  border-radius: 8px;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: 0.2s;\n}\n.dica:hover::after {\n  opacity: 1;\n  translate: -50% 0;\n}',
      demo: {
        html: '<div style="padding:52px 10px 14px"><button class="dica" data-dica="Salva no seu perfil!">💾 Salvar</button> <button class="dica" data-dica="Compartilha com a turma 📤" style="margin-left:10px">📤 Enviar</button></div><span class="nota">🖱️ Passe o mouse nos botões.</span>',
        css: `.dica{--cor:#0F172A;--dist:10px;position:relative;background:var(--lab-superficie);border:1.5px solid var(--lab-borda-forte);border-radius:11px;padding:10px 16px;font-weight:700;cursor:pointer;font-size:14px}
        .dica:hover{border-color:var(--cor)}
        .dica::after{content:attr(data-dica);position:absolute;bottom:calc(100% + var(--dist));left:50%;translate:-50% 4px;background:var(--cor);color:#fff;padding:6px 12px;border-radius:8px;font-size:12.5px;font-weight:600;white-space:nowrap;opacity:0;pointer-events:none;transition:.2s ease;z-index:2}
        .dica::before{content:"";position:absolute;bottom:calc(100% + var(--dist) - 4px);left:50%;translate:-50% 4px;width:9px;height:9px;background:var(--cor);rotate:45deg;opacity:0;pointer-events:none;transition:.2s ease}
        .dica:hover::after,.dica:hover::before{opacity:1;translate:-50% 0}`,
        alvo: '.dica'
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor do balão', ph: 'cor', inicial: '#0F172A' },
        { tipo: 'range', prop: '--dist', rotulo: 'distância do botão', ph: 'dist', min: 4, max: 26, inicial: 10, unidade: 'px' }
      ]
    },
    {
      nome: 'Badge de notificação',
      categoria: 'feedback',
      termos: 'badge notificacao bolinha contador sino alerta numero',
      descricao: 'A bolinha vermelha que ninguém resiste a clicar. É um <code>&lt;span&gt;</code> posicionado no canto do botão com <code>position: absolute</code> — e pode pulsar para chamar atenção.',
      ingredientes: {
        html: [{ t: '<button>', id: 'button' }, { t: '<span>', id: 'span' }],
        css: [{ t: 'position', id: 'position' }, 'top, right, bottom e left', '@keyframes', 'animation', 'border-radius']
      },
      codigoHtml: '<div class="sino-area">\n  <button class="sino">🔔</button>\n  <span class="badge">3</span>\n</div>',
      codigoCss: '.sino-area { position: relative; }\n.badge {\n  position: absolute;\n  top: -6px;\n  right: -6px;\n  background: {{cor}};\n  color: white;\n  min-width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  display: grid;\n  place-items: center;\n  font-size: 12px;\n  font-weight: 800;\n}\n/* opcional: pulso para chamar atenção */\n.badge {\n  animation: pulso 1.6s infinite;\n}',
      demo: {
        html: '<div style="padding:16px 10px"><div class="sino-area"><button class="sino" type="button">🔔</button><span class="badge">3</span></div></div>',
        css: `.sino-area{--cor:#EC4899;position:relative;display:inline-block}
        .sino{font-size:24px;background:var(--lab-superficie);border:1.5px solid var(--lab-borda-forte);border-radius:14px;width:56px;height:56px;cursor:pointer;transition:transform .15s}
        .sino:hover{transform:rotate(-12deg) scale(1.06)}
        .badge{position:absolute;top:-6px;right:-6px;background:var(--cor);color:#fff;min-width:22px;height:22px;border-radius:999px;display:grid;place-items:center;font-size:12px;font-weight:800;padding:0 5px;border:2px solid var(--lab-superficie)}
        @keyframes pulso-badge{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--cor) 60%,transparent)}100%{box-shadow:0 0 0 12px transparent}}`,
        alvo: '.sino-area'
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor do badge', ph: 'cor', inicial: '#EC4899' },
        { tipo: 'check', rotulo: 'pulsar para chamar atenção', ph: 'pulso', inicial: true,
          estilo: '.badge{animation:pulso-badge 1.6s ease-out infinite}' }
      ]
    },
    {
      nome: 'Barra de progresso',
      categoria: 'feedback',
      termos: 'progresso barra habilidade skill porcentagem carregamento nivel xp',
      descricao: 'A barra de nível/habilidade: um trilho cinza com um preenchimento colorido cuja <code>width</code> é a porcentagem. A <code>transition</code> faz ela crescer suave — arraste e veja!',
      ingredientes: {
        html: [{ t: '<div>', id: 'div' }],
        css: [{ t: 'width e height', id: 'width-e-height' }, 'transition', { t: 'background-image e gradientes', id: 'background-image-e-gradientes' }, 'border-radius']
      },
      codigoHtml: '<div class="habilidade">\n  <span>CSS</span>\n  <div class="trilho">\n    <div class="preenchido"></div>\n  </div>\n</div>',
      codigoCss: '.trilho {\n  background: #E2E8F0;\n  border-radius: 999px;\n  height: 14px;\n  overflow: hidden;\n}\n.preenchido {\n  width: {{pct}};\n  height: 100%;\n  border-radius: 999px;\n  background: linear-gradient(90deg,\n    {{cor}}, color-mix(in srgb, {{cor}} 55%, white));\n  transition: width 0.5s ease;\n}',
      demo: {
        html: `<div class="habilidade">
          <div class="topo-hab"><span>CSS</span><strong class="pct-txt">70%</strong></div>
          <div class="trilho"><div class="preenchido"></div></div>
        </div>`,
        css: `.habilidade{--pct:70%;--cor:#4F46E5;width:280px;max-width:100%}
        .topo-hab{display:flex;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:7px}
        .pct-txt{color:var(--lab-indigo)}
        .trilho{background:var(--lab-borda);border-radius:999px;height:14px;overflow:hidden}
        .preenchido{width:var(--pct);height:100%;border-radius:999px;background:linear-gradient(90deg,var(--cor),color-mix(in srgb,var(--cor) 55%,white));transition:width .5s ease}`,
        alvo: '.habilidade',
        js: function (raiz) {
          // Mantém o "70%" escrito em sincronia com o controle
          const hab = raiz.querySelector('.habilidade');
          const txt = raiz.querySelector('.pct-txt');
          new MutationObserver(function () {
            const v = hab.style.getPropertyValue('--pct');
            if (v) txt.textContent = v.trim();
          }).observe(hab, { attributes: true, attributeFilter: ['style'] });
        }
      },
      controles: [
        { tipo: 'range', prop: '--pct', rotulo: 'porcentagem', ph: 'pct', min: 0, max: 100, inicial: 70, unidade: '%' },
        { tipo: 'color', prop: '--cor', rotulo: 'cor da barra', ph: 'cor', inicial: '#4F46E5' }
      ]
    },
    {
      nome: 'Spinner de carregamento',
      categoria: 'feedback',
      termos: 'loading spinner carregando girando loader espera circulo',
      descricao: 'O círculo girando do “carregando…”: um anel de borda cinza com <strong>um lado colorido</strong>, rodando para sempre com <code>animation</code>.',
      ingredientes: {
        html: [{ t: '<div>', id: 'div' }],
        css: [{ t: 'border (atalho)', id: 'border-atalho' }, 'border-radius', 'animation', '@keyframes', { t: 'transform: rotate()', id: 'transform-rotate' }]
      },
      codigoHtml: '<div class="giro" role="status"\n     aria-label="Carregando"></div>',
      codigoCss: '.giro {\n  width: 46px;\n  height: 46px;\n  border: {{esp}} solid #E2E8F0;\n  border-top-color: {{cor}};\n  border-radius: 50%;\n  animation: gira {{dur}} linear infinite;\n}\n@keyframes gira {\n  to { transform: rotate(360deg); }\n}',
      demo: {
        html: '<div class="carregando"><div class="giro" role="status" aria-label="Carregando"></div><span class="suave">Carregando…</span></div>',
        css: `.carregando{--dur:0.9s;--esp:5px;--cor:#4F46E5;display:flex;align-items:center;gap:14px;padding:14px 6px}
        .giro{width:46px;height:46px;border:var(--esp) solid var(--lab-borda);border-top-color:var(--cor);border-radius:50%;animation:gira var(--dur) linear infinite;flex:none}
        @keyframes gira{to{transform:rotate(360deg)}}`,
        alvo: '.carregando'
      },
      controles: [
        { tipo: 'range', prop: '--dur', rotulo: 'velocidade (duração)', ph: 'dur', min: 0.3, max: 3, passo: 0.1, inicial: 0.9, unidade: 's' },
        { tipo: 'range', prop: '--esp', rotulo: 'espessura', ph: 'esp', min: 2, max: 12, inicial: 5, unidade: 'px' },
        { tipo: 'color', prop: '--cor', rotulo: 'cor', ph: 'cor', inicial: '#4F46E5' }
      ]
    },
    {
      nome: 'Modal de confirmação',
      categoria: 'feedback',
      termos: 'modal dialog janela popup confirmar excluir overlay',
      descricao: 'A janela de “tem certeza?”. O <code>&lt;dialog&gt;</code> nativo cuida do foco, do <kbd>Esc</kbd> e do fundo escuro (<code>::backdrop</code>) — o CSS só dá o acabamento.',
      ingredientes: {
        html: [{ t: '<dialog>', id: 'dialog' }, { t: '<button>', id: 'button' }, { t: '<script>', id: 'script' }],
        css: ['border-radius', 'box-shadow', 'backdrop-filter', { t: '@keyframes', id: 'keyframes' }]
      },
      codigoHtml: '<button id="abrir">Excluir conta</button>\n\n<dialog id="confirma">\n  <h3>Tem certeza? 😱</h3>\n  <p>Essa ação não pode ser desfeita.</p>\n  <button id="cancelar">Cancelar</button>\n  <button id="confirmar">Sim, excluir</button>\n</dialog>\n\n<script>\n  abrir.onclick = () => confirma.showModal();\n  cancelar.onclick = () => confirma.close();\n<\/script>',
      codigoCss: 'dialog {\n  border: none;\n  border-radius: {{raio}};\n  padding: 26px;\n  box-shadow: 0 24px 60px rgba(0,0,0,.35);\n  animation: surge 0.25s ease;\n}\ndialog::backdrop {\n  background: rgb(2 6 23 / 0.55);\n  backdrop-filter: blur(3px);\n}\n@keyframes surge {\n  from { translate: 0 14px; opacity: 0; }\n}',
      demo: {
        html: `<div style="padding:16px 6px"><button class="abrir-modal">🗑️ Excluir conta</button></div>
        <dialog class="modal-conf">
          <h3 style="margin:0 0 6px">Tem certeza? 😱</h3>
          <p style="margin:0 0 16px;color:#475569;font-size:14px">Essa ação não pode ser desfeita.</p>
          <div style="display:flex;gap:10px;justify-content:center">
            <button class="btn-cancela">Cancelar</button>
            <button class="btn-confirma">Sim, excluir</button>
          </div>
        </dialog>`,
        css: `.abrir-modal{--raio:18px;background:var(--lab-superficie);border:1.5px solid #EF4444;color:#EF4444;font-weight:700;border-radius:11px;padding:10px 18px;cursor:pointer;transition:all .15s}
        .abrir-modal:hover{background:#EF4444;color:#fff}
        .modal-conf{border:none;border-radius:var(--raio,18px);padding:26px 30px;box-shadow:0 24px 60px rgb(0 0 0/.35);text-align:center;background:#fff;color:#0F172A;animation:surge .25s ease}
        .modal-conf::backdrop{background:rgb(2 6 23/.55);backdrop-filter:blur(3px)}
        .btn-cancela{background:#F1F5F9;border:none;border-radius:10px;padding:9px 16px;font-weight:700;cursor:pointer;color:#0F172A}
        .btn-confirma{background:#EF4444;color:#fff;border:none;border-radius:10px;padding:9px 16px;font-weight:700;cursor:pointer}
        .btn-confirma:hover{background:#DC2626}
        @keyframes surge{from{translate:0 14px;opacity:0}}`,
        alvo: '.modal-conf',
        js: function (raiz) {
          const modal = raiz.querySelector('.modal-conf');
          raiz.querySelector('.abrir-modal').addEventListener('click', function () { modal.showModal(); });
          raiz.querySelector('.btn-cancela').addEventListener('click', function () { modal.close(); });
          raiz.querySelector('.btn-confirma').addEventListener('click', function () { modal.close(); });
        }
      },
      controles: [
        { tipo: 'range', prop: '--raio', rotulo: 'cantos do modal', ph: 'raio', min: 0, max: 30, inicial: 18, unidade: 'px' }
      ],
      nota: 'Abra o modal e aperte <kbd>Esc</kbd> — fecha sozinho, cortesia do <code>&lt;dialog&gt;</code>.'
    },
    {
      nome: 'Estrelas de avaliação',
      categoria: 'feedback',
      termos: 'rating estrelas avaliacao nota review 5 estrelas',
      descricao: 'Avaliação por estrelas <strong>100% CSS</strong>: radios escondidos + o seletor de irmãos <code>~</code> pintando as estrelas anteriores. Clique numa estrela!',
      ingredientes: {
        html: [{ t: '<input>', id: 'input' }, { t: '<label>', id: 'label' }, { t: '<fieldset> e <legend>', id: 'fieldset-e-legend' }],
        css: [{ t: ':checked', id: 'checked' }, { t: 'Irmãos gerais (A ~ B)', id: 'irmaos-gerais-a-b' }, { t: ':hover', id: 'hover' }, 'transition']
      },
      codigoHtml: '<fieldset class="estrelas">\n  <input type="radio" name="nota" id="n5">\n  <label for="n5">★</label>\n  <input type="radio" name="nota" id="n4">\n  <label for="n4">★</label>\n  <!-- …até a nota 1 -->\n</fieldset>',
      codigoCss: '.estrelas {\n  display: inline-flex;\n  flex-direction: row-reverse; /* truque! */\n}\n.estrelas input { position: absolute; opacity: 0; }\n.estrelas label {\n  font-size: {{tam}};\n  color: #CBD5E1;\n  cursor: pointer;\n  transition: 0.15s;\n}\n/* pinta a estrela E as anteriores */\nlabel:hover, label:hover ~ label,\ninput:checked ~ label {\n  color: {{cor}};\n}',
      demo: {
        html: `<fieldset class="estrelas" aria-label="Dê uma nota de 1 a 5">
          <input type="radio" name="nota" id="n5" value="5"><label for="n5" title="5 estrelas">★</label>
          <input type="radio" name="nota" id="n4" value="4"><label for="n4" title="4 estrelas">★</label>
          <input type="radio" name="nota" id="n3" value="3" checked><label for="n3" title="3 estrelas">★</label>
          <input type="radio" name="nota" id="n2" value="2"><label for="n2" title="2 estrelas">★</label>
          <input type="radio" name="nota" id="n1" value="1"><label for="n1" title="1 estrela">★</label>
        </fieldset>`,
        css: `.estrelas{--cor:#F59E0B;--tam:34px;display:inline-flex;flex-direction:row-reverse;border:none;padding:8px 4px;gap:2px}
        .estrelas input{position:absolute;opacity:0;width:1px;height:1px}
        .estrelas label{font-size:var(--tam);line-height:1;color:#CBD5E1;cursor:pointer;transition:color .15s,transform .15s}
        .estrelas label:hover{transform:scale(1.15)}
        .estrelas label:hover,.estrelas label:hover ~ label,.estrelas input:checked ~ label{color:var(--cor)}`,
        alvo: '.estrelas'
      },
      controles: [
        { tipo: 'color', prop: '--cor', rotulo: 'cor das estrelas', ph: 'cor', inicial: '#F59E0B' },
        { tipo: 'range', prop: '--tam', rotulo: 'tamanho', ph: 'tam', min: 20, max: 52, inicial: 34, unidade: 'px' }
      ],
      nota: 'As estrelas estão em ordem <strong>invertida</strong> no HTML (5→1) + <code>row-reverse</code> no CSS — assim o <code>~</code> consegue pintar as “anteriores”.'
    },

    /* ---------------------------------------------------------------
       LETREIROS E ANIMAÇÕES
       --------------------------------------------------------------- */
    {
      nome: 'Letreiro que passa (marquee)',
      categoria: 'animados',
      termos: 'letreiro marquee passando rolando texto anuncio faixa promocao ticker',
      descricao: 'A faixa de texto que atravessa a tela sem parar. O conteúdo é <strong>duplicado</strong> e desliza com <code>translateX(-50%)</code> — quando a cópia chega, a animação recomeça e ninguém percebe a emenda!',
      ingredientes: {
        html: [{ t: '<div>', id: 'div' }, { t: '<span>', id: 'span' }],
        css: ['animation', '@keyframes', { t: 'transform: translate()', id: 'transform-translate' }, 'overflow', 'white-space']
      },
      codigoHtml: '<div class="letreiro">\n  <div class="trilho">\n    <span>🔥 PROMOÇÃO — 50% OFF em tudo! ⚡</span>\n    <span aria-hidden="true">🔥 PROMOÇÃO — 50% OFF em tudo! ⚡</span>\n  </div>\n</div>',
      codigoCss: '.letreiro {\n  overflow: hidden;\n  white-space: nowrap;\n  background: #0F172A;\n  color: white;\n}\n.trilho {\n  display: inline-flex;\n  animation: passa {{dur}} linear infinite;\n  animation-direction: {{dir}};\n}\n.trilho span { padding: 10px 24px; }\n@keyframes passa {\n  to { transform: translateX(-50%); }\n}',
      demo: {
        html: `<div class="letreiro"><div class="trilho">
          <span>🔥 PROMOÇÃO — 50% OFF em tudo! ⚡ Só hoje! 🛒</span>
          <span aria-hidden="true">🔥 PROMOÇÃO — 50% OFF em tudo! ⚡ Só hoje! 🛒</span>
        </div></div>`,
        css: `.letreiro{--dur:8s;--dir:normal;overflow:hidden;white-space:nowrap;background:#0F172A;color:#fff;border-radius:12px;font-weight:800;font-size:15px;max-width:340px}
        .trilho{display:inline-flex;animation:passa var(--dur) linear infinite;animation-direction:var(--dir)}
        .trilho span{padding:11px 26px;flex:none}
        @keyframes passa{to{transform:translateX(-50%)}}`,
        alvo: '.letreiro'
      },
      controles: [
        { tipo: 'range', prop: '--dur', rotulo: 'duração da volta', ph: 'dur', min: 2, max: 20, inicial: 8, unidade: 's' },
        { tipo: 'select', prop: '--dir', rotulo: 'direção', ph: 'dir', valores: ['normal', 'reverse'], inicial: 'normal' },
        { tipo: 'check', rotulo: 'pausar ao passar o mouse', ph: 'pausa', inicial: true,
          estilo: '.letreiro:hover .trilho{animation-play-state:paused}' },
        { tipo: 'botao', rotulo: 'Reiniciar' }
      ],
      nota: 'A velha tag <code>&lt;marquee&gt;</code> fazia isso nos anos 90 — foi aposentada, e hoje o jeito certo é com CSS. 👴'
    },
    {
      nome: 'Efeito máquina de escrever',
      categoria: 'animados',
      termos: 'typewriter digitando maquina escrever cursor texto animado hero',
      descricao: 'O texto que se digita sozinho, letra por letra. O truque: a largura cresce em <strong>degraus</strong> (<code>steps()</code>) — um degrau por letra — e a borda direita pisca como cursor.',
      ingredientes: {
        html: [{ t: '<p>', id: 'p' }],
        css: ['animation', '@keyframes', 'overflow', 'white-space', { t: 'border (atalho)', id: 'border-atalho' }, { t: 'font-family', id: 'font-family' }]
      },
      codigoHtml: '<p class="digitando">\n  Olá, eu programo o futuro.\n</p>',
      codigoCss: '.digitando {\n  font-family: monospace;\n  white-space: nowrap;\n  overflow: hidden;\n  width: 26ch; /* 26 caracteres */\n  border-right: 3px solid #4F46E5;\n  animation:\n    digita {{dur}} steps(26) infinite alternate,\n    pisca 0.7s step-end infinite;\n}\n@keyframes digita { from { width: 0; } }\n@keyframes pisca {\n  50% { border-color: transparent; }\n}',
      demo: {
        html: '<div style="padding:18px 6px"><p class="digitando">Olá, eu programo o futuro.</p></div>',
        css: `.digitando{--dur:3s;margin:0;font-family:Consolas,monospace;font-size:17px;font-weight:700;white-space:nowrap;overflow:hidden;width:26ch;max-width:100%;border-right:3px solid var(--lab-indigo);animation:digita var(--dur) steps(26) infinite alternate,pisca .7s step-end infinite}
        @keyframes digita{from{width:0}}
        @keyframes pisca{50%{border-color:transparent}}`,
        alvo: '.digitando'
      },
      controles: [
        { tipo: 'range', prop: '--dur', rotulo: 'velocidade de digitação', ph: 'dur', min: 1, max: 8, passo: 0.5, inicial: 3, unidade: 's' },
        { tipo: 'botao', rotulo: 'Digitar de novo' }
      ],
      nota: 'O <code>alternate</code> faz o texto se “apagar” de volta — troque por <code>forwards</code> para digitar uma vez só. E o <code>26ch</code> precisa bater com o número de caracteres!'
    },

    // [ADICIONE-NOVOS-ITENS-AQUI]
  ];
})();
