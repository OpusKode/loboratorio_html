/* ============================================================
   dados-html.js — TODAS as tags HTML do laboratório.

   Para adicionar um novo item, copie um objeto parecido e cole
   antes do marcador [ADICIONE-NOVOS-ITENS-AQUI] no fim do array.
   Campos:
   - nome        título do card (ex.: '<p>')
   - categoria   id de uma categoria de CATEGORIAS_HTML
   - descricao   1–2 frases simples (aceita <code> e <strong>)
   - termos      palavras extras para a busca (opcional)
   - codigo      trecho exibido; {{x}} vira o valor de um controle
   - demo        { html, css, js(raiz), alvo } — renderizado num Shadow DOM
   - controles   controles interativos (ver playground.js)
   - nota        dica extra exibida no rodapé do card (opcional)
   ============================================================ */
'use strict';

(function () {

  /* Imagem de exemplo embutida (SVG) — funciona offline, sem baixar nada */
  const FOTO = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#4F46E5"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs>' +
    '<rect width="320" height="200" fill="url(#g)"/>' +
    '<circle cx="72" cy="62" r="30" fill="#F59E0B"/>' +
    '<path d="M0 200 L112 92 L192 162 L252 112 L320 172 V200 Z" fill="rgba(255,255,255,.9)"/>' +
    '<path d="M0 200 L112 112 L192 178 L252 132 L320 188 V200 Z" fill="rgba(255,255,255,.55)"/>' +
    '</svg>'
  );

  /* ---------- diagrama do documento (usado na categoria "estrutura") ---------- */
  const DOC_CSS = `
    .doc{font-family:inherit;font-size:13px}
    .doc-tag{font-family:Consolas,monospace;color:var(--lab-texto-2)}
    .doc-doctype{margin-bottom:6px}
    .doc-html{border:2px solid var(--lab-borda-forte);border-radius:12px;padding:10px;font-family:Consolas,monospace;color:var(--lab-texto-2)}
    .doc-head,.doc-body{border:2px dashed var(--lab-borda-forte);border-radius:10px;padding:8px 10px;margin:8px 4px}
    .doc-head span,.doc-body span{font-family:inherit;font-size:12px;opacity:.8;display:block;margin-top:2px}
    .marcado{border-style:solid;border-color:var(--lab-indigo);background:color-mix(in srgb,var(--lab-indigo) 12%,transparent);color:var(--lab-texto);animation:pisca 2s ease-in-out infinite}
    @keyframes pisca{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--lab-indigo) 45%,transparent)}55%{box-shadow:0 0 0 7px transparent}}`;

  function docDiagrama(marcado) {
    const m = (qual) => (qual === marcado ? ' marcado' : '');
    return `<div class="doc">
      <div class="doc-tag doc-doctype${m('doctype')}">&lt;!DOCTYPE html&gt;</div>
      <div class="doc-html${m('html')}">&lt;html&gt;
        <div class="doc-head${m('head')}">&lt;head&gt;<span>título, metadados, CSS… (bastidores)</span></div>
        <div class="doc-body${m('body')}">&lt;body&gt;<span>tudo o que aparece na tela</span></div>
      &lt;/html&gt;</div>
    </div>`;
  }

  /* ---------- janela de navegador falsa (usada nos metadados) ---------- */
  const NAVEGADOR_CSS = `
    .navegador{border:1px solid var(--lab-borda-forte);border-radius:12px;overflow:hidden;background:var(--lab-superficie);font-size:13px}
    .abas{display:flex;gap:6px;padding:8px 8px 0;background:var(--lab-superficie-2)}
    .aba{display:flex;align-items:center;gap:7px;padding:7px 12px;border-radius:10px 10px 0 0;background:var(--lab-borda);color:var(--lab-texto-2);white-space:nowrap;overflow:hidden}
    .aba.ativa{background:var(--lab-superficie);color:var(--lab-texto);font-weight:600;animation:pisca-aba 2.4s ease-in-out infinite}
    @keyframes pisca-aba{0%,100%{outline:2px solid transparent}50%{outline:2px solid var(--lab-indigo)}}
    .favicon{width:12px;height:12px;border-radius:3px;background:linear-gradient(135deg,var(--lab-indigo),var(--lab-ciano));flex:none}
    .barra-url{padding:8px 12px;border-top:1px solid var(--lab-borda);border-bottom:1px solid var(--lab-borda);color:var(--lab-texto-2);background:var(--lab-superficie)}
    .janela-corpo{padding:14px;color:var(--lab-texto-2)}`;

  /* ---------- esqueleto de página (usado na categoria "semântica") ---------- */
  const ESQUELETO_CSS = `
    .pagina{border:1px solid var(--lab-borda-forte);border-radius:12px;padding:8px;display:grid;gap:6px;font-family:Consolas,monospace;font-size:12px}
    .pg{border:1.5px dashed var(--lab-borda-forte);border-radius:8px;padding:7px 10px;color:var(--lab-texto-2);background:var(--lab-superficie)}
    .pg-meio{display:grid;grid-template-columns:2fr 1fr;gap:6px}
    .pg-main{display:grid;gap:6px}
    .pg .pg{margin-top:6px}
    .marcado{border-style:solid;border-color:var(--lab-indigo);background:color-mix(in srgb,var(--lab-indigo) 14%,transparent);color:var(--lab-texto);font-weight:700;animation:pisca 2s ease-in-out infinite}
    @keyframes pisca{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--lab-indigo) 45%,transparent)}55%{box-shadow:0 0 0 6px transparent}}`;

  function esqueleto(marcado) {
    const m = (qual) => (qual === marcado ? ' marcado' : '');
    return `<div class="pagina">
      <div class="pg${m('header')}">&lt;header&gt; logotipo e título</div>
      <div class="pg${m('nav')}">&lt;nav&gt; menu de links</div>
      <div class="pg-meio">
        <div class="pg pg-main${m('main')}">&lt;main&gt; conteúdo principal
          <div class="pg${m('section')}">&lt;section&gt;
            <div class="pg${m('article')}">&lt;article&gt;</div>
          </div>
        </div>
        <div class="pg${m('aside')}">&lt;aside&gt; extras</div>
      </div>
      <div class="pg${m('footer')}">&lt;footer&gt; créditos</div>
    </div>`;
  }

  /* ============================ CATEGORIAS ============================ */
  window.CATEGORIAS_HTML = [
    { id: 'estrutura',   icone: '🏗️', nome: 'Estrutura do documento',
      descricao: 'As quatro peças que toda página HTML tem. É o ponto de partida de qualquer site do mundo.' },
    { id: 'metadados',   icone: '⚙️', nome: 'Metadados (<head>)',
      descricao: 'Tags que ficam nos bastidores: não aparecem na página, mas dizem ao navegador como ela funciona.' },
    { id: 'semantica',   icone: '🗂️', nome: 'Seccionamento e semântica',
      descricao: 'Tags que dão <strong>significado</strong> às partes da página — o navegador, o Google e leitores de tela entendem o que é cada coisa.' },
    { id: 'agrupamento', icone: '📦', nome: 'Agrupamento de conteúdo',
      descricao: 'Tags que organizam blocos de conteúdo: parágrafos, citações, divisões e figuras.' },
    { id: 'texto',       icone: '✍️', nome: 'Texto em linha',
      descricao: 'Tags que marcam pedaços de texto <em>dentro</em> de uma frase: ênfase, código, siglas, datas…' },
    { id: 'links',       icone: '🔗', nome: 'Links e âncoras',
      descricao: 'O superpoder da web: conectar páginas, arquivos e até partes da mesma página.' },
    { id: 'listas',      icone: '📋', nome: 'Listas',
      descricao: 'Com marcadores, numeradas ou de definições — para organizar itens em sequência.' },
    { id: 'tabelas',     icone: '📊', nome: 'Tabelas',
      descricao: 'Dados em linhas e colunas, como uma planilha. Cada pedaço da tabela tem sua tag.' },
    { id: 'formularios', icone: '📝', nome: 'Formulários',
      descricao: 'Como a página conversa com o usuário: campos, botões, seleções e validação.' },
    { id: 'midia',       icone: '🎬', nome: 'Mídia embutida',
      descricao: 'Imagens, áudio, vídeo, desenhos e até outras páginas dentro da sua.' },
    { id: 'scripts',     icone: '⚡', nome: 'Scripts',
      descricao: 'Onde o JavaScript entra na história para dar vida e interatividade à página.' },
    { id: 'interativos', icone: '🖱️', nome: 'Elementos interativos',
      descricao: 'Tags que já vêm com interação pronta, sem precisar de JavaScript.' },
    { id: 'componentes', icone: '🧩', nome: 'Templates e Web Components',
      descricao: 'Ferramentas para criar seus próprios elementos reutilizáveis.' },
    { id: 'atributos',   icone: '🌐', nome: 'Atributos globais',
      descricao: 'Não são tags: são atributos que funcionam em <strong>qualquer</strong> elemento HTML.' }
  ];

  /* ============================ DADOS ============================ */
  window.DADOS_HTML = [

    /* ---------------------------------------------------------------
       ESTRUTURA DO DOCUMENTO
       --------------------------------------------------------------- */
    {
      nome: '<!DOCTYPE html>',
      categoria: 'estrutura',
      termos: 'doctype declaracao inicio documento',
      descricao: 'A primeira linha de toda página. Avisa ao navegador: “isto é HTML moderno”. Sem ela, o navegador entra num modo antigo e esquisito.',
      codigo: '<!DOCTYPE html>\n<html lang="pt-BR">\n  <head> … </head>\n  <body> … </body>\n</html>',
      demo: { html: docDiagrama('doctype'), css: DOC_CSS },
      nota: 'Não é uma tag de verdade — é uma <strong>declaração</strong>. Por isso não tem fechamento.'
    },
    {
      nome: '<html>',
      categoria: 'estrutura',
      termos: 'raiz elemento principal lang idioma',
      descricao: 'O elemento raiz: tudo na página mora dentro dele. O atributo <code>lang="pt-BR"</code> informa o idioma do conteúdo.',
      codigo: '<html lang="pt-BR">\n  <head> … </head>\n  <body> … </body>\n</html>',
      demo: { html: docDiagrama('html'), css: DOC_CSS },
      nota: 'O <code>lang</code> ajuda leitores de tela a pronunciar o texto certo e o tradutor do navegador a funcionar melhor.'
    },
    {
      nome: '<head>',
      categoria: 'estrutura',
      termos: 'cabeca metadados bastidores',
      descricao: 'Os bastidores da página: título, codificação, CSS e outras configurações. Nada daqui aparece na tela.',
      codigo: '<head>\n  <meta charset="UTF-8">\n  <title>Minha página</title>\n  <link rel="stylesheet" href="estilo.css">\n</head>',
      demo: { html: docDiagrama('head'), css: DOC_CSS }
    },
    {
      nome: '<body>',
      categoria: 'estrutura',
      termos: 'corpo conteudo visivel',
      descricao: 'O corpo da página: tudo o que o usuário vê e toca fica aqui dentro — textos, imagens, botões, vídeos…',
      codigo: '<body>\n  <h1>Olá, mundo!</h1>\n  <p>Meu primeiro site 🎉</p>\n</body>',
      demo: { html: docDiagrama('body'), css: DOC_CSS }
    },

    /* ---------------------------------------------------------------
       METADADOS (<head>)
       --------------------------------------------------------------- */
    {
      nome: '<title>',
      categoria: 'metadados',
      termos: 'titulo aba navegador seo',
      descricao: 'O título da página — aparece na aba do navegador, nos favoritos e nos resultados do Google.',
      codigo: '<head>\n  <title>Minha primeira página ✨</title>\n</head>',
      demo: {
        html: `<div class="navegador">
          <div class="abas">
            <div class="aba ativa"><span class="favicon"></span>Minha primeira página ✨</div>
            <div class="aba">Outra aba</div>
          </div>
          <div class="barra-url">🔒 minha-pagina.com</div>
          <div class="janela-corpo">O conteúdo do <b>&lt;title&gt;</b> aparece ali em cima, na aba ↑</div>
        </div>`,
        css: NAVEGADOR_CSS
      }
    },
    {
      nome: '<meta>',
      categoria: 'metadados',
      termos: 'charset viewport description utf-8 responsivo',
      descricao: 'Informações sobre a página. As três mais importantes: <code>charset</code> (acentos funcionarem), <code>viewport</code> (celular) e <code>description</code> (Google).',
      codigo: '<meta charset="UTF-8">\n<meta name="viewport"\n      content="width=device-width, initial-scale=1">\n<meta name="description"\n      content="Aprenda HTML brincando!">',
      demo: {
        html: `<div style="display:grid;gap:10px">
          <div class="cartaozinho"><b>🔤 charset="UTF-8"</b><br><span class="suave">Sem ela: "Ol&aacute;, voc&ecirc;!" vira "OlÃ¡, vocÃª!" 😱</span></div>
          <div class="cartaozinho"><b>📱 viewport</b><br><span class="suave">Faz a página se ajustar à tela do celular em vez de aparecer minúscula.</span></div>
          <div class="cartaozinho"><b>🔎 description</b><br><span class="suave">O textinho que aparece embaixo do link no Google.</span></div>
        </div>`,
        css: ''
      }
    },
    {
      nome: '<link>',
      categoria: 'metadados',
      termos: 'stylesheet css externo favicon conectar arquivo',
      descricao: 'Conecta a página a arquivos externos — o uso mais famoso é puxar uma folha de estilos CSS. Também define o favicon (ícone da aba).',
      codigo: '<link rel="stylesheet" href="estilo.css">\n<link rel="icon" href="favicon.png">',
      demo: {
        html: `<div class="ligacao">
          <div class="arq arq-html">📄 index.html</div>
          <div class="fio"><span class="pulso"></span></div>
          <div class="arq arq-css">🎨 estilo.css</div>
        </div>
        <span class="nota">O HTML “chama” o CSS e ganha as cores e estilos dele.</span>`,
        css: `.ligacao{display:flex;align-items:center;gap:8px}
          .arq{border:1.5px solid var(--lab-borda-forte);border-radius:10px;padding:12px 14px;background:var(--lab-superficie);font-weight:600;font-size:14px}
          .arq-css{border-color:var(--lab-ciano)}
          .fio{position:relative;flex:1;height:3px;background:var(--lab-borda-forte);border-radius:3px;min-width:60px;overflow:hidden}
          .pulso{position:absolute;top:-2.5px;left:0;width:16px;height:8px;border-radius:6px;background:var(--lab-ciano);animation:vai 1.6s ease-in-out infinite}
          @keyframes vai{0%{left:-16px}100%{left:100%}}`
      },
      nota: 'Não confunda: <code>&lt;link&gt;</code> conecta arquivos; quem cria links clicáveis é a tag <code>&lt;a&gt;</code>.'
    },
    {
      nome: '<style>',
      categoria: 'metadados',
      termos: 'css interno estilo na pagina',
      descricao: 'Permite escrever CSS direto dentro do HTML. O estilo vale para a página inteira.',
      codigo: '<style>\n  .destaque {\n    color: white;\n    background: #4F46E5;\n    padding: 8px 14px;\n    border-radius: 10px;\n  }\n</style>\n\n<p class="destaque">Fui estilizado!</p>',
      demo: {
        html: `<style>.destaque{color:#fff;background:var(--lab-indigo);padding:8px 14px;border-radius:10px;display:inline-block}</style>
          <p class="destaque">Fui estilizado!</p>
          <p class="suave">↑ este parágrafo recebeu o CSS escrito no &lt;style&gt;</p>`,
        css: ''
      },
      nota: 'Para sites de verdade, prefira um arquivo <code>.css</code> separado com <code>&lt;link&gt;</code> — fica mais organizado.'
    },
    {
      nome: '<base>',
      categoria: 'metadados',
      termos: 'url base endereco relativo',
      descricao: 'Define o endereço-base da página: todos os links relativos passam a ser calculados a partir dele. Só pode existir um por página.',
      codigo: '<head>\n  <base href="https://meusite.com/fotos/">\n</head>\n\n<!-- este src agora aponta para\n     https://meusite.com/fotos/gato.png -->\n<img src="gato.png">',
      demo: {
        html: `<div class="cartaozinho" style="font-family:Consolas,monospace;font-size:13px">
          <div class="suave">&lt;base href="…/fotos/"&gt; +</div>
          <div>src="<b>gato.png</b>"</div>
          <div style="margin:6px 0" aria-hidden="true">⬇️</div>
          <div class="suave">…/fotos/<b style="color:var(--lab-indigo)">gato.png</b></div>
        </div>`,
        css: ''
      }
    },

    /* ---------------------------------------------------------------
       SECCIONAMENTO E SEMÂNTICA
       --------------------------------------------------------------- */
    {
      nome: '<header>',
      categoria: 'semantica',
      termos: 'cabecalho topo logotipo',
      descricao: 'O topo de uma página (ou de uma seção): normalmente carrega o logotipo, o título e o menu.',
      codigo: '<header>\n  <h1>Meu Blog 🚀</h1>\n  <nav> … </nav>\n</header>',
      demo: { html: esqueleto('header'), css: ESQUELETO_CSS }
    },
    {
      nome: '<nav>',
      categoria: 'semantica',
      termos: 'navegacao menu links',
      descricao: 'Agrupa os links principais de navegação — o menu do site.',
      codigo: '<nav>\n  <a href="index.html">Início</a>\n  <a href="sobre.html">Sobre</a>\n  <a href="contato.html">Contato</a>\n</nav>',
      demo: { html: esqueleto('nav'), css: ESQUELETO_CSS }
    },
    {
      nome: '<main>',
      categoria: 'semantica',
      termos: 'principal conteudo central',
      descricao: 'O conteúdo principal da página — aquilo que ela realmente é. Só pode haver um <code>&lt;main&gt;</code> por página.',
      codigo: '<main>\n  <h1>Receita de brigadeiro</h1>\n  <p>Você vai precisar de…</p>\n</main>',
      demo: { html: esqueleto('main'), css: ESQUELETO_CSS }
    },
    {
      nome: '<section>',
      categoria: 'semantica',
      termos: 'secao capitulo agrupamento tematico',
      descricao: 'Uma seção temática da página, como um capítulo de livro. Quase sempre merece um título próprio.',
      codigo: '<section>\n  <h2>Ingredientes</h2>\n  <p>Leite condensado, chocolate…</p>\n</section>',
      demo: { html: esqueleto('section'), css: ESQUELETO_CSS }
    },
    {
      nome: '<article>',
      categoria: 'semantica',
      termos: 'artigo post noticia independente',
      descricao: 'Um conteúdo completo e independente: um post de blog, uma notícia, um comentário. Se faz sentido sozinho fora do site, é um <code>&lt;article&gt;</code>.',
      codigo: '<article>\n  <h2>Como fiz meu primeiro site</h2>\n  <p>Tudo começou quando…</p>\n</article>',
      demo: { html: esqueleto('article'), css: ESQUELETO_CSS }
    },
    {
      nome: '<aside>',
      categoria: 'semantica',
      termos: 'lateral barra extra relacionado',
      descricao: 'Conteúdo relacionado, mas secundário: uma barra lateral, uma curiosidade, links extras.',
      codigo: '<aside>\n  <h3>Você sabia?</h3>\n  <p>O primeiro site do mundo\n     ainda está no ar!</p>\n</aside>',
      demo: { html: esqueleto('aside'), css: ESQUELETO_CSS }
    },
    {
      nome: '<footer>',
      categoria: 'semantica',
      termos: 'rodape creditos copyright',
      descricao: 'O rodapé: créditos, contato, redes sociais e informações finais da página ou de uma seção.',
      codigo: '<footer>\n  <p>Feito com ❤ por mim — 2026</p>\n</footer>',
      demo: { html: esqueleto('footer'), css: ESQUELETO_CSS }
    },
    {
      nome: '<h1> a <h6>',
      categoria: 'semantica',
      termos: 'titulo cabecalho heading h1 h2 h3 h4 h5 h6 hierarquia',
      descricao: 'Os seis níveis de título. <code>&lt;h1&gt;</code> é o mais importante (um por página) e <code>&lt;h6&gt;</code> o menor. Eles criam a “hierarquia” do conteúdo.',
      codigo: '<h1>Título principal</h1>\n<h2>Capítulo</h2>\n<h3>Assunto</h3>\n<h4>Detalhe</h4>\n<h5>Miudinho</h5>\n<h6>Menor de todos</h6>',
      demo: {
        html: `<h1 style="margin:0 0 4px">Título principal</h1>
          <h2 style="margin:0 0 4px">Capítulo</h2>
          <h3 style="margin:0 0 4px">Assunto</h3>
          <h4 style="margin:0 0 4px">Detalhe</h4>
          <h5 style="margin:0 0 4px">Miudinho</h5>
          <h6 style="margin:0">Menor de todos</h6>`,
        css: ''
      },
      nota: 'Escolha o nível pelo <strong>significado</strong>, não pelo tamanho — o tamanho você muda depois com CSS.'
    },
    {
      nome: '<hgroup>',
      categoria: 'semantica',
      termos: 'grupo titulo subtitulo',
      descricao: 'Agrupa um título com seu subtítulo ou slogan, mostrando que os dois formam uma coisa só.',
      codigo: '<hgroup>\n  <h1>Laboratório Visual</h1>\n  <p>Aprenda vendo e brincando</p>\n</hgroup>',
      demo: {
        html: `<hgroup style="border-left:4px solid var(--lab-indigo);padding-left:14px">
          <h2 style="margin:0">Laboratório Visual</h2>
          <p class="suave" style="margin:2px 0 0">Aprenda vendo e brincando</p>
        </hgroup>`,
        css: ''
      }
    },
    {
      nome: '<address>',
      categoria: 'semantica',
      termos: 'endereco contato autor email',
      descricao: 'Informações de contato do autor da página ou do artigo: e-mail, telefone, endereço.',
      codigo: '<address>\n  Feito por <a href="mailto:eu@site.com">Ana</a>\n  — São Paulo, Brasil\n</address>',
      demo: {
        html: `<address class="cartaozinho" style="font-style:italic">
          ✉️ Feito por <a href="#" style="color:var(--lab-indigo)">Ana</a> — São Paulo, Brasil
        </address>
        <span class="nota">Os navegadores mostram o &lt;address&gt; em itálico por padrão.</span>`,
        css: ''
      }
    },

    /* ---------------------------------------------------------------
       AGRUPAMENTO DE CONTEÚDO
       --------------------------------------------------------------- */
    {
      nome: '<p>',
      categoria: 'agrupamento',
      termos: 'paragrafo texto bloco',
      descricao: 'Um parágrafo de texto. O navegador coloca automaticamente um espaço antes e depois de cada um.',
      codigo: '<p>Primeiro parágrafo. Curto e direto.</p>\n<p>Segundo parágrafo — repare no\n   espaço automático entre eles.</p>',
      demo: {
        html: `<div class="caixa" style="padding:4px 14px">
          <p>Primeiro parágrafo. Curto e direto.</p>
          <p>Segundo parágrafo — repare no espaço automático entre eles.</p>
        </div>`,
        css: 'p{outline:1.5px dashed var(--lab-ciano);outline-offset:2px;border-radius:4px}'
      }
    },
    {
      nome: '<div>',
      categoria: 'agrupamento',
      termos: 'divisao container bloco generico caixa',
      descricao: 'Uma caixa genérica, sem significado próprio. Serve para agrupar coisas e estilizar com CSS quando nenhuma tag semântica se encaixa.',
      codigo: '<div class="cartao">\n  <h3>Um card</h3>\n  <p>Feito com uma div + CSS.</p>\n</div>',
      demo: {
        html: `<div class="cartaozinho" style="max-width:260px">
          <h3 style="margin:0 0 4px">Um card</h3>
          <p class="suave" style="margin:0">Feito com uma div + CSS.</p>
        </div>
        <span class="nota">Sem CSS, uma &lt;div&gt; é invisível — só uma caixa que ocupa a linha inteira.</span>`,
        css: ''
      },
      nota: 'Antes de usar <code>&lt;div&gt;</code>, pergunte: existe uma tag com significado melhor (<code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;nav&gt;</code>…)?'
    },
    {
      nome: '<hr>',
      categoria: 'agrupamento',
      termos: 'linha horizontal separador divisor quebra tematica',
      descricao: 'Uma quebra de assunto — aparece como linha horizontal. Boa para separar cenas de uma história ou blocos diferentes.',
      codigo: '<p>Fim de um assunto.</p>\n<hr>\n<p>Começo de outro.</p>',
      demo: {
        html: `<p style="margin:4px 0">Fim de um assunto.</p><hr><p style="margin:4px 0">Começo de outro.</p>`,
        css: 'hr{border:none;border-top:2px solid var(--lab-borda-forte);margin:12px 0}'
      }
    },
    {
      nome: '<blockquote>',
      categoria: 'agrupamento',
      termos: 'citacao bloco quote frase',
      descricao: 'Uma citação longa, em bloco. O atributo <code>cite</code> pode guardar a fonte. O navegador recua o texto por padrão.',
      codigo: '<blockquote cite="https://exemplo.com">\n  <p>A imaginação é mais importante\n     que o conhecimento.</p>\n</blockquote>',
      demo: {
        html: `<blockquote>
          <p style="margin:0">“A imaginação é mais importante que o conhecimento.”</p>
        </blockquote>`,
        css: `blockquote{margin:6px 0;padding:12px 16px;border-left:4px solid var(--lab-indigo);background:var(--lab-superficie-2);border-radius:0 10px 10px 0;font-style:italic}`
      }
    },
    {
      nome: '<pre>',
      categoria: 'agrupamento',
      termos: 'preformatado espacos codigo monoespacada',
      descricao: 'Texto pré-formatado: os espaços e quebras de linha são respeitados exatamente como você digitou, em fonte monoespaçada.',
      codigo: '<pre>\n   /\\_/\\\n  ( o.o )   arte ASCII\n   > ^ <    só funciona no pre!\n</pre>',
      demo: {
        html: `<pre class="caixa" style="font-family:Consolas,monospace;font-size:14px;line-height:1.4">   /\\_/\\
  ( o.o )   arte ASCII
   > ^ <    só funciona no pre!</pre>`,
        css: ''
      }
    },
    {
      nome: '<figure> e <figcaption>',
      categoria: 'agrupamento',
      termos: 'figura legenda imagem ilustracao caption',
      descricao: 'Agrupa uma imagem (ou gráfico, ou código) com a sua legenda. A legenda vai no <code>&lt;figcaption&gt;</code>.',
      codigo: '<figure>\n  <img src="paisagem.png" alt="Montanhas ao pôr do sol">\n  <figcaption>Figura 1 — Montanhas ao pôr do sol.</figcaption>\n</figure>',
      demo: {
        html: `<figure style="margin:0;max-width:280px">
          <img src="${FOTO}" alt="Paisagem ilustrada com montanhas" style="border-radius:10px;display:block">
          <figcaption class="suave" style="font-size:13px;margin-top:6px;text-align:center">Figura 1 — Montanhas ao pôr do sol.</figcaption>
        </figure>`,
        css: ''
      }
    },

    /* ---------------------------------------------------------------
       TEXTO EM LINHA
       --------------------------------------------------------------- */
    {
      nome: '<span>',
      categoria: 'texto',
      termos: 'pedaco trecho inline generico',
      descricao: 'O “primo” inline da <code>&lt;div&gt;</code>: marca um pedacinho de texto sem significado especial, geralmente para pintar com CSS.',
      codigo: '<p>Meu time joga de\n  <span class="azul">azul</span> e\n  <span class="amarelo">amarelo</span>.\n</p>',
      demo: {
        html: `<p style="margin:0">Meu time joga de <span style="color:#fff;background:var(--lab-indigo);padding:1px 8px;border-radius:6px">azul</span> e <span style="color:#7c5200;background:#FDE68A;padding:1px 8px;border-radius:6px">amarelo</span>.</p>`,
        css: ''
      }
    },
    {
      nome: '<strong>',
      categoria: 'texto',
      termos: 'negrito importancia forte enfase',
      descricao: 'Marca algo <strong>realmente importante</strong>. Fica em negrito, e leitores de tela dão ênfase na voz.',
      codigo: '<p>Cuidado: <strong>não compartilhe\n   sua senha</strong> com ninguém.</p>',
      demo: { html: '<p style="margin:0">Cuidado: <strong>não compartilhe sua senha</strong> com ninguém.</p>', css: '' }
    },
    {
      nome: '<b>',
      categoria: 'texto',
      termos: 'negrito bold destaque visual',
      descricao: 'Negrito <em>apenas visual</em>, sem indicar importância — como nomes de produtos numa lista. Se for importante de verdade, use <code>&lt;strong&gt;</code>.',
      codigo: '<p>Ingredientes: <b>leite</b>,\n   <b>chocolate</b> e <b>manteiga</b>.</p>',
      demo: { html: '<p style="margin:0">Ingredientes: <b>leite</b>, <b>chocolate</b> e <b>manteiga</b>.</p>', css: '' }
    },
    {
      nome: '<em>',
      categoria: 'texto',
      termos: 'italico enfase entonacao',
      descricao: 'Ênfase de leitura — muda o sentido da frase, como quando você fala <em>puxando</em> uma palavra. Fica em itálico.',
      codigo: '<p>Eu <em>adoro</em> programar.</p>\n<p>Eu adoro <em>programar</em>.</p>',
      demo: {
        html: `<p style="margin:0 0 6px">Eu <em>adoro</em> programar. <span class="suave">(ênfase no sentimento)</span></p>
        <p style="margin:0">Eu adoro <em>programar</em>. <span class="suave">(ênfase na atividade)</span></p>`,
        css: ''
      }
    },
    {
      nome: '<i>',
      categoria: 'texto',
      termos: 'italico termo tecnico estrangeiro pensamento',
      descricao: 'Itálico “neutro”: termos estrangeiros, nomes científicos, pensamentos. Sem a carga de ênfase do <code>&lt;em&gt;</code>.',
      codigo: '<p>O <i>Tyrannosaurus rex</i> viveu\n   há 68 milhões de anos.</p>',
      demo: { html: '<p style="margin:0">O <i>Tyrannosaurus rex</i> viveu há 68 milhões de anos.</p>', css: '' }
    },
    {
      nome: '<mark>',
      categoria: 'texto',
      termos: 'marca texto destacado amarelo highlight',
      descricao: 'Texto marcado, como se passasse um marca-texto amarelo. Ótimo para destacar resultados de busca.',
      codigo: '<p>Você buscou por “gato”:\n   O <mark>gato</mark> subiu no telhado.</p>',
      demo: {
        html: '<p style="margin:0">Você buscou por “gato”: O <mark>gato</mark> subiu no telhado e o <mark>gato</mark> desceu.</p>',
        css: 'mark{background:#FDE68A;color:#78350F;padding:1px 4px;border-radius:4px;animation:marcar 2.5s ease-in-out infinite}@keyframes marcar{0%,100%{background:#FDE68A}50%{background:#FBBF24}}'
      }
    },
    {
      nome: '<small>',
      categoria: 'texto',
      termos: 'pequeno letra miuda observacao',
      descricao: 'As “letras miúdas”: observações, avisos legais, detalhes secundários. O texto fica menor.',
      codigo: '<p>Promoção de pizza! 🍕\n  <small>*válida apenas às terças.</small>\n</p>',
      demo: { html: '<p style="margin:0">Promoção de pizza! 🍕<br><small class="suave">*válida apenas às terças-feiras, exceto feriados.</small></p>', css: '' }
    },
    {
      nome: '<u>',
      categoria: 'texto',
      termos: 'sublinhado anotacao erro ortografia',
      descricao: 'Sublinhado sem significado de link — como a marcação ondulada de erro de ortografia. Cuidado para não parecer um link!',
      codigo: '<p>Ele escreveu <u>excessão</u>\n   em vez de exceção.</p>',
      demo: {
        html: '<p style="margin:0">Ele escreveu <u>excessão</u> em vez de exceção.</p>',
        css: 'u{text-decoration:underline wavy #EF4444 2px;text-underline-offset:3px}'
      }
    },
    {
      nome: '<s>',
      categoria: 'texto',
      termos: 'riscado tachado preco antigo desatualizado',
      descricao: 'Texto riscado: algo que não vale mais, como um preço antigo numa promoção.',
      codigo: '<p>De <s>R$ 99,90</s>\n   por apenas R$ 49,90!</p>',
      demo: { html: '<p style="margin:0;font-size:17px">De <s class="suave">R$ 99,90</s> por apenas <b style="color:var(--lab-verde)">R$ 49,90</b>!</p>', css: '' }
    },
    {
      nome: '<del> e <ins>',
      categoria: 'texto',
      termos: 'removido inserido edicao correcao revisao',
      descricao: 'Mostram uma edição no documento: <code>&lt;del&gt;</code> é o que foi removido, <code>&lt;ins&gt;</code> é o que entrou no lugar.',
      codigo: '<p>O jogo é <del>sexta</del>\n   <ins>sábado</ins> às 19h.</p>',
      demo: {
        html: '<p style="margin:0">O jogo é <del>sexta</del> <ins>sábado</ins> às 19h.</p>',
        css: 'del{color:#EF4444;background:rgb(239 68 68/.12);border-radius:4px;padding:0 3px}ins{color:var(--lab-verde);background:rgb(34 197 94/.14);border-radius:4px;padding:0 3px;text-decoration-style:solid}'
      }
    },
    {
      nome: '<sub> e <sup>',
      categoria: 'texto',
      termos: 'subscrito sobrescrito expoente formula quimica matematica',
      descricao: 'Texto abaixo (<code>sub</code>) ou acima (<code>sup</code>) da linha: fórmulas químicas, expoentes e notas de rodapé.',
      codigo: '<p>Água é H<sub>2</sub>O.</p>\n<p>E = mc<sup>2</sup></p>',
      demo: { html: '<p style="margin:0 0 6px;font-size:17px">Água é H<sub>2</sub>O 💧</p><p style="margin:0;font-size:17px">E = mc<sup>2</sup> ⚡</p>', css: '' }
    },
    {
      nome: '<code>',
      categoria: 'texto',
      termos: 'codigo fonte monoespacada programacao',
      descricao: 'Um trecho de código no meio do texto, em fonte monoespaçada. Para blocos inteiros, combine com <code>&lt;pre&gt;</code>.',
      codigo: '<p>Use <code>console.log()</code>\n   para depurar seu JavaScript.</p>',
      demo: {
        html: '<p style="margin:0">Use <code>console.log()</code> para depurar seu JavaScript.</p>',
        css: 'code{font-family:Consolas,monospace;background:var(--lab-superficie-2);border:1px solid var(--lab-borda);padding:2px 7px;border-radius:6px;font-size:.9em;color:var(--lab-indigo)}'
      }
    },
    {
      nome: '<kbd>',
      categoria: 'texto',
      termos: 'teclado tecla atalho keyboard',
      descricao: 'Representa teclas do teclado. Com um CSS caprichado, vira aquelas “teclinhas” bonitas de tutorial.',
      codigo: '<p>Para salvar, aperte\n   <kbd>Ctrl</kbd> + <kbd>S</kbd>.</p>',
      demo: {
        html: '<p style="margin:0">Para salvar, aperte <kbd>Ctrl</kbd> + <kbd>S</kbd>. Para copiar, <kbd>Ctrl</kbd> + <kbd>C</kbd>.</p>',
        css: 'kbd{font-family:Consolas,monospace;font-size:.85em;background:var(--lab-superficie);border:1px solid var(--lab-borda-forte);border-bottom-width:3px;border-radius:7px;padding:2px 8px;box-shadow:0 1px 2px rgb(15 23 42/.12)}'
      }
    },
    {
      nome: '<samp>',
      categoria: 'texto',
      termos: 'saida programa resultado terminal sample',
      descricao: 'A saída de um programa ou computador — o que apareceu na tela, não o que você digitou.',
      codigo: '<p>O programa respondeu:\n   <samp>Erro 404: não encontrado</samp>\n</p>',
      demo: {
        html: '<p style="margin:0">O programa respondeu: <samp>Erro 404: não encontrado</samp></p>',
        css: 'samp{font-family:Consolas,monospace;background:#1E293B;color:#F87171;padding:3px 9px;border-radius:6px;font-size:.88em}'
      }
    },
    {
      nome: '<var>',
      categoria: 'texto',
      termos: 'variavel matematica formula',
      descricao: 'Uma variável de matemática ou programação. Aparece em itálico.',
      codigo: '<p>Na equação, <var>x</var> é a idade\n   e <var>y</var> é a altura.</p>',
      demo: { html: '<p style="margin:0">Na equação, <var>x</var> é a idade e <var>y</var> é a altura.</p>', css: 'var{font-style:italic;color:var(--lab-indigo);font-weight:600;font-family:Georgia,serif}' }
    },
    {
      nome: '<abbr>',
      categoria: 'texto',
      termos: 'abreviacao sigla title tooltip',
      descricao: 'Uma sigla ou abreviação. Com o atributo <code>title</code>, o significado aparece ao passar o mouse.',
      codigo: '<p>Aprenda <abbr title="HyperText\n   Markup Language">HTML</abbr> hoje!</p>',
      demo: {
        html: `<p style="margin:0">Aprenda <abbr title="HyperText Markup Language">HTML</abbr> e <abbr title="Cascading Style Sheets">CSS</abbr> hoje!</p>
        <span class="nota">🖱️ Passe o mouse sobre as siglas e espere um instante.</span>`,
        css: 'abbr{text-decoration:underline dotted var(--lab-indigo) 2px;text-underline-offset:3px;cursor:help}'
      }
    },
    {
      nome: '<cite>',
      categoria: 'texto',
      termos: 'obra livro filme referencia titulo',
      descricao: 'O título de uma obra: livro, filme, música, jogo. Fica em itálico por padrão.',
      codigo: '<p>Meu livro favorito é\n   <cite>O Pequeno Príncipe</cite>.</p>',
      demo: { html: '<p style="margin:0">Meu livro favorito é <cite>O Pequeno Príncipe</cite> 📖.</p>', css: '' }
    },
    {
      nome: '<q>',
      categoria: 'texto',
      termos: 'citacao curta aspas quote idioma',
      descricao: 'Citação curta, dentro da frase. O navegador coloca as aspas sozinho — e elas mudam conforme o idioma! Troque o <code>lang</code> abaixo e veja.',
      codigo: '<p lang="{{lang}}">\n  Ela disse: <q>a prática leva\n  à perfeição</q>.\n</p>',
      demo: {
        html: '<p class="frase" lang="pt-BR" style="margin:0;font-size:17px">Ela disse: <q>a prática leva à perfeição</q>.</p><span class="nota">As aspas acima são automáticas — repare como mudam com o idioma.</span>',
        css: 'q{color:var(--lab-indigo)}',
        alvo: '.frase'
      },
      controles: [
        { tipo: 'select', attr: 'lang', rotulo: 'lang (idioma)', ph: 'lang', valores: ['pt-BR', 'en', 'fr', 'de', 'ja'], inicial: 'pt-BR' }
      ]
    },
    {
      nome: '<dfn>',
      categoria: 'texto',
      termos: 'definicao termo conceito',
      descricao: 'Marca o termo que está sendo definido naquela frase — o “protagonista” da definição.',
      codigo: '<p><dfn>Pixel</dfn> é o menor\n   pontinho de uma tela.</p>',
      demo: { html: '<p style="margin:0"><dfn style="font-style:italic;color:var(--lab-indigo);font-weight:700">Pixel</dfn> é o menor pontinho de uma tela.</p>', css: '' }
    },
    {
      nome: '<time>',
      categoria: 'texto',
      termos: 'data hora datetime calendario',
      descricao: 'Uma data ou hora. O atributo <code>datetime</code> guarda o valor em formato de máquina, para buscadores e calendários entenderem.',
      codigo: '<p>O show é\n  <time datetime="2026-12-25T20:00">\n    dia 25/12 às 20h\n  </time>.\n</p>',
      demo: {
        html: '<p style="margin:0">🗓️ O show é <time datetime="2026-12-25T20:00" style="font-weight:700;color:var(--lab-indigo)">dia 25/12 às 20h</time>.</p><span class="nota">Você lê “dia 25/12 às 20h”; a máquina lê “2026-12-25T20:00”.</span>',
        css: ''
      }
    },
    {
      nome: '<data>',
      categoria: 'texto',
      termos: 'valor maquina codigo produto',
      descricao: 'Liga um texto legível a um valor de máquina no atributo <code>value</code> — como o código interno de um produto.',
      codigo: '<p>Item:\n  <data value="8471">Skate Elétrico</data>\n</p>',
      demo: { html: '<p style="margin:0">Item: <data value="8471" style="font-weight:700">Skate Elétrico</data> <span class="suave">(código interno: 8471)</span></p>', css: '' }
    },
    {
      nome: '<br>',
      categoria: 'texto',
      termos: 'quebra linha nova pular',
      descricao: 'Quebra de linha forçada. Use para poemas e endereços — para espaçar parágrafos, prefira CSS.',
      codigo: '<p>Rosas são vermelhas,<br>\n   violetas são azuis,<br>\n   HTML é incrível!</p>',
      demo: { html: '<p style="margin:0">🌹 Rosas são vermelhas,<br>violetas são azuis,<br>HTML é incrível!</p>', css: '' }
    },
    {
      nome: '<wbr>',
      categoria: 'texto',
      termos: 'quebra oportunidade palavra longa word break',
      descricao: 'Marca onde uma palavra comprida <em>pode</em> quebrar, se faltar espaço. Aperte o container abaixo e veja a quebra acontecer nos pontos certos.',
      codigo: '<p>\n  super<wbr>cali<wbr>fragilistic<wbr>\n  expiali<wbr>docious\n</p>',
      demo: {
        html: '<div class="janela caixa" style="width:280px;max-width:100%"><p style="margin:0;font-weight:600">super<wbr>cali<wbr>fragilistic<wbr>expiali<wbr>docious</p></div>',
        css: '',
        alvo: '.janela'
      },
      controles: [
        { tipo: 'range', prop: 'width', rotulo: 'largura da caixa', ph: 'largura', min: 90, max: 300, inicial: 280, unidade: 'px' }
      ]
    },
    {
      nome: '<bdo>',
      categoria: 'texto',
      termos: 'direcao texto rtl ltr bidirecional',
      descricao: 'Força a direção do texto: <code>ltr</code> (esquerda→direita) ou <code>rtl</code> (direita→esquerda, como árabe e hebraico).',
      codigo: '<bdo dir="{{dir}}">\n  Este texto tem direção!\n</bdo>',
      demo: {
        html: '<p style="margin:0;font-size:17px"><bdo class="alvo-bdo" dir="rtl">Este texto tem direção!</bdo></p>',
        css: '',
        alvo: '.alvo-bdo'
      },
      controles: [
        { tipo: 'select', attr: 'dir', rotulo: 'dir (direção)', ph: 'dir', valores: ['rtl', 'ltr'], inicial: 'rtl' }
      ]
    },
    {
      nome: '<bdi>',
      categoria: 'texto',
      termos: 'isolar direcao bidirecional nome usuario',
      descricao: 'Isola um texto cuja direção você não controla (como nomes de usuários em outros alfabetos), sem bagunçar o resto da frase.',
      codigo: '<p><bdi>מרים</bdi> marcou 12 pontos.</p>\n<p><bdi>Ana</bdi> marcou 15 pontos.</p>',
      demo: {
        html: '<ul style="margin:0;padding-left:20px"><li><bdi>מרים</bdi> — 12 pontos</li><li><bdi>Ana</bdi> — 15 pontos</li></ul><span class="nota">Sem o &lt;bdi&gt;, o texto em hebraico poderia embaralhar os números da frase.</span>',
        css: ''
      }
    },
    {
      nome: '<ruby>, <rt> e <rp>',
      categoria: 'texto',
      termos: 'ruby anotacao pronuncia japones furigana',
      descricao: 'Anotações de pronúncia acima de caracteres — muito usado em japonês (furigana). <code>&lt;rt&gt;</code> é a legenda, <code>&lt;rp&gt;</code> é o parêntese de reserva.',
      codigo: '<ruby>\n  漢 <rp>(</rp><rt>kan</rt><rp>)</rp>\n  字 <rp>(</rp><rt>ji</rt><rp>)</rp>\n</ruby>',
      demo: {
        html: '<p style="margin:0;font-size:30px"><ruby>漢<rp>(</rp><rt style="color:var(--lab-indigo)">kan</rt><rp>)</rp></ruby> <ruby>字<rp>(</rp><rt style="color:var(--lab-indigo)">ji</rt><rp>)</rp></ruby> <span class="suave" style="font-size:15px">= “kanji”</span></p>',
        css: ''
      }
    },

    /* ---------------------------------------------------------------
       LINKS E ÂNCORAS
       --------------------------------------------------------------- */
    {
      nome: '<a>',
      categoria: 'links',
      termos: 'link ancora href hiperlink clicavel target blank',
      descricao: 'O link — a tag mais importante da web! O atributo <code>href</code> diz o destino. Com <code>target="_blank"</code>, abre em nova aba.',
      codigo: '<a href="https://exemplo.com">\n  Visite meu site\n</a>\n\n<a href="jogo.zip" download>\n  Baixar o jogo\n</a>',
      demo: {
        html: `<p style="margin:0 0 8px"><a href="#" class="link-demo">Visite meu site</a> ← clique para testar!</p>
          <p class="resposta suave" style="margin:0;min-height:22px"></p>`,
        css: '.link-demo{color:var(--lab-indigo);font-weight:600;text-decoration:underline;text-underline-offset:3px}.link-demo:hover{color:var(--lab-ciano)}',
        js: function (raiz) {
          raiz.querySelector('.link-demo').addEventListener('click', function (e) {
            e.preventDefault();
            raiz.querySelector('.resposta').textContent = '🎉 Você clicou! Num site real, o navegador iria para o endereço do href.';
          });
        }
      },
      nota: 'Outros destinos úteis: <code>href="mailto:eu@site.com"</code> abre o e-mail e <code>href="tel:+5511999999999"</code> liga para o número.'
    },
    {
      nome: '<a href="#âncora">',
      categoria: 'links',
      termos: 'ancora interna id rolagem mesma pagina navegacao',
      descricao: 'Um link pode apontar para um <code>id</code> na mesma página: a rolagem pula direto para lá. É assim que menus “Ir para a seção” funcionam.',
      codigo: '<a href="#receita">Ver a receita ↓</a>\n\n<!-- muito conteúdo depois… -->\n\n<h2 id="receita">A receita 🍰</h2>',
      demo: {
        html: `<div class="rolavel caixa">
          <p style="margin:0 0 8px"><a href="#" class="link-ancora">Ver a receita ↓</a></p>
          <p class="suave">Introdução… blá blá blá…</p>
          <p class="suave">Mais texto… continue rolando…</p>
          <p class="suave">Quase lá…</p>
          <h4 class="alvo-ancora" style="margin:0">🍰 A receita</h4>
          <p class="suave" style="margin:4px 0 0">Misture tudo e asse por 40 min.</p>
        </div>`,
        css: '.rolavel{height:130px;overflow-y:auto;scroll-behavior:smooth}.link-ancora{color:var(--lab-indigo);font-weight:600}.alvo-ancora{scroll-margin-top:8px}',
        js: function (raiz) {
          raiz.querySelector('.link-ancora').addEventListener('click', function (e) {
            e.preventDefault();
            raiz.querySelector('.alvo-ancora').scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      }
    },

    /* ---------------------------------------------------------------
       LISTAS
       --------------------------------------------------------------- */
    {
      nome: '<ul>',
      categoria: 'listas',
      termos: 'lista nao ordenada marcadores bolinhas unordered',
      descricao: 'Lista <em>não ordenada</em>: itens com bolinhas, quando a ordem não importa.',
      codigo: '<ul>\n  <li>Pizza 🍕</li>\n  <li>Hambúrguer 🍔</li>\n  <li>Sorvete 🍦</li>\n</ul>',
      demo: { html: '<ul style="margin:0"><li>Pizza 🍕</li><li>Hambúrguer 🍔</li><li>Sorvete 🍦</li></ul>', css: 'li{margin:2px 0}' }
    },
    {
      nome: '<ol>',
      categoria: 'listas',
      termos: 'lista ordenada numerada passos ranking start reversed',
      descricao: 'Lista <em>ordenada</em>: itens numerados, quando a sequência importa. Experimente os atributos <code>type</code> e <code>start</code>.',
      codigo: '<ol type="{{type}}" start="{{start}}">\n  <li>Quebre os ovos</li>\n  <li>Misture a farinha</li>\n  <li>Leve ao forno</li>\n</ol>',
      demo: {
        html: '<ol class="alvo-ol" style="margin:0"><li>Quebre os ovos</li><li>Misture a farinha</li><li>Leve ao forno</li></ol>',
        css: 'li{margin:2px 0}',
        alvo: '.alvo-ol'
      },
      controles: [
        { tipo: 'select', attr: 'type', rotulo: 'type (numeração)', ph: 'type', valores: ['1', 'a', 'A', 'i', 'I'], inicial: '1' },
        { tipo: 'range', attr: 'start', rotulo: 'start (começa em)', ph: 'start', min: 1, max: 10, inicial: 1 }
      ]
    },
    {
      nome: '<li>',
      categoria: 'listas',
      termos: 'item lista list item',
      descricao: 'Um item de lista. Vive dentro de <code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code> ou <code>&lt;menu&gt;</code> — e pode conter qualquer coisa, até outras listas!',
      codigo: '<ul>\n  <li>Frutas\n    <ul>\n      <li>Maçã</li>\n      <li>Banana</li>\n    </ul>\n  </li>\n  <li>Legumes</li>\n</ul>',
      demo: { html: '<ul style="margin:0"><li>Frutas<ul><li>Maçã 🍎</li><li>Banana 🍌</li></ul></li><li>Legumes 🥕</li></ul>', css: 'li{margin:2px 0}' }
    },
    {
      nome: '<dl>, <dt> e <dd>',
      categoria: 'listas',
      termos: 'lista definicao termo descricao glossario',
      descricao: 'Lista de definições, como um dicionário: <code>&lt;dt&gt;</code> é o termo e <code>&lt;dd&gt;</code> é a explicação.',
      codigo: '<dl>\n  <dt>HTML</dt>\n  <dd>A estrutura da página.</dd>\n  <dt>CSS</dt>\n  <dd>O visual da página.</dd>\n</dl>',
      demo: {
        html: '<dl style="margin:0"><dt>HTML</dt><dd>A estrutura da página.</dd><dt>CSS</dt><dd>O visual da página.</dd></dl>',
        css: 'dt{font-weight:800;color:var(--lab-indigo)}dd{margin:0 0 8px 16px;color:var(--lab-texto-2)}'
      }
    },
    {
      nome: '<menu>',
      categoria: 'listas',
      termos: 'menu barra ferramentas botoes lista',
      descricao: 'Uma lista de ações/ferramentas — semanticamente é uma lista de botões, como uma barra de ferramentas.',
      codigo: '<menu>\n  <li><button>Copiar</button></li>\n  <li><button>Colar</button></li>\n  <li><button>Recortar</button></li>\n</menu>',
      demo: {
        html: '<menu style="display:flex;gap:8px;margin:0;padding:0;list-style:none"><li><button class="btn-demo">📋 Copiar</button></li><li><button class="btn-demo">📥 Colar</button></li><li><button class="btn-demo">✂️ Recortar</button></li></menu>',
        css: '.btn-demo{border:1px solid var(--lab-borda-forte);background:var(--lab-superficie);border-radius:9px;padding:7px 12px;cursor:pointer}.btn-demo:hover{border-color:var(--lab-indigo);color:var(--lab-indigo)}'
      }
    },

    /* ---------------------------------------------------------------
       TABELAS
       --------------------------------------------------------------- */
    {
      nome: '<table>',
      categoria: 'tabelas',
      termos: 'tabela dados linhas colunas planilha',
      descricao: 'Uma tabela de dados, como uma planilha. Dentro dela vivem as linhas (<code>&lt;tr&gt;</code>) e células (<code>&lt;td&gt;</code>).',
      codigo: '<table>\n  <tr>\n    <th>Jogo</th> <th>Nota</th>\n  </tr>\n  <tr>\n    <td>Minecraft</td> <td>9.5</td>\n  </tr>\n  <tr>\n    <td>Mario Kart</td> <td>9.0</td>\n  </tr>\n</table>',
      demo: {
        html: '<table><tr><th>Jogo</th><th>Nota</th></tr><tr><td>Minecraft</td><td>9.5</td></tr><tr><td>Mario Kart</td><td>9.0</td></tr></table>',
        css: 'table{border-collapse:collapse;width:100%;max-width:300px}th,td{border:1px solid var(--lab-borda-forte);padding:8px 12px;text-align:left}th{background:var(--lab-indigo);color:#fff}tr:nth-child(even) td{background:var(--lab-superficie-2)}'
      },
      nota: 'Tabela é para <strong>dados</strong>. Para montar o layout da página, use CSS (flexbox e grid).'
    },
    {
      nome: '<caption>',
      categoria: 'tabelas',
      termos: 'legenda titulo tabela',
      descricao: 'O título da tabela. Deve ser a primeira coisa dentro do <code>&lt;table&gt;</code> — e ajuda muito quem usa leitor de tela.',
      codigo: '<table>\n  <caption>Ranking do campeonato</caption>\n  <tr><th>Time</th><th>Pontos</th></tr>\n  <tr><td>Azuis</td><td>27</td></tr>\n</table>',
      demo: {
        html: '<table><caption>🏆 Ranking do campeonato</caption><tr><th>Time</th><th>Pontos</th></tr><tr><td>Azuis</td><td>27</td></tr><tr><td>Amarelos</td><td>24</td></tr></table>',
        css: 'table{border-collapse:collapse}caption{font-weight:800;padding:6px;color:var(--lab-indigo)}th,td{border:1px solid var(--lab-borda-forte);padding:7px 14px}th{background:var(--lab-superficie-2)}'
      }
    },
    {
      nome: '<thead>, <tbody> e <tfoot>',
      categoria: 'tabelas',
      termos: 'cabecalho corpo rodape tabela secoes',
      descricao: 'Dividem a tabela em três regiões: cabeçalho, corpo e rodapé. Cada região pode ganhar um estilo diferente.',
      codigo: '<table>\n  <thead>\n    <tr><th>Produto</th><th>R$</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Caderno</td><td>12</td></tr>\n    <tr><td>Caneta</td><td>3</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><td>Total</td><td>15</td></tr>\n  </tfoot>\n</table>',
      demo: {
        html: '<table><thead><tr><th>Produto</th><th>R$</th></tr></thead><tbody><tr><td>Caderno</td><td>12</td></tr><tr><td>Caneta</td><td>3</td></tr></tbody><tfoot><tr><td>Total</td><td>15</td></tr></tfoot></table>',
        css: 'table{border-collapse:collapse}th,td{border:1px solid var(--lab-borda-forte);padding:7px 14px}thead th{background:var(--lab-indigo);color:#fff}tfoot td{background:var(--lab-superficie-2);font-weight:800}'
      }
    },
    {
      nome: '<tr>',
      categoria: 'tabelas',
      termos: 'linha tabela table row',
      descricao: 'Uma linha da tabela (<em>table row</em>). Dentro dela ficam as células <code>&lt;td&gt;</code> ou <code>&lt;th&gt;</code>.',
      codigo: '<table>\n  <tr> ← uma linha\n    <td>célula 1</td>\n    <td>célula 2</td>\n  </tr>\n</table>',
      lang: 'html',
      demo: {
        html: '<table><tr class="linha-viva"><td>célula 1</td><td>célula 2</td><td>célula 3</td></tr><tr><td>outra</td><td>linha</td><td>abaixo</td></tr></table>',
        css: 'table{border-collapse:collapse}td{border:1px solid var(--lab-borda-forte);padding:8px 14px}.linha-viva td{animation:linha-brilha 2.2s ease-in-out infinite}@keyframes linha-brilha{0%,100%{background:transparent}50%{background:color-mix(in srgb,var(--lab-indigo) 16%,transparent)}}'
      }
    },
    {
      nome: '<th> e <td>',
      categoria: 'tabelas',
      termos: 'celula cabecalho dado header data',
      descricao: '<code>&lt;th&gt;</code> é a célula de cabeçalho (negrito, define a coluna/linha); <code>&lt;td&gt;</code> é a célula de dado comum.',
      codigo: '<tr>\n  <th>Nome</th>   ← cabeçalho\n  <th>Idade</th>\n</tr>\n<tr>\n  <td>Ana</td>    ← dado\n  <td>14</td>\n</tr>',
      demo: {
        html: '<table><tr><th>Nome</th><th>Idade</th></tr><tr><td>Ana</td><td>14</td></tr><tr><td>Bia</td><td>15</td></tr></table>',
        css: 'table{border-collapse:collapse}th,td{border:1px solid var(--lab-borda-forte);padding:8px 16px}th{background:var(--lab-ciano);color:#fff}'
      },
      nota: 'Use <code>scope="col"</code> ou <code>scope="row"</code> no <code>&lt;th&gt;</code> para leitores de tela saberem o que ele comanda.'
    },
    {
      nome: 'colspan e rowspan',
      categoria: 'tabelas',
      termos: 'mesclar celulas juntar span colunas linhas',
      descricao: 'Atributos que “mesclam” células: <code>colspan</code> espalha uma célula por várias colunas; <code>rowspan</code>, por várias linhas.',
      codigo: '<table>\n  <tr>\n    <th colspan="2">Cardápio de hoje</th>\n  </tr>\n  <tr>\n    <td rowspan="2">🍝 Massas</td>\n    <td>Lasanha</td>\n  </tr>\n  <tr>\n    <td>Espaguete</td>\n  </tr>\n</table>',
      demo: {
        html: '<table><tr><th colspan="2">Cardápio de hoje</th></tr><tr><td rowspan="2" class="mesclada">🍝 Massas</td><td>Lasanha</td></tr><tr><td>Espaguete</td></tr></table>',
        css: 'table{border-collapse:collapse}th,td{border:1px solid var(--lab-borda-forte);padding:8px 16px}th{background:var(--lab-indigo);color:#fff}.mesclada{background:color-mix(in srgb,var(--lab-ambar) 22%,transparent);font-weight:700}'
      }
    },
    {
      nome: '<colgroup> e <col>',
      categoria: 'tabelas',
      termos: 'coluna estilo grupo colunas',
      descricao: 'Permitem estilizar colunas inteiras de uma vez, sem repetir classe em cada célula.',
      codigo: '<table>\n  <colgroup>\n    <col>\n    <col style="background: #EEF2FF">\n  </colgroup>\n  <tr><th>Matéria</th><th>Nota</th></tr>\n  <tr><td>Matemática</td><td>8.5</td></tr>\n</table>',
      demo: {
        html: '<table><colgroup><col><col class="col-destacada"></colgroup><tr><th>Matéria</th><th>Nota</th></tr><tr><td>Matemática</td><td>8.5</td></tr><tr><td>História</td><td>9.0</td></tr></table>',
        css: 'table{border-collapse:collapse}th,td{border:1px solid var(--lab-borda-forte);padding:8px 16px}.col-destacada{background:color-mix(in srgb,var(--lab-indigo) 14%,transparent)}'
      }
    },

    /* ---------------------------------------------------------------
       FORMULÁRIOS
       --------------------------------------------------------------- */
    {
      nome: '<form>',
      categoria: 'formularios',
      termos: 'formulario enviar submit action method',
      descricao: 'O recipiente do formulário. Quando o usuário envia, os dados vão para o endereço do <code>action</code>. Teste o envio abaixo!',
      codigo: '<form action="/cadastrar" method="post">\n  <label for="nome">Seu nome:</label>\n  <input id="nome" name="nome" required>\n  <button type="submit">Enviar</button>\n</form>',
      demo: {
        html: `<form class="form-demo">
          <label for="f-nome" style="font-weight:600">Seu nome:</label>
          <div class="linha" style="margin-top:6px">
            <input id="f-nome" name="nome" required placeholder="Digite aqui…" class="campo-demo">
            <button type="submit" class="botao-demo">Enviar</button>
          </div>
          <p class="resposta" style="margin:10px 0 0;min-height:22px;font-weight:600;color:var(--lab-verde)"></p>
        </form>`,
        css: '.campo-demo{border:1.5px solid var(--lab-borda-forte);border-radius:9px;padding:8px 12px;background:var(--lab-superficie);color:var(--lab-texto)}.campo-demo:focus{outline:2px solid var(--lab-indigo);border-color:var(--lab-indigo)}.botao-demo{background:var(--lab-indigo);color:#fff;border:none;border-radius:9px;padding:8px 16px;font-weight:700;cursor:pointer}.botao-demo:hover{opacity:.9}',
        js: function (raiz) {
          raiz.querySelector('.form-demo').addEventListener('submit', function (e) {
            e.preventDefault();
            const nome = raiz.querySelector('#f-nome').value || 'alguém';
            raiz.querySelector('.resposta').textContent = '✅ Enviado! Olá, ' + nome + '!';
          });
        }
      },
      nota: 'Deixe o campo vazio e tente enviar: o <code>required</code> bloqueia sozinho, sem JavaScript!'
    },
    {
      nome: '<label>',
      categoria: 'formularios',
      termos: 'rotulo etiqueta campo for id acessibilidade',
      descricao: 'A etiqueta de um campo. Ligando o <code>for</code> ao <code>id</code> do campo, clicar no texto já foca/marca o campo — teste!',
      codigo: '<label for="aceito">\n  Aceito os termos\n</label>\n<input type="checkbox" id="aceito">',
      demo: {
        html: `<div class="linha"><input type="checkbox" id="d-aceito" style="width:20px;height:20px;accent-color:var(--lab-indigo)">
        <label for="d-aceito" style="cursor:pointer;font-weight:600">Aceito os termos ✍️ (clique neste texto!)</label></div>`,
        css: ''
      },
      nota: 'Todo campo precisa de um <code>&lt;label&gt;</code> — é essencial para leitores de tela.'
    },
    {
      nome: '<input>',
      categoria: 'formularios',
      termos: 'campo entrada type text password email number date color range checkbox radio file',
      descricao: 'O canivete suíço dos formulários: uma tag, mais de 20 tipos! Troque o <code>type</code> abaixo e veja o campo se transformar.',
      codigo: '<input type="{{type}}">',
      demo: {
        html: `<div class="linha"><input class="alvo-input campo-demo" type="text" placeholder="Experimente digitar…"></div>
        <p class="dica-tipo nota"></p>`,
        css: '.campo-demo{border:1.5px solid var(--lab-borda-forte);border-radius:9px;padding:8px 12px;background:var(--lab-superficie);color:var(--lab-texto);min-width:60px;max-width:100%}.campo-demo:focus{outline:2px solid var(--lab-indigo)}',
        alvo: '.alvo-input',
        js: function (raiz) {
          const dicas = {
            text: 'Texto livre de uma linha.', password: 'Esconde o que você digita: ••••',
            email: 'Valida se parece um e-mail ao enviar.', number: 'Só aceita números (use as setinhas).',
            search: 'Campo de busca, com botão ✕ para limpar.', tel: 'Telefone — no celular abre o teclado numérico.',
            url: 'Valida se parece um endereço web.', color: 'Abre um seletor de cores! 🎨',
            date: 'Abre um calendário 📅.', time: 'Escolhe um horário ⏰.',
            'datetime-local': 'Data e hora juntos.', month: 'Escolhe mês e ano.', week: 'Escolhe uma semana do ano.',
            range: 'Um controle deslizante.', checkbox: 'Caixinha de marcar ✔ (várias podem ser marcadas).',
            radio: 'Botão de opção (só um por grupo).', file: 'Escolhe um arquivo do computador 📁.',
            hidden: 'Invisível! Guarda dados que vão junto no envio.', submit: 'Botão que envia o formulário.',
            reset: 'Botão que limpa o formulário.', button: 'Botão genérico (para usar com JavaScript).',
            image: 'Botão de enviar com imagem.'
          };
          const campo = raiz.querySelector('.alvo-input');
          const dica = raiz.querySelector('.dica-tipo');
          const atualizar = function () {
            const t = campo.getAttribute('type') || 'text';
            dica.textContent = '💡 ' + (dicas[t] || '');
            if (t === 'submit') campo.value = 'Enviar';
            else if (t === 'reset') campo.value = 'Limpar';
            else if (t === 'button') campo.value = 'Clique';
            else if (t === 'image') campo.src = FOTO;
          };
          atualizar();
          new MutationObserver(atualizar).observe(campo, { attributes: true, attributeFilter: ['type'] });
        }
      },
      controles: [
        { tipo: 'select', attr: 'type', rotulo: 'type', ph: 'type',
          valores: ['text', 'password', 'email', 'number', 'search', 'tel', 'url', 'color', 'date', 'time', 'datetime-local', 'month', 'week', 'range', 'checkbox', 'radio', 'file', 'submit', 'reset', 'button', 'image', 'hidden'],
          inicial: 'text' }
      ]
    },
    {
      nome: 'Atributos de <input>',
      categoria: 'formularios',
      termos: 'placeholder required disabled readonly maxlength pattern validacao',
      descricao: 'Atributos que mudam o comportamento do campo: <code>placeholder</code> (dica), <code>required</code> (obrigatório), <code>disabled</code> (desligado) e <code>readonly</code> (só leitura). Ligue e desligue abaixo!',
      codigo: '<input\n  placeholder="Digite seu apelido"{{required}}{{disabled}}{{readonly}}\n>',
      demo: {
        html: `<form class="mini-form linha">
          <input class="alvo-attr campo-demo" placeholder="Digite seu apelido">
          <button type="submit" class="botao-demo">Testar envio</button>
        </form><p class="resposta nota"></p>`,
        css: '.campo-demo{border:1.5px solid var(--lab-borda-forte);border-radius:9px;padding:8px 12px;background:var(--lab-superficie);color:var(--lab-texto)}.campo-demo:disabled{opacity:.5;cursor:not-allowed}.campo-demo:read-only:not(:disabled){background:var(--lab-superficie-2)}.botao-demo{background:var(--lab-indigo);color:#fff;border:none;border-radius:9px;padding:8px 14px;font-weight:700;cursor:pointer}',
        alvo: '.alvo-attr',
        js: function (raiz) {
          raiz.querySelector('.mini-form').addEventListener('submit', function (e) {
            e.preventDefault();
            raiz.querySelector('.resposta').textContent = '✅ O formulário passou na validação e seria enviado!';
          });
        }
      },
      controles: [
        { tipo: 'check', attr: 'required', rotulo: 'required (obrigatório)', ph: 'required', inicial: false },
        { tipo: 'check', attr: 'disabled', rotulo: 'disabled (desligado)', ph: 'disabled', inicial: false },
        { tipo: 'check', attr: 'readonly', rotulo: 'readonly (só leitura)', ph: 'readonly', inicial: false }
      ]
    },
    {
      nome: '<textarea>',
      categoria: 'formularios',
      termos: 'area texto multilinha comentario mensagem rows',
      descricao: 'Campo de texto com várias linhas — para comentários, recados e biografias. <code>rows</code> sugere a altura inicial.',
      codigo: '<label for="msg">Sua mensagem:</label>\n<textarea id="msg" rows="{{rows}}"\n  placeholder="Escreva à vontade…"></textarea>',
      demo: {
        html: '<label for="d-msg" style="font-weight:600;display:block;margin-bottom:6px">Sua mensagem:</label><textarea id="d-msg" class="alvo-ta" rows="3" placeholder="Escreva à vontade… dá até para arrastar o cantinho ↘"></textarea>',
        css: 'textarea{width:100%;max-width:340px;border:1.5px solid var(--lab-borda-forte);border-radius:10px;padding:10px 12px;background:var(--lab-superficie);color:var(--lab-texto);font-family:inherit}textarea:focus{outline:2px solid var(--lab-indigo)}',
        alvo: '.alvo-ta'
      },
      controles: [
        { tipo: 'range', attr: 'rows', rotulo: 'rows (linhas)', ph: 'rows', min: 2, max: 8, inicial: 3 }
      ]
    },
    {
      nome: '<select>, <option> e <optgroup>',
      categoria: 'formularios',
      termos: 'selecao lista suspensa dropdown opcoes grupo',
      descricao: 'Lista suspensa de opções. <code>&lt;option&gt;</code> é cada escolha; <code>&lt;optgroup&gt;</code> agrupa opções com um rótulo.',
      codigo: '<label for="lanche">Escolha:</label>\n<select id="lanche">\n  <optgroup label="Salgados">\n    <option>Coxinha</option>\n    <option>Pastel</option>\n  </optgroup>\n  <optgroup label="Doces">\n    <option>Brigadeiro</option>\n  </optgroup>\n</select>',
      demo: {
        html: `<label for="d-lanche" style="font-weight:600">Escolha seu lanche:</label>
        <div class="linha" style="margin-top:6px"><select id="d-lanche" class="campo-demo">
          <optgroup label="Salgados"><option>Coxinha 🥟</option><option>Pastel 🥟</option></optgroup>
          <optgroup label="Doces"><option>Brigadeiro 🍫</option><option>Beijinho 🥥</option></optgroup>
        </select><span class="escolha suave"></span></div>`,
        css: '.campo-demo{border:1.5px solid var(--lab-borda-forte);border-radius:9px;padding:8px 12px;background:var(--lab-superficie);color:var(--lab-texto)}',
        js: function (raiz) {
          const sel = raiz.querySelector('#d-lanche');
          sel.addEventListener('change', function () {
            raiz.querySelector('.escolha').textContent = 'Boa escolha: ' + sel.value + '!';
          });
        }
      }
    },
    {
      nome: '<button>',
      categoria: 'formularios',
      termos: 'botao clique submit reset acao',
      descricao: 'Um botão de verdade. O <code>type</code> importa: <code>submit</code> envia o formulário, <code>reset</code> limpa, <code>button</code> não faz nada sozinho (é para o JavaScript usar).',
      codigo: '<button type="button">\n  Clique em mim! 🚀\n</button>',
      demo: {
        html: '<button type="button" class="botao-foguete">Clique em mim! 🚀</button><span class="contagem suave" style="margin-left:12px"></span>',
        css: '.botao-foguete{background:linear-gradient(135deg,var(--lab-indigo),var(--lab-ciano));color:#fff;border:none;border-radius:12px;padding:11px 20px;font-weight:800;font-size:15px;cursor:pointer;transition:transform .12s,box-shadow .12s}.botao-foguete:hover{transform:translateY(-2px);box-shadow:0 8px 16px -6px rgb(79 70 229/.6)}.botao-foguete:active{transform:scale(.95)}',
        js: function (raiz) {
          let n = 0;
          raiz.querySelector('.botao-foguete').addEventListener('click', function () {
            n++;
            raiz.querySelector('.contagem').textContent = n === 1 ? '1 clique!' : n + ' cliques!';
          });
        }
      }
    },
    {
      nome: '<fieldset> e <legend>',
      categoria: 'formularios',
      termos: 'grupo campos borda legenda conjunto radio',
      descricao: 'Agrupam campos relacionados numa “caixinha” com título. Perfeito para grupos de opções.',
      codigo: '<fieldset>\n  <legend>Tamanho da pizza</legend>\n  <label><input type="radio" name="tam"> P</label>\n  <label><input type="radio" name="tam"> M</label>\n  <label><input type="radio" name="tam"> G</label>\n</fieldset>',
      demo: {
        html: `<fieldset><legend>🍕 Tamanho da pizza</legend>
          <label><input type="radio" name="tam"> P</label>
          <label><input type="radio" name="tam" checked> M</label>
          <label><input type="radio" name="tam"> G</label>
        </fieldset>`,
        css: 'fieldset{border:1.5px solid var(--lab-borda-forte);border-radius:12px;padding:10px 14px;display:inline-flex;gap:14px}legend{font-weight:700;padding:0 8px}label{cursor:pointer;display:inline-flex;gap:5px;align-items:center}input{accent-color:var(--lab-indigo)}'
      }
    },
    {
      nome: '<datalist>',
      categoria: 'formularios',
      termos: 'sugestoes autocompletar lista opcoes input',
      descricao: 'Dá sugestões de preenchimento a um <code>&lt;input&gt;</code> — mas o usuário ainda pode digitar o que quiser. Clique no campo e comece a digitar!',
      codigo: '<input list="linguagens"\n       placeholder="Sua linguagem favorita?">\n<datalist id="linguagens">\n  <option value="HTML">\n  <option value="CSS">\n  <option value="JavaScript">\n  <option value="Python">\n</datalist>',
      demo: {
        html: `<input list="d-langs" class="campo-demo" placeholder="Sua linguagem favorita? (digite…)">
        <datalist id="d-langs"><option value="HTML"><option value="CSS"><option value="JavaScript"><option value="Python"></datalist>`,
        css: '.campo-demo{border:1.5px solid var(--lab-borda-forte);border-radius:9px;padding:8px 12px;background:var(--lab-superficie);color:var(--lab-texto);width:min(280px,100%)}.campo-demo:focus{outline:2px solid var(--lab-indigo)}'
      }
    },
    {
      nome: '<output>',
      categoria: 'formularios',
      termos: 'resultado calculo saida formulario',
      descricao: 'Mostra o resultado de um cálculo do formulário. Arraste o controle e veja a soma acontecer.',
      codigo: '<form oninput="soma.value =\n    Number(a.value) + Number(b.value)">\n  <input type="range" name="a" value="20">\n  + <input type="number" name="b" value="30">\n  = <output name="soma">50</output>\n</form>',
      demo: {
        html: `<div class="linha">
          <input type="range" class="d-a" min="0" max="100" value="20" style="accent-color:var(--lab-indigo)">
          <span class="mostra-a" style="font-weight:700;min-width:2ch">20</span> +
          <input type="number" class="d-b" value="30" min="0" max="100" style="width:70px" class="campo-demo">
          = <output class="d-soma" style="font-weight:800;font-size:19px;color:var(--lab-indigo)">50</output>
        </div>`,
        css: 'input[type=number]{border:1.5px solid var(--lab-borda-forte);border-radius:8px;padding:6px 8px;background:var(--lab-superficie);color:var(--lab-texto)}',
        js: function (raiz) {
          const a = raiz.querySelector('.d-a'), b = raiz.querySelector('.d-b');
          const calc = function () {
            raiz.querySelector('.mostra-a').textContent = a.value;
            raiz.querySelector('.d-soma').textContent = Number(a.value) + Number(b.value);
          };
          a.addEventListener('input', calc);
          b.addEventListener('input', calc);
        }
      }
    },
    {
      nome: '<progress>',
      categoria: 'formularios',
      termos: 'barra progresso carregando porcentagem',
      descricao: 'Barra de progresso: mostra quanto de uma tarefa já foi concluído, de 0 até <code>max</code>.',
      codigo: '<label for="dl">Baixando o jogo…</label>\n<progress id="dl" value="{{value}}" max="100">\n</progress>',
      demo: {
        html: '<label for="d-prog" style="font-weight:600;display:block;margin-bottom:6px">Baixando o jogo… 🎮</label><progress id="d-prog" class="alvo-prog" value="70" max="100" style="width:min(300px,100%);accent-color:var(--lab-indigo)"></progress>',
        css: 'progress{height:22px}',
        alvo: '.alvo-prog'
      },
      controles: [
        { tipo: 'range', attr: 'value', rotulo: 'value (progresso)', ph: 'value', min: 0, max: 100, inicial: 70 }
      ],
      nota: 'Sem o atributo <code>value</code>, a barra fica “indeterminada” — aquela animação de vai-e-vem de quando não se sabe quanto falta.'
    },
    {
      nome: '<meter>',
      categoria: 'formularios',
      termos: 'medidor nivel bateria nota escala low high',
      descricao: 'Um medidor de nível dentro de uma escala conhecida — bateria, nota, espaço em disco. Com <code>low</code>/<code>high</code>, a cor muda sozinha conforme o valor!',
      codigo: '<label for="bat">Bateria:</label>\n<meter id="bat" min="0" max="100"\n  low="25" high="60" optimum="90"\n  value="{{value}}">\n</meter>',
      demo: {
        html: '<label for="d-meter" style="font-weight:600;display:block;margin-bottom:6px">🔋 Bateria do celular</label><meter id="d-meter" class="alvo-meter" min="0" max="100" low="25" high="60" optimum="90" value="80" style="width:min(300px,100%)"></meter>',
        css: 'meter{height:24px}',
        alvo: '.alvo-meter'
      },
      controles: [
        { tipo: 'range', attr: 'value', rotulo: 'value (nível)', ph: 'value', min: 0, max: 100, inicial: 80 }
      ],
      nota: 'Arraste até abaixo de 25 e veja a cor mudar para “nível crítico”.'
    },

    /* ---------------------------------------------------------------
       MÍDIA EMBUTIDA
       --------------------------------------------------------------- */
    {
      nome: '<img>',
      categoria: 'midia',
      termos: 'imagem foto src alt figura picture',
      descricao: 'Coloca uma imagem na página. <code>src</code> é o arquivo; <code>alt</code> descreve a imagem para quem não pode vê-la (obrigatório!).',
      codigo: '<img src="paisagem.png"\n     alt="Montanhas ao pôr do sol"\n     width="{{width}}">',
      demo: {
        html: `<img class="alvo-img" src="${FOTO}" alt="Paisagem ilustrada com montanhas e sol" width="240" style="border-radius:12px;display:block">`,
        css: '',
        alvo: '.alvo-img'
      },
      controles: [
        { tipo: 'range', attr: 'width', rotulo: 'width (largura)', ph: 'width', min: 80, max: 320, inicial: 240 }
      ],
      nota: 'O <code>alt</code> também aparece se a imagem não carregar — e é o que o Google “vê”.'
    },
    {
      nome: '<picture> e <source>',
      categoria: 'midia',
      termos: 'imagem responsiva formatos webp media source',
      descricao: 'Deixa o navegador escolher a melhor imagem: versões diferentes para telas pequenas/grandes ou formatos modernos como WebP.',
      codigo: '<picture>\n  <source media="(max-width: 600px)"\n          srcset="foto-celular.png">\n  <source type="image/webp"\n          srcset="foto.webp">\n  <img src="foto.png" alt="Descrição">\n</picture>',
      demo: {
        html: `<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
          <div style="text-align:center"><div style="font-size:30px">📱</div><div class="cartaozinho" style="padding:6px 10px;font-size:12px">foto-celular.png</div></div>
          <div style="text-align:center"><div style="font-size:30px">💻</div><div class="cartaozinho" style="padding:6px 10px;font-size:12px">foto.webp</div></div>
          <div class="suave" style="font-size:13px">← o navegador escolhe a ideal<br>para cada tela e formato</div>
        </div>`,
        css: ''
      }
    },
    {
      nome: '<audio>',
      categoria: 'midia',
      termos: 'som musica audio player controls tocar',
      descricao: 'Um player de áudio. Com o atributo <code>controls</code>, o navegador desenha os botões de tocar/pausar. Dê o play! 🎵',
      codigo: '<audio controls src="musica.mp3">\n  Seu navegador não toca áudio. 😢\n</audio>',
      demo: {
        html: '<audio controls style="width:min(300px,100%)"></audio><span class="nota">Este tom foi gerado na hora, só para você ter o que ouvir. 🎶</span>',
        css: '',
        js: function (raiz) {
          // Gera um tom curto em WAV, para o player funcionar sem arquivos externos
          const taxa = 8000, dur = 1.4, n = Math.floor(taxa * dur);
          const buf = new ArrayBuffer(44 + n), dv = new DataView(buf);
          const str = function (o, s) { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
          str(0, 'RIFF'); dv.setUint32(4, 36 + n, true); str(8, 'WAVEfmt ');
          dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
          dv.setUint32(24, taxa, true); dv.setUint32(28, taxa, true); dv.setUint16(32, 1, true);
          dv.setUint16(34, 8, true); str(36, 'data'); dv.setUint32(40, n, true);
          const notas = [262, 330, 392, 523];
          for (let i = 0; i < n; i++) {
            const t = i / taxa;
            const f = notas[Math.min(notas.length - 1, Math.floor(t * 3))];
            dv.setUint8(44 + i, 128 + Math.round(90 * Math.sin(2 * Math.PI * f * t) * Math.exp(-((t % 0.34)) * 6)));
          }
          raiz.querySelector('audio').src = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
        }
      }
    },
    {
      nome: '<video>',
      categoria: 'midia',
      termos: 'video filme player controls poster autoplay',
      descricao: 'Um player de vídeo. <code>controls</code> mostra os botões, <code>poster</code> é a “capa” antes do play, e <code>muted</code> + <code>autoplay</code> fazem tocar sozinho (sem som).',
      codigo: '<video controls width="320"\n       poster="capa.png">\n  <source src="filme.mp4" type="video/mp4">\n  Seu navegador não toca vídeo. 😢\n</video>',
      demo: {
        html: `<video controls width="300" poster="${FOTO}" style="border-radius:12px;max-width:100%"></video>
        <span class="nota">A “capa” acima é o <b>poster</b>. Num site real, o <b>src</b> apontaria para um arquivo .mp4.</span>`,
        css: ''
      }
    },
    {
      nome: '<track>',
      categoria: 'midia',
      termos: 'legenda subtitles captions vtt acessibilidade',
      descricao: 'Adiciona legendas a um vídeo, a partir de um arquivo <code>.vtt</code>. Essencial para acessibilidade!',
      codigo: '<video controls src="filme.mp4">\n  <track kind="subtitles"\n         src="legendas-pt.vtt"\n         srclang="pt" label="Português"\n         default>\n</video>',
      demo: {
        html: `<div class="tela-video">
          <span style="font-size:34px">🎬</span>
          <div class="legenda-demo">— Olá! Eu sou uma legenda. 👋</div>
        </div>`,
        css: `.tela-video{position:relative;width:min(300px,100%);height:150px;border-radius:12px;background:linear-gradient(135deg,#1E293B,#0F172A);display:grid;place-items:center}
        .legenda-demo{position:absolute;bottom:12px;left:50%;translate:-50% 0;background:rgb(0 0 0/.75);color:#fff;padding:4px 12px;border-radius:6px;font-size:13.5px;white-space:nowrap;animation:legenda-entra 3.2s ease-in-out infinite}
        @keyframes legenda-entra{0%,15%{opacity:0}25%,85%{opacity:1}95%,100%{opacity:0}}`
      }
    },
    {
      nome: '<iframe>',
      categoria: 'midia',
      termos: 'pagina dentro janela embed youtube mapa incorporar',
      descricao: 'Uma página dentro da página! É assim que se incorporam vídeos do YouTube e mapas. Aqui, o conteúdo vem do atributo <code>srcdoc</code>.',
      codigo: '<iframe src="https://exemplo.com"\n        width="300" height="150"\n        title="Site de exemplo">\n</iframe>',
      demo: {
        html: `<iframe srcdoc="<body style='font-family:sans-serif;background:#EEF2FF;color:#1E1B4B;display:grid;place-items:center;height:90vh;margin:0'><div style='text-align:center'><b>Olá! 👋</b><br>Eu sou OUTRA página,<br>morando dentro desta.</div></body>" width="300" height="140" title="Página de exemplo dentro de um iframe" style="border:2px solid var(--lab-borda-forte);border-radius:12px;max-width:100%"></iframe>`,
        css: ''
      },
      nota: 'Sempre inclua um <code>title</code> descritivo no iframe — leitores de tela anunciam esse nome.'
    },
    {
      nome: '<embed>',
      categoria: 'midia',
      termos: 'incorporar plugin pdf conteudo externo',
      descricao: 'Incorpora conteúdo externo, como um PDF ou uma animação. É uma tag antiga e genérica — hoje quase sempre existe opção melhor (<code>&lt;img&gt;</code>, <code>&lt;video&gt;</code>, <code>&lt;iframe&gt;</code>).',
      codigo: '<embed src="apostila.pdf"\n       type="application/pdf"\n       width="300" height="200">',
      demo: {
        html: `<embed src="${FOTO}" type="image/svg+xml" width="240" height="150" style="border-radius:12px">`,
        css: ''
      }
    },
    {
      nome: '<object>',
      categoria: 'midia',
      termos: 'objeto incorporar fallback pdf svg',
      descricao: 'Parecido com o <code>&lt;embed&gt;</code>, mas aceita conteúdo alternativo dentro dele, mostrado se o arquivo não puder ser exibido.',
      codigo: '<object data="grafico.svg"\n        type="image/svg+xml"\n        width="300">\n  <p>Não deu para mostrar o gráfico 😢</p>\n</object>',
      demo: {
        html: `<object data="${FOTO}" type="image/svg+xml" width="240" style="border-radius:12px;overflow:hidden"><p>Não deu para mostrar 😢</p></object>`,
        css: ''
      }
    },
    {
      nome: '<canvas>',
      categoria: 'midia',
      termos: 'desenho pintura javascript jogos graficos 2d',
      descricao: 'Uma tela em branco para desenhar com JavaScript — é a base de muitos jogos de navegador! O desenho ao lado foi feito linha por linha com código.',
      codigo: '<canvas id="tela" width="300" height="150">\n</canvas>\n\n<script>\n  const ctx = document\n    .getElementById("tela")\n    .getContext("2d");\n  ctx.fillStyle = "#4F46E5";\n  ctx.fillRect(20, 20, 80, 80);\n<\/script>',
      demo: {
        html: '<canvas width="300" height="150" style="border-radius:12px;max-width:100%"></canvas>',
        css: '',
        js: function (raiz) {
          const ctx = raiz.querySelector('canvas').getContext('2d');
          ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, 300, 150);
          for (let i = 0; i < 40; i++) { // estrelas
            ctx.fillStyle = 'rgba(255,255,255,' + (0.3 + Math.random() * 0.7) + ')';
            ctx.fillRect(Math.random() * 300, Math.random() * 90, 2, 2);
          }
          ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(250, 34, 18, 0, 7); ctx.fill(); // lua
          ctx.fillStyle = '#4F46E5'; ctx.fillRect(0, 110, 300, 40); // chão
          ctx.fillStyle = '#06B6D4'; // foguete
          ctx.beginPath(); ctx.moveTo(150, 40); ctx.lineTo(170, 80); ctx.lineTo(130, 80); ctx.fill();
          ctx.fillRect(135, 80, 30, 30);
          ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.moveTo(140, 112); ctx.lineTo(150, 132); ctx.lineTo(160, 112); ctx.fill();
        }
      }
    },
    {
      nome: '<svg>',
      categoria: 'midia',
      termos: 'vetor grafico formas desenho escalavel',
      descricao: 'Desenhos vetoriais escritos direto no HTML: formas que nunca ficam pixeladas, por mais que você amplie. E dá para animar com CSS!',
      codigo: '<svg width="120" height="120"\n     viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="40"\n          fill="#4F46E5" />\n  <rect x="35" y="35" width="30"\n        height="30" fill="#F59E0B" />\n</svg>',
      demo: {
        html: `<svg width="120" height="120" viewBox="0 0 100 100" role="img" aria-label="Círculo com quadrado girando">
          <circle cx="50" cy="50" r="40" fill="var(--lab-indigo)"/>
          <rect class="quadrado-svg" x="35" y="35" width="30" height="30" fill="var(--lab-ambar)"/>
        </svg>`,
        css: '.quadrado-svg{transform-origin:50px 50px;animation:gira-svg 4s linear infinite}@keyframes gira-svg{to{transform:rotate(360deg)}}'
      }
    },
    {
      nome: '<map> e <area>',
      categoria: 'midia',
      termos: 'mapa imagem areas clicaveis coordenadas',
      descricao: 'Transformam regiões de uma imagem em áreas clicáveis, cada uma com seu link. Clique no sol ou nas montanhas! <em>(demonstração simulada)</em>',
      codigo: '<img src="paisagem.png" usemap="#mapa">\n\n<map name="mapa">\n  <area shape="circle" coords="72,62,30"\n        href="sol.html" alt="O sol">\n  <area shape="rect" coords="0,90,320,200"\n        href="montanhas.html" alt="Montanhas">\n</map>',
      demo: {
        html: `<div class="mapa-demo">
          <img src="${FOTO}" alt="Paisagem com sol e montanhas" style="display:block;border-radius:12px">
          <button class="area-sol" aria-label="Área clicável: o sol"></button>
          <button class="area-montanha" aria-label="Área clicável: as montanhas"></button>
        </div><p class="resposta nota"></p>`,
        css: `.mapa-demo{position:relative;width:280px;max-width:100%}
          .mapa-demo img{width:100%}
          .mapa-demo button{position:absolute;background:transparent;border:2px dashed rgb(255 255 255/.8);cursor:pointer;transition:background .15s}
          .mapa-demo button:hover{background:rgb(255 255 255/.25)}
          .area-sol{left:13%;top:16%;width:22%;height:32%;border-radius:50%}
          .area-montanha{left:2%;bottom:4%;width:96%;height:42%;border-radius:10px}`,
        js: function (raiz) {
          const resp = raiz.querySelector('.resposta');
          raiz.querySelector('.area-sol').addEventListener('click', function () { resp.textContent = '☀️ Você clicou no sol! Iria para sol.html'; });
          raiz.querySelector('.area-montanha').addEventListener('click', function () { resp.textContent = '⛰️ Você clicou nas montanhas! Iria para montanhas.html'; });
        }
      }
    },

    /* ---------------------------------------------------------------
       SCRIPTS
       --------------------------------------------------------------- */
    {
      nome: '<script>',
      categoria: 'scripts',
      termos: 'javascript js codigo programa defer src',
      descricao: 'Onde o JavaScript entra na página — direto no HTML ou puxado de um arquivo com <code>src</code>. É ele que torna a página inteligente. O botão ao lado usa exatamente o código mostrado.',
      codigo: '<button id="botao">Toque aqui</button>\n\n<script>\n  const botao =\n    document.getElementById("botao");\n  let n = 0;\n  botao.addEventListener("click", () => {\n    n++;\n    botao.textContent = `${n} toques! 🎉`;\n  });\n<\/script>',
      demo: {
        html: '<button class="botao-js">Toque aqui</button>',
        css: '.botao-js{background:var(--lab-indigo);color:#fff;border:none;border-radius:11px;padding:11px 22px;font-weight:700;font-size:15px;cursor:pointer;transition:transform .1s}.botao-js:active{transform:scale(.94)}',
        js: function (raiz) {
          const botao = raiz.querySelector('.botao-js');
          let n = 0;
          botao.addEventListener('click', function () {
            n++;
            botao.textContent = n + (n === 1 ? ' toque! 🎉' : ' toques! 🎉');
          });
        }
      },
      nota: 'Coloque <code>&lt;script src="app.js" defer&gt;&lt;/script&gt;</code> no <code>&lt;head&gt;</code>: o <code>defer</code> espera o HTML terminar de carregar.'
    },
    {
      nome: '<noscript>',
      categoria: 'scripts',
      termos: 'sem javascript desativado alternativa',
      descricao: 'O plano B: este conteúdo só aparece se o JavaScript estiver desativado no navegador.',
      codigo: '<noscript>\n  <p>⚠️ Este site precisa de JavaScript\n     para funcionar direitinho.</p>\n</noscript>',
      demo: {
        html: `<div class="cartaozinho" style="border-left:4px solid var(--lab-ambar)">
          ⚠️ <b>Este site precisa de JavaScript.</b><br>
          <span class="suave">Você está vendo esta simulação porque aqui o JavaScript está LIGADO — na vida real, esta mensagem só apareceria com ele desligado.</span>
        </div>`,
        css: ''
      }
    },

    /* ---------------------------------------------------------------
       ELEMENTOS INTERATIVOS
       --------------------------------------------------------------- */
    {
      nome: '<details> e <summary>',
      categoria: 'interativos',
      termos: 'expandir recolher acordeao spoiler faq revelar',
      descricao: 'Um bloco que abre e fecha com um clique — sem nenhum JavaScript! <code>&lt;summary&gt;</code> é o título sempre visível. O atributo <code>open</code> começa aberto.',
      codigo: '<details{{open}}>\n  <summary>🎁 Clique para revelar</summary>\n  <p>Surpresa! Você ganhou 10 pontos\n     de XP em HTML.</p>\n</details>',
      demo: {
        html: `<details class="alvo-det"><summary>🎁 Clique para revelar</summary>
        <p style="margin:8px 0 0">Surpresa! Você ganhou <b>10 pontos de XP</b> em HTML. ✨</p></details>`,
        css: 'details{border:1.5px solid var(--lab-borda-forte);border-radius:12px;padding:12px 16px;background:var(--lab-superficie);max-width:340px}summary{cursor:pointer;font-weight:700}summary:hover{color:var(--lab-indigo)}details[open]{border-color:var(--lab-indigo)}',
        alvo: '.alvo-det'
      },
      controles: [
        { tipo: 'check', attr: 'open', rotulo: 'open (começa aberto)', ph: 'open', inicial: false }
      ]
    },
    {
      nome: '<dialog>',
      categoria: 'interativos',
      termos: 'modal janela popup caixa dialogo showModal',
      descricao: 'Uma janela de diálogo nativa. O JavaScript só precisa chamar <code>showModal()</code> para abrir e <code>close()</code> para fechar.',
      codigo: '<dialog id="aviso">\n  <p>🎉 Nível concluído!</p>\n  <button id="fechar">Continuar</button>\n</dialog>\n\n<script>\n  aviso.showModal(); // abre\n<\/script>',
      demo: {
        html: `<button class="abrir-dlg botao-demo">Abrir o diálogo ✨</button>
        <dialog class="dlg"><p style="margin:0 0 12px;font-size:17px">🎉 <b>Nível concluído!</b><br><span class="suave">Você dominou a tag dialog.</span></p>
        <button class="fechar-dlg botao-demo">Continuar</button></dialog>`,
        css: '.botao-demo{background:var(--lab-indigo);color:#fff;border:none;border-radius:10px;padding:9px 16px;font-weight:700;cursor:pointer}.dlg{border:none;border-radius:16px;padding:22px 26px;box-shadow:0 20px 50px rgb(0 0 0/.3);text-align:center}.dlg::backdrop{background:rgb(2 6 23/.55);backdrop-filter:blur(2px)}',
        js: function (raiz) {
          const dlg = raiz.querySelector('.dlg');
          raiz.querySelector('.abrir-dlg').addEventListener('click', function () { dlg.showModal(); });
          raiz.querySelector('.fechar-dlg').addEventListener('click', function () { dlg.close(); });
        }
      },
      nota: 'O fundo escurecido é estilizável com o pseudo-elemento <code>::backdrop</code>. Apertar <kbd>Esc</kbd> também fecha.'
    },

    /* ---------------------------------------------------------------
       TEMPLATES E WEB COMPONENTS
       --------------------------------------------------------------- */
    {
      nome: '<template>',
      categoria: 'componentes',
      termos: 'modelo molde clonar invisivel reutilizar',
      descricao: 'Um molde invisível: o conteúdo não aparece nem executa, até o JavaScript cloná-lo. Clique no botão para “carimbar” cópias do molde.',
      codigo: '<template id="molde">\n  <p class="cartao">Sou um clone! 🐑</p>\n</template>\n\n<script>\n  const molde =\n    document.getElementById("molde");\n  document.body.append(\n    molde.content.cloneNode(true)\n  );\n<\/script>',
      demo: {
        html: `<button class="clonar botao-demo">Clonar o molde 🐑</button>
        <div class="saida linha" style="margin-top:10px"></div>
        <template class="molde"><span class="clone">Sou um clone! 🐑</span></template>`,
        css: '.botao-demo{background:var(--lab-indigo);color:#fff;border:none;border-radius:10px;padding:9px 16px;font-weight:700;cursor:pointer}.clone{background:var(--lab-superficie);border:1.5px solid var(--lab-ciano);border-radius:10px;padding:6px 12px;animation:nasce .3s ease-out}@keyframes nasce{from{transform:scale(.4);opacity:0}}',
        js: function (raiz) {
          raiz.querySelector('.clonar').addEventListener('click', function () {
            raiz.querySelector('.saida').append(raiz.querySelector('.molde').content.cloneNode(true));
          });
        }
      }
    },
    {
      nome: '<slot>',
      categoria: 'componentes',
      termos: 'encaixe shadow dom componente conteudo',
      descricao: 'O “encaixe” de um Web Component: marca o lugar onde o conteúdo escrito pelo usuário do componente vai aparecer dentro do molde.',
      codigo: '<!-- dentro do componente: -->\n<div class="moldura">\n  ⭐ <slot>texto padrão</slot> ⭐\n</div>\n\n<!-- quem usa escreve: -->\n<meu-aviso>Prova amanhã!</meu-aviso>',
      demo: {
        html: `<div class="moldura">⭐ <span class="conteudo-slot">Prova amanhã!</span> ⭐</div>
        <span class="nota">O texto “Prova amanhã!” veio de fora e caiu no encaixe (&lt;slot&gt;) do componente.</span>`,
        css: '.moldura{display:inline-block;border:2px solid var(--lab-ambar);background:color-mix(in srgb,var(--lab-ambar) 12%,transparent);border-radius:12px;padding:10px 18px;font-weight:700}.conteudo-slot{color:var(--lab-indigo);animation:entra-slot 2.6s ease-in-out infinite}@keyframes entra-slot{0%,100%{opacity:1}50%{opacity:.45}}'
      }
    },
    {
      nome: 'Elementos personalizados',
      categoria: 'componentes',
      termos: 'custom elements web components criar tag propria customElements define',
      descricao: 'Você pode inventar suas próprias tags! Basta registrar uma classe com <code>customElements.define()</code>. A demo ao lado usa uma tag <code>&lt;lab-ola&gt;</code> criada agora.',
      codigo: '<ola-mundo nome="Ana"></ola-mundo>\n\n<script>\n  class OlaMundo extends HTMLElement {\n    connectedCallback() {\n      const nome =\n        this.getAttribute("nome");\n      this.textContent =\n        `Olá, ${nome}! 👋`;\n    }\n  }\n  customElements.define(\n    "ola-mundo", OlaMundo);\n<\/script>',
      demo: {
        html: '<lab-ola nome="Ana"></lab-ola> <lab-ola nome="mundo"></lab-ola>',
        css: 'lab-ola{display:inline-block;background:linear-gradient(135deg,var(--lab-indigo),var(--lab-ciano));color:#fff;border-radius:12px;padding:9px 16px;font-weight:700;margin-right:8px}',
        js: function (raiz) {
          if (!customElements.get('lab-ola')) {
            customElements.define('lab-ola', class extends HTMLElement {
              connectedCallback() {
                this.textContent = 'Olá, ' + (this.getAttribute('nome') || 'mundo') + '! 👋';
              }
            });
          }
        }
      },
      nota: 'O nome de uma tag personalizada precisa ter um hífen — por isso <code>lab-ola</code> e não <code>ola</code>.'
    },

    /* ---------------------------------------------------------------
       ATRIBUTOS GLOBAIS
       --------------------------------------------------------------- */
    {
      nome: 'id',
      categoria: 'atributos',
      termos: 'identificador unico ancora seletor',
      descricao: 'Um nome <strong>único</strong> para um elemento — como um CPF. Serve para CSS (<code>#nome</code>), JavaScript e âncoras de link.',
      codigo: '<p id="destaque">Só eu tenho este id!</p>\n\n<style>\n  #destaque { background: gold; }\n</style>',
      demo: {
        html: '<p id="destaque" style="margin:0 0 6px">Só eu tenho este id!</p><p class="suave" style="margin:0">Eu sou um parágrafo comum.</p>',
        css: '#destaque{display:inline-block;background:#FDE68A;color:#78350F;padding:6px 12px;border-radius:9px;font-weight:700}'
      },
      nota: 'Cada <code>id</code> só pode aparecer <strong>uma vez</strong> por página. Para repetir, use <code>class</code>.'
    },
    {
      nome: 'class',
      categoria: 'atributos',
      termos: 'classe grupo estilo css varios',
      descricao: 'Uma etiqueta de grupo: vários elementos podem ter a mesma <code>class</code>, e um elemento pode ter várias (separadas por espaço).',
      codigo: '<p class="aviso">Prova na sexta!</p>\n<p class="aviso urgente">\n  Trabalho para AMANHÃ!\n</p>\n\n<style>\n  .aviso   { background: #FEF3C7; }\n  .urgente { color: red; }\n</style>',
      demo: {
        html: '<p class="aviso" style="margin:0 0 8px">Prova na sexta!</p><p class="aviso urgente" style="margin:0">Trabalho para AMANHÃ!</p>',
        css: '.aviso{display:inline-block;background:#FEF3C7;color:#78350F;padding:6px 12px;border-radius:9px;font-weight:600}.urgente{color:#DC2626;border:2px solid #DC2626}'
      }
    },
    {
      nome: 'style',
      categoria: 'atributos',
      termos: 'estilo inline direto elemento',
      descricao: 'CSS aplicado direto num único elemento. Rápido para testar, mas bagunça o código — o ideal é usar classes num arquivo CSS.',
      codigo: '<p style="background: {{background-color}};\n          color: white;\n          padding: 10px 16px;\n          border-radius: 10px;">\n  Estou estilizado por dentro!\n</p>',
      demo: {
        html: '<p class="alvo-inline" style="display:inline-block;margin:0;background:#4F46E5;color:#fff;padding:10px 16px;border-radius:10px;font-weight:600">Estou estilizado por dentro!</p>',
        css: '',
        alvo: '.alvo-inline'
      },
      controles: [
        { tipo: 'color', prop: 'background-color', rotulo: 'cor de fundo', ph: 'background-color', inicial: '#4F46E5' }
      ]
    },
    {
      nome: 'title',
      categoria: 'atributos',
      termos: 'dica tooltip balao mouse hover',
      descricao: 'Uma dica que aparece num balãozinho ao parar o mouse sobre o elemento. Espere um segundinho em cima do botão!',
      codigo: '<button title="Salva o seu progresso\nno jogo">\n  💾 Salvar\n</button>',
      demo: {
        html: '<button class="botao-title" title="Salva o seu progresso no jogo">💾 Salvar</button><span class="nota">🖱️ Pare o mouse sobre o botão e aguarde…</span>',
        css: '.botao-title{background:var(--lab-superficie);border:1.5px solid var(--lab-borda-forte);border-radius:11px;padding:10px 18px;font-weight:700;cursor:pointer}.botao-title:hover{border-color:var(--lab-indigo)}'
      },
      nota: 'No celular não existe “passar o mouse” — não esconda informação importante só no <code>title</code>.'
    },
    {
      nome: 'data-*',
      categoria: 'atributos',
      termos: 'dados personalizados dataset atributo customizado',
      descricao: 'Atributos inventados por você para guardar dados no HTML: <code>data-pontos</code>, <code>data-fase</code>… O JavaScript lê tudo pelo <code>dataset</code>.',
      codigo: '<button data-pontos="150" data-fase="3">\n  Ver meu status\n</button>\n\n<script>\n  botao.addEventListener("click", () => {\n    alert(botao.dataset.pontos);\n  });\n<\/script>',
      demo: {
        html: `<button class="btn-dados" data-pontos="150" data-fase="3">Ver meu status 🎮</button>
        <p class="resposta" style="margin:10px 0 0;font-weight:600;min-height:22px"></p>`,
        css: '.btn-dados{background:var(--lab-indigo);color:#fff;border:none;border-radius:11px;padding:10px 18px;font-weight:700;cursor:pointer}',
        js: function (raiz) {
          const btn = raiz.querySelector('.btn-dados');
          btn.addEventListener('click', function () {
            raiz.querySelector('.resposta').textContent =
              '⭐ ' + btn.dataset.pontos + ' pontos — fase ' + btn.dataset.fase + ' (lidos do data-*)';
          });
        }
      }
    },
    {
      nome: 'hidden',
      categoria: 'atributos',
      termos: 'esconder oculto invisivel sumir',
      descricao: 'Esconde o elemento por completo — ele continua no HTML, mas não aparece nem ocupa espaço. Ligue e desligue abaixo.',
      codigo: '<p>Sempre visível.</p>\n<p{{hidden}}>Agora você me vê… 👻</p>',
      demo: {
        html: '<p style="margin:0 0 6px">Sempre visível.</p><p class="alvo-hid" style="margin:0;background:color-mix(in srgb,var(--lab-ciano) 18%,transparent);display:inline-block;padding:6px 12px;border-radius:9px">Agora você me vê… 👻</p>',
        css: '',
        alvo: '.alvo-hid'
      },
      controles: [
        { tipo: 'check', attr: 'hidden', rotulo: 'hidden (esconder)', ph: 'hidden', inicial: false }
      ]
    },
    {
      nome: 'lang',
      categoria: 'atributos',
      termos: 'idioma lingua traducao pronuncia leitores tela',
      descricao: 'Informa o idioma de um trecho. Leitores de tela trocam a pronúncia, o corretor muda de dicionário e até as aspas do <code>&lt;q&gt;</code> se adaptam.',
      codigo: '<p>Ela gritou:\n  <span lang="en">Let\'s go!</span>\n</p>',
      demo: {
        html: `<p style="margin:0">Ela gritou: <span lang="en" style="font-style:italic;color:var(--lab-indigo);font-weight:600">Let's go!</span></p>
        <span class="nota">🔊 Um leitor de tela lê “Let's go” com sotaque inglês por causa do lang="en".</span>`,
        css: ''
      }
    },
    {
      nome: 'dir',
      categoria: 'atributos',
      termos: 'direcao rtl ltr arabe hebraico',
      descricao: 'A direção do texto do elemento: <code>ltr</code> (esquerda→direita), <code>rtl</code> (direita→esquerda) ou <code>auto</code> (o navegador decide pelo conteúdo).',
      codigo: '<p dir="{{dir}}">\n  Repare de que lado começo!\n</p>',
      demo: {
        html: '<p class="alvo-dir caixa" dir="rtl" style="margin:0;max-width:320px">Repare de que lado começo!</p>',
        css: '',
        alvo: '.alvo-dir'
      },
      controles: [
        { tipo: 'select', attr: 'dir', rotulo: 'dir (direção)', ph: 'dir', valores: ['rtl', 'ltr', 'auto'], inicial: 'rtl' }
      ]
    },
    {
      nome: 'tabindex',
      categoria: 'atributos',
      termos: 'foco teclado tab ordem navegacao acessibilidade',
      descricao: 'Controla o foco pelo teclado: <code>0</code> entra na ordem natural, <code>-1</code> só foca via JavaScript. Clique no primeiro botão e navegue com <kbd>Tab</kbd>!',
      codigo: '<button>1º no Tab</button>\n<button>2º no Tab</button>\n<div tabindex="0">\n  Uma div focável! (3º)\n</div>\n<button tabindex="-1">\n  Pulado pelo Tab\n</button>',
      demo: {
        html: `<div class="linha">
          <button class="btn-foco">1º no Tab</button>
          <button class="btn-foco">2º no Tab</button>
          <div class="btn-foco" tabindex="0">div focável (3º)</div>
          <button class="btn-foco" tabindex="-1">pulado 😴</button>
        </div><span class="nota">⌨️ Clique no primeiro e vá apertando <b>Tab</b> — repare no anel de foco.</span>`,
        css: '.btn-foco{background:var(--lab-superficie);border:1.5px solid var(--lab-borda-forte);border-radius:10px;padding:8px 13px;cursor:pointer;font-size:14px}.btn-foco:focus-visible{outline:3px solid var(--lab-ciano);outline-offset:2px;border-color:var(--lab-ciano)}'
      }
    },
    {
      nome: 'contenteditable',
      categoria: 'atributos',
      termos: 'editavel digitar editor texto edicao',
      descricao: 'Transforma qualquer elemento num mini editor de texto: o usuário pode clicar e digitar direto na página. Experimente!',
      codigo: '<p contenteditable="true">\n  Clique aqui e edite à vontade! ✏️\n</p>',
      demo: {
        html: '<p contenteditable="true" class="editavel" spellcheck="false">Clique aqui e edite à vontade! ✏️</p>',
        css: '.editavel{border:2px dashed var(--lab-borda-forte);border-radius:12px;padding:12px 16px;margin:0;max-width:340px;cursor:text;transition:border-color .15s}.editavel:hover{border-color:var(--lab-indigo)}.editavel:focus{outline:none;border-color:var(--lab-indigo);border-style:solid;background:var(--lab-superficie)}'
      }
    },
    {
      nome: 'draggable',
      categoria: 'atributos',
      termos: 'arrastar soltar drag drop mover',
      descricao: 'Permite arrastar o elemento com o mouse. Combinado com os eventos de <em>drag and drop</em> do JavaScript, dá para criar jogos e quadros de tarefas. Arraste a peça até o alvo!',
      codigo: '<img src="peca.png" draggable="true">\n\n<script>\n  peca.addEventListener("dragstart", …);\n  alvo.addEventListener("drop", …);\n<\/script>',
      demo: {
        html: `<div class="linha" style="gap:20px">
          <div class="peca" draggable="true">🧩</div>
          <div class="zona">solte aqui</div>
        </div>`,
        css: `.peca{width:56px;height:56px;font-size:26px;display:grid;place-items:center;background:var(--lab-superficie);border:2px solid var(--lab-indigo);border-radius:14px;cursor:grab}
        .peca:active{cursor:grabbing}
        .zona{width:120px;height:64px;display:grid;place-items:center;border:2.5px dashed var(--lab-borda-forte);border-radius:14px;color:var(--lab-texto-2);font-size:13px;transition:all .15s}
        .zona.sobre{border-color:var(--lab-verde);background:color-mix(in srgb,var(--lab-verde) 12%,transparent)}`,
        js: function (raiz) {
          const peca = raiz.querySelector('.peca');
          const zona = raiz.querySelector('.zona');
          peca.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', 'peca'); });
          zona.addEventListener('dragover', function (e) { e.preventDefault(); zona.classList.add('sobre'); });
          zona.addEventListener('dragleave', function () { zona.classList.remove('sobre'); });
          zona.addEventListener('drop', function (e) {
            e.preventDefault();
            zona.classList.remove('sobre');
            zona.textContent = '';
            zona.appendChild(peca);
            zona.style.borderStyle = 'solid';
            zona.style.borderColor = 'var(--lab-verde)';
          });
        }
      }
    },

    // [ADICIONE-NOVOS-ITENS-AQUI]
  ];
})();
