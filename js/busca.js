/* ============================================================
   busca.js — busca instantânea.
   • Nas páginas html.html / css.html: filtra os cards conforme
     o usuário digita (#busca-pagina).
   • Na página inicial: busca global nos dois conjuntos de dados
     e mostra links para os cards (#busca-global).
   ============================================================ */
'use strict';

(function () {

  /* ---------------- filtro de cards (html.html / css.html) ---------------- */
  function iniciarBuscaDePagina() {
    const campo = document.getElementById('busca-pagina');
    if (!campo) return;

    const contador = document.getElementById('contador-busca');
    const semResultados = document.getElementById('sem-resultados');

    function filtrar() {
      const termo = Lab.normalizar(campo.value.trim());
      const buscando = termo.length > 0;
      document.body.classList.toggle('buscando', buscando);

      let visiveis = 0;
      document.querySelectorAll('.card').forEach(function (card) {
        const bate = !buscando || card.dataset.busca.includes(termo);
        card.hidden = !bate;
        if (bate) visiveis++;
      });

      // esconde seções que ficaram vazias
      document.querySelectorAll('.secao-categoria').forEach(function (secao) {
        const temVisivel = !!secao.querySelector('.card:not([hidden])');
        secao.hidden = buscando && !temVisivel;
      });

      if (contador) {
        contador.textContent = visiveis === 1
          ? '1 item encontrado para “' + campo.value.trim() + '”'
          : visiveis + ' itens encontrados para “' + campo.value.trim() + '”';
      }
      if (semResultados) semResultados.classList.toggle('visivel', buscando && visiveis === 0);
    }

    let temporizador;
    campo.addEventListener('input', function () {
      clearTimeout(temporizador);
      temporizador = setTimeout(filtrar, 80);
    });

    // atalho: tecla "/" foca a busca
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== campo &&
          !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) &&
          !document.activeElement.isContentEditable) {
        e.preventDefault();
        campo.focus();
      }
    });
  }

  /* ---------------- busca global (index.html) ---------------- */
  function iniciarBuscaGlobal() {
    const campo = document.getElementById('busca-global');
    if (!campo) return;

    const caixa = document.getElementById('resultados-globais');

    // Prepara o índice: nome + descrição + termos, com link para o card
    function indexar(dados, pagina, rotulo) {
      const usados = indexar.usados = indexar.usados || {};
      usados[pagina] = usados[pagina] || new Set();
      return (dados || []).map(function (item) {
        let id = item.id || Lab.slugify(item.nome);
        while (usados[pagina].has(id)) id += '-2';
        usados[pagina].add(id);
        return {
          nome: item.nome,
          desc: String(item.descricao).replace(/<[^>]*>/g, ''),
          chave: Lab.normalizar(item.nome + ' ' + (item.termos || '') + ' ' + String(item.descricao).replace(/<[^>]*>/g, '')),
          url: pagina + '#' + id,
          grupo: rotulo
        };
      });
    }

    const indice = indexar(window.DADOS_HTML, 'html.html', 'Tags HTML')
      .concat(indexar(window.DADOS_CSS, 'css.html', 'Propriedades CSS'))
      .concat(indexar(window.DADOS_COMPONENTES, 'componentes.html', 'Componentes prontos'));

    function buscar() {
      const termo = Lab.normalizar(campo.value.trim());
      if (termo.length < 1) {
        caixa.classList.remove('aberto');
        caixa.innerHTML = '';
        return;
      }

      // prioriza itens cujo NOME contém o termo
      const noNome = [], noResto = [];
      indice.forEach(function (r) {
        const nomeNorm = Lab.normalizar(r.nome);
        if (nomeNorm.includes(termo)) noNome.push(r);
        else if (r.chave.includes(termo)) noResto.push(r);
      });
      const resultados = noNome.concat(noResto).slice(0, 24);

      if (!resultados.length) {
        caixa.innerHTML = '<p class="vazio">Nada encontrado para “' + Lab.esc(campo.value.trim()) +
          '” 😢 — tente “flex”, “cor” ou “botão”.</p>';
        caixa.classList.add('aberto');
        return;
      }

      let html = '';
      let grupoAtual = '';
      resultados.forEach(function (r) {
        if (r.grupo !== grupoAtual) {
          grupoAtual = r.grupo;
          html += '<div class="grupo">' + r.grupo + '</div>';
        }
        html += '<a href="' + r.url + '"><code>' + Lab.esc(r.nome) + '</code>' +
          '<span class="res-desc">' + Lab.esc(r.desc) + '</span></a>';
      });
      caixa.innerHTML = html;
      caixa.classList.add('aberto');
    }

    let temporizador;
    campo.addEventListener('input', function () {
      clearTimeout(temporizador);
      temporizador = setTimeout(buscar, 90);
    });
    campo.addEventListener('focus', buscar);

    // Enter abre o primeiro resultado; Esc fecha
    campo.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const primeiro = caixa.querySelector('a');
        if (primeiro) location.href = primeiro.href;
      } else if (e.key === 'Escape') {
        caixa.classList.remove('aberto');
      }
    });

    // clique fora fecha a lista
    document.addEventListener('click', function (e) {
      if (!caixa.contains(e.target) && e.target !== campo) caixa.classList.remove('aberto');
    });

    // fichas de sugestão preenchem a busca
    document.querySelectorAll('.sugestoes button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        campo.value = btn.textContent.trim();
        campo.focus();
        buscar();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    iniciarBuscaDePagina();
    iniciarBuscaGlobal();
  });
})();
