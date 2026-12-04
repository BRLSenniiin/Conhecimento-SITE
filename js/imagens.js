// SCIENTIA — js/imagens.js
// Sistema de imagens, ícones e wallpaper (Images/...).

      /* ═══════════════════════════════════════════════════════════════════
         SISTEMA DE IMAGENS E ÍCONES
         • Cada ícone tem o atributo  data-icon="nome"   → Images/ICONS/nome.webp
         • Cada tópico tem um espaço  data-img="nome"    → Images/IMAGENS/nome.webp
         Se o arquivo existir, ele substitui o emoji/aparece no tópico.
         Se não existir, nada muda no site.
         Para ver o nome exato de cada ponto: SCIENTIA.html#icones
         ═══════════════════════════════════════════════════════════════════ */
      const IMG_CONFIG = {
        ativo: true,                      // false = desliga tudo
        pastaIcones: 'Images/ICONS/',
        pastaImagens: 'Images/IMAGENS/',
        extensao: '.webp',
        extensoesImagem: ['.webp', '.png']   // imagens de tópico/retrato: tenta .webp e depois .png
      };

      function carregarImagem(url, aoCarregar, aoFalhar) {
        const im = new Image();
        im.onload = function () { aoCarregar(im); };
        im.onerror = function () { if (aoFalhar) aoFalhar(); };
        im.src = url;
      }

      function aplicarIcones(raiz) {
        if (!IMG_CONFIG.ativo) return;
        (raiz || document).querySelectorAll('[data-icon]:not([data-icon-tentado])').forEach(function (el) {
          el.setAttribute('data-icon-tentado', '1');
          const caminho = IMG_CONFIG.pastaIcones + el.getAttribute('data-icon') + IMG_CONFIG.extensao;
          el.setAttribute('data-caminho', caminho);
          carregarImagem(caminho, function (im) {
            if (!el.dataset.emoji) el.dataset.emoji = el.textContent;
            el.textContent = '';
            im.className = 'icon-img';
            im.alt = '';
            el.appendChild(im);
          });
        });
      }

      function aplicarImagens(raiz) {
        if (!IMG_CONFIG.ativo) return;
        (raiz || document).querySelectorAll('[data-img]:not([data-img-tentado])').forEach(function (slot) {
          slot.setAttribute('data-img-tentado', '1');
          const nome = slot.getAttribute('data-img');
          const exts = IMG_CONFIG.extensoesImagem || [IMG_CONFIG.extensao];
          slot.setAttribute('data-caminho', IMG_CONFIG.pastaImagens + nome + exts.join(' ou '));
          (function tentar(i) {
            if (i >= exts.length) return;
            carregarImagem(IMG_CONFIG.pastaImagens + nome + exts[i], function (im) {
              im.className = 'topico-img';
              im.alt = nome;
              slot.appendChild(im);
              slot.classList.add('com-img');
              if (slot.parentNode) slot.parentNode.classList.add('tem-img');
              slot.hidden = false;
            }, function () { tentar(i + 1); });
          })(0);
        });
      }

      // ── WALLPAPER por página e por tipo ──
      // ordem: Images/WALLPAPERS/<página>.webp → Images/WALLPAPERS/tipo-<tipo>.webp → Images/Wallpaper.webp
      // (só usa o que existir; se nenhum existir, nada muda no site)
      const WALLPAPER_CONFIG = { pasta: 'Images/WALLPAPERS/', extensao: '.webp', geral: 'Images/Wallpaper.webp' };
      const _wpExiste = {};
      let _wpToken = 0;

      function tipoDaPagina(pageId) {
        let id = pageId, guarda = 0;
        while (SUBPAGES[id] && SUBPAGES[id].parent && guarda++ < 10) id = SUBPAGES[id].parent;
        for (let i = 0; i < DOMAINS.length; i++) {
          if (DOMAINS[i].subjects.some(function (s) { return (s.page || s.id) === id; })) return DOMAINS[i].id;
        }
        return null;
      }

      function wallpaperExiste(url, cb) {
        if (url in _wpExiste) { cb(_wpExiste[url]); return; }
        carregarImagem(url, function () { _wpExiste[url] = true; cb(true); }, function () { _wpExiste[url] = false; cb(false); });
      }

      function aplicarWallpaper() {
        if (!IMG_CONFIG.ativo) return;
        const pagina = document.body.getAttribute('data-theme') || 'home';
        const tipo = pagina === 'home' ? null : tipoDaPagina(pagina);
        const lista = [WALLPAPER_CONFIG.pasta + pagina + WALLPAPER_CONFIG.extensao];
        if (tipo) lista.push(WALLPAPER_CONFIG.pasta + 'tipo-' + tipo + WALLPAPER_CONFIG.extensao);
        lista.push(WALLPAPER_CONFIG.geral);
        document.documentElement.setAttribute('data-wallpaper-caminhos', lista.join('  →  '));
        const meu = ++_wpToken;
        function definir(url) {
          document.documentElement.style.setProperty('--img-wallpaper', url ? "url('" + url + "')" : 'none');
          document.body.classList.toggle('com-wallpaper', !!url);
        }
        (function tentar(i) {
          if (meu !== _wpToken) return;
          if (i >= lista.length) { definir(null); return; }
          wallpaperExiste(lista[i], function (ok) {
            if (meu !== _wpToken) return;
            if (ok) definir(lista[i]); else tentar(i + 1);
          });
        })(0);
      }

      function atualizarModoWallpaper() {
        const ligado = /wallpaper/.test(location.hash);
        document.documentElement.classList.toggle('debug-wallpaper', ligado);
        document.body.classList.toggle('debug-wallpaper', ligado);
      }
      window.addEventListener('hashchange', atualizarModoWallpaper);
      new MutationObserver(aplicarWallpaper).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
      aplicarWallpaper();
      atualizarModoWallpaper();

      // modo identificação (#icones): mostra o caminho esperado em cada ponto
      function atualizarModoNomes() {
        const ligado = /icones|imagens|nomes/.test(location.hash);
        document.body.classList.toggle('debug-nomes', ligado);
        document.querySelectorAll('[data-img]').forEach(function (slot) {
          if (!slot.hasAttribute('data-caminho')) slot.setAttribute('data-caminho', IMG_CONFIG.pastaImagens + slot.getAttribute('data-img') + IMG_CONFIG.extensao);
          if (slot.querySelector('img')) { slot.hidden = false; } else { slot.hidden = !ligado; }
        });
        document.querySelectorAll('[data-icon]').forEach(function (el) {
          if (!el.hasAttribute('data-caminho')) el.setAttribute('data-caminho', IMG_CONFIG.pastaIcones + el.getAttribute('data-icon') + IMG_CONFIG.extensao);
        });
      }
      window.addEventListener('hashchange', atualizarModoNomes);

      (function iniciarImagens() {
        const home = document.getElementById('view-home');
        aplicarIcones(home);
        // a tela inicial é desenhada por JS (matérias, recentes, busca): reaplica quando mudar
        let agendado = false;
        if (home) new MutationObserver(function () {
          if (agendado) return;
          agendado = true;
          requestAnimationFrame(function () { agendado = false; aplicarIcones(home); atualizarModoNomes(); });
        }).observe(home, { childList: true, subtree: true });
        atualizarModoNomes();
      })();
