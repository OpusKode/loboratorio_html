/* ============================================================
   dados-css.js — TODAS as propriedades CSS do laboratório.

   Para adicionar um novo item, copie um objeto parecido e cole
   antes do marcador [ADICIONE-NOVOS-ITENS-AQUI] no fim do array.
   Campos: iguais aos de dados-html.js (veja o cabeçalho de lá).
   Nos controles, além de prop/attr existe `estilo`: um template
   de regra CSS onde {v} vira o valor escolhido — útil para
   demonstrar seletores como :nth-child({v}).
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
  window.CATEGORIAS_CSS = [
    { id: 'aplicar',    icone: '🎨', nome: 'Como aplicar CSS',
      descricao: 'As três maneiras de levar CSS até o HTML — e como o navegador decide quem ganha quando as regras brigam.' },
    { id: 'seletores',  icone: '🎯', nome: 'Seletores',
      descricao: 'A "mira" do CSS: antes de estilizar, você precisa dizer <strong>quais</strong> elementos vão receber o estilo.' },
    { id: 'boxmodel',   icone: '📦', nome: 'Box model',
      descricao: 'Todo elemento é uma caixa: conteúdo + padding + borda + margin. Dominar isso é dominar metade do CSS.' },
    { id: 'display',    icone: '🧭', nome: 'Display e posicionamento',
      descricao: 'Como as caixas se comportam e onde elas param na tela: fluxo, camadas e posições.' },
    { id: 'flexbox',    icone: '🤸', nome: 'Flexbox',
      descricao: 'O jeito moderno de alinhar e distribuir itens em uma linha ou coluna. Flexível, como o nome diz.' },
    { id: 'grid',       icone: '🔲', nome: 'Grid',
      descricao: 'Layout em duas dimensões: linhas E colunas ao mesmo tempo. Perfeito para montar páginas inteiras.' },
    { id: 'tipografia', icone: '🔤', nome: 'Tipografia e texto',
      descricao: 'Tudo sobre letras: fonte, tamanho, peso, espaçamento e alinhamento.' },
    { id: 'cores',      icone: '🌈', nome: 'Cores e fundos',
      descricao: 'Cores de texto, fundos, gradientes e transparência — a alma visual da página.' },
    { id: 'bordas',     icone: '🖼️', nome: 'Bordas e contornos',
      descricao: 'Molduras das caixas: espessura, estilo, cor, cantos arredondados e contornos de foco.' },
    { id: 'efeitos',    icone: '✨', nome: 'Efeitos visuais',
      descricao: 'Sombras, desfoques, recortes e misturas — os efeitos especiais do CSS.' },
    { id: 'animacoes',  icone: '🎞️', nome: 'Transições, animações e transformações',
      descricao: 'Movimento! Suavize mudanças, crie animações em loop e gire, aumente ou incline elementos.' },
    { id: 'listastabelas', icone: '📋', nome: 'Listas e tabelas',
      descricao: 'Propriedades específicas para caprichar em listas e tabelas.' },
    { id: 'uteis',      icone: '🧰', nome: 'Outras propriedades úteis',
      descricao: 'Ferramentas do dia a dia que não se encaixam nas outras gavetas — mas você vai usar bastante.' },
    { id: 'unidades',   icone: '📏', nome: 'Unidades e funções',
      descricao: 'px, %, em, rem, vw… e funções que calculam valores na hora, como calc() e clamp().' },
    { id: 'atrules',    icone: '📜', nome: 'At-rules (@regras)',
      descricao: 'Regras especiais que começam com @: responsividade, animações, fontes e testes de suporte.' },
    { id: 'variaveis',  icone: '🧪', nome: 'Variáveis CSS',
      descricao: 'Guarde um valor uma vez, use em todo lugar — e mude o tema do site inteiro trocando uma linha.' }
  ];

  /* ============================ DADOS ============================ */
  window.DADOS_CSS = [

    /* ---------------------------------------------------------------
       COMO APLICAR CSS
       --------------------------------------------------------------- */
    {
      nome: 'Anatomia de uma regra',
      categoria: 'aplicar',
      termos: 'regra seletor propriedade valor declaracao sintaxe',
      descricao: 'Toda regra CSS tem a mesma receita: um <strong>seletor</strong> (quem), propriedades (o quê) e valores (como). Decorou isso, decorou o CSS inteiro.',
      codigo: 'seletor {\n  propriedade: valor;\n}\n\n/* exemplo de verdade: */\np {\n  color: purple;\n  font-size: 18px;\n}',
      demo: {
        html: `<div class="anatomia">
          <span class="parte p-sel">p</span><span class="chave">{</span>
          <div class="dentro"><span class="parte p-prop">color</span><span class="dois">:</span> <span class="parte p-val">purple</span><span class="pv">;</span></div>
          <span class="chave">}</span>
          <div class="legenda">
            <span><i class="cor c1"></i> seletor — quem recebe</span>
            <span><i class="cor c2"></i> propriedade — o que muda</span>
            <span><i class="cor c3"></i> valor — como fica</span>
          </div>
        </div>`,
        css: `.anatomia{font-family:Consolas,monospace;font-size:17px}
        .parte{padding:2px 8px;border-radius:8px;font-weight:700}
        .p-sel{background:color-mix(in srgb,var(--lab-ambar) 25%,transparent);animation:sobe 3s ease-in-out infinite}
        .p-prop{background:color-mix(in srgb,var(--lab-ciano) 22%,transparent);animation:sobe 3s ease-in-out 1s infinite}
        .p-val{background:color-mix(in srgb,var(--lab-rosa) 22%,transparent);animation:sobe 3s ease-in-out 2s infinite}
        .dentro{margin:6px 0 6px 22px}.chave,.dois,.pv{color:var(--lab-texto-2)}
        .legenda{display:grid;gap:4px;margin-top:14px;font-family:inherit;font-size:13px;color:var(--lab-texto-2)}
        .cor{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px}
        .c1{background:var(--lab-ambar)}.c2{background:var(--lab-ciano)}.c3{background:var(--lab-rosa)}
        @keyframes sobe{0%,100%{transform:translateY(0)}10%,20%{transform:translateY(-4px)}}`
      }
    },
    {
      nome: 'CSS inline (style="…")',
      categoria: 'aplicar',
      termos: 'inline atributo style direto elemento aplicar',
      descricao: 'CSS escrito direto no atributo <code>style</code> do elemento. Vale só para aquele elemento. Rápido para testar, ruim para manter.',
      lang: 'html',
      codigo: '<p style="color: white; background: #4F46E5;\n          padding: 8px 14px; border-radius: 10px;">\n  Estilo colado em mim!\n</p>',
      demo: {
        html: '<p style="display:inline-block;margin:0;color:#fff;background:#4F46E5;padding:8px 14px;border-radius:10px">Estilo colado em mim!</p>',
        css: ''
      },
      nota: 'Imagine mudar a cor de 50 parágrafos um por um… Por isso existem as outras formas. 😅'
    },
    {
      nome: 'CSS interno (<style>)',
      categoria: 'aplicar',
      termos: 'interno style head pagina aplicar',
      descricao: 'CSS num bloco <code>&lt;style&gt;</code> dentro do <code>&lt;head&gt;</code>. Vale para a página inteira — melhor que inline, mas ainda preso a um só arquivo HTML.',
      lang: 'html',
      codigo: '<head>\n  <style>\n    p { color: #4F46E5; font-weight: bold; }\n  </style>\n</head>\n<body>\n  <p>Todos os parágrafos…</p>\n  <p>…ficam estilizados de uma vez!</p>\n</body>',
      demo: {
        html: '<style>.demo-int p{color:var(--lab-indigo);font-weight:700;margin:0 0 6px}</style><div class="demo-int"><p>Todos os parágrafos…</p><p>…ficam estilizados de uma vez!</p></div>',
        css: ''
      }
    },
    {
      nome: 'CSS externo (<link>)',
      categoria: 'aplicar',
      termos: 'externo arquivo stylesheet link aplicar recomendado',
      descricao: 'O jeito profissional: um arquivo <code>.css</code> separado, conectado com <code>&lt;link&gt;</code>. Um único arquivo estiliza o site inteiro.',
      lang: 'html',
      codigo: '<!-- no index.html: -->\n<link rel="stylesheet" href="estilo.css">\n\n/* no estilo.css: */\np { color: #4F46E5; }',
      demo: {
        html: `<div class="ligacao">
          <div class="arq">📄 index.html</div>
          <div class="arq">📄 sobre.html</div>
          <div class="arq">📄 contato.html</div>
          <div class="seta">⤵</div>
          <div class="arq css">🎨 estilo.css <span class="suave">(um só para todos!)</span></div>
        </div>`,
        css: '.ligacao{display:grid;gap:8px;max-width:280px}.arq{border:1.5px solid var(--lab-borda-forte);border-radius:10px;padding:9px 13px;background:var(--lab-superficie);font-weight:600;font-size:14px}.css{border-color:var(--lab-ciano);animation:brilha-css 2.4s ease-in-out infinite}.seta{text-align:center;font-size:18px;color:var(--lab-texto-2)}@keyframes brilha-css{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 5px color-mix(in srgb,var(--lab-ciano) 25%,transparent)}}'
      }
    },
    {
      nome: 'Cascata e especificidade',
      categoria: 'aplicar',
      termos: 'cascata especificidade prioridade conflito important quem ganha',
      descricao: 'Quando duas regras brigam pelo mesmo elemento, ganha a mais <strong>específica</strong>: id vence classe, que vence tag. Em empate, ganha a que vem depois.',
      codigo: 'p        { color: gray; }   /* 🥉 tag    */\n.aviso   { color: blue; }   /* 🥈 classe */\n#urgente { color: red;  }   /* 🥇 id     */\n\n<p class="aviso" id="urgente">\n  Quem me pinta?\n</p>',
      demo: {
        html: `<p class="aviso" id="urgente" style="margin:0;font-size:18px;font-weight:800">Quem me pinta? → o id! 🥇</p>
        <div class="pódio linha" style="margin-top:12px">
          <span class="deg tag">p<small>fraco</small></span>
          <span class="deg classe">.aviso<small>médio</small></span>
          <span class="deg id">#urgente<small>forte 🏆</small></span>
        </div>`,
        css: `#urgente{color:#EF4444}
        .deg{font-family:Consolas,monospace;font-size:13px;border-radius:9px;padding:8px 12px;display:grid;text-align:center;gap:2px;border:1.5px solid var(--lab-borda-forte)}
        .deg small{font-family:inherit;font-size:10.5px;color:var(--lab-texto-2)}
        .tag{opacity:.6}.classe{border-color:var(--lab-ciano)}.id{border-color:#EF4444;background:color-mix(in srgb,#EF4444 10%,transparent);animation:vence 2.2s ease-in-out infinite}
        @keyframes vence{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`
      },
      nota: 'Existe o <code>!important</code>, que atropela todo mundo — mas é considerado deselegante. Use só em emergência!'
    },

    /* ---------------------------------------------------------------
       SELETORES
       --------------------------------------------------------------- */
    {
      nome: 'Seletor de tag',
      categoria: 'seletores',
      termos: 'elemento tipo tag selecionar todos',
      descricao: 'O nome da tag, sem enfeite: seleciona <strong>todos</strong> os elementos daquele tipo na página.',
      codigo: '/* pinta TODOS os <p> */\np {\n  color: #4F46E5;\n  font-weight: bold;\n}',
      demo: {
        html: '<p style="margin:0 0 6px">Eu sou um p — fui pego! 🎯</p><p style="margin:0 0 6px">Eu também sou um p!</p><span class="suave">Eu sou um span, escapei. 😎</span>',
        css: 'p{color:var(--lab-indigo);font-weight:700}'
      }
    },
    {
      nome: '.classe',
      categoria: 'seletores',
      termos: 'classe ponto class selecionar grupo',
      descricao: 'Ponto + nome da classe: seleciona todos os elementos que têm aquela <code>class</code>, não importa a tag.',
      codigo: '.destaque {\n  background: #FDE68A;\n  border-radius: 6px;\n  padding: 2px 8px;\n}',
      demo: {
        html: '<p style="margin:0 0 8px">Uma palavra <span class="destaque">destacada</span> aqui…</p><div style="margin:0"><span class="destaque">e uma div inteira também!</span></div>',
        css: '.destaque{background:#FDE68A;color:#78350F;border-radius:6px;padding:2px 8px;font-weight:600}'
      }
    },
    {
      nome: '#id',
      categoria: 'seletores',
      termos: 'id cerquilha hashtag unico selecionar',
      descricao: 'Cerquilha + nome do id: seleciona <strong>o</strong> elemento (só pode haver um com cada id). É o seletor mais “forte”.',
      codigo: '#campeao {\n  border: 3px solid gold;\n  background: #FEF9C3;\n}',
      demo: {
        html: '<div class="linha"><span class="cartaozinho">comum</span><span class="cartaozinho" id="campeao">#campeao 🏆</span><span class="cartaozinho">comum</span></div>',
        css: '#campeao{border:3px solid #F59E0B;background:#FEF9C3;color:#78350F;font-weight:800}'
      }
    },
    {
      nome: '* (universal)',
      categoria: 'seletores',
      termos: 'universal asterisco todos tudo reset',
      descricao: 'O asterisco seleciona <strong>tudo</strong>. Muito usado em “resets”, como o famoso <code>* { box-sizing: border-box }</code>.',
      codigo: '* {\n  outline: 1px dashed #EC4899;\n}',
      demo: {
        html: '<div class="tudo"><p style="margin:0 0 8px">Todo mundo…</p><div class="linha"><span>…foi</span> <b>selecionado</b> <i>sem</i> <u>exceção!</u></div></div>',
        css: '.tudo *{outline:1.5px dashed var(--lab-rosa);outline-offset:2px;border-radius:3px}'
      }
    },
    {
      nome: 'Agrupamento (A, B)',
      categoria: 'seletores',
      termos: 'virgula grupo varios seletores juntos',
      descricao: 'Vírgula = “e também”. Aplica o mesmo estilo a vários seletores de uma vez, sem repetir código.',
      codigo: 'h1, h2, .titulo {\n  font-family: Georgia, serif;\n  color: #4F46E5;\n}',
      demo: {
        html: '<h3 style="margin:0 0 4px">Um h3 pego</h3><h4 style="margin:0 0 4px">Um h4 pego</h4><p class="titulo" style="margin:0">Um .titulo pego também</p>',
        css: 'h3,h4,.titulo{color:var(--lab-indigo);font-family:Georgia,serif}'
      }
    },
    {
      nome: 'Descendente (A B)',
      categoria: 'seletores',
      termos: 'descendente espaco dentro filho neto combinador',
      descricao: 'Espaço entre seletores = “dentro de”. Pega elementos em <strong>qualquer nível</strong> dentro do primeiro (filhos, netos, bisnetos…).',
      codigo: '/* só os <b> DENTRO de .caixa */\n.caixa b {\n  color: #06B6D4;\n}',
      demo: {
        html: '<div class="caixa" style="margin-bottom:8px">Dentro da caixa: <b>pego!</b> <span>e um neto: <b>pego também!</b></span></div><p style="margin:0">Fora da caixa: <b>escapei 😎</b></p>',
        css: '.caixa b{color:var(--lab-ciano);text-decoration:underline wavy}'
      }
    },
    {
      nome: 'Filho direto (A > B)',
      categoria: 'seletores',
      termos: 'filho direto maior que combinador imediato',
      descricao: 'O sinal <code>&gt;</code> pega só os <strong>filhos diretos</strong> — netos e bisnetos escapam.',
      codigo: '.lista > li {\n  color: #4F46E5;\n  font-weight: bold;\n}',
      demo: {
        html: '<ul class="lista" style="margin:0"><li>filho direto — pego! <ul><li>neto — escapou 😎</li></ul></li><li>outro filho — pego!</li></ul>',
        css: '.lista > li{color:var(--lab-indigo);font-weight:700}.lista li li{color:var(--lab-texto-2);font-weight:400}'
      }
    },
    {
      nome: 'Irmão adjacente (A + B)',
      categoria: 'seletores',
      termos: 'irmao adjacente mais seguinte logo depois combinador',
      descricao: 'O sinal <code>+</code> pega o elemento que vem <strong>imediatamente depois</strong> do primeiro, no mesmo nível.',
      codigo: '/* o <p> logo após um <h4> */\nh4 + p {\n  color: #EC4899;\n  font-weight: bold;\n}',
      demo: {
        html: '<h4 style="margin:0 0 4px">Um título</h4><p style="margin:0 0 6px">Venho logo depois — pego! 🎯</p><p style="margin:0">Eu venho depois dele, escapei.</p>',
        css: 'h4 + p{color:var(--lab-rosa);font-weight:700}'
      }
    },
    {
      nome: 'Irmãos gerais (A ~ B)',
      categoria: 'seletores',
      termos: 'irmaos gerais til todos depois combinador',
      descricao: 'O til <code>~</code> pega <strong>todos</strong> os irmãos que vêm depois (não só o primeiro).',
      codigo: 'h4 ~ p {\n  color: #06B6D4;\n}',
      demo: {
        html: '<p style="margin:0 0 4px">Antes do título — escapei.</p><h4 style="margin:0 0 4px">Um título</h4><p style="margin:0 0 4px">Depois — pego!</p><p style="margin:0">Mais depois — pego também!</p>',
        css: 'h4 ~ p{color:var(--lab-ciano);font-weight:600}'
      }
    },
    {
      nome: 'Seletor de atributo [attr]',
      categoria: 'seletores',
      termos: 'atributo colchetes required type valor comeca termina contem',
      descricao: 'Colchetes selecionam por atributo: <code>[required]</code> (tem o atributo), <code>[type="…"]</code> (valor exato), <code>[href^="https"]</code> (começa com), <code>[src$=".png"]</code> (termina com). Troque abaixo!',
      codigo: 'input{{sel}} {\n  outline: 3px solid #EC4899;\n}',
      demo: {
        html: `<div style="display:grid;gap:8px;max-width:300px" class="forminho">
          <input placeholder="nome (required)" required>
          <input type="password" placeholder="senha (type=password)" required>
          <input placeholder="apelido (nada especial)">
        </div>`,
        css: '.forminho input{border:1.5px solid var(--lab-borda-forte);border-radius:9px;padding:8px 12px;background:var(--lab-superficie);color:var(--lab-texto);transition:outline .15s}'
      },
      controles: [
        { tipo: 'select', rotulo: 'seletor de atributo', ph: 'sel',
          estilo: '.forminho input{v}{outline:3px solid var(--lab-rosa);outline-offset:2px}',
          valores: ['[required]', '[type="password"]', '[placeholder^="nome"]', '[placeholder$="especial)"]', '[placeholder*="apelido"]'],
          inicial: '[required]' }
      ]
    },
    {
      nome: ':hover',
      categoria: 'seletores',
      termos: 'pseudo classe mouse em cima passar hover',
      descricao: 'Pseudo-classe que ativa quando o mouse está <strong>em cima</strong> do elemento. A base de quase todo efeito de botão. Experimente ao lado!',
      codigo: '.botao:hover {\n  background: #4F46E5;\n  color: white;\n  transform: translateY(-3px);\n}',
      demo: {
        html: '<button class="botao">🖱️ Passe o mouse em mim!</button>',
        css: '.botao{font-size:15px;font-weight:700;padding:12px 22px;border-radius:12px;border:2px solid var(--lab-indigo);background:var(--lab-superficie);color:var(--lab-indigo);cursor:pointer;transition:all .2s;animation:chama 2s ease-in-out infinite}.botao:hover{background:var(--lab-indigo);color:#fff;transform:translateY(-3px);box-shadow:0 10px 18px -8px var(--lab-indigo);animation:none}@keyframes chama{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--lab-indigo) 20%,transparent)}}'
      }
    },
    {
      nome: ':focus',
      categoria: 'seletores',
      termos: 'pseudo classe foco teclado tab campo selecionado focus-visible',
      descricao: 'Ativa quando o elemento está <strong>focado</strong> — clicado ou alcançado pelo <kbd>Tab</kbd>. Clique no campo e veja o brilho.',
      codigo: 'input:focus {\n  border-color: #06B6D4;\n  box-shadow: 0 0 0 4px\n    rgba(6, 182, 212, 0.3);\n}',
      demo: {
        html: '<input class="campo" placeholder="Clique aqui (ou use Tab)">',
        css: '.campo{width:min(280px,100%);border:2px solid var(--lab-borda-forte);border-radius:11px;padding:10px 14px;background:var(--lab-superficie);color:var(--lab-texto);transition:all .2s;outline:none}.campo:focus{border-color:var(--lab-ciano);box-shadow:0 0 0 4px color-mix(in srgb,var(--lab-ciano) 30%,transparent)}'
      },
      nota: 'A variação <code>:focus-visible</code> só aparece para quem navega por teclado — ótima para não “sujar” o clique do mouse.'
    },
    {
      nome: ':active',
      categoria: 'seletores',
      termos: 'pseudo classe clique pressionado apertado segurando',
      descricao: 'Ativa <strong>enquanto</strong> o elemento está sendo pressionado. Segure o clique no botão e não solte!',
      codigo: '.botao:active {\n  transform: scale(0.9);\n  background: #F59E0B;\n}',
      demo: {
        html: '<button class="botao">👇 Segure o clique!</button>',
        css: '.botao{font-size:15px;font-weight:700;padding:12px 22px;border-radius:12px;border:none;background:var(--lab-indigo);color:#fff;cursor:pointer;transition:transform .1s,background .1s}.botao:active{transform:scale(.88);background:var(--lab-ambar)}'
      }
    },
    {
      nome: ':first-child e :last-child',
      categoria: 'seletores',
      termos: 'pseudo classe primeiro ultimo filho posicao',
      descricao: 'Selecionam o elemento que é o <strong>primeiro</strong> ou o <strong>último</strong> filho do seu pai. Sem precisar de classes extras!',
      codigo: 'li:first-child { color: #22C55E; }\nli:last-child  { color: #EC4899; }',
      demo: {
        html: '<ul style="margin:0"><li>Primeiro — verde! 🥇</li><li>Do meio</li><li>Do meio</li><li>Último — rosa! 🏁</li></ul>',
        css: 'li{margin:2px 0}li:first-child{color:var(--lab-verde);font-weight:700}li:last-child{color:var(--lab-rosa);font-weight:700}'
      }
    },
    {
      nome: ':nth-child()',
      categoria: 'seletores',
      termos: 'pseudo classe enesimo filho odd even par impar formula 3n',
      descricao: 'Seleciona filhos pela posição: um número exato, <code>odd</code>/<code>even</code> (ímpar/par) ou fórmulas como <code>3n</code> (de 3 em 3). Teste as opções!',
      codigo: '.fila div:nth-child({{n}}) {\n  background: #EC4899;\n  transform: scale(1.15);\n}',
      demo: {
        html: '<div class="fila linha"><div class="q q1">1</div><div class="q q1">2</div><div class="q q1">3</div><div class="q q1">4</div><div class="q q1">5</div><div class="q q1">6</div><div class="q q1">7</div><div class="q q1">8</div></div>',
        css: '.fila .q{transition:all .3s ease}'
      },
      controles: [
        { tipo: 'select', rotulo: 'nth-child( ? )', ph: 'n',
          estilo: '.fila .q:nth-child({v}){background:var(--lab-rosa);transform:scale(1.15);box-shadow:0 6px 12px -4px var(--lab-rosa)}',
          valores: ['odd', 'even', '3', '3n', '2n+1', 'n+5'], inicial: 'odd' }
      ]
    },
    {
      nome: ':not()',
      categoria: 'seletores',
      termos: 'pseudo classe negacao exceto menos fora',
      descricao: 'O “exceto”: seleciona tudo que <strong>não</strong> combina com o seletor de dentro.',
      codigo: '/* todos, MENOS o .poupado */\n.fila div:not(.poupado) {\n  opacity: 0.25;\n}',
      demo: {
        html: '<div class="fila linha"><div class="q q1">1</div><div class="q q2 poupado">2</div><div class="q q1">3</div><div class="q q1">4</div></div><span class="nota">Só o nº 2 tem a classe .poupado — todos os outros ficaram apagados.</span>',
        css: '.fila .q:not(.poupado){opacity:.25}'
      }
    },
    {
      nome: ':checked',
      categoria: 'seletores',
      termos: 'pseudo classe marcado checkbox radio selecionado',
      descricao: 'Ativa em checkboxes e radios <strong>marcados</strong>. Combinado com irmãos (<code>+</code>), muda o visual sem JavaScript. Marque as caixinhas!',
      codigo: 'input:checked + label {\n  color: #22C55E;\n  text-decoration: line-through;\n}',
      demo: {
        html: `<div style="display:grid;gap:8px">
          <div><input type="checkbox" id="t1"><label for="t1"> Estudar seletores</label></div>
          <div><input type="checkbox" id="t2" checked><label for="t2"> Aprender :checked</label></div>
          <div><input type="checkbox" id="t3"><label for="t3"> Dominar o CSS</label></div>
        </div>`,
        css: 'input{width:17px;height:17px;accent-color:var(--lab-verde)}label{cursor:pointer;transition:color .2s}input:checked + label{color:var(--lab-verde);text-decoration:line-through;font-weight:600}'
      }
    },
    {
      nome: ':disabled e :enabled',
      categoria: 'seletores',
      termos: 'pseudo classe desabilitado desligado enabled habilitado',
      descricao: 'Selecionam campos e botões conforme estão <strong>desligados</strong> ou <strong>ligados</strong>.',
      codigo: 'button:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}',
      demo: {
        html: '<div class="linha"><button class="b">Pode clicar ✅</button><button class="b" disabled>Desligado 🚫</button></div>',
        css: '.b{font-weight:700;padding:10px 18px;border-radius:11px;border:none;background:var(--lab-indigo);color:#fff;cursor:pointer}.b:disabled{opacity:.4;cursor:not-allowed}'
      }
    },
    {
      nome: '::before e ::after',
      categoria: 'seletores',
      termos: 'pseudo elemento antes depois content decorar inserir',
      descricao: 'Pseudo-elementos que criam um “enfeite” <strong>antes</strong> ou <strong>depois</strong> do conteúdo, usando a propriedade <code>content</code>. Dois elementos grátis por caixa!',
      codigo: '.novo::before {\n  content: "🔥 ";\n}\n.novo::after {\n  content: " — NOVO!";\n  color: #EC4899;\n}',
      demo: {
        html: '<p class="novo" style="margin:0;font-size:17px;font-weight:600">Fone gamer sem fio</p>',
        css: '.novo::before{content:"🔥 "}.novo::after{content:" — NOVO!";color:var(--lab-rosa);font-size:.8em;font-weight:800;animation:pulsa-novo 1.6s ease-in-out infinite}@keyframes pulsa-novo{0%,100%{opacity:1}50%{opacity:.4}}'
      }
    },
    {
      nome: '::first-letter e ::first-line',
      categoria: 'seletores',
      termos: 'pseudo elemento primeira letra linha capitular',
      descricao: 'Estilizam só a <strong>primeira letra</strong> (como as letras gigantes de livro) ou a <strong>primeira linha</strong> de um texto.',
      codigo: 'p::first-letter {\n  font-size: 2.6em;\n  color: #4F46E5;\n  float: left;\n}\np::first-line {\n  font-weight: bold;\n}',
      demo: {
        html: '<p class="conto" style="margin:0;max-width:320px">Era uma vez uma página sem estilo. Um dia ela conheceu o CSS e nunca mais foi a mesma: ganhou cores, movimento e personalidade.</p>',
        css: '.conto::first-letter{font-size:2.6em;line-height:.9;color:var(--lab-indigo);float:left;padding-right:6px;font-family:Georgia,serif;font-weight:800}.conto::first-line{font-weight:700}'
      }
    },
    {
      nome: '::selection',
      categoria: 'seletores',
      termos: 'pseudo elemento selecao texto selecionado marcar arrastar',
      descricao: 'Muda a cor de quando o texto é <strong>selecionado</strong>. Arraste o mouse sobre o texto ao lado!',
      codigo: '::selection {\n  background: #F59E0B;\n  color: #431407;\n}',
      demo: {
        html: '<p class="selecione" style="margin:0;font-size:16.5px">👉 Selecione este texto com o mouse e veja a mágica acontecer!</p>',
        css: '.selecione::selection{background:var(--lab-ambar);color:#431407}'
      }
    },
    {
      nome: '::placeholder',
      categoria: 'seletores',
      termos: 'pseudo elemento placeholder dica campo texto fantasma',
      descricao: 'Estiliza o texto-fantasma dos campos de formulário (aquela dica cinza que some quando você digita).',
      codigo: 'input::placeholder {\n  color: #EC4899;\n  font-style: italic;\n}',
      demo: {
        html: '<input class="campo" placeholder="Sou um placeholder estiloso ✨">',
        css: '.campo{width:min(280px,100%);border:1.5px solid var(--lab-borda-forte);border-radius:10px;padding:10px 14px;background:var(--lab-superficie);color:var(--lab-texto)}.campo::placeholder{color:var(--lab-rosa);font-style:italic}'
      }
    },
    {
      nome: '::marker',
      categoria: 'seletores',
      termos: 'pseudo elemento marcador bolinha lista numero',
      descricao: 'Estiliza o marcador das listas — a bolinha ou o número — sem mexer no texto do item.',
      codigo: 'li::marker {\n  content: "🚀 ";\n}',
      demo: {
        html: '<ul style="margin:0"><li>Decolar com HTML</li><li>Orbitar com CSS</li><li>Pousar com JavaScript</li></ul>',
        css: 'li{margin:3px 0}li::marker{content:"🚀 "}'
      }
    },

    /* ---------------------------------------------------------------
       BOX MODEL
       --------------------------------------------------------------- */
    {
      nome: 'O box model',
      categoria: 'boxmodel',
      termos: 'caixa modelo conteudo padding borda margem camadas',
      descricao: 'Todo elemento é uma caixa com 4 camadas, de dentro para fora: <strong>conteúdo</strong> → <strong>padding</strong> (respiro interno) → <strong>borda</strong> → <strong>margin</strong> (distância dos vizinhos).',
      codigo: '.caixa {\n  width: 120px;     /* conteúdo */\n  padding: 16px;    /* respiro  */\n  border: 4px solid;/* moldura  */\n  margin: 24px;     /* distância*/\n}',
      demo: {
        html: `<div class="bm-margem"><span class="rotulo">margin</span>
          <div class="bm-borda"><span class="rotulo">border</span>
            <div class="bm-padding"><span class="rotulo">padding</span>
              <div class="bm-conteudo">conteúdo</div>
            </div></div></div>`,
        css: `.bm-margem,.bm-borda,.bm-padding{position:relative;border-radius:10px}
        .rotulo{position:absolute;top:3px;left:8px;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;opacity:.75}
        .bm-margem{background:color-mix(in srgb,var(--lab-ambar) 30%,transparent);padding:24px;max-width:300px;color:#78350F}
        .bm-borda{background:color-mix(in srgb,var(--lab-rosa) 40%,transparent);padding:16px;color:#831843}
        .bm-padding{background:color-mix(in srgb,var(--lab-verde) 30%,transparent);padding:20px;color:#14532D}
        .bm-conteudo{background:var(--lab-superficie);border-radius:8px;padding:12px;text-align:center;font-weight:700;color:var(--lab-texto);animation:respira 3s ease-in-out infinite}
        @keyframes respira{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}`
      }
    },
    {
      nome: 'width e height',
      categoria: 'boxmodel',
      termos: 'largura altura tamanho dimensao',
      descricao: 'A largura e a altura da área de conteúdo da caixa. Arraste os dois controles e molde a caixa!',
      codigo: '.caixa {\n  width: {{width}};\n  height: {{height}};\n}',
      demo: {
        html: '<div class="alvo-wh" style="width:180px;height:90px">📦</div>',
        css: '.alvo-wh{background:linear-gradient(135deg,var(--lab-indigo),var(--lab-ciano));border-radius:12px;display:grid;place-items:center;font-size:24px;transition:width .25s ease,height .25s ease;max-width:100%}',
        alvo: '.alvo-wh'
      },
      controles: [
        { tipo: 'range', prop: 'width', min: 60, max: 300, inicial: 180, unidade: 'px' },
        { tipo: 'range', prop: 'height', min: 40, max: 160, inicial: 90, unidade: 'px' }
      ]
    },
    {
      nome: 'min-width e max-width',
      categoria: 'boxmodel',
      termos: 'minimo maximo largura limite responsivo min-height max-height',
      descricao: 'Limites de tamanho: a caixa pode crescer e encolher, mas nunca passa dos limites. Arraste a largura do “pai” e veja a caixa azul respeitar o mínimo (100px) e o máximo (240px).',
      codigo: '.caixa {\n  width: 100%;        /* tenta ocupar tudo */\n  min-width: 100px;   /* nunca menos      */\n  max-width: 240px;   /* nunca mais       */\n}',
      demo: {
        html: '<div class="pai-limite caixa" style="width:300px;max-width:100%"><div class="filho-limite">nunca saio dos limites!</div></div>',
        css: '.filho-limite{width:100%;min-width:100px;max-width:240px;background:var(--lab-indigo);color:#fff;border-radius:10px;padding:10px;text-align:center;font-size:13px;font-weight:600}',
        alvo: '.pai-limite'
      },
      controles: [
        { tipo: 'range', prop: 'width', rotulo: 'largura do pai', ph: 'pai', min: 60, max: 320, inicial: 300, unidade: 'px' }
      ],
      nota: 'Existem também <code>min-height</code> e <code>max-height</code> — a mesma ideia, na vertical.'
    },
    {
      nome: 'margin',
      categoria: 'boxmodel',
      termos: 'margem externa distancia vizinhos espaco fora',
      descricao: 'O espaço <strong>por fora</strong> da caixa — a distância até os vizinhos. Aumente e veja a caixa do meio empurrar as outras.',
      codigo: '.meio {\n  margin: {{margin}};\n}',
      demo: {
        html: '<div class="caixa" style="display:inline-block"><div class="linha" style="gap:0"><div class="q q1">A</div><div class="q q3 alvo-mg">B</div><div class="q q2">C</div></div></div>',
        css: '.alvo-mg{transition:margin .25s ease}',
        alvo: '.alvo-mg'
      },
      controles: [
        { tipo: 'range', prop: 'margin', min: 0, max: 48, inicial: 12, unidade: 'px' }
      ],
      nota: 'Dá para controlar cada lado: <code>margin-top</code>, <code>margin-right</code>… E <code>margin: 0 auto</code> centraliza a caixa na horizontal!'
    },
    {
      nome: 'padding',
      categoria: 'boxmodel',
      termos: 'preenchimento respiro interno espaco dentro',
      descricao: 'O respiro <strong>por dentro</strong> da caixa — o espaço entre a borda e o conteúdo. Aumente e veja o botão “engordar” sem o texto mudar.',
      codigo: '.botao {\n  padding: {{padding}};\n}',
      demo: {
        html: '<button class="alvo-pd">Me dê respiro! 😮‍💨</button>',
        css: '.alvo-pd{background:var(--lab-indigo);color:#fff;border:none;border-radius:12px;font-size:15px;font-weight:700;padding:8px;transition:padding .25s ease;cursor:pointer}',
        alvo: '.alvo-pd'
      },
      controles: [
        { tipo: 'range', prop: 'padding', min: 0, max: 48, inicial: 8, unidade: 'px' }
      ],
      nota: 'Atalhos: <code>padding: 10px 20px</code> = 10px em cima/embaixo, 20px nos lados.'
    },
    {
      nome: 'box-sizing',
      categoria: 'boxmodel',
      termos: 'border-box content-box tamanho calculo largura total',
      descricao: 'Decide o que o <code>width</code> inclui. <code>content-box</code> (padrão): só o conteúdo — padding e borda fazem a caixa passar da conta. <code>border-box</code>: tudo incluído, a caixa mede exatamente o que você pediu.',
      codigo: '.caixa {\n  box-sizing: {{box-sizing}};\n  width: 200px;\n  padding: 20px;\n  border: 6px solid #F59E0B;\n}',
      demo: {
        html: `<div class="regua">← 200px de referência →</div>
        <div class="alvo-bs">width: 200px<br><span class="suave" style="font-size:12px">quanto eu meço de verdade?</span></div>`,
        css: `.regua{width:200px;border-bottom:2px dashed var(--lab-rosa);color:var(--lab-rosa);font-size:11.5px;text-align:center;padding-bottom:2px;margin-bottom:10px;font-weight:700}
        .alvo-bs{box-sizing:content-box;width:200px;padding:20px;border:6px solid var(--lab-ambar);background:var(--lab-superficie-2);border-radius:10px;font-size:13.5px;font-weight:600;transition:all .3s ease}`,
        alvo: '.alvo-bs'
      },
      controles: [
        { tipo: 'select', prop: 'box-sizing', valores: ['content-box', 'border-box'], inicial: 'content-box' }
      ],
      nota: 'Quase todo site começa com <code>* { box-sizing: border-box }</code> — a vida fica muito mais fácil.'
    },
    {
      nome: 'aspect-ratio',
      categoria: 'boxmodel',
      termos: 'proporcao razao 16:9 quadrado video formato',
      descricao: 'Trava a proporção da caixa (largura ÷ altura). Defina só a largura, e a altura se ajusta sozinha — perfeito para vídeos e miniaturas.',
      codigo: '.quadro {\n  width: 180px;\n  aspect-ratio: {{aspect-ratio}};\n}',
      demo: {
        html: '<div class="alvo-ar">🎬</div>',
        css: '.alvo-ar{width:180px;aspect-ratio:16/9;background:linear-gradient(135deg,var(--lab-rosa),var(--lab-ambar));border-radius:12px;display:grid;place-items:center;font-size:26px;transition:aspect-ratio .3s ease}',
        alvo: '.alvo-ar'
      },
      controles: [
        { tipo: 'select', prop: 'aspect-ratio', valores: ['16 / 9', '1 / 1', '4 / 3', '3 / 4', '2 / 1'], inicial: '16 / 9' }
      ]
    },

    /* ---------------------------------------------------------------
       DISPLAY E POSICIONAMENTO
       --------------------------------------------------------------- */
    {
      nome: 'display',
      categoria: 'display',
      termos: 'block inline inline-block none flex grid exibicao comportamento',
      descricao: 'A propriedade mais fundamental: define como a caixa se comporta. <code>block</code> ocupa a linha toda; <code>inline</code> flui no texto; <code>none</code> some. Troque o display da caixa rosa!',
      codigo: '.rosa {\n  display: {{display}};\n}',
      demo: {
        html: '<div class="caixa">Um texto antes <div class="alvo-disp">display: ?</div> e um texto depois, para você ver como a caixa rosa se encaixa no fluxo.</div>',
        css: '.alvo-disp{display:block;background:var(--lab-rosa);color:#fff;border-radius:8px;padding:4px 12px;font-weight:700;width:fit-content}',
        alvo: '.alvo-disp'
      },
      controles: [
        { tipo: 'select', prop: 'display', valores: ['block', 'inline', 'inline-block', 'flex', 'grid', 'none'], inicial: 'block' }
      ],
      nota: '<code>inline</code> ignora width/height; <code>inline-block</code> flui no texto MAS aceita tamanho. <code>flex</code> e <code>grid</code> têm categorias inteiras aqui no laboratório!'
    },
    {
      nome: 'position',
      categoria: 'display',
      termos: 'static relative absolute fixed sticky posicao camada grudado',
      descricao: 'Como o elemento é posicionado. <code>static</code> segue o fluxo; <code>relative</code> desloca sem sair do lugar; <code>absolute</code> flutua sobre o pai; <code>fixed</code> gruda na tela; <code>sticky</code> gruda ao rolar. <strong>Role a caixinha</strong> e compare!',
      codigo: '.bloco {\n  position: {{position}};\n  top: 12px;\n  left: 12px;\n}',
      demo: {
        html: `<div class="cenario caixa">
          <div class="alvo-pos">eu!</div>
          <p class="suave">Role este quadro para baixo… ⬇</p>
          <p class="suave">Continue rolando…</p>
          <p class="suave">Mais um pouco…</p>
          <p class="suave">Observe o que a caixinha roxa faz.</p>
          <p class="suave">static rola junto; sticky/fixed grudam!</p>
          <p class="suave">— fim —</p>
        </div>`,
        css: `.cenario{height:160px;overflow:auto;transform:translateZ(0);position:relative;padding:12px}
        .alvo-pos{position:static;top:12px;left:12px;z-index:2;width:64px;height:40px;background:var(--lab-indigo);color:#fff;border-radius:10px;display:grid;place-items:center;font-weight:800}
        .cenario p{margin:14px 0}`,
        alvo: '.alvo-pos'
      },
      controles: [
        { tipo: 'select', prop: 'position', valores: ['static', 'relative', 'absolute', 'fixed', 'sticky'], inicial: 'static' }
      ],
      nota: 'Nesta demo o <code>fixed</code> gruda no quadro (e não na tela) por um truque — mas num site real ele gruda na janela do navegador.'
    },
    {
      nome: 'top, right, bottom e left',
      categoria: 'display',
      termos: 'deslocamento offset inset coordenadas posicao',
      descricao: 'As coordenadas de um elemento posicionado (qualquer <code>position</code> menos <code>static</code>). Arraste os controles e pilote a nave!',
      codigo: '.nave {\n  position: absolute;\n  top: {{top}};\n  left: {{left}};\n}',
      demo: {
        html: '<div class="espaco caixa"><div class="alvo-tl">🚀</div></div>',
        css: '.espaco{position:relative;height:150px}.alvo-tl{position:absolute;top:10px;left:10px;font-size:26px;transition:top .2s ease,left .2s ease}',
        alvo: '.alvo-tl'
      },
      controles: [
        { tipo: 'range', prop: 'top', min: 0, max: 110, inicial: 10, unidade: 'px' },
        { tipo: 'range', prop: 'left', min: 0, max: 260, inicial: 10, unidade: 'px' }
      ],
      nota: 'O atalho <code>inset: 10px 20px</code> define os quatro lados de uma vez, como o margin.'
    },
    {
      nome: 'z-index',
      categoria: 'display',
      termos: 'camada empilhamento profundidade ordem sobreposicao',
      descricao: 'Quem fica por cima quando elementos se sobrepõem. Número maior = mais para frente. Arraste e veja a carta roxa mudar de camada!',
      codigo: '.roxa {\n  position: relative;\n  z-index: {{z-index}};\n}',
      demo: {
        html: `<div class="baralho">
          <div class="carta c1">z: 1</div>
          <div class="carta c2 alvo-z">z: ?</div>
          <div class="carta c3">z: 3</div>
        </div>`,
        css: `.baralho{position:relative;height:120px;width:240px}
        .carta{position:absolute;width:90px;height:110px;border-radius:12px;display:grid;place-items:center;color:#fff;font-weight:800;box-shadow:0 8px 16px -6px rgb(15 23 42/.35);transition:transform .2s}
        .c1{left:0;top:0;background:var(--lab-ciano);z-index:1}
        .c2{left:60px;top:6px;background:var(--lab-indigo);z-index:0}
        .c3{left:120px;top:0;background:var(--lab-ambar);z-index:3}`,
        alvo: '.alvo-z'
      },
      controles: [
        { tipo: 'range', prop: 'z-index', rotulo: 'z-index da carta roxa', min: 0, max: 5, inicial: 0 }
      ],
      nota: '<code>z-index</code> só funciona em elementos posicionados (position diferente de static) ou itens de flex/grid.'
    },
    {
      nome: 'float',
      categoria: 'display',
      termos: 'flutuar texto contorna imagem lado',
      descricao: 'Faz o elemento “flutuar” para um lado e o texto contornar. Era usado para layout no passado; hoje serve para imagens no meio de texto.',
      codigo: 'img {\n  float: {{float}};\n  margin: 0 12px 8px 0;\n}',
      demo: {
        html: '<div class="caixa" style="max-width:340px"><div class="alvo-fl">🏔️</div>A imagem flutua e este texto contorna ao redor dela, como numa revista. Mude o lado do float e repare como o texto se reorganiza automaticamente em volta da caixinha.</div>',
        css: '.alvo-fl{float:left;width:70px;height:70px;background:linear-gradient(135deg,var(--lab-indigo),var(--lab-ciano));border-radius:12px;display:grid;place-items:center;font-size:28px;margin:0 12px 8px 0}',
        alvo: '.alvo-fl'
      },
      controles: [
        { tipo: 'select', prop: 'float', valores: ['left', 'right', 'none'], inicial: 'left' }
      ]
    },
    {
      nome: 'clear',
      categoria: 'display',
      termos: 'limpar float abaixo interromper flutuacao',
      descricao: 'Faz o elemento se recusar a ficar ao lado de floats: ele “pula” para baixo deles.',
      codigo: '.rodape {\n  clear: {{clear}};\n}',
      demo: {
        html: '<div class="caixa" style="max-width:340px"><div class="fl">float ⬅️</div><p class="alvo-cl" style="margin:0">Com <b>clear: both</b> eu pulo para baixo do float; com <b>none</b> eu fico do lado dele.</p></div>',
        css: '.fl{float:left;width:80px;height:60px;background:var(--lab-ambar);border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:700;color:#78350F;margin:0 10px 6px 0}.alvo-cl{clear:both;transition:all .2s}',
        alvo: '.alvo-cl'
      },
      controles: [
        { tipo: 'select', prop: 'clear', valores: ['both', 'none', 'left', 'right'], inicial: 'both' }
      ]
    },
    {
      nome: 'overflow',
      categoria: 'display',
      termos: 'transbordar vazamento scroll rolagem hidden cortar',
      descricao: 'O que acontece quando o conteúdo <strong>não cabe</strong> na caixa: vaza (<code>visible</code>), é cortado (<code>hidden</code>), ganha rolagem (<code>scroll</code>/<code>auto</code>).',
      codigo: '.caixa {\n  height: 90px;\n  overflow: {{overflow}};\n}',
      demo: {
        html: '<div class="alvo-ov caixa" style="height:90px;max-width:300px"><p style="margin:0">Este texto é grande demais para a caixa. Era uma vez um parágrafo que não cabia no espaço que lhe deram, e o CSS precisou decidir o destino dele: vazar, ser cortado ou ganhar uma barra de rolagem.</p></div>',
        css: '.alvo-ov{overflow:visible}',
        alvo: '.alvo-ov'
      },
      controles: [
        { tipo: 'select', prop: 'overflow', valores: ['visible', 'hidden', 'scroll', 'auto'], inicial: 'visible' }
      ],
      nota: '<code>auto</code> é o esperto: só mostra a barra de rolagem se precisar. Também existem <code>overflow-x</code> e <code>overflow-y</code>.'
    },
    {
      nome: 'visibility',
      categoria: 'display',
      termos: 'visivel invisivel esconder fantasma espaco',
      descricao: 'Esconde o elemento <strong>mantendo o espaço dele</strong> — vira um fantasma. (Compare com <code>display: none</code>, que faz o espaço sumir junto.)',
      codigo: '.meio {\n  visibility: {{visibility}};\n}',
      demo: {
        html: '<div class="linha"><div class="q q1">A</div><div class="q q3 alvo-vis">B</div><div class="q q2">C</div></div><span class="nota">Escondido, o “B” continua ocupando a vaga dele na fila.</span>',
        css: '.alvo-vis{transition:opacity .2s}',
        alvo: '.alvo-vis'
      },
      controles: [
        { tipo: 'select', prop: 'visibility', valores: ['visible', 'hidden'], inicial: 'visible' }
      ]
    },

    /* ---------------------------------------------------------------
       FLEXBOX
       --------------------------------------------------------------- */
    {
      nome: 'display: flex',
      categoria: 'flexbox',
      termos: 'flexbox container flexivel linha itens',
      descricao: 'Liga o modo flexbox: os filhos viram <strong>itens flexíveis</strong> e se organizam em linha (ou coluna). O container manda, os itens obedecem.',
      codigo: '.pai {\n  display: flex;\n  gap: 10px;\n}',
      demo: {
        html: '<div class="caixa"><div class="pai-flex"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div></div></div><span class="nota">Sem o flex, cada caixa ocuparia uma linha inteira. Com ele: todas lado a lado.</span>',
        css: '.pai-flex{display:flex;gap:10px}'
      }
    },
    {
      nome: 'flex-direction',
      categoria: 'flexbox',
      termos: 'direcao linha coluna row column reverse eixo principal',
      descricao: 'A direção da fila: <code>row</code> (linha), <code>column</code> (coluna) e as versões <code>-reverse</code>, que invertem a ordem.',
      codigo: '.pai {\n  display: flex;\n  flex-direction: {{flex-direction}};\n}',
      demo: {
        html: '<div class="caixa"><div class="alvo-fd"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div></div></div>',
        css: '.alvo-fd{display:flex;gap:10px;min-height:150px;align-items:flex-start;align-content:flex-start}.alvo-fd .q{transition:all .3s}',
        alvo: '.alvo-fd'
      },
      controles: [
        { tipo: 'select', prop: 'flex-direction', valores: ['row', 'row-reverse', 'column', 'column-reverse'], inicial: 'row' }
      ]
    },
    {
      nome: 'justify-content',
      categoria: 'flexbox',
      termos: 'justificar distribuir eixo principal centro espaco entre',
      descricao: 'Distribui os itens ao longo do <strong>eixo principal</strong> (horizontal, no row). Onde sobra espaço, ele decide o que fazer. Troque e veja os quadradinhos deslizarem!',
      codigo: '.pai {\n  display: flex;\n  justify-content: {{justify-content}};\n}',
      demo: {
        html: '<div class="caixa"><div class="alvo-jc"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div></div></div>',
        css: '.alvo-jc{display:flex;gap:0;justify-content:flex-start}.alvo-jc .q{transition:all .4s cubic-bezier(.4,0,.2,1);margin:0 2px}',
        alvo: '.alvo-jc'
      },
      controles: [
        { tipo: 'select', prop: 'justify-content', valores: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'], inicial: 'flex-start' }
      ]
    },
    {
      nome: 'align-items',
      categoria: 'flexbox',
      termos: 'alinhar eixo transversal vertical centro stretch baseline',
      descricao: 'Alinha os itens no <strong>eixo transversal</strong> (vertical, no row). O <code>stretch</code> estica todo mundo até a altura do pai.',
      codigo: '.pai {\n  display: flex;\n  align-items: {{align-items}};\n  height: 120px;\n}',
      demo: {
        html: '<div class="caixa" style="padding:8px"><div class="alvo-ai"><div class="q q1">1</div><div class="q q2" style="height:auto;min-height:40px">2</div><div class="q q3">3</div></div></div>',
        css: '.alvo-ai{display:flex;gap:10px;height:120px;align-items:stretch}.alvo-ai .q{transition:all .35s}.alvo-ai .q:nth-child(2){height:auto}',
        alvo: '.alvo-ai'
      },
      controles: [
        { tipo: 'select', prop: 'align-items', valores: ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'], inicial: 'stretch' }
      ]
    },
    {
      nome: 'flex-wrap',
      categoria: 'flexbox',
      termos: 'quebrar linha wrap nowrap varias linhas',
      descricao: 'Permite (ou não) que os itens <strong>quebrem para a próxima linha</strong> quando não cabem. Sem wrap, eles se espremem!',
      codigo: '.pai {\n  display: flex;\n  flex-wrap: {{flex-wrap}};\n}',
      demo: {
        html: '<div class="caixa" style="max-width:260px"><div class="alvo-fw"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div><div class="q q5">5</div><div class="q q1">6</div><div class="q q2">7</div></div></div>',
        css: '.alvo-fw{display:flex;gap:8px;flex-wrap:nowrap}.alvo-fw .q{transition:all .3s}',
        alvo: '.alvo-fw'
      },
      controles: [
        { tipo: 'select', prop: 'flex-wrap', valores: ['nowrap', 'wrap', 'wrap-reverse'], inicial: 'nowrap' }
      ]
    },
    {
      nome: 'align-content',
      categoria: 'flexbox',
      termos: 'alinhar linhas multiplas wrap espaco entre linhas',
      descricao: 'Quando o wrap cria <strong>várias linhas</strong>, esta propriedade distribui as linhas no espaço vertical (como um justify-content das linhas).',
      codigo: '.pai {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: {{align-content}};\n  height: 160px;\n}',
      demo: {
        html: '<div class="caixa" style="max-width:240px;padding:8px"><div class="alvo-ac"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div><div class="q q5">5</div><div class="q q1">6</div></div></div>',
        css: '.alvo-ac{display:flex;gap:8px;flex-wrap:wrap;height:160px;align-content:flex-start}.alvo-ac .q{transition:all .3s}',
        alvo: '.alvo-ac'
      },
      controles: [
        { tipo: 'select', prop: 'align-content', valores: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'stretch'], inicial: 'flex-start' }
      ]
    },
    {
      nome: 'align-self',
      categoria: 'flexbox',
      termos: 'alinhar sozinho individual item rebelde',
      descricao: 'Deixa <strong>um item</strong> se alinhar diferente dos colegas — o rebelde da turma. Vai no item, não no pai.',
      codigo: '.rebelde {\n  align-self: {{align-self}};\n}',
      demo: {
        html: '<div class="caixa" style="padding:8px"><div class="pai-as"><div class="q q1">1</div><div class="q q4 alvo-as">eu!</div><div class="q q3">3</div></div></div>',
        css: '.pai-as{display:flex;gap:10px;height:120px;align-items:flex-start}.alvo-as{align-self:flex-start;transition:all .35s;font-size:12px}',
        alvo: '.alvo-as'
      },
      controles: [
        { tipo: 'select', prop: 'align-self', valores: ['flex-start', 'center', 'flex-end', 'stretch'], inicial: 'flex-start' }
      ]
    },
    {
      nome: 'gap',
      categoria: 'flexbox',
      termos: 'espaco entre itens vao gap row-gap column-gap',
      descricao: 'O espaço <strong>entre</strong> os itens — sem margens complicadas, sem espaço sobrando nas pontas. Funciona em flex e grid!',
      codigo: '.pai {\n  display: flex;\n  gap: {{gap}};\n}',
      demo: {
        html: '<div class="caixa" style="display:inline-block"><div class="alvo-gap"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div></div></div>',
        css: '.alvo-gap{display:flex;gap:8px;transition:gap .25s ease}',
        alvo: '.alvo-gap'
      },
      controles: [
        { tipo: 'range', prop: 'gap', min: 0, max: 40, inicial: 8, unidade: 'px' }
      ]
    },
    {
      nome: 'flex-grow',
      categoria: 'flexbox',
      termos: 'crescer esticar espaco sobra proporcao',
      descricao: 'Quanto o item <strong>cresce</strong> quando sobra espaço. 0 = não cresce; 2 = cresce o dobro dos que têm 1. Arraste e veja o item do meio engolir o espaço!',
      codigo: '.meio {\n  flex-grow: {{flex-grow}};\n}',
      demo: {
        html: '<div class="caixa"><div class="pai-fg"><div class="q q1" style="width:auto;padding:0 14px">1</div><div class="q q4 alvo-fg" style="width:auto;padding:0 14px">grow?</div><div class="q q3" style="width:auto;padding:0 14px">3</div></div></div>',
        css: '.pai-fg{display:flex;gap:8px}.pai-fg .q{flex-grow:0;transition:flex-grow .35s ease;font-size:12.5px}.pai-fg .q:first-child,.pai-fg .q:last-child{flex-grow:1}',
        alvo: '.alvo-fg'
      },
      controles: [
        { tipo: 'range', prop: 'flex-grow', rotulo: 'flex-grow do meio', min: 0, max: 6, inicial: 0 }
      ],
      nota: 'Os vizinhos têm <code>flex-grow: 1</code>. Com 2, o do meio fica com o dobro do espaço extra deles.'
    },
    {
      nome: 'flex-shrink',
      categoria: 'flexbox',
      termos: 'encolher espremer falta espaco reducao',
      descricao: 'Quanto o item aceita <strong>encolher</strong> quando falta espaço. 0 = “não encolho por nada!”. Aperte o container e veja quem cede.',
      codigo: '.teimoso {\n  flex-shrink: {{flex-shrink}};\n}',
      demo: {
        html: '<div class="pai-fs caixa" style="width:300px;max-width:100%"><div class="item-fs q1">flexível</div><div class="item-fs q4 alvo-fs">shrink?</div><div class="item-fs q2">flexível</div></div>',
        css: '.pai-fs{display:flex;gap:8px;overflow:hidden}.item-fs{flex:0 1 120px;height:44px;border-radius:10px;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:700;min-width:0}.q1{background:var(--lab-indigo)}.q2{background:var(--lab-ciano)}.q4{background:var(--lab-rosa)}.alvo-fs{flex-shrink:1}',
        alvo: '.alvo-fs'
      },
      controles: [
        { tipo: 'select', prop: 'flex-shrink', rotulo: 'flex-shrink do rosa', valores: ['1', '0', '3'], inicial: '1' },
        { tipo: 'range', prop: 'width', rotulo: 'largura do pai', ph: 'pai', alvo: '.pai-fs', min: 140, max: 320, inicial: 300, unidade: 'px' }
      ]
    },
    {
      nome: 'flex-basis',
      categoria: 'flexbox',
      termos: 'tamanho inicial base largura ponto partida',
      descricao: 'O tamanho <strong>de partida</strong> do item, antes de crescer ou encolher. É o “width oficial” do mundo flex.',
      codigo: '.item {\n  flex-basis: {{flex-basis}};\n}',
      demo: {
        html: '<div class="caixa"><div class="pai-fb"><div class="item-fb q1 alvo-fb">basis?</div><div class="item-fb q2">auto</div><div class="item-fb q3">auto</div></div></div>',
        css: '.pai-fb{display:flex;gap:8px}.item-fb{height:44px;border-radius:10px;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:700;padding:0 10px;transition:flex-basis .3s ease}.q1{background:var(--lab-indigo)}.q2{background:var(--lab-ciano)}.q3{background:var(--lab-ambar)}',
        alvo: '.alvo-fb'
      },
      controles: [
        { tipo: 'select', prop: 'flex-basis', valores: ['auto', '80px', '160px', '50%', '100%'], inicial: 'auto' }
      ]
    },
    {
      nome: 'flex (atalho)',
      categoria: 'flexbox',
      termos: 'atalho shorthand grow shrink basis flex 1',
      descricao: 'O atalho <code>flex: grow shrink basis</code> junta as três numa linha. O famoso <code>flex: 1</code> = “cresça e divida o espaço igualmente”.',
      codigo: '.item {\n  flex: {{flex}};\n}',
      demo: {
        html: '<div class="caixa"><div class="pai-fx"><div class="item-fx q1 alvo-fx">flex: ?</div><div class="item-fx q2">flex: 1</div><div class="item-fx q3">flex: 1</div></div></div>',
        css: '.pai-fx{display:flex;gap:8px}.item-fx{height:44px;border-radius:10px;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:700;padding:0 8px;transition:all .3s ease;min-width:0}.q1{background:var(--lab-indigo)}.q2{background:var(--lab-ciano)}.q3{background:var(--lab-ambar)}.alvo-fx{flex:0 1 auto}',
        alvo: '.alvo-fx'
      },
      controles: [
        { tipo: 'select', prop: 'flex', valores: ['0 1 auto', '1', '2', '0 0 120px'], inicial: '0 1 auto' }
      ]
    },
    {
      nome: 'order',
      categoria: 'flexbox',
      termos: 'ordem reordenar posicao fila trocar lugar',
      descricao: 'Muda a <strong>ordem visual</strong> dos itens sem tocar no HTML. Menor número aparece primeiro (todos começam com 0).',
      codigo: '.roxo {\n  order: {{order}};\n}',
      demo: {
        html: '<div class="caixa"><div class="pai-or"><div class="q q4 alvo-or" style="font-size:11px">roxo</div><div class="q q2">B</div><div class="q q3">C</div></div></div><span class="nota">No HTML, o roxo é o primeiro — mas o order pode mandá-lo para o fim!</span>',
        css: '.pai-or{display:flex;gap:10px}.pai-or .q{order:0}',
        alvo: '.alvo-or'
      },
      controles: [
        { tipo: 'range', prop: 'order', rotulo: 'order do roxo', min: -1, max: 2, inicial: 0 }
      ]
    },

    /* ---------------------------------------------------------------
       GRID
       --------------------------------------------------------------- */
    {
      nome: 'display: grid',
      categoria: 'grid',
      termos: 'grade grid container duas dimensoes linhas colunas',
      descricao: 'Liga o modo grade: você desenha <strong>linhas e colunas</strong> e os filhos se encaixam nas células. O layout 2D definitivo.',
      codigo: '.pai {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 10px;\n}',
      demo: {
        html: '<div class="caixa"><div class="grade-basica"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div><div class="q q5">5</div><div class="q q1">6</div></div></div>',
        css: '.grade-basica{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.grade-basica .q{width:auto}'
      }
    },
    {
      nome: 'grid-template-columns',
      categoria: 'grid',
      termos: 'colunas fr repeat minmax auto-fit largura grade',
      descricao: 'Desenha as <strong>colunas</strong> da grade. A unidade <code>fr</code> é uma “fração” do espaço livre. <code>repeat()</code> evita repetição e <code>auto-fit + minmax()</code> cria grades responsivas sozinhas!',
      codigo: '.pai {\n  display: grid;\n  grid-template-columns: {{grid-template-columns}};\n  gap: 8px;\n}',
      demo: {
        html: '<div class="caixa"><div class="alvo-gtc"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div><div class="q q5">5</div><div class="q q1">6</div></div></div>',
        css: '.alvo-gtc{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.alvo-gtc .q{width:auto}',
        alvo: '.alvo-gtc'
      },
      controles: [
        { tipo: 'select', prop: 'grid-template-columns',
          valores: ['1fr 1fr 1fr', '1fr 2fr 1fr', '100px 1fr', 'repeat(2, 1fr)', 'repeat(6, 1fr)', 'repeat(auto-fit, minmax(70px, 1fr))'],
          inicial: '1fr 1fr 1fr' }
      ]
    },
    {
      nome: 'grid-template-rows',
      categoria: 'grid',
      termos: 'linhas altura grade template rows',
      descricao: 'Desenha as <strong>linhas</strong> (horizontais) da grade — o irmão vertical do template-columns.',
      codigo: '.pai {\n  display: grid;\n  grid-template-rows: {{grid-template-rows}};\n  height: 160px;\n}',
      demo: {
        html: '<div class="caixa" style="padding:8px"><div class="alvo-gtr"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div></div></div>',
        css: '.alvo-gtr{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:8px;height:160px}.alvo-gtr .q{width:auto;height:auto}',
        alvo: '.alvo-gtr'
      },
      controles: [
        { tipo: 'select', prop: 'grid-template-rows', valores: ['1fr 1fr', '1fr 2fr', '40px 1fr', 'auto 1fr'], inicial: '1fr 1fr' }
      ]
    },
    {
      nome: 'grid-column e grid-row',
      categoria: 'grid',
      termos: 'espalhar span celulas ocupar mesclar posicionar item',
      descricao: 'Fazem um item <strong>ocupar mais células</strong>: <code>span 2</code> = “espalhe-se por 2 colunas/linhas”. É assim que se montam layouts criativos.',
      codigo: '.destaque {\n  grid-column: {{grid-column}};\n}',
      demo: {
        html: '<div class="caixa"><div class="grade-span"><div class="q q4 alvo-span" style="font-size:11px">eu!</div><div class="q q1">2</div><div class="q q2">3</div><div class="q q3">4</div><div class="q q1">5</div><div class="q q2">6</div></div></div>',
        css: '.grade-span{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.grade-span .q{width:auto;transition:all .3s}',
        alvo: '.alvo-span'
      },
      controles: [
        { tipo: 'select', prop: 'grid-column', valores: ['auto', 'span 2', 'span 3', '2 / 4'], inicial: 'auto' },
        { tipo: 'select', prop: 'grid-row', valores: ['auto', 'span 2'], inicial: 'auto' }
      ]
    },
    {
      nome: 'grid-template-areas',
      categoria: 'grid',
      termos: 'areas nomeadas layout desenhar mapa pagina',
      descricao: 'O jeito mais divertido de montar um layout: você <strong>desenha um mapa com palavras</strong> e cada área nomeada vira uma região da página.',
      codigo: '.pagina {\n  display: grid;\n  grid-template-areas:\n    "topo    topo"\n    "menu    conteudo"\n    "rodape  rodape";\n}\n.topo    { grid-area: topo; }\n.menu    { grid-area: menu; }',
      demo: {
        html: '<div class="mapa"><div class="ar topo">topo</div><div class="ar menu">menu</div><div class="ar cont">conteúdo</div><div class="ar rodape">rodapé</div></div>',
        css: `.mapa{display:grid;grid-template-areas:"topo topo" "menu cont" "rodape rodape";grid-template-columns:90px 1fr;grid-template-rows:44px 90px 40px;gap:8px}
        .ar{border-radius:10px;display:grid;place-items:center;color:#fff;font-weight:700;font-size:13px}
        .topo{grid-area:topo;background:var(--lab-indigo)}.menu{grid-area:menu;background:var(--lab-ambar)}.cont{grid-area:cont;background:var(--lab-ciano)}.rodape{grid-area:rodape;background:var(--lab-rosa)}`
      }
    },
    {
      nome: 'justify-items e align-items (grid)',
      categoria: 'grid',
      termos: 'alinhar celula grade horizontal vertical place-items',
      descricao: 'Alinham o conteúdo <strong>dentro de cada célula</strong>: <code>justify-items</code> na horizontal, <code>align-items</code> na vertical. O atalho <code>place-items</code> faz os dois.',
      codigo: '.pai {\n  display: grid;\n  justify-items: {{justify-items}};\n  align-items: {{align-items}};\n}',
      demo: {
        html: '<div class="caixa" style="padding:8px"><div class="alvo-pi"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div></div></div>',
        css: '.alvo-pi{display:grid;grid-template-columns:1fr 1fr;gap:8px;height:170px;justify-items:stretch;align-items:stretch}.alvo-pi .q{transition:all .3s;width:40px;height:40px}',
        alvo: '.alvo-pi'
      },
      controles: [
        { tipo: 'select', prop: 'justify-items', valores: ['stretch', 'start', 'center', 'end'], inicial: 'stretch' },
        { tipo: 'select', prop: 'align-items', valores: ['stretch', 'start', 'center', 'end'], inicial: 'stretch' }
      ]
    },
    {
      nome: 'grid-auto-flow',
      categoria: 'grid',
      termos: 'fluxo automatico preencher direcao dense',
      descricao: 'A direção em que os itens “sem lugar marcado” vão sendo encaixados: por linhas (padrão) ou por colunas.',
      codigo: '.pai {\n  display: grid;\n  grid-auto-flow: {{grid-auto-flow}};\n}',
      demo: {
        html: '<div class="caixa"><div class="alvo-gaf"><div class="q q1">1</div><div class="q q2">2</div><div class="q q3">3</div><div class="q q4">4</div><div class="q q5">5</div></div></div>',
        css: '.alvo-gaf{display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(2,44px);gap:8px;grid-auto-flow:row}.alvo-gaf .q{width:auto;height:auto;transition:all .3s}',
        alvo: '.alvo-gaf'
      },
      controles: [
        { tipo: 'select', prop: 'grid-auto-flow', valores: ['row', 'column'], inicial: 'row' }
      ]
    },

    /* ---------------------------------------------------------------
       TIPOGRAFIA E TEXTO
       --------------------------------------------------------------- */
    {
      nome: 'font-family',
      categoria: 'tipografia',
      termos: 'fonte tipo letra familia serif sans monospace',
      descricao: 'A fonte do texto. Escreva uma lista: se a primeira não existir no aparelho, o navegador tenta a próxima — a última costuma ser uma família genérica (<code>sans-serif</code>, <code>serif</code>, <code>monospace</code>…).',
      codigo: '.texto {\n  font-family: {{font-family}};\n}',
      demo: {
        html: '<p class="alvo-ff" style="margin:0;font-size:19px">A raposa veloz pula sobre o cão preguiçoso. 🦊</p>',
        css: '',
        alvo: '.alvo-ff'
      },
      controles: [
        { tipo: 'select', prop: 'font-family',
          valores: ['Arial, sans-serif', 'Georgia, serif', '"Segoe UI", sans-serif', 'Consolas, monospace', '"Comic Sans MS", cursive', 'Impact, fantasy'],
          inicial: 'Arial, sans-serif' }
      ]
    },
    {
      nome: 'font-size',
      categoria: 'tipografia',
      termos: 'tamanho letra texto grande pequeno',
      descricao: 'O tamanho da letra. O padrão dos navegadores é <code>16px</code> — e unidades como <code>rem</code> deixam tudo proporcional a isso.',
      codigo: '.texto {\n  font-size: {{font-size}};\n}',
      demo: {
        html: '<p class="alvo-fs2" style="margin:0;font-weight:700">Aa Bb Cc 123</p>',
        css: '.alvo-fs2{transition:font-size .2s ease}',
        alvo: '.alvo-fs2'
      },
      controles: [
        { tipo: 'range', prop: 'font-size', min: 10, max: 64, inicial: 19, unidade: 'px' }
      ]
    },
    {
      nome: 'font-weight',
      categoria: 'tipografia',
      termos: 'peso negrito bold fino grosso 400 700',
      descricao: 'A “grossura” da letra, de 100 (fio de cabelo) a 900 (trator). <code>normal</code> = 400 e <code>bold</code> = 700.',
      codigo: '.texto {\n  font-weight: {{font-weight}};\n}',
      demo: {
        html: '<p class="alvo-fw2" style="margin:0;font-size:21px">Peso pesado! 🏋️</p>',
        css: '.alvo-fw2{font-weight:400}',
        alvo: '.alvo-fw2'
      },
      controles: [
        { tipo: 'select', prop: 'font-weight', valores: ['100', '300', '400', '600', '700', '900'], inicial: '400' }
      ]
    },
    {
      nome: 'font-style',
      categoria: 'tipografia',
      termos: 'italico normal obliquo inclinado',
      descricao: 'Inclina (ou não) a letra: <code>normal</code>, <code>italic</code> ou <code>oblique</code>.',
      codigo: '.texto {\n  font-style: {{font-style}};\n}',
      demo: {
        html: '<p class="alvo-fst" style="margin:0;font-size:19px">Inclinando as letras…</p>',
        css: '',
        alvo: '.alvo-fst'
      },
      controles: [
        { tipo: 'select', prop: 'font-style', valores: ['normal', 'italic', 'oblique'], inicial: 'normal' }
      ]
    },
    {
      nome: 'line-height',
      categoria: 'tipografia',
      termos: 'altura linha entrelinha espacamento vertical leitura',
      descricao: 'O espaço entre as linhas do texto. Sem unidade (ex.: <code>1.6</code>) é o ideal: significa “1,6× o tamanho da fonte”. Textos apertados cansam!',
      codigo: '.texto {\n  line-height: {{line-height}};\n}',
      demo: {
        html: '<p class="alvo-lh caixa" style="margin:0;max-width:320px">Um bom espaçamento entre linhas deixa o texto muito mais gostoso de ler. Arraste o controle e sinta a diferença na sua leitura agora mesmo.</p>',
        css: '.alvo-lh{transition:line-height .2s ease}',
        alvo: '.alvo-lh'
      },
      controles: [
        { tipo: 'range', prop: 'line-height', min: 0.9, max: 2.6, passo: 0.1, inicial: 1.5 }
      ]
    },
    {
      nome: 'letter-spacing',
      categoria: 'tipografia',
      termos: 'espacamento letras entre caracteres tracking',
      descricao: 'O espaço entre as letras. Um pouquinho a mais dá ar de título elegante; negativo, de logotipo compacto.',
      codigo: '.texto {\n  letter-spacing: {{letter-spacing}};\n}',
      demo: {
        html: '<p class="alvo-ls" style="margin:0;font-size:19px;font-weight:800;text-transform:uppercase">Espaçado</p>',
        css: '.alvo-ls{transition:letter-spacing .2s ease}',
        alvo: '.alvo-ls'
      },
      controles: [
        { tipo: 'range', prop: 'letter-spacing', min: -2, max: 14, inicial: 0, unidade: 'px' }
      ]
    },
    {
      nome: 'word-spacing',
      categoria: 'tipografia',
      termos: 'espacamento palavras entre espaco',
      descricao: 'O espaço entre as <strong>palavras</strong> — o primo menos famoso do letter-spacing.',
      codigo: '.texto {\n  word-spacing: {{word-spacing}};\n}',
      demo: {
        html: '<p class="alvo-ws" style="margin:0;font-size:17px">Cada palavra ganha o seu espaço.</p>',
        css: '.alvo-ws{transition:word-spacing .2s ease}',
        alvo: '.alvo-ws'
      },
      controles: [
        { tipo: 'range', prop: 'word-spacing', min: 0, max: 40, inicial: 0, unidade: 'px' }
      ]
    },
    {
      nome: 'text-align',
      categoria: 'tipografia',
      termos: 'alinhamento texto esquerda centro direita justificado',
      descricao: 'O alinhamento horizontal do texto dentro da caixa: esquerda, centro, direita ou justificado (as duas margens retas).',
      codigo: '.texto {\n  text-align: {{text-align}};\n}',
      demo: {
        html: '<div class="alvo-ta caixa" style="max-width:320px"><p style="margin:0">Todo texto tem um lado preferido. Alguns gostam da esquerda, outros do centro — e os justificados querem os dois ao mesmo tempo.</p></div>',
        css: '',
        alvo: '.alvo-ta'
      },
      controles: [
        { tipo: 'select', prop: 'text-align', valores: ['left', 'center', 'right', 'justify'], inicial: 'left' }
      ]
    },
    {
      nome: 'text-decoration',
      categoria: 'tipografia',
      termos: 'sublinhado riscado linha decoracao wavy ondulado',
      descricao: 'Linhas decorativas no texto: embaixo, em cima, no meio — e até onduladas e coloridas!',
      codigo: '.texto {\n  text-decoration: {{text-decoration}};\n}',
      demo: {
        html: '<p class="alvo-td" style="margin:0;font-size:19px;font-weight:600">Texto decorado ✨</p>',
        css: '',
        alvo: '.alvo-td'
      },
      controles: [
        { tipo: 'select', prop: 'text-decoration',
          valores: ['none', 'underline', 'overline', 'line-through', 'underline wavy #EC4899', 'underline dotted #06B6D4 3px'],
          inicial: 'underline' }
      ]
    },
    {
      nome: 'text-transform',
      categoria: 'tipografia',
      termos: 'maiusculas minusculas capitalizar uppercase lowercase',
      descricao: 'Transforma as letras sem mudar o HTML: TUDO MAIÚSCULO, tudo minúsculo ou Primeira Letra De Cada Palavra.',
      codigo: '.texto {\n  text-transform: {{text-transform}};\n}',
      demo: {
        html: '<p class="alvo-tt" style="margin:0;font-size:18px">o Rato Roeu a Roupa do Rei de Roma</p>',
        css: '',
        alvo: '.alvo-tt'
      },
      controles: [
        { tipo: 'select', prop: 'text-transform', valores: ['none', 'uppercase', 'lowercase', 'capitalize'], inicial: 'none' }
      ]
    },
    {
      nome: 'text-indent',
      categoria: 'tipografia',
      termos: 'recuo primeira linha paragrafo indentacao',
      descricao: 'O recuo da <strong>primeira linha</strong> do parágrafo — como nos livros.',
      codigo: 'p {\n  text-indent: {{text-indent}};\n}',
      demo: {
        html: '<p class="alvo-ti caixa" style="margin:0;max-width:320px">A primeira linha deste parágrafo ganha um recuo, exatamente como nos livros de papel. As linhas seguintes continuam normais, encostadas na margem.</p>',
        css: '.alvo-ti{transition:text-indent .2s ease}',
        alvo: '.alvo-ti'
      },
      controles: [
        { tipo: 'range', prop: 'text-indent', min: 0, max: 80, inicial: 32, unidade: 'px' }
      ]
    },
    {
      nome: 'text-shadow',
      categoria: 'tipografia',
      termos: 'sombra texto brilho neon contorno',
      descricao: 'Sombra nas letras: <code>deslocX deslocY desfoque cor</code>. Dá para empilhar várias e criar neon!',
      codigo: '.texto {\n  text-shadow: {{text-shadow}};\n}',
      demo: {
        html: '<p class="alvo-tsh" style="margin:0;font-size:30px;font-weight:900;color:var(--lab-indigo)">SOMBRA!</p>',
        css: '.alvo-tsh{transition:text-shadow .25s ease}',
        alvo: '.alvo-tsh'
      },
      controles: [
        { tipo: 'select', prop: 'text-shadow',
          valores: ['none', '2px 2px 0 #F59E0B', '3px 3px 6px rgba(0,0,0,.45)', '0 0 12px #06B6D4, 0 0 28px #06B6D4', '1px 1px 0 #fff, 3px 3px 0 #EC4899'],
          inicial: '2px 2px 0 #F59E0B' }
      ]
    },
    {
      nome: 'text-overflow',
      categoria: 'tipografia',
      termos: 'reticencias ellipsis cortar texto transbordando',
      descricao: 'O que fazer com o texto que não cabe numa linha: cortar seco (<code>clip</code>) ou com reticências elegantes (<code>ellipsis</code>). Precisa de <code>overflow: hidden</code> + <code>white-space: nowrap</code>.',
      codigo: '.titulo {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: {{text-overflow}};\n  width: {{width}};\n}',
      demo: {
        html: '<p class="alvo-to cartaozinho" style="margin:0">Um título comprido demais para caber neste espacinho</p>',
        css: '.alvo-to{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:220px;max-width:100%;transition:width .2s ease}',
        alvo: '.alvo-to'
      },
      controles: [
        { tipo: 'select', prop: 'text-overflow', valores: ['ellipsis', 'clip'], inicial: 'ellipsis' },
        { tipo: 'range', prop: 'width', min: 80, max: 340, inicial: 220, unidade: 'px' }
      ]
    },
    {
      nome: 'white-space',
      categoria: 'tipografia',
      termos: 'espacos quebras linha nowrap pre preservar',
      descricao: 'Como tratar espaços e quebras de linha do HTML: colapsar tudo (padrão), nunca quebrar (<code>nowrap</code>) ou preservar como digitado (<code>pre</code>).',
      codigo: '.texto {\n  white-space: {{white-space}};\n}',
      demo: {
        html: '<div class="alvo-wsp caixa" style="max-width:300px">Este    texto tem     espaços\n     e quebras de linha\n     escondidos no HTML!</div>',
        css: '.alvo-wsp{white-space:normal;overflow:auto}',
        alvo: '.alvo-wsp'
      },
      controles: [
        { tipo: 'select', prop: 'white-space', valores: ['normal', 'nowrap', 'pre', 'pre-wrap', 'pre-line'], inicial: 'normal' }
      ]
    },
    {
      nome: 'overflow-wrap e word-break',
      categoria: 'tipografia',
      termos: 'quebrar palavra longa url estourar caixa',
      descricao: 'Salvam o layout de palavras gigantes (tipo URLs): <code>overflow-wrap: break-word</code> quebra a palavra quando não há outro jeito.',
      codigo: '.caixa {\n  overflow-wrap: {{overflow-wrap}};\n}',
      demo: {
        html: '<div class="alvo-ow caixa" style="max-width:220px">Olha esta URL: supercalifragilisticexpialidocious.com.br 😱</div>',
        css: '.alvo-ow{overflow-wrap:normal}',
        alvo: '.alvo-ow'
      },
      controles: [
        { tipo: 'select', prop: 'overflow-wrap', valores: ['normal', 'break-word', 'anywhere'], inicial: 'normal' }
      ]
    },
    {
      nome: 'vertical-align',
      categoria: 'tipografia',
      termos: 'alinhamento vertical linha base inline imagem',
      descricao: 'Alinha elementos inline (imagens, ícones) em relação à linha do texto ao redor.',
      codigo: 'img {\n  vertical-align: {{vertical-align}};\n}',
      demo: {
        html: '<p class="caixa" style="margin:0;font-size:17px">Texto antes <span class="alvo-va">😀</span> e depois do emoji, para comparar o alinhamento.</p>',
        css: '.alvo-va{display:inline-block;font-size:30px;background:var(--lab-superficie);border:1.5px dashed var(--lab-borda-forte);border-radius:8px;padding:0 4px;vertical-align:baseline;transition:vertical-align .2s}',
        alvo: '.alvo-va'
      },
      controles: [
        { tipo: 'select', prop: 'vertical-align', valores: ['baseline', 'middle', 'top', 'bottom', 'sub', 'super'], inicial: 'baseline' }
      ]
    },

    /* ---------------------------------------------------------------
       CORES E FUNDOS
       --------------------------------------------------------------- */
    {
      nome: 'color',
      categoria: 'cores',
      termos: 'cor texto letra pintar',
      descricao: 'A cor do <strong>texto</strong> do elemento (e de alguns detalhes, como bordas sem cor definida). Escolha uma cor e pinte!',
      codigo: '.texto {\n  color: {{color}};\n}',
      demo: {
        html: '<p class="alvo-cor" style="margin:0;font-size:22px;font-weight:800">Pinte-me de qualquer cor! 🖌️</p>',
        css: '.alvo-cor{color:#4F46E5;transition:color .2s ease}',
        alvo: '.alvo-cor'
      },
      controles: [
        { tipo: 'color', prop: 'color', inicial: '#4F46E5' }
      ]
    },
    {
      nome: 'Formatos de cor',
      categoria: 'cores',
      termos: 'hexadecimal rgb hsl rgba transparencia notacao',
      descricao: 'A mesma cor pode ser escrita de vários jeitos: <code>#hex</code>, <code>rgb()</code> (vermelho-verde-azul) e <code>hsl()</code> (matiz-saturação-luz). Todas abaixo são o MESMO roxo — e a última tem transparência.',
      codigo: '.caixa {\n  background: {{background}};\n}',
      demo: {
        html: '<div class="listras"><div class="alvo-fmt">a cor escolhida</div></div>',
        css: '.listras{background:repeating-linear-gradient(45deg,var(--lab-superficie-2) 0 12px,var(--lab-borda) 12px 24px);border-radius:12px;padding:14px;display:inline-block}.alvo-fmt{background:#4F46E5;color:#fff;border-radius:10px;padding:16px 22px;font-weight:700;transition:background .25s}',
        alvo: '.alvo-fmt'
      },
      controles: [
        { tipo: 'select', prop: 'background', rotulo: 'mesma cor, 4 formatos', ph: 'background',
          valores: ['#4F46E5', 'rgb(79, 70, 229)', 'hsl(244, 75%, 59%)', 'rgba(79, 70, 229, 0.45)'],
          inicial: '#4F46E5' }
      ],
      nota: 'A versão <code>rgba(…, 0.45)</code> é 45% opaca — dá para ver as listras atrás!'
    },
    {
      nome: 'background-color',
      categoria: 'cores',
      termos: 'cor fundo pintar plano de fundo',
      descricao: 'A cor de fundo da caixa — pinta tudo: conteúdo + padding.',
      codigo: '.cartao {\n  background-color: {{background-color}};\n}',
      demo: {
        html: '<div class="alvo-bgc">Meu fundo muda de cor! 🎨</div>',
        css: '.alvo-bgc{background-color:#06B6D4;color:#fff;font-weight:700;border-radius:12px;padding:20px 24px;display:inline-block;transition:background-color .2s ease}',
        alvo: '.alvo-bgc'
      },
      controles: [
        { tipo: 'color', prop: 'background-color', inicial: '#06B6D4' }
      ]
    },
    {
      nome: 'background-image e gradientes',
      categoria: 'cores',
      termos: 'imagem fundo gradiente linear radial conic degrade url',
      descricao: 'Uma imagem de fundo — que pode ser um arquivo (<code>url()</code>) ou um <strong>gradiente</strong> desenhado pelo navegador: linear, radial ou cônico.',
      codigo: '.painel {\n  background-image: {{background-image}};\n}',
      demo: {
        html: '<div class="alvo-bgi">gradientes! 🌈</div>',
        css: '.alvo-bgi{background-image:linear-gradient(135deg,#4F46E5,#06B6D4);color:#fff;font-weight:800;border-radius:14px;padding:34px 28px;display:inline-block;text-shadow:0 1px 4px rgb(0 0 0/.3)}',
        alvo: '.alvo-bgi'
      },
      controles: [
        { tipo: 'select', prop: 'background-image',
          valores: ['linear-gradient(135deg, #4F46E5, #06B6D4)', 'linear-gradient(to right, #F59E0B, #EC4899)', 'radial-gradient(circle, #06B6D4, #4F46E5)', 'conic-gradient(#4F46E5, #06B6D4, #F59E0B, #4F46E5)', 'repeating-linear-gradient(45deg, #4F46E5 0 14px, #06B6D4 14px 28px)'],
          inicial: 'linear-gradient(135deg, #4F46E5, #06B6D4)' }
      ],
      nota: 'Para usar uma foto: <code>background-image: url("foto.png")</code>.'
    },
    {
      nome: 'background-size',
      categoria: 'cores',
      termos: 'tamanho fundo cover contain esticar caber',
      descricao: 'O tamanho da imagem de fundo: <code>cover</code> cobre tudo (cortando se preciso), <code>contain</code> cabe inteira (sobrando espaço), ou um tamanho fixo.',
      codigo: '.painel {\n  background-image: url("paisagem.png");\n  background-size: {{background-size}};\n}',
      demo: {
        html: '<div class="alvo-bgs"></div>',
        css: `.alvo-bgs{width:min(300px,100%);height:150px;border-radius:12px;border:1.5px solid var(--lab-borda-forte);background-image:url("${FOTO}");background-size:cover;background-position:center;background-repeat:no-repeat;background-color:var(--lab-superficie-2)}`,
        alvo: '.alvo-bgs'
      },
      controles: [
        { tipo: 'select', prop: 'background-size', valores: ['cover', 'contain', 'auto', '100px 60px', '100% 100%'], inicial: 'cover' }
      ]
    },
    {
      nome: 'background-position',
      categoria: 'cores',
      termos: 'posicao fundo centro canto alinhamento imagem',
      descricao: 'Onde a imagem de fundo fica dentro da caixa: centro, cantos ou coordenadas exatas.',
      codigo: '.painel {\n  background-position: {{background-position}};\n}',
      demo: {
        html: '<div class="alvo-bgp"></div>',
        css: `.alvo-bgp{width:min(300px,100%);height:150px;border-radius:12px;border:1.5px solid var(--lab-borda-forte);background-image:url("${FOTO}");background-size:130px;background-repeat:no-repeat;background-position:center;background-color:var(--lab-superficie-2);transition:background-position .3s ease}`,
        alvo: '.alvo-bgp'
      },
      controles: [
        { tipo: 'select', prop: 'background-position', valores: ['center', 'top left', 'top right', 'bottom left', 'bottom right', '70% 30%'], inicial: 'center' }
      ]
    },
    {
      nome: 'background-repeat',
      categoria: 'cores',
      termos: 'repetir fundo azulejo padrao mosaico',
      descricao: 'Se a imagem de fundo se repete como azulejo — em todas as direções, só numa, ou nenhuma.',
      codigo: '.painel {\n  background-repeat: {{background-repeat}};\n}',
      demo: {
        html: '<div class="alvo-bgr"></div>',
        css: `.alvo-bgr{width:min(300px,100%);height:150px;border-radius:12px;border:1.5px solid var(--lab-borda-forte);background-image:url("${FOTO}");background-size:72px 45px;background-repeat:repeat;background-color:var(--lab-superficie-2)}`,
        alvo: '.alvo-bgr'
      },
      controles: [
        { tipo: 'select', prop: 'background-repeat', valores: ['repeat', 'no-repeat', 'repeat-x', 'repeat-y', 'space', 'round'], inicial: 'repeat' }
      ]
    },
    {
      nome: 'background-attachment',
      categoria: 'cores',
      termos: 'fundo fixo rolagem parallax scroll local',
      descricao: 'Se o fundo <strong>rola junto</strong> com o conteúdo (<code>local</code>) ou fica parado enquanto o conteúdo passa (<code>scroll</code>/<code>fixed</code> — o truque por trás do efeito parallax). Role a caixinha!',
      codigo: '.painel {\n  background-attachment: {{background-attachment}};\n}',
      demo: {
        html: `<div class="alvo-bga caixa"><p>Role este quadro ⬇</p><p>O fundo rola junto?</p><p>Compare “local” com “scroll”.</p><p>local = fundo acompanha</p><p>scroll = fundo fica parado</p><p>— fim —</p></div>`,
        css: `.alvo-bga{height:150px;overflow:auto;background-image:url("${FOTO}");background-size:200%;background-attachment:local;color:#fff;font-weight:700}.alvo-bga p{margin:16px 0;text-shadow:0 1px 4px rgb(0 0 0/.6)}`,
        alvo: '.alvo-bga'
      },
      controles: [
        { tipo: 'select', prop: 'background-attachment', valores: ['local', 'scroll'], inicial: 'local' }
      ]
    },
    {
      nome: 'opacity',
      categoria: 'cores',
      termos: 'opacidade transparencia transparente sumir fantasma',
      descricao: 'A transparência do elemento inteiro (conteúdo incluso): 1 = sólido, 0 = invisível.',
      codigo: '.fantasma {\n  opacity: {{opacity}};\n}',
      demo: {
        html: '<div class="listras"><div class="alvo-op">👻 uuuh!</div></div>',
        css: '.listras{background:repeating-linear-gradient(45deg,var(--lab-superficie-2) 0 12px,var(--lab-borda) 12px 24px);border-radius:12px;padding:14px;display:inline-block}.alvo-op{background:var(--lab-indigo);color:#fff;font-weight:800;font-size:18px;border-radius:12px;padding:18px 26px;opacity:1;transition:opacity .2s ease}',
        alvo: '.alvo-op'
      },
      controles: [
        { tipo: 'range', prop: 'opacity', min: 0, max: 1, passo: 0.05, inicial: 1 }
      ]
    },
    {
      nome: 'accent-color',
      categoria: 'cores',
      termos: 'cor destaque checkbox radio range controles formulario',
      descricao: 'Pinta os controles nativos do formulário (checkbox, radio, range, progress) com a cor do seu site — uma linha, tudo combinando.',
      codigo: '.formulario {\n  accent-color: {{accent-color}};\n}',
      demo: {
        html: `<div class="alvo-acc" style="display:grid;gap:10px">
          <label><input type="checkbox" checked> Combo</label>
          <label><input type="radio" name="r" checked> Batata</label>
          <input type="range" value="60">
          <progress value="70" max="100" style="width:200px"></progress>
        </div>`,
        css: '.alvo-acc{accent-color:#4F46E5}.alvo-acc label{display:flex;gap:8px;align-items:center;cursor:pointer}.alvo-acc input[type=checkbox],.alvo-acc input[type=radio]{width:18px;height:18px}',
        alvo: '.alvo-acc'
      },
      controles: [
        { tipo: 'color', prop: 'accent-color', inicial: '#4F46E5' }
      ]
    },
    {
      nome: 'caret-color',
      categoria: 'cores',
      termos: 'cursor texto digitacao barra piscante campo',
      descricao: 'A cor da barrinha que pisca quando você digita. Detalhe fino! Clique no campo e digite.',
      codigo: 'input {\n  caret-color: {{caret-color}};\n}',
      demo: {
        html: '<input class="alvo-caret" placeholder="Digite e olhe o cursor…">',
        css: '.alvo-caret{caret-color:#EC4899;width:min(280px,100%);border:1.5px solid var(--lab-borda-forte);border-radius:10px;padding:10px 14px;background:var(--lab-superficie);color:var(--lab-texto);font-size:16px}.alvo-caret:focus{outline:2px solid var(--lab-indigo)}',
        alvo: '.alvo-caret'
      },
      controles: [
        { tipo: 'color', prop: 'caret-color', inicial: '#EC4899' }
      ]
    },

    /* ---------------------------------------------------------------
       BORDAS E CONTORNOS
       --------------------------------------------------------------- */
    {
      nome: 'border (atalho)',
      categoria: 'bordas',
      termos: 'borda moldura espessura estilo cor shorthand',
      descricao: 'A moldura da caixa, em uma linha só: <code>espessura estilo cor</code>. Monte a sua com os três controles!',
      codigo: '.caixa {\n  border: {{border-width}} {{border-style}} {{border-color}};\n}',
      demo: {
        html: '<div class="alvo-bd">Minha moldura, minhas regras.</div>',
        css: '.alvo-bd{border:4px solid #4F46E5;border-radius:12px;padding:18px 22px;display:inline-block;font-weight:600;background:var(--lab-superficie);transition:border-width .2s}',
        alvo: '.alvo-bd'
      },
      controles: [
        { tipo: 'range', prop: 'border-width', min: 0, max: 16, inicial: 4, unidade: 'px' },
        { tipo: 'select', prop: 'border-style', valores: ['solid', 'dashed', 'dotted', 'double'], inicial: 'solid' },
        { tipo: 'color', prop: 'border-color', inicial: '#4F46E5' }
      ]
    },
    {
      nome: 'border-style',
      categoria: 'bordas',
      termos: 'estilo borda solida tracejada pontilhada dupla groove',
      descricao: 'O “desenho” da linha da borda. Tem mais estilos do que você imagina — alguns bem retrô!',
      codigo: '.caixa {\n  border-style: {{border-style}};\n}',
      demo: {
        html: '<div class="alvo-bst">estilos de borda</div>',
        css: '.alvo-bst{border:6px solid var(--lab-ciano);border-radius:10px;padding:18px 24px;display:inline-block;font-weight:600;background:var(--lab-superficie)}',
        alvo: '.alvo-bst'
      },
      controles: [
        { tipo: 'select', prop: 'border-style', valores: ['solid', 'dashed', 'dotted', 'double', 'groove', 'ridge', 'inset', 'outset', 'none'], inicial: 'solid' }
      ]
    },
    {
      nome: 'border-radius',
      categoria: 'bordas',
      termos: 'cantos arredondados curva circulo pilula raio',
      descricao: 'Arredonda os cantos da caixa. No máximo, um quadrado vira círculo! 50% = totalmente redondo.',
      codigo: '.caixa {\n  border-radius: {{border-radius}};\n}',
      demo: {
        html: '<div class="alvo-br">🙂</div>',
        css: '.alvo-br{width:110px;height:110px;background:linear-gradient(135deg,var(--lab-indigo),var(--lab-ciano));display:grid;place-items:center;font-size:36px;border-radius:12px;transition:border-radius .25s ease}',
        alvo: '.alvo-br'
      },
      controles: [
        { tipo: 'range', prop: 'border-radius', min: 0, max: 55, inicial: 12, unidade: 'px' }
      ],
      nota: 'Dá para arredondar cada canto: <code>border-radius: 20px 0 20px 0</code> cria uma “folha”.'
    },
    {
      nome: 'Lados individuais (border-top…)',
      categoria: 'bordas',
      termos: 'border-top border-bottom border-left border-right lado',
      descricao: 'Cada lado da borda pode ser diferente: <code>border-top</code>, <code>border-right</code>, <code>border-bottom</code> e <code>border-left</code>.',
      codigo: '.destaque {\n  border-left: 6px solid #4F46E5;\n  border-bottom: 3px dashed #F59E0B;\n}',
      demo: {
        html: '<div class="alvo-lados cartaozinho">Borda diferente em cada lado — ótimo para destacar citações e avisos.</div>',
        css: '.alvo-lados{border-left:6px solid var(--lab-indigo);border-bottom:3px dashed var(--lab-ambar);max-width:320px}'
      }
    },
    {
      nome: 'outline',
      categoria: 'bordas',
      termos: 'contorno foco anel acessibilidade fora da caixa',
      descricao: 'Um contorno <strong>por fora</strong> da borda, que não empurra nada nem muda o tamanho. É ele que marca o foco do teclado — clique no botão ou use <kbd>Tab</kbd>!',
      codigo: 'button:focus-visible {\n  outline: {{outline-width}} solid #06B6D4;\n}',
      demo: {
        html: '<button class="alvo-out">Me foque! (clique ou Tab)</button>',
        css: '.alvo-out{font-weight:700;padding:11px 20px;border-radius:11px;border:2px solid var(--lab-indigo);background:var(--lab-superficie);color:var(--lab-indigo);cursor:pointer;outline:0px solid var(--lab-ciano)}.alvo-out:focus{outline-style:solid;outline-color:var(--lab-ciano)}',
        alvo: '.alvo-out'
      },
      controles: [
        { tipo: 'range', prop: 'outline-width', rotulo: 'espessura do outline', min: 0, max: 10, inicial: 4, unidade: 'px' }
      ],
      nota: 'Nunca use <code>outline: none</code> sem colocar outro indicador de foco no lugar — quem navega por teclado fica perdido!'
    },
    {
      nome: 'outline-offset',
      categoria: 'bordas',
      termos: 'contorno distancia afastar anel espaco',
      descricao: 'Afasta o contorno da caixa, criando um “anel” com respiro. Valores negativos põem o contorno para dentro!',
      codigo: '.caixa {\n  outline: 3px solid #EC4899;\n  outline-offset: {{outline-offset}};\n}',
      demo: {
        html: '<div class="alvo-oo">anel orbital 🪐</div>',
        css: '.alvo-oo{background:var(--lab-indigo);color:#fff;font-weight:700;border-radius:12px;padding:18px 24px;display:inline-block;outline:3px solid var(--lab-rosa);outline-offset:4px;transition:outline-offset .2s ease;margin:16px}',
        alvo: '.alvo-oo'
      },
      controles: [
        { tipo: 'range', prop: 'outline-offset', min: -10, max: 16, inicial: 4, unidade: 'px' }
      ]
    },

    /* ---------------------------------------------------------------
       EFEITOS VISUAIS
       --------------------------------------------------------------- */
    {
      nome: 'box-shadow',
      categoria: 'efeitos',
      termos: 'sombra caixa elevacao profundidade neon inset',
      descricao: 'Sombra na caixa: <code>deslocX deslocY desfoque espalhamento cor</code>. Sombras suaves dão sensação de “flutuar”; <code>inset</code> joga a sombra para dentro.',
      codigo: '.cartao {\n  box-shadow: {{box-shadow}};\n}',
      demo: {
        html: '<div class="alvo-bsh">flutuando…</div>',
        css: '.alvo-bsh{background:var(--lab-superficie);border:1px solid var(--lab-borda);border-radius:14px;padding:24px 30px;display:inline-block;font-weight:700;box-shadow:0 10px 24px -8px rgba(15,23,42,.35);transition:box-shadow .3s ease;margin:10px}',
        alvo: '.alvo-bsh'
      },
      controles: [
        { tipo: 'select', prop: 'box-shadow',
          valores: ['0 10px 24px -8px rgba(15,23,42,.35)', '0 2px 4px rgba(15,23,42,.2)', '0 20px 40px -10px rgba(15,23,42,.5)', '0 0 24px rgba(6,182,212,.8)', 'inset 0 4px 10px rgba(15,23,42,.3)', '8px 8px 0 #F59E0B', 'none'],
          inicial: '0 10px 24px -8px rgba(15,23,42,.35)' }
      ]
    },
    {
      nome: 'filter',
      categoria: 'efeitos',
      termos: 'filtro brilho contraste saturacao preto branco sepia hue invert',
      descricao: 'Filtros de foto direto no CSS: brilho, contraste, preto-e-branco, girar as cores… igual aos filtros de rede social!',
      codigo: 'img {\n  filter: {{filter}};\n}',
      demo: {
        html: `<img class="alvo-fil" src="${FOTO}" alt="Paisagem com filtro aplicado" width="240" style="border-radius:12px;display:block">`,
        css: '.alvo-fil{filter:none;transition:filter .3s ease}',
        alvo: '.alvo-fil'
      },
      controles: [
        { tipo: 'select', prop: 'filter',
          valores: ['none', 'brightness(1.6)', 'contrast(2)', 'grayscale(1)', 'sepia(1)', 'saturate(3)', 'hue-rotate(150deg)', 'invert(1)', 'drop-shadow(6px 6px 6px rgba(0,0,0,.5))'],
          inicial: 'none' }
      ]
    },
    {
      nome: 'filter: blur()',
      categoria: 'efeitos',
      termos: 'desfoque embacado borrado blur',
      descricao: 'O desfoque: quanto maior o valor, mais “sem óculos” a imagem fica. Arraste devagar!',
      codigo: 'img {\n  filter: blur({{blur}});\n}',
      demo: {
        html: `<img class="alvo-blur" src="${FOTO}" alt="Paisagem desfocada" width="240" style="border-radius:12px;display:block">`,
        css: '.alvo-blur{filter:blur(0px);transition:filter .2s ease}',
        alvo: '.alvo-blur'
      },
      controles: [
        { tipo: 'range', prop: 'filter', rotulo: 'blur', ph: 'blur', min: 0, max: 14, inicial: 0, unidade: 'px', template: 'blur({v})' }
      ]
    },
    {
      nome: 'backdrop-filter',
      categoria: 'efeitos',
      termos: 'vidro fosco glassmorphism desfocar atras fundo',
      descricao: 'Aplica o filtro <strong>no que está atrás</strong> do elemento — o famoso efeito de vidro fosco dos aplicativos modernos.',
      codigo: '.vidro {\n  background: rgba(255,255,255,0.25);\n  backdrop-filter: blur({{blur}});\n}',
      demo: {
        html: `<div class="fundo-agitado"><div class="alvo-vidro">vidro fosco 🧊</div></div>`,
        css: `.fundo-agitado{background-image:url("${FOTO}");background-size:cover;border-radius:14px;padding:26px;display:grid;place-items:center}
        .alvo-vidro{background:rgba(255,255,255,.25);border:1px solid rgba(255,255,255,.5);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border-radius:12px;padding:18px 26px;font-weight:800;color:#fff;text-shadow:0 1px 3px rgb(0 0 0/.4)}`,
        alvo: '.alvo-vidro'
      },
      controles: [
        { tipo: 'range', prop: 'backdrop-filter', rotulo: 'blur do vidro', ph: 'blur', min: 0, max: 16, inicial: 6, unidade: 'px', template: 'blur({v})' }
      ]
    },
    {
      nome: 'mix-blend-mode',
      categoria: 'efeitos',
      termos: 'mistura mesclagem multiply screen overlay difference cores sobrepor',
      descricao: 'Como as cores do elemento se <strong>misturam</strong> com o que está atrás — igual aos modos de mesclagem de apps de desenho.',
      codigo: '.circulo {\n  mix-blend-mode: {{mix-blend-mode}};\n}',
      demo: {
        html: '<div class="palco-blend"><div class="bola b1"></div><div class="bola b2 alvo-blend"></div><div class="bola b3"></div></div>',
        css: `.palco-blend{position:relative;height:130px;width:220px}
        .bola{position:absolute;width:100px;height:100px;border-radius:50%}
        .b1{left:0;top:10px;background:var(--lab-ciano)}
        .b2{left:60px;top:10px;background:var(--lab-rosa);mix-blend-mode:normal;animation:vai-vem 3s ease-in-out infinite}
        .b3{left:120px;top:10px;background:var(--lab-ambar)}
        @keyframes vai-vem{0%,100%{translate:0 0}50%{translate:0 14px}}`,
        alvo: '.alvo-blend'
      },
      controles: [
        { tipo: 'select', prop: 'mix-blend-mode', valores: ['normal', 'multiply', 'screen', 'overlay', 'difference', 'exclusion', 'color-dodge'], inicial: 'normal' }
      ]
    },
    {
      nome: 'clip-path',
      categoria: 'efeitos',
      termos: 'recorte mascara formato poligono circulo estrela cortar',
      descricao: 'Recorta o elemento em qualquer forma: círculo, triângulo, estrela… Só aparece o que está dentro do molde!',
      codigo: 'img {\n  clip-path: {{clip-path}};\n}',
      demo: {
        html: `<img class="alvo-clip" src="${FOTO}" alt="Paisagem recortada" width="220" style="display:block">`,
        css: '.alvo-clip{clip-path:none;transition:clip-path .4s ease}',
        alvo: '.alvo-clip'
      },
      controles: [
        { tipo: 'select', prop: 'clip-path',
          valores: ['none', 'circle(45%)', 'ellipse(48% 32%)', 'inset(12% round 18px)', 'polygon(50% 0, 100% 100%, 0 100%)', 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'],
          inicial: 'none' }
      ]
    },
    {
      nome: 'cursor',
      categoria: 'efeitos',
      termos: 'ponteiro mouse mao ajuda carregando proibido',
      descricao: 'O formato do ponteiro do mouse sobre o elemento. Escolha um e passe o mouse na área ao lado!',
      codigo: '.area {\n  cursor: {{cursor}};\n}',
      demo: {
        html: '<div class="alvo-cur caixa" style="display:grid;place-items:center;height:110px;max-width:320px"><b>🖱️ Passe o mouse aqui!</b></div>',
        css: '.alvo-cur{cursor:pointer}',
        alvo: '.alvo-cur'
      },
      controles: [
        { tipo: 'select', prop: 'cursor',
          valores: ['pointer', 'default', 'grab', 'text', 'move', 'crosshair', 'help', 'wait', 'not-allowed', 'zoom-in', 'none'],
          inicial: 'pointer' }
      ]
    },

    /* ---------------------------------------------------------------
       TRANSIÇÕES, ANIMAÇÕES E TRANSFORMAÇÕES
       --------------------------------------------------------------- */
    {
      nome: 'transition',
      categoria: 'animacoes',
      termos: 'transicao suave mudanca duracao animar propriedade',
      descricao: 'Suaviza mudanças de estilo: em vez de mudar num piscar, o valor <strong>desliza</strong> até o novo. Clique no cartão para alternar o estado e ajuste a duração!',
      codigo: '.cartao {\n  transition: all {{transition-duration}} ease;\n}\n.cartao.ativo {\n  background: #EC4899;\n  transform: translateX(120px) rotate(10deg);\n}',
      demo: {
        html: '<div class="alvo-tr">clique em mim! 👆</div>',
        css: '.alvo-tr{width:130px;padding:16px 10px;text-align:center;background:var(--lab-indigo);color:#fff;font-weight:700;font-size:13.5px;border-radius:14px;cursor:pointer;transition:all .5s ease;user-select:none}.alvo-tr.ativo{background:var(--lab-rosa);transform:translateX(120px) rotate(10deg)}',
        alvo: '.alvo-tr',
        js: function (raiz) {
          const el = raiz.querySelector('.alvo-tr');
          el.addEventListener('click', function () { el.classList.toggle('ativo'); });
        }
      },
      controles: [
        { tipo: 'range', prop: 'transition-duration', rotulo: 'duração', min: 0, max: 3, passo: 0.1, inicial: 0.5, unidade: 's' }
      ]
    },
    {
      nome: 'transition-timing-function',
      categoria: 'animacoes',
      termos: 'curva aceleracao ease linear ease-in ease-out cubic-bezier ritmo',
      descricao: 'O <strong>ritmo</strong> do movimento: constante (<code>linear</code>), arrancada lenta (<code>ease-in</code>), freada suave (<code>ease-out</code>)… Veja a corrida: mesmas distância e duração, ritmos diferentes!',
      codigo: '.bola {\n  transition: translate 2s;\n  transition-timing-function:\n    ease | linear | ease-in | ease-out;\n}',
      demo: {
        html: `<div class="pista"><span class="tag-tf">ease</span><div class="bola tf-ease"></div></div>
        <div class="pista"><span class="tag-tf">linear</span><div class="bola tf-linear"></div></div>
        <div class="pista"><span class="tag-tf">ease-in</span><div class="bola tf-in"></div></div>
        <div class="pista"><span class="tag-tf">ease-out</span><div class="bola tf-out"></div></div>`,
        css: `.pista{position:relative;height:34px;border-bottom:1.5px dashed var(--lab-borda-forte);margin-bottom:6px;max-width:340px}
        .tag-tf{position:absolute;left:0;top:6px;font-size:10.5px;font-weight:800;color:var(--lab-texto-2);font-family:Consolas,monospace;width:64px}
        .bola{position:absolute;left:70px;top:4px;width:24px;height:24px;border-radius:50%;background:var(--lab-indigo);animation:corre 2.2s infinite alternate}
        .tf-ease{animation-timing-function:ease}.tf-linear{animation-timing-function:linear;background:var(--lab-ciano)}
        .tf-in{animation-timing-function:ease-in;background:var(--lab-ambar)}.tf-out{animation-timing-function:ease-out;background:var(--lab-rosa)}
        @keyframes corre{to{left:calc(100% - 28px)}}`
      },
      controles: [
        { tipo: 'botao', rotulo: 'Reiniciar a corrida' }
      ]
    },
    {
      nome: 'transition-delay',
      categoria: 'animacoes',
      termos: 'atraso espera demora antes de comecar',
      descricao: 'Um atraso antes da transição começar. Com atrasos escalonados, dá para criar efeitos “dominó”. Passe o mouse na fileira!',
      codigo: '.q:nth-child(2) { transition-delay: 0.1s; }\n.q:nth-child(3) { transition-delay: 0.2s; }\n.q:nth-child(4) { transition-delay: 0.3s; }',
      demo: {
        html: '<div class="fileira-delay linha" style="padding:10px 0">🖱️<div class="q q1"></div><div class="q q2"></div><div class="q q3"></div><div class="q q4"></div></div><span class="nota">Passe o mouse sobre a fileira e veja o efeito dominó.</span>',
        css: '.fileira-delay .q{transition:translate .3s ease}.fileira-delay:hover .q{translate:0 -14px}.fileira-delay .q:nth-child(3){transition-delay:.1s}.fileira-delay .q:nth-child(4){transition-delay:.2s}.fileira-delay .q:nth-child(5){transition-delay:.3s}'
      }
    },
    {
      nome: 'animation',
      categoria: 'animacoes',
      termos: 'animacao keyframes loop infinita quicar duracao',
      descricao: 'Animações que rodam sozinhas, definidas com <code>@keyframes</code>. O atalho: <code>nome duração ritmo repetições</code>. Ajuste a duração da bolinha!',
      codigo: '.bola {\n  animation: quicar {{animation-duration}} ease-in-out infinite;\n}\n\n@keyframes quicar {\n  0%, 100% { translate: 0 0; }\n  50%      { translate: 0 -60px; }\n}',
      demo: {
        html: '<div class="chao-anim"><div class="alvo-anim">⚽</div></div>',
        css: '.chao-anim{height:120px;display:flex;align-items:flex-end;padding-left:30px}.alvo-anim{font-size:34px;animation:quicar 1s ease-in-out infinite}@keyframes quicar{0%,100%{translate:0 0}50%{translate:0 -60px}}',
        alvo: '.alvo-anim'
      },
      controles: [
        { tipo: 'range', prop: 'animation-duration', rotulo: 'duração', min: 0.2, max: 3, passo: 0.1, inicial: 1, unidade: 's' },
        { tipo: 'botao', rotulo: 'Rodar de novo' }
      ]
    },
    {
      nome: 'animation-direction e iteration-count',
      categoria: 'animacoes',
      termos: 'direcao alternate reverse repeticoes infinite vezes',
      descricao: '<code>iteration-count</code>: quantas vezes a animação roda (<code>infinite</code> = para sempre). <code>direction</code>: <code>alternate</code> faz ida-e-volta; <code>reverse</code> roda de trás para frente.',
      codigo: '.carro {\n  animation: anda 1.5s ease-in-out;\n  animation-iteration-count: {{animation-iteration-count}};\n  animation-direction: {{animation-direction}};\n}',
      demo: {
        html: '<div class="estrada"><div class="alvo-carro">🚗</div></div>',
        css: '.estrada{border-bottom:3px dashed var(--lab-borda-forte);padding-bottom:4px;max-width:340px}.alvo-carro{font-size:30px;width:38px;animation:anda 1.5s ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}@keyframes anda{from{translate:0 0}to{translate:min(260px,60vw) 0}}',
        alvo: '.alvo-carro'
      },
      controles: [
        { tipo: 'select', prop: 'animation-iteration-count', valores: ['infinite', '1', '2', '3'], inicial: 'infinite' },
        { tipo: 'select', prop: 'animation-direction', valores: ['alternate', 'normal', 'reverse', 'alternate-reverse'], inicial: 'alternate' },
        { tipo: 'botao', rotulo: 'Rodar de novo' }
      ]
    },
    {
      nome: 'transform: translate()',
      categoria: 'animacoes',
      termos: 'mover deslocar transladar posicao x y',
      descricao: 'Move o elemento no eixo X e Y <strong>sem mexer no layout</strong> — os vizinhos nem percebem. E é super leve para animar!',
      codigo: '.alvo {\n  transform: translate({{x}}, {{y}});\n}',
      demo: {
        html: '<div class="area-tf caixa"><div class="fantasminha"></div><div class="alvo-tl2 q q1">eu</div></div>',
        css: '.area-tf{position:relative;height:150px}.fantasminha{position:absolute;left:12px;top:12px;width:40px;height:40px;border:2px dashed var(--lab-borda-forte);border-radius:10px}.alvo-tl2{position:absolute;left:12px;top:12px;transition:transform .2s ease;font-size:12px;transform:translate(var(--tx,0px),var(--ty,0px))}',
        alvo: '.alvo-tl2'
      },
      controles: [
        { tipo: 'range', prop: '--tx', rotulo: 'translate X', ph: 'x', min: 0, max: 240, inicial: 0, unidade: 'px' },
        { tipo: 'range', prop: '--ty', rotulo: 'translate Y', ph: 'y', min: 0, max: 90, inicial: 0, unidade: 'px' }
      ],
      nota: 'O contorno tracejado mostra o lugar “oficial” do elemento — ele continua lá para o layout!'
    },
    {
      nome: 'transform: rotate()',
      categoria: 'animacoes',
      termos: 'girar rotacao angulo graus deg',
      descricao: 'Gira o elemento. Ângulos em <code>deg</code> (graus); valores negativos giram para o outro lado.',
      codigo: '.alvo {\n  transform: rotate({{rotate}});\n}',
      demo: {
        html: '<div style="padding:26px"><div class="alvo-rot">🤪</div></div>',
        css: '.alvo-rot{width:90px;height:90px;background:linear-gradient(135deg,var(--lab-ambar),var(--lab-rosa));border-radius:16px;display:grid;place-items:center;font-size:34px;transition:transform .2s ease}',
        alvo: '.alvo-rot'
      },
      controles: [
        { tipo: 'range', prop: 'transform', rotulo: 'rotate', ph: 'rotate', min: -180, max: 180, inicial: 0, unidade: 'deg', template: 'rotate({v})' }
      ]
    },
    {
      nome: 'transform: scale()',
      categoria: 'animacoes',
      termos: 'escala aumentar diminuir zoom tamanho crescer',
      descricao: 'Aumenta ou encolhe o elemento: 1 = tamanho normal, 2 = dobro, 0.5 = metade. Os vizinhos não se movem!',
      codigo: '.alvo {\n  transform: scale({{scale}});\n}',
      demo: {
        html: '<div class="linha" style="padding:24px"><div class="q q2">A</div><div class="alvo-sc q q4">eu</div><div class="q q3">C</div></div>',
        css: '.alvo-sc{transition:transform .2s ease;font-size:12px}',
        alvo: '.alvo-sc'
      },
      controles: [
        { tipo: 'range', prop: 'transform', rotulo: 'scale', ph: 'scale', min: 0.2, max: 2.2, passo: 0.05, inicial: 1, template: 'scale({v})' }
      ]
    },
    {
      nome: 'transform: skew()',
      categoria: 'animacoes',
      termos: 'inclinar entortar distorcer italico caixa',
      descricao: 'Entorta o elemento, como empurrar o topo de uma pilha de cartas para o lado.',
      codigo: '.alvo {\n  transform: skew({{skew}});\n}',
      demo: {
        html: '<div style="padding:14px 30px"><div class="alvo-sk">vruuum 💨</div></div>',
        css: '.alvo-sk{background:linear-gradient(135deg,var(--lab-indigo),var(--lab-ciano));color:#fff;font-weight:800;border-radius:10px;padding:16px 26px;display:inline-block;transition:transform .2s ease}',
        alvo: '.alvo-sk'
      },
      controles: [
        { tipo: 'range', prop: 'transform', rotulo: 'skew', ph: 'skew', min: -35, max: 35, inicial: 0, unidade: 'deg', template: 'skew({v})' }
      ]
    },
    {
      nome: 'transform-origin',
      categoria: 'animacoes',
      termos: 'origem pivo centro rotacao ponto fixo',
      descricao: 'O <strong>pivô</strong> da transformação — o ponto que fica parado enquanto o resto gira/escala. Compare girar pelo centro × girar pelo canto!',
      codigo: '.ponteiro {\n  transform-origin: {{transform-origin}};\n  animation: girar 2.5s linear infinite;\n}',
      demo: {
        html: '<div style="padding:40px;display:grid;place-items:center"><div class="alvo-org">➤</div></div>',
        css: '.alvo-org{font-size:40px;color:var(--lab-indigo);transform-origin:center;animation:girar 2.5s linear infinite;width:48px;height:48px;display:grid;place-items:center}@keyframes girar{to{transform:rotate(360deg)}}',
        alvo: '.alvo-org'
      },
      controles: [
        { tipo: 'select', prop: 'transform-origin', valores: ['center', 'top left', 'bottom right', 'left center', '100% 100%'], inicial: 'center' }
      ]
    },
    {
      nome: 'perspective',
      categoria: 'animacoes',
      termos: '3d profundidade rotateY rotateX espaco cartao virar',
      descricao: 'Dá profundidade 3D aos filhos: quanto <strong>menor</strong> o valor, mais perto do “olho” e mais dramático o efeito. O cartão está girando em Y!',
      codigo: '.palco {\n  perspective: {{perspective}};\n}\n.cartao {\n  animation: vira 3s infinite;\n  /* rotateY(45deg) */\n}',
      demo: {
        html: '<div class="palco-3d"><div class="cartao-3d">3D 🪄</div></div>',
        css: '.palco-3d{perspective:500px;display:grid;place-items:center;padding:20px}.cartao-3d{width:120px;height:80px;background:linear-gradient(135deg,var(--lab-indigo),var(--lab-rosa));color:#fff;font-weight:800;font-size:19px;border-radius:14px;display:grid;place-items:center;animation:vira-3d 3s ease-in-out infinite}@keyframes vira-3d{0%,100%{transform:rotateY(-45deg)}50%{transform:rotateY(45deg)}}',
        alvo: '.palco-3d'
      },
      controles: [
        { tipo: 'range', prop: 'perspective', min: 100, max: 1200, passo: 20, inicial: 500, unidade: 'px' }
      ]
    },

    /* ---------------------------------------------------------------
       LISTAS E TABELAS
       --------------------------------------------------------------- */
    {
      nome: 'list-style-type',
      categoria: 'listastabelas',
      termos: 'marcador lista bolinha numero romano emoji disc square',
      descricao: 'O tipo de marcador da lista: bolinha, quadrado, números, letras, algarismos romanos… e até emojis!',
      codigo: 'ul {\n  list-style-type: {{list-style-type}};\n}',
      demo: {
        html: '<ul class="alvo-lst" style="margin:0"><li>Primeiro item</li><li>Segundo item</li><li>Terceiro item</li></ul>',
        css: '.alvo-lst li{margin:3px 0}',
        alvo: '.alvo-lst'
      },
      controles: [
        { tipo: 'select', prop: 'list-style-type',
          valores: ['disc', 'circle', 'square', 'decimal', 'lower-alpha', 'upper-roman', '"🍕 "', 'none'],
          inicial: 'disc' }
      ]
    },
    {
      nome: 'list-style-position',
      categoria: 'listastabelas',
      termos: 'marcador dentro fora inside outside recuo',
      descricao: 'Se o marcador fica <strong>fora</strong> da caixa do texto (padrão) ou <strong>dentro</strong>, alinhado com ele.',
      codigo: 'ul {\n  list-style-position: {{list-style-position}};\n}',
      demo: {
        html: '<ul class="alvo-lsp caixa" style="margin:0;max-width:300px"><li>Um item com bastante texto para dar para ver onde a segunda linha começa em relação à bolinha.</li><li>Outro item da lista.</li></ul>',
        css: '.alvo-lsp{padding-top:8px;padding-bottom:8px}.alvo-lsp li{margin:3px 0}',
        alvo: '.alvo-lsp'
      },
      controles: [
        { tipo: 'select', prop: 'list-style-position', valores: ['outside', 'inside'], inicial: 'outside' }
      ]
    },
    {
      nome: 'list-style-image',
      categoria: 'listastabelas',
      termos: 'marcador imagem icone personalizado bullet',
      descricao: 'Troca o marcador por uma <strong>imagem</strong> sua. (Hoje, o <code>::marker</code> com emoji costuma ser mais prático.)',
      codigo: 'ul {\n  list-style-image: url("estrela.svg");\n}',
      demo: {
        html: '<ul class="alvo-lsi" style="margin:0"><li>Missão: aprender HTML</li><li>Missão: dominar CSS</li><li>Missão: criar meu site</li></ul>',
        css: 'ul.alvo-lsi{list-style-image:url(\'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="14" height="14"%3E%3Cpath d="M7 0l2 4.5L14 5l-3.5 3.4.9 5L7 11l-4.4 2.4.9-5L0 5l5-.5z" fill="%23F59E0B"/%3E%3C/svg%3E\')}.alvo-lsi li{margin:4px 0}'
      }
    },
    {
      nome: 'border-collapse',
      categoria: 'listastabelas',
      termos: 'tabela bordas juntas separadas colapsar celulas',
      descricao: 'Nas tabelas: bordas <strong>coladas</strong> numa linha só (<code>collapse</code>) ou <strong>separadas</strong>, cada célula com a sua (<code>separate</code>).',
      codigo: 'table {\n  border-collapse: {{border-collapse}};\n}',
      demo: {
        html: '<table class="alvo-bc"><tr><th>A</th><th>B</th></tr><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>',
        css: '.alvo-bc{border-collapse:separate;border-spacing:6px}.alvo-bc th,.alvo-bc td{border:2px solid var(--lab-indigo);padding:6px 16px;border-radius:2px}.alvo-bc th{background:color-mix(in srgb,var(--lab-indigo) 15%,transparent)}',
        alvo: '.alvo-bc'
      },
      controles: [
        { tipo: 'select', prop: 'border-collapse', valores: ['separate', 'collapse'], inicial: 'separate' }
      ]
    },
    {
      nome: 'border-spacing',
      categoria: 'listastabelas',
      termos: 'tabela espaco entre celulas distancia',
      descricao: 'O espaço entre as células da tabela — só funciona com <code>border-collapse: separate</code>.',
      codigo: 'table {\n  border-collapse: separate;\n  border-spacing: {{border-spacing}};\n}',
      demo: {
        html: '<table class="alvo-bsp"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></table>',
        css: '.alvo-bsp{border-collapse:separate;border-spacing:4px;transition:border-spacing .2s}.alvo-bsp td{background:color-mix(in srgb,var(--lab-ciano) 20%,transparent);border:1.5px solid var(--lab-ciano);padding:8px 16px;border-radius:6px}',
        alvo: '.alvo-bsp'
      },
      controles: [
        { tipo: 'range', prop: 'border-spacing', min: 0, max: 24, inicial: 4, unidade: 'px' }
      ]
    },
    {
      nome: 'table-layout',
      categoria: 'listastabelas',
      termos: 'tabela largura colunas fixa automatica',
      descricao: '<code>auto</code>: as colunas se ajustam ao conteúdo (célula grande empurra as outras). <code>fixed</code>: todas iguais, aconteça o que acontecer.',
      codigo: 'table {\n  table-layout: {{table-layout}};\n  width: 100%;\n}',
      demo: {
        html: '<table class="alvo-tlay"><tr><td>curto</td><td>um conteúdo beeeeem mais comprido</td><td>ok</td></tr></table>',
        css: '.alvo-tlay{table-layout:auto;width:100%;max-width:340px;border-collapse:collapse}.alvo-tlay td{border:1.5px solid var(--lab-borda-forte);padding:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}',
        alvo: '.alvo-tlay'
      },
      controles: [
        { tipo: 'select', prop: 'table-layout', valores: ['auto', 'fixed'], inicial: 'auto' }
      ]
    },
    {
      nome: 'caption-side',
      categoria: 'listastabelas',
      termos: 'legenda tabela cima baixo caption posicao',
      descricao: 'Move a legenda (<code>&lt;caption&gt;</code>) para cima ou para baixo da tabela.',
      codigo: 'table {\n  caption-side: {{caption-side}};\n}',
      demo: {
        html: '<table class="alvo-cs"><caption>🏆 Placar final</caption><tr><th>Time</th><th>Gols</th></tr><tr><td>Azul</td><td>3</td></tr></table>',
        css: '.alvo-cs{border-collapse:collapse;caption-side:top}.alvo-cs caption{font-weight:800;padding:6px;color:var(--lab-indigo)}.alvo-cs th,.alvo-cs td{border:1.5px solid var(--lab-borda-forte);padding:7px 16px}',
        alvo: '.alvo-cs'
      },
      controles: [
        { tipo: 'select', prop: 'caption-side', valores: ['top', 'bottom'], inicial: 'top' }
      ]
    },

    /* ---------------------------------------------------------------
       OUTRAS PROPRIEDADES ÚTEIS
       --------------------------------------------------------------- */
    {
      nome: 'object-fit',
      categoria: 'uteis',
      termos: 'imagem encaixar cover contain distorcer video moldura',
      descricao: 'Como uma <code>&lt;img&gt;</code> se encaixa numa moldura de tamanho fixo: <code>cover</code> preenche cortando, <code>contain</code> cabe inteira, <code>fill</code> estica (e distorce!).',
      codigo: 'img {\n  width: 220px;\n  height: 120px;\n  object-fit: {{object-fit}};\n}',
      demo: {
        html: `<img class="alvo-of" src="${FOTO}" alt="Paisagem numa moldura fixa" >`,
        css: '.alvo-of{width:220px;height:120px;object-fit:cover;border:2px dashed var(--lab-rosa);border-radius:10px;background:var(--lab-superficie-2)}',
        alvo: '.alvo-of'
      },
      controles: [
        { tipo: 'select', prop: 'object-fit', valores: ['cover', 'contain', 'fill', 'none', 'scale-down'], inicial: 'cover' }
      ]
    },
    {
      nome: 'object-position',
      categoria: 'uteis',
      termos: 'imagem posicao dentro moldura foco enquadramento',
      descricao: 'Com <code>object-fit: cover</code>, escolhe <strong>qual parte</strong> da imagem fica visível — o enquadramento da foto.',
      codigo: 'img {\n  object-fit: cover;\n  object-position: {{object-position}};\n}',
      demo: {
        html: `<img class="alvo-op2" src="${FOTO}" alt="Enquadramento da paisagem">`,
        css: '.alvo-op2{width:130px;height:130px;object-fit:cover;object-position:center;border-radius:12px;transition:object-position .3s ease}',
        alvo: '.alvo-op2'
      },
      controles: [
        { tipo: 'select', prop: 'object-position', valores: ['center', 'left', 'right', 'top', 'bottom', '20% 80%'], inicial: 'center' }
      ]
    },
    {
      nome: 'pointer-events',
      categoria: 'uteis',
      termos: 'clique mouse ignorar atravessar desativar interacao',
      descricao: 'Com <code>none</code>, o elemento fica <strong>imune a cliques</strong> — o mouse o atravessa como um fantasma. Teste clicar no botão nos dois modos!',
      codigo: 'button {\n  pointer-events: {{pointer-events}};\n}',
      demo: {
        html: '<button class="alvo-pe">Tente me clicar! 🖱️</button><p class="resposta" style="margin:10px 0 0;font-weight:600;min-height:22px"></p>',
        css: '.alvo-pe{background:var(--lab-indigo);color:#fff;border:none;border-radius:11px;padding:11px 20px;font-weight:700;cursor:pointer}',
        alvo: '.alvo-pe',
        js: function (raiz) {
          let n = 0;
          raiz.querySelector('.alvo-pe').addEventListener('click', function () {
            n++;
            raiz.querySelector('.resposta').textContent = '🎯 Clique registrado! (' + n + ')';
          });
        }
      },
      controles: [
        { tipo: 'select', prop: 'pointer-events', valores: ['auto', 'none'], inicial: 'auto' }
      ]
    },
    {
      nome: 'user-select',
      categoria: 'uteis',
      termos: 'selecionar texto copiar bloquear arrastar selecao',
      descricao: 'Controla a seleção de texto: <code>none</code> impede selecionar, <code>all</code> seleciona tudo com um clique. Tente selecionar o texto!',
      codigo: 'p {\n  user-select: {{user-select}};\n}',
      demo: {
        html: '<p class="alvo-us caixa" style="margin:0;max-width:320px">Tente selecionar este texto com o mouse. Com “none” é impossível; com “all”, um clique pega tudo!</p>',
        css: '.alvo-us{user-select:auto}',
        alvo: '.alvo-us'
      },
      controles: [
        { tipo: 'select', prop: 'user-select', valores: ['auto', 'none', 'all', 'text'], inicial: 'auto' }
      ]
    },
    {
      nome: 'resize',
      categoria: 'uteis',
      termos: 'redimensionar arrastar canto tamanho ajustavel',
      descricao: 'Deixa o usuário <strong>redimensionar</strong> a caixa arrastando o cantinho ↘ (precisa de <code>overflow</code> diferente de visible).',
      codigo: '.caixa {\n  resize: {{resize}};\n  overflow: auto;\n}',
      demo: {
        html: '<div class="alvo-rs caixa">Arraste meu cantinho ↘</div>',
        css: '.alvo-rs{resize:both;overflow:auto;width:220px;height:80px;max-width:100%}',
        alvo: '.alvo-rs'
      },
      controles: [
        { tipo: 'select', prop: 'resize', valores: ['both', 'horizontal', 'vertical', 'none'], inicial: 'both' }
      ]
    },
    {
      nome: 'scroll-behavior',
      categoria: 'uteis',
      termos: 'rolagem suave smooth ancora deslizar scroll',
      descricao: 'Faz a rolagem <strong>deslizar suavemente</strong> em vez de teleportar — em links de âncora e rolagens via JavaScript. Compare os dois modos!',
      codigo: '.caixa {\n  scroll-behavior: {{scroll-behavior}};\n}',
      demo: {
        html: `<div class="linha" style="margin-bottom:8px"><button class="ir-fim botao-demo">Ir ao fim ↓</button><button class="ir-topo botao-demo">Voltar ao topo ↑</button></div>
        <div class="alvo-sb caixa" style="height:120px;overflow-y:auto"><p>topo da caixa 🔝</p><p>…</p><p>…</p><p>meio…</p><p>…</p><p>…</p><p>fim da caixa 🔚</p></div>`,
        css: '.alvo-sb{scroll-behavior:smooth}.botao-demo{background:var(--lab-indigo);color:#fff;border:none;border-radius:9px;padding:7px 13px;font-weight:700;cursor:pointer;font-size:13px}',
        alvo: '.alvo-sb',
        js: function (raiz) {
          const caixa = raiz.querySelector('.alvo-sb');
          raiz.querySelector('.ir-fim').addEventListener('click', function () { caixa.scrollTo(0, caixa.scrollHeight); });
          raiz.querySelector('.ir-topo').addEventListener('click', function () { caixa.scrollTo(0, 0); });
        }
      },
      controles: [
        { tipo: 'select', prop: 'scroll-behavior', valores: ['smooth', 'auto'], inicial: 'smooth' }
      ]
    },
    {
      nome: 'scroll-snap-type',
      categoria: 'uteis',
      termos: 'rolagem imantada carrossel snap grudar slides',
      descricao: 'Rolagem “imantada”: ao soltar, a caixa gruda no item mais próximo — como um carrossel de stories. Role a fileira e sinta o ímã!',
      codigo: '.carrossel {\n  scroll-snap-type: {{scroll-snap-type}};\n}\n.slide {\n  scroll-snap-align: center;\n}',
      demo: {
        html: '<div class="alvo-snap"><div class="slide s1">1</div><div class="slide s2">2</div><div class="slide s3">3</div><div class="slide s4">4</div><div class="slide s5">5</div></div>',
        css: `.alvo-snap{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;max-width:300px;padding:6px;border-radius:12px;background:var(--lab-superficie-2)}
        .slide{flex:0 0 200px;height:90px;border-radius:12px;display:grid;place-items:center;color:#fff;font-size:26px;font-weight:800;scroll-snap-align:center}
        .s1{background:var(--lab-indigo)}.s2{background:var(--lab-ciano)}.s3{background:var(--lab-ambar)}.s4{background:var(--lab-rosa)}.s5{background:var(--lab-verde)}`,
        alvo: '.alvo-snap'
      },
      controles: [
        { tipo: 'select', prop: 'scroll-snap-type', valores: ['x mandatory', 'x proximity', 'none'], inicial: 'x mandatory' }
      ]
    },
    {
      nome: 'column-count',
      categoria: 'uteis',
      termos: 'colunas texto jornal revista multicolunas',
      descricao: 'Divide o texto em colunas, como jornal. O <code>column-gap</code> controla o vão entre elas.',
      codigo: '.texto {\n  column-count: {{column-count}};\n  column-gap: 24px;\n}',
      demo: {
        html: '<p class="alvo-cc" style="margin:0;font-size:13.5px">O CSS de colunas divide automaticamente o conteúdo em faixas verticais, equilibrando o texto entre elas. É perfeito para textos longos em telas largas, dando aquele charme de jornal impresso — e o navegador cuida de todo o equilíbrio sozinho, sem você mover uma palavra.</p>',
        css: '.alvo-cc{column-count:1;column-gap:24px;column-rule:1.5px dashed var(--lab-borda-forte);max-width:360px}',
        alvo: '.alvo-cc'
      },
      controles: [
        { tipo: 'range', prop: 'column-count', min: 1, max: 4, inicial: 1 }
      ]
    },
    {
      nome: 'content',
      categoria: 'uteis',
      termos: 'conteudo gerado before after texto inserir pseudo',
      descricao: 'O “texto mágico” dos pseudo-elementos <code>::before</code>/<code>::after</code> — sem <code>content</code>, eles nem existem!',
      codigo: '.tarefa::before {\n  content: {{c}};\n}',
      demo: {
        html: '<div style="display:grid;gap:6px"><p class="tarefa" style="margin:0">Terminar o trabalho de história</p><p class="tarefa" style="margin:0">Treinar CSS no laboratório</p></div>',
        css: '.tarefa::before{content:"✅ "}'
      },
      controles: [
        { tipo: 'select', rotulo: 'content', ph: 'c',
          estilo: '.tarefa::before{content:{v}}',
          valores: ['"✅ "', '"⭐ "', '"👉 "', '"[PENDENTE] "', '""'], inicial: '"✅ "' }
      ]
    },

    /* ---------------------------------------------------------------
       UNIDADES E FUNÇÕES
       --------------------------------------------------------------- */
    {
      nome: 'px, em e rem',
      categoria: 'unidades',
      termos: 'unidades pixel relativo raiz tamanho medida',
      descricao: '<code>px</code> é fixo. <code>em</code> é relativo ao tamanho da fonte <strong>do pai</strong> (e acumula!). <code>rem</code> é relativo à raiz da página (padrão 16px) — previsível e ótimo para acessibilidade. Mude a fonte do pai e veja quem reage!',
      codigo: '.pai   { font-size: {{font-size}}; }\n\n.px  { font-size: 16px;  } /* nunca muda   */\n.em  { font-size: 1.2em; } /* segue o pai  */\n.rem { font-size: 1rem;  } /* segue a raiz */',
      demo: {
        html: `<div class="alvo-un caixa" style="display:grid;gap:4px">
          <span style="font-size:16px">16px — fixo, nem ligo para o pai</span>
          <span style="font-size:1.2em">1.2em — cresço com o pai!</span>
          <span class="rem-demo">1rem — sigo só a raiz da página</span>
        </div>`,
        css: '.alvo-un{font-size:16px;transition:font-size .2s}.alvo-un span{transition:font-size .2s}.rem-demo{font-size:1rem}',
        alvo: '.alvo-un'
      },
      controles: [
        { tipo: 'range', prop: 'font-size', rotulo: 'font-size do pai', min: 12, max: 30, inicial: 16, unidade: 'px' }
      ]
    },
    {
      nome: '%, vw e vh',
      categoria: 'unidades',
      termos: 'porcentagem viewport largura altura tela relativo',
      descricao: '<code>%</code> é relativo ao <strong>pai</strong>; <code>vw</code>/<code>vh</code> são relativos à <strong>tela</strong> (1vw = 1% da largura da janela). Aperte o pai e veja a barra de 50% acompanhar — a de vw nem se mexe.',
      codigo: '.metade { width: 50%;  } /* metade do pai  */\n.tela   { width: 20vw; } /* 20% da JANELA  */',
      demo: {
        html: `<div class="alvo-pct caixa" style="width:320px;max-width:100%;display:grid;gap:8px">
          <div class="barra b-pct">50%</div>
          <div class="barra b-vw">20vw</div>
        </div>`,
        css: '.barra{height:34px;border-radius:9px;display:grid;place-items:center;color:#fff;font-weight:700;font-size:13px;transition:width .2s}.b-pct{width:50%;background:var(--lab-indigo)}.b-vw{width:20vw;background:var(--lab-ambar)}',
        alvo: '.alvo-pct'
      },
      controles: [
        { tipo: 'range', prop: 'width', rotulo: 'largura do pai', min: 120, max: 340, inicial: 320, unidade: 'px' }
      ]
    },
    {
      nome: 'calc()',
      categoria: 'unidades',
      termos: 'calcular conta misturar unidades soma subtracao funcao',
      descricao: 'Faz contas <strong>misturando unidades</strong>: “100% menos 80px” é impossível de escrever… sem o calc()!',
      codigo: '.barra {\n  width: {{width}};\n}',
      demo: {
        html: '<div class="caixa" style="max-width:340px"><div class="alvo-calc">eu me ajusto!</div><div class="fixo">80px</div></div>',
        css: '.caixa{display:flex;gap:0;align-items:center}.alvo-calc{width:calc(100% - 80px);height:44px;background:var(--lab-indigo);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center;border-radius:9px 0 0 9px;transition:width .3s}.fixo{width:80px;height:44px;background:var(--lab-ambar);color:#78350F;font-size:12px;font-weight:800;display:grid;place-items:center;border-radius:0 9px 9px 0;flex:none}',
        alvo: '.alvo-calc'
      },
      controles: [
        { tipo: 'select', prop: 'width', valores: ['calc(100% - 80px)', 'calc(50% + 40px)', 'calc(100% / 3)', '100%'], inicial: 'calc(100% - 80px)' }
      ]
    },
    {
      nome: 'min(), max() e clamp()',
      categoria: 'unidades',
      termos: 'minimo maximo limitar responsivo fluido funcao clamp',
      descricao: '<code>clamp(mín, ideal, máx)</code> = “tente o ideal, mas nunca saia dos limites”. Aperte o pai: a barra tenta ter 60%, mas nunca sai de 120–260px.',
      codigo: '.barra {\n  width: clamp(120px, 60%, 260px);\n}',
      demo: {
        html: '<div class="alvo-clamp caixa" style="width:320px;max-width:100%"><div class="barra-cl">clamp!</div></div>',
        css: '.barra-cl{width:clamp(120px,60%,260px);height:40px;background:linear-gradient(90deg,var(--lab-indigo),var(--lab-ciano));border-radius:9px;display:grid;place-items:center;color:#fff;font-weight:800;transition:width .2s}',
        alvo: '.alvo-clamp'
      },
      controles: [
        { tipo: 'range', prop: 'width', rotulo: 'largura do pai', min: 100, max: 340, inicial: 320, unidade: 'px' }
      ],
      nota: 'O truque favorito dos sites modernos: <code>font-size: clamp(1rem, 4vw, 2rem)</code> — título fluido sem nenhum @media!'
    },

    /* ---------------------------------------------------------------
       AT-RULES (@REGRAS)
       --------------------------------------------------------------- */
    {
      nome: '@media',
      categoria: 'atrules',
      termos: 'responsivo media query breakpoint celular tablet tela tamanho',
      descricao: 'O coração dos sites responsivos: aplica estilos <strong>só quando a tela combina</strong> com a condição. Arraste para simular uma tela menor e veja o layout se reorganizar!',
      codigo: '/* em telas de até 400px de largura… */\n@media (max-width: 400px) {\n  .cartoes {\n    grid-template-columns: 1fr;\n  }\n}',
      demo: {
        html: '<div class="tela-sim"><div class="cartoes"><div class="ct">🏠</div><div class="ct">🔎</div><div class="ct">❤️</div></div></div>',
        css: `.tela-sim{container-type:inline-size;width:340px;max-width:100%;border:2px solid var(--lab-borda-forte);border-radius:14px;padding:10px;transition:width .2s}
        .cartoes{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
        .ct{background:var(--lab-superficie-2);border:1.5px solid var(--lab-borda);border-radius:10px;display:grid;place-items:center;height:56px;font-size:22px}
        @container (max-width: 260px){.cartoes{grid-template-columns:1fr}}`,
        alvo: '.tela-sim'
      },
      controles: [
        { tipo: 'range', prop: 'width', rotulo: 'largura da “tela”', min: 140, max: 340, inicial: 340, unidade: 'px' }
      ],
      nota: 'A demo usa uma caixa que simula a tela. Num site real, o @media olha para a largura da <strong>janela do navegador</strong> — experimente redimensionar esta página!'
    },
    {
      nome: '@keyframes',
      categoria: 'atrules',
      termos: 'animacao quadros etapas porcentagem from to',
      descricao: 'A “coreografia” de uma animação: você define os passos (0% → 50% → 100%) e o navegador preenche o caminho entre eles.',
      codigo: '@keyframes arco-iris {\n  0%   { background: #4F46E5; scale: 1; }\n  50%  { background: #EC4899; scale: 1.25; }\n  100% { background: #F59E0B; scale: 1; }\n}\n\n.bolha {\n  animation: arco-iris 2s infinite;\n}',
      demo: {
        html: '<div style="display:grid;place-items:center;padding:20px"><div class="bolha-kf"></div></div>',
        css: '.bolha-kf{width:80px;height:80px;border-radius:50%;animation:arco-iris 2s ease-in-out infinite}@keyframes arco-iris{0%{background:#4F46E5;scale:1}50%{background:#EC4899;scale:1.25}100%{background:#F59E0B;scale:1}}'
      },
      controles: [
        { tipo: 'botao', rotulo: 'Rodar de novo' }
      ]
    },
    {
      nome: '@font-face',
      categoria: 'atrules',
      termos: 'fonte personalizada arquivo woff2 baixar tipografia propria',
      descricao: 'Traz uma fonte <strong>sua</strong> para o site, a partir de um arquivo (<code>.woff2</code>). Depois é só usar o nome em qualquer <code>font-family</code>.',
      codigo: '@font-face {\n  font-family: "MinhaFonte";\n  src: url("fontes/minha-fonte.woff2")\n       format("woff2");\n}\n\nh1 {\n  font-family: "MinhaFonte", sans-serif;\n}',
      demo: {
        html: `<div style="display:grid;gap:10px">
          <div class="cartaozinho"><span class="suave" style="font-size:12px">sem @font-face (fonte do sistema):</span><br><b style="font-size:19px">Meu site incrível</b></div>
          <div class="cartaozinho"><span class="suave" style="font-size:12px">com @font-face (fonte especial):</span><br><b style="font-size:19px;font-family:Georgia,'Times New Roman',serif;font-style:italic">Meu site incrível ✨</b></div>
        </div>`,
        css: ''
      },
      nota: 'Formatos: <code>.woff2</code> é o moderno e compacto. E lembre-se de sempre dar uma fonte reserva depois da vírgula!'
    },
    {
      nome: '@import',
      categoria: 'atrules',
      termos: 'importar css arquivo dentro outro folha estilo',
      descricao: 'Puxa um arquivo CSS <strong>dentro de outro CSS</strong>. Precisa ser a primeira coisa do arquivo.',
      codigo: '/* no topo do estilo.css: */\n@import url("cores.css");\n@import url("fontes.css");\n\n/* o resto do CSS vem depois… */',
      demo: {
        html: `<div class="ligacao">
          <div class="arq principal">🎨 estilo.css</div>
          <div style="display:grid;gap:6px">
            <div class="arq">🌈 cores.css</div>
            <div class="arq">🔤 fontes.css</div>
          </div>
        </div>`,
        css: '.ligacao{display:flex;gap:18px;align-items:center}.arq{border:1.5px solid var(--lab-borda-forte);border-radius:10px;padding:10px 14px;background:var(--lab-superficie);font-weight:600;font-size:13.5px}.principal{border-color:var(--lab-indigo);box-shadow:0 0 0 4px color-mix(in srgb,var(--lab-indigo) 15%,transparent)}'
      },
      nota: 'Para desempenho, vários <code>&lt;link&gt;</code> no HTML costumam carregar mais rápido que uma corrente de @imports.'
    },
    {
      nome: '@supports',
      categoria: 'atrules',
      termos: 'suporte teste navegador feature query compatibilidade',
      descricao: 'Pergunta ao navegador: “você conhece esta propriedade?” — e só aplica o CSS se a resposta for sim. A demo testa o SEU navegador agora:',
      codigo: '@supports (backdrop-filter: blur(4px)) {\n  .painel {\n    backdrop-filter: blur(4px);\n  }\n}',
      demo: {
        html: '<div class="resultados-sup" style="display:grid;gap:8px"></div>',
        css: '.teste-sup{border-radius:10px;padding:9px 14px;font-size:13.5px;font-weight:600;border:1.5px solid var(--lab-borda)}.sim{background:color-mix(in srgb,var(--lab-verde) 14%,transparent);border-color:var(--lab-verde)}.nao{background:color-mix(in srgb,#EF4444 12%,transparent);border-color:#EF4444}',
        js: function (raiz) {
          const testes = [
            ['display: grid', 'display', 'grid'],
            ['backdrop-filter: blur(4px)', 'backdrop-filter', 'blur(4px)'],
            ['aspect-ratio: 16 / 9', 'aspect-ratio', '16 / 9'],
            ['color: xyz-super-color', 'color', 'xyz-super-color']
          ];
          const alvo = raiz.querySelector('.resultados-sup');
          testes.forEach(function (t) {
            const ok = CSS.supports(t[1], t[2]);
            const div = document.createElement('div');
            div.className = 'teste-sup ' + (ok ? 'sim' : 'nao');
            div.textContent = (ok ? '✅ ' : '❌ ') + t[0] + (ok ? ' — suportado!' : ' — não conheço');
            alvo.appendChild(div);
          });
        }
      }
    },

    /* ---------------------------------------------------------------
       VARIÁVEIS CSS (CUSTOM PROPERTIES)
       --------------------------------------------------------------- */
    {
      nome: 'Criar e usar (--var e var())',
      categoria: 'variaveis',
      termos: 'variavel custom property definir usar reaproveitar valor',
      descricao: 'Guarde um valor com um nome que começa em <code>--</code> e use com <code>var()</code> em quantos lugares quiser. Mude a variável, tudo muda junto!',
      codigo: '.cartaz {\n  --cor-tema: {{--cor-tema}};\n}\n.titulo { color: var(--cor-tema); }\n.botao  { background: var(--cor-tema); }\n.borda  { border-color: var(--cor-tema); }',
      demo: {
        html: `<div class="alvo-var" style="display:grid;gap:10px;max-width:280px">
          <h4 class="titulo-var" style="margin:0">Título com a cor do tema</h4>
          <button class="botao-var">Botão com a cor do tema</button>
          <div class="borda-var">Borda com a cor do tema</div>
        </div>`,
        css: '.alvo-var{--cor-tema:#4F46E5}.titulo-var{color:var(--cor-tema)}.botao-var{background:var(--cor-tema);color:#fff;border:none;border-radius:10px;padding:10px;font-weight:700;cursor:pointer}.borda-var{border:2.5px solid var(--cor-tema);border-radius:10px;padding:10px;font-size:14px}',
        alvo: '.alvo-var'
      },
      controles: [
        { tipo: 'color', prop: '--cor-tema', rotulo: '--cor-tema', inicial: '#4F46E5' }
      ]
    },
    {
      nome: 'var() com valor reserva',
      categoria: 'variaveis',
      termos: 'fallback reserva padrao segundo argumento variavel',
      descricao: 'O segundo argumento do <code>var()</code> é o plano B: usado quando a variável não existe.',
      codigo: '.caixa {\n  /* --destaque não foi definida… */\n  background: var(--destaque, gold);\n}',
      demo: {
        html: '<div class="alvo-fb2">A variável não existia — entrou o plano B: dourado! 🥇</div>',
        css: '.alvo-fb2{background:var(--destaque,gold);color:#78350F;font-weight:700;border-radius:12px;padding:16px 20px;display:inline-block;max-width:300px}'
      }
    },
    {
      nome: 'Temas com variáveis',
      categoria: 'variaveis',
      termos: 'tema claro escuro dark mode trocar redefinir escopo',
      descricao: 'O superpoder das variáveis: redefina algumas num seletor (<code>.tema-escuro</code>) e o visual inteiro muda. É assim que este próprio site troca de tema! Clique no interruptor:',
      codigo: '.painel {\n  --fundo: #FFFFFF;\n  --texto: #0F172A;\n  background: var(--fundo);\n  color: var(--texto);\n}\n\n.painel.tema-escuro {\n  --fundo: #0F172A;\n  --texto: #F1F5F9;\n}',
      demo: {
        html: `<div class="painel-tema">
          <button class="troca-tema">🌗 Trocar o tema</button>
          <p style="margin:10px 0 0">Meu fundo e meu texto vêm de variáveis — trocou a variável, troquei de roupa!</p>
        </div>`,
        css: `.painel-tema{--fundo:#FFFFFF;--texto:#0F172A;background:var(--fundo);color:var(--texto);border:1.5px solid var(--lab-borda-forte);border-radius:14px;padding:16px 18px;max-width:320px;transition:background .35s,color .35s}
        .painel-tema.tema-escuro{--fundo:#0F172A;--texto:#F1F5F9}
        .troca-tema{background:var(--texto);color:var(--fundo);border:none;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer;transition:background .35s,color .35s}`,
        js: function (raiz) {
          const painel = raiz.querySelector('.painel-tema');
          raiz.querySelector('.troca-tema').addEventListener('click', function () {
            painel.classList.toggle('tema-escuro');
          });
        }
      }
    },

    // [ADICIONE-NOVOS-ITENS-AQUI]
  ];
})();
