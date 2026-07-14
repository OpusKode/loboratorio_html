/* ============================================================
   playground.js — controles interativos dos cards.
   Cada controle atualiza, em tempo real, o elemento de exemplo
   (dentro do Shadow DOM) e o código exibido no card.

   Tipos de controle aceitos em `controles: [...]`:
   { tipo:'range',  prop:'font-size', min:10, max:60, passo:1, inicial:24, unidade:'px' }
   { tipo:'select', prop:'display', valores:['block','inline'], inicial:'block' }
   { tipo:'color',  prop:'color', inicial:'#4F46E5' }
   { tipo:'check',  attr:'hidden', inicial:false }           — liga/desliga um atributo
   { tipo:'botao',  rotulo:'Rodar de novo' }                  — reinicia a demonstração
   Campos opcionais:
   - attr:   define um atributo HTML em vez de uma propriedade CSS
   - estilo: template de CSS injetado num <style> da demo ("{v}" vira o valor)
   - template: transforma o valor antes de aplicar (ex.: 'blur({v}px)')
   - alvo:   seletor do elemento que recebe o valor (padrão: demo.alvo)
   - ph:     nome do placeholder no código (padrão: prop ou attr)
   ============================================================ */
'use strict';

window.LabPlay = (function () {
  let uid = 0;

  const ICONE_SLIDERS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>';
  const ICONE_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3.5a1 1 0 0 1 1.5-.87l14 8.5a1 1 0 0 1 0 1.74l-14 8.5A1 1 0 0 1 4 20.5v-17z"/></svg>';

  function phDe(c) { return c.ph || c.prop || c.attr || 'v'; }

  // Valor final aplicado ao elemento (com unidade/template)
  function valorFinal(c, bruto) {
    if (c.tipo === 'check') return bruto; // booleano
    let v = String(bruto);
    if (c.tipo === 'range' && c.unidade) v += c.unidade;
    if (c.template) v = c.template.replaceAll('{v}', v);
    return v;
  }

  // Texto que substitui o placeholder no código exibido.
  // Não aplica o template: o código de exemplo já escreve a função
  // por extenso (ex.: "blur({{blur}})"), só falta o valor cru.
  function valorNoCodigo(c, bruto) {
    if (c.tipo === 'check') {
      return bruto ? ' ' + c.attr : '';
    }
    let v = String(bruto);
    if (c.tipo === 'range' && c.unidade) v += c.unidade;
    return v;
  }

  function iniciar(ctx) {
    // ctx = { item, palco, blocos: [{el, codigo, lang, temPh}], remontarDemo, montarControles }
    const item = ctx.item;
    const controles = item.controles || [];
    const brutos = {}; // valores atuais (crus) por placeholder

    controles.forEach(function (c) {
      if (c.tipo === 'botao') return;
      brutos[phDe(c)] = c.inicial !== undefined ? c.inicial : (c.valores ? c.valores[0] : '');
    });

    function alvosDe(c) {
      const raiz = ctx.palco.shadowRoot;
      const sel = c.alvo || (item.demo && item.demo.alvo);
      if (!sel || !raiz) return [];
      return raiz.querySelectorAll(sel);
    }

    function aplicarControle(c) {
      if (c.tipo === 'botao') return;
      const bruto = brutos[phDe(c)];
      const final = valorFinal(c, bruto);
      const raiz = ctx.palco.shadowRoot;
      if (!raiz) return;

      if (c.estilo) {
        // Reescreve a folha de estilo dinâmica da demo.
        // Num check, o estilo inteiro liga/desliga com a caixinha.
        let din = raiz.querySelector('.css-dinamico[data-ph="' + phDe(c) + '"]');
        if (!din) {
          din = document.createElement('style');
          din.className = 'css-dinamico';
          din.dataset.ph = phDe(c);
          raiz.appendChild(din);
        }
        din.textContent = c.tipo === 'check'
          ? (bruto ? c.estilo : '')
          : c.estilo.replaceAll('{v}', String(bruto));
        return;
      }
      alvosDe(c).forEach(function (el) {
        if (c.attr) {
          if (c.tipo === 'check') {
            if (bruto) el.setAttribute(c.attr, '');
            else el.removeAttribute(c.attr);
          } else {
            el.setAttribute(c.attr, final);
          }
        } else if (c.prop) {
          el.style.setProperty(c.prop, final);
        }
      });
    }

    function atualizarCodigo() {
      // Um card pode ter mais de um bloco de código (HTML + CSS)
      ctx.blocos.forEach(function (b) {
        let cod = b.codigo;
        controles.forEach(function (c) {
          if (c.tipo === 'botao') return;
          const ph = phDe(c);
          cod = cod.replaceAll('{{' + ph + '}}', valorNoCodigo(c, brutos[ph]));
        });
        b.el.innerHTML = Lab.destacar(cod, b.lang);
      });
    }

    function aplicarTudo(piscar) {
      controles.forEach(aplicarControle);
      atualizarCodigo();
      if (!piscar) return;
      ctx.blocos.forEach(function (b) {
        if (!b.temPh) return; // só pisca o bloco que realmente mudou
        const pre = b.el.parentElement;
        pre.classList.remove('codigo-vivo');
        void pre.offsetWidth; // reinicia a animacao do flash
        pre.classList.add('codigo-vivo');
      });
    }

    // ---------- Construção da interface de controles ----------
    const caixa = document.createElement('div');
    caixa.className = 'controles';
    caixa.innerHTML = '<div class="controles-titulo">' + ICONE_SLIDERS + ' Mexa aqui e veja mudar</div>';

    controles.forEach(function (c) {
      const id = 'ctl-' + (++uid);
      const ph = phDe(c);

      if (c.tipo === 'botao') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-rodar';
        btn.innerHTML = ICONE_PLAY + ' ' + (c.rotulo || 'Rodar de novo');
        btn.addEventListener('click', function () {
          ctx.remontarDemo();
          aplicarTudo();
        });
        caixa.appendChild(btn);
        return;
      }

      const bloco = document.createElement('div');
      bloco.className = 'controle' + (c.tipo === 'check' ? ' controle-check' : '');
      const rotulo = c.rotulo || c.prop || c.attr;

      if (c.tipo === 'range') {
        const out = 'out-' + uid;
        bloco.innerHTML =
          '<label for="' + id + '">' + Lab.esc(rotulo) + '</label>' +
          '<div class="controle-linha">' +
          '<input type="range" id="' + id + '" min="' + c.min + '" max="' + c.max +
          '" step="' + (c.passo || 1) + '" value="' + c.inicial + '">' +
          '<output id="' + out + '" for="' + id + '"></output></div>';
        const input = bloco.querySelector('input');
        const saida = bloco.querySelector('output');
        const mostrar = function () {
          saida.textContent = c.template
            ? c.template.replaceAll('{v}', input.value + (c.unidade || ''))
            : input.value + (c.unidade || '');
          const pct = ((input.value - c.min) / (c.max - c.min)) * 100;
          input.style.setProperty('--pct', pct + '%');
        };
        mostrar();
        input.addEventListener('input', function () {
          brutos[ph] = input.value;
          mostrar();
          aplicarTudo(ph);
        });
      } else if (c.tipo === 'select') {
        bloco.innerHTML = '<label for="' + id + '">' + Lab.esc(rotulo) + '</label>';
        const sel = document.createElement('select');
        sel.id = id;
        c.valores.forEach(function (v) {
          const op = document.createElement('option');
          op.value = v;
          op.textContent = v;
          if (v === (c.inicial !== undefined ? c.inicial : c.valores[0])) op.selected = true;
          sel.appendChild(op);
        });
        sel.addEventListener('change', function () {
          brutos[ph] = sel.value;
          aplicarTudo(ph);
        });
        bloco.appendChild(sel);
      } else if (c.tipo === 'color') {
        bloco.innerHTML =
          '<label for="' + id + '">' + Lab.esc(rotulo) + '</label>' +
          '<div class="controle-linha">' +
          '<input type="color" id="' + id + '" value="' + c.inicial + '">' +
          '<output for="' + id + '">' + c.inicial + '</output></div>';
        const input = bloco.querySelector('input');
        const saida = bloco.querySelector('output');
        input.addEventListener('input', function () {
          brutos[ph] = input.value;
          saida.textContent = input.value;
          aplicarTudo(ph);
        });
      } else if (c.tipo === 'check') {
        bloco.innerHTML =
          '<input type="checkbox" id="' + id + '"' + (c.inicial ? ' checked' : '') + '>' +
          '<label for="' + id + '">' + Lab.esc(rotulo) + '</label>';
        const input = bloco.querySelector('input');
        input.addEventListener('change', function () {
          brutos[ph] = input.checked;
          aplicarTudo(ph);
        });
      }

      caixa.appendChild(bloco);
    });

    if (controles.length) ctx.montarControles(caixa);
    aplicarTudo();
  }

  return { iniciar: iniciar };
})();
