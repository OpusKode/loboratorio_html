# 🧪 Laboratório Visual de HTML & CSS

Um site didático, em português (pt-BR), que ensina **o que cada tag HTML e cada propriedade CSS fazem** — mostrando, ao mesmo tempo, o código, o resultado renderizado de verdade e controles interativos para mexer nos valores e ver o efeito na hora.

> **Aprender vendo e brincando.** Feito para iniciantes de nível zero.

- **106 tags HTML** em 14 categorias
- **142 propriedades CSS** em 16 categorias
- **15 componentes prontos** (botões, cards, menus, letreiros…) desmontados peça por peça
- 100% estático: HTML + CSS + JavaScript puro, **sem build, sem dependências, sem internet**

## 🚀 Como usar

Abra o `index.html` no navegador. Pronto. 😄

Funciona direto via `file://` — nenhum servidor é necessário. (Se preferir, um `python -m http.server` na pasta também funciona.)

## 📁 Estrutura de arquivos

```
/
├─ index.html          Página inicial: apresentação, busca global e índice
├─ html.html           Todas as tags HTML (renderizadas a partir dos dados)
├─ css.html            Todas as propriedades CSS (idem)
├─ componentes.html    Componentes do mundo real, com HTML + CSS + ingredientes
├─ css/
│  ├─ base.css         Variáveis de tema (claro/escuro), reset, tipografia
│  ├─ layout.css       Topo, sidebar, grades, busca, página inicial, responsivo
│  └─ demo.css         Cards de demonstração, bloco de código e controles
├─ js/
│  ├─ dados-html.js    ★ OS DADOS: array com todas as tags
│  ├─ dados-css.js     ★ OS DADOS: array com todas as propriedades
│  ├─ dados-componentes.js  ★ OS DADOS: array com os componentes prontos
│  ├─ render.js        Gera os cards a partir dos dados + realce de sintaxe
│  ├─ playground.js    Controles interativos (range, select, color, check, botão)
│  ├─ busca.js         Busca instantânea (filtro nas páginas + global na inicial)
│  └─ ui.js            Tema claro/escuro, menu mobile, copiar código, scrollspy
└─ assets/             (reservado para imagens futuras — hoje tudo é SVG inline)
```

**Como funciona por dentro:** cada item dos arquivos de dados vira um *card* montado pelo `render.js`. A demonstração de cada card vive num **Shadow DOM** próprio — assim o CSS do exemplo não vaza para a página (nem o contrário). O `playground.js` liga os controles ao elemento de exemplo **e** ao código exibido, que se atualizam juntos em tempo real.

## ➕ Como adicionar um novo item

É só **adicionar um objeto ao array de dados** — nada mais. Abra `js/dados-css.js` (ou `dados-html.js`), procure o marcador `[ADICIONE-NOVOS-ITENS-AQUI]` no fim do array e cole seu objeto antes dele:

```js
{
  nome: 'text-wrap',                    // título do card
  categoria: 'tipografia',              // id de uma categoria existente
  descricao: 'Controla como o texto quebra. <code>balance</code> equilibra as linhas.',
  termos: 'quebra equilibrio balance',  // palavras extras para a busca (opcional)

  // O código exibido. {{text-wrap}} vira o valor escolhido no controle:
  codigo: '.titulo {\n  text-wrap: {{text-wrap}};\n}',

  // A demonstração, renderizada num Shadow DOM isolado:
  demo: {
    html: '<h3 class="alvo-tw">Um título comprido para testar a quebra</h3>',
    css:  '.alvo-tw{max-width:260px}',  // CSS exclusivo desta demo
    alvo: '.alvo-tw'                    // quem recebe o valor dos controles
  },

  // Os controles interativos (opcional — sem eles o card é só demonstrativo):
  controles: [
    { tipo: 'select', prop: 'text-wrap', valores: ['wrap', 'balance', 'nowrap'] }
  ],

  nota: 'Uma dica extra exibida no rodapé do card. (opcional)'
}
```

Salve, recarregue a página — o card novo aparece na categoria, já com busca, âncora própria e controles funcionando.

### Tipos de controle disponíveis

| Tipo | Para quê | Campos |
|---|---|---|
| `range` | Valores numéricos (tamanhos, ângulos…) | `min`, `max`, `passo`, `inicial`, `unidade` (`'px'`, `'deg'`, `'s'`…) |
| `select` | Lista de valores (keywords) | `valores: [...]`, `inicial` |
| `color` | Cores | `inicial: '#4F46E5'` |
| `check` | Ligar/desligar um **atributo** HTML | `attr: 'hidden'`, `inicial: false` |
| `botao` | Reiniciar a demonstração (animações) | `rotulo: 'Rodar de novo'` |

Campos extras que qualquer controle aceita:

- `prop` — propriedade CSS aplicada no alvo (use `'--minha-var'` para variáveis CSS);
- `attr` — em vez de CSS, define um **atributo** HTML (ex.: `type` do input);
- `estilo` — template de regra CSS injetada na demo, onde `{v}` vira o valor
  (é assim que o card de `:nth-child({v})` funciona);
- `template` — transforma o valor antes de aplicar (ex.: `'blur({v})'`);
- `alvo` — seletor que sobrescreve o `demo.alvo` só para este controle;
- `ph` — nome do placeholder no código (padrão: o próprio `prop`/`attr`);
- `rotulo` — o texto do label (padrão: o `prop`/`attr`).

### Demos com JavaScript

Se a demonstração precisar de interação própria (cliques, drag & drop, desenhar num canvas), adicione uma função `js` ao `demo` — ela recebe a raiz do Shadow DOM:

```js
demo: {
  html: '<button class="b">Clique</button>',
  js: function (raiz) {
    raiz.querySelector('.b').addEventListener('click', function () { /* … */ });
  }
}
```

### Componentes (dados-componentes.js)

Um componente usa os mesmos campos, com três diferenças:

- **`codigoHtml` e `codigoCss`** no lugar de `codigo` — o card mostra os dois blocos, um em cima do outro, e os placeholders `{{x}}` funcionam nos dois;
- **`ingredientes`** — as tags e propriedades usadas, exibidas como chips com link para o card correspondente no laboratório:

```js
ingredientes: {
  html: [{ t: '<button>', id: 'button' }],          // com id explícito…
  css: ['box-shadow', 'transition', 'border-radius'] // …ou deduzido do texto
}
```

- os controles costumam mirar **variáveis CSS** (`prop: '--cor'`) que a demo usa em vários lugares — assim um controle muda o componente inteiro.

### Nova categoria

Adicione um objeto ao array `CATEGORIAS_HTML`/`CATEGORIAS_CSS` no topo do arquivo de dados (`id`, `icone`, `nome`, `descricao`) e use o `id` nos seus itens. A sidebar, o índice da inicial e as contagens se atualizam sozinhos.

## 🎨 Design e acessibilidade

- **Tema claro/escuro** — respeita `prefers-color-scheme` e tem botão de alternância (persistido em `localStorage`).
- **Movimento reduzido** — `prefers-reduced-motion` desliga as animações automáticas, inclusive dentro das demos (a regra vai junto em cada Shadow DOM).
- **Teclado** — foco visível em tudo, link "pular para o conteúdo", atalho `/` foca a busca, `Esc` fecha o menu.
- **Semântica** — landmarks (`header/nav/main/aside`), `label` em todos os controles, `aria-live` no contador de busca.
- **Responsivo** — a sidebar vira menu-gaveta abaixo de 1024px; os painéis de código/resultado empilham abaixo de 900px.
- **Paleta** — índigo `#4F46E5`, ciano `#06B6D4`, âmbar `#F59E0B`, texto `#0F172A`/`#475569`, superfícies `#FFFFFF`/`#F8FAFC`, borda `#E2E8F0` (tudo em variáveis no `base.css`).

## ⚠️ Decisões técnicas (por que assim?)

- **Dados inline em `.js`** (e não JSON via `fetch`): abrir via `file://` bloqueia `fetch` por CORS. Arrays JavaScript carregados por `<script>` funcionam em qualquer lugar — e ainda permitem funções nas demos.
- **Shadow DOM por card**: isolamento total de estilos entre os ~250 exemplos e a página.
- **Realce de sintaxe próprio** (≈70 linhas no `render.js`): evita depender de CDN — o site funciona 100% offline.
- **`content-visibility: auto`** nos cards: as centenas de demonstrações (e suas animações) só são renderizadas quando entram na tela.

---

Feito com ❤ para quem está começando. **Explore, mexa, quebre e aprenda** — é assim que todo desenvolvedor começou. 🚀
