// SCIENTIA — js/glossario.js
// Monta a aba "Glossário Técnico" em cada página a partir de GLOSSARIO (dados/glossario.js).

      const GL_LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      const GL_NUMEROS = '0123456789'.split('');

      function glNorm(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); }
      function glChave(termo) { return glNorm(termo).charAt(0); }
      function glEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

      function glNomePagina(id) {
        if (typeof SUBPAGES !== 'undefined' && SUBPAGES[id]) return SUBPAGES[id].name;
        for (let i = 0; i < DOMAINS.length; i++) {
          const s = DOMAINS[i].subjects.find(function (x) { return (x.page || x.id) === id; });
          if (s) return s.name;
        }
        return id;
      }

      function glMontar(painel, id) {
        const termos = (GLOSSARIO[id] || []).slice().sort(function (a, b) {
          return glNorm(a[0]).localeCompare(glNorm(b[0]), 'pt-BR');
        });
        if (!termos.length) {
          painel.innerHTML =
            '<div class="sec-title">Glossário Técnico</div>' +
            '<div class="sec-subtitle">Os termos técnicos de ' + glEsc(glNomePagina(id)) + ', em ordem alfabética</div>' +
            '<div class="games-placeholder"><div class="games-placeholder-icon">📖</div>' +
            '<div class="games-placeholder-title">Em preparação</div>' +
            '<div class="games-placeholder-text">O glossário desta página ainda não tem termos. Cada termo entra em ordem alfabética, com filtro por letra e por número, sem modificar o restante da página.</div></div>';
          return;
        }
        const existentes = {};
        termos.forEach(function (t) { existentes[glChave(t[0])] = true; });
        function botao(c) {
          return '<button type="button" class="gl-btn" data-f="' + c + '"' + (existentes[c] ? '' : ' disabled') + '>' + c + '</button>';
        }
        painel.innerHTML =
          '<div class="sec-title">Glossário Técnico</div>' +
          '<div class="sec-subtitle">Os termos técnicos de ' + glEsc(glNomePagina(id)) + ' em ordem alfabética — filtre por letra ou por número</div>' +
          '<div class="gl-barra" role="toolbar" aria-label="Filtrar por letra ou número">' +
            '<button type="button" class="gl-btn gl-btn-todos ativo" data-f="*">Todos</button>' +
            GL_LETRAS.map(botao).join('') +
            '<span class="gl-grupo-num">' + GL_NUMEROS.map(botao).join('') + '</span>' +
          '</div>' +
          '<div class="gl-contagem" aria-live="polite"></div>' +
          '<div class="gl-lista">' +
            termos.map(function (t) {
              return '<div class="gl-item" data-k="' + glChave(t[0]) + '"><div class="gl-termo">' + glEsc(t[0]) + '</div><div class="gl-def">' + glEsc(t[1]) + '</div></div>';
            }).join('') +
          '</div>';
        painel.querySelector('.gl-barra').addEventListener('click', function (ev) {
          const b = ev.target.closest('.gl-btn');
          if (!b || b.disabled) return;
          glFiltrar(painel, b.getAttribute('data-f'));
        });
        glFiltrar(painel, '*');
      }

      function glFiltrar(painel, chave) {
        painel.querySelectorAll('.gl-btn').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-f') === chave); });
        let visiveis = 0, ultima = null;
        painel.querySelectorAll('.gl-lista > *').forEach(function (el) { if (el.classList.contains('gl-letra')) el.remove(); });
        painel.querySelectorAll('.gl-item').forEach(function (el) {
          const mostrar = chave === '*' || el.getAttribute('data-k') === chave;
          el.style.display = mostrar ? '' : 'none';
          if (mostrar) {
            visiveis++;
            const k = el.getAttribute('data-k');
            if (k !== ultima) {
              ultima = k;
              const h = document.createElement('div');
              h.className = 'gl-letra';
              h.textContent = k;
              el.parentNode.insertBefore(h, el);
            }
          }
        });
        painel.querySelector('.gl-contagem').textContent = visiveis + (visiveis === 1 ? ' termo' : ' termos') + (chave === '*' ? '' : ' em "' + chave + '"');
      }

      // sistemas de abas existentes no site: o padrão (.tab-btn/.tab-panel) e o de Aritmética, Álgebra e Geometria
      const GL_SISTEMAS = [
        { barra: '.tabs-inner', botao: 'tab-btn', painel: 'tab-panel', embrulhar: false },
        { barra: '.arit-tabs-inner', botao: 'arit-page-tab', painel: 'arit-view-panel', embrulhar: true }
      ];

      (function iniciarGlossario() {
        document.querySelectorAll('.view').forEach(function (view) {
          const id = view.id.replace(/^view-/, '');
          if (id === 'home') return;
          const sis = GL_SISTEMAS.find(function (s) { return view.querySelector(s.barra) && view.querySelector('.' + s.painel); });
          if (!sis) return;
          const barra = view.querySelector(sis.barra);
          const ref = view.querySelector('.' + sis.painel);
          const painel = document.createElement('div');
          painel.className = sis.painel;
          painel.id = 'panel-glossario-' + id;
          let alvo = painel;
          if (sis.embrulhar) { alvo = document.createElement('div'); alvo.className = 'gl-wrap'; painel.appendChild(alvo); }
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = sis.botao;
          btn.textContent = 'Glossário Técnico';
          btn.addEventListener('click', function () {
            view.querySelectorAll('.' + sis.painel).forEach(function (p) { p.classList.remove('active'); });
            view.querySelectorAll('.' + sis.botao).forEach(function (b) { b.classList.remove('active'); });
            if (!painel.getAttribute('data-pronto')) { glMontar(alvo, id); painel.setAttribute('data-pronto', '1'); }
            painel.classList.add('active');
            btn.classList.add('active');
          });
          barra.appendChild(btn);
          ref.parentNode.appendChild(painel);
        });
      })();
