// SCIENTIA — js/extras.js
// Botão "voltar ao topo" e fade-in ao rolar.

      (function () {
        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // ── Voltar ao topo ──
        var backToTopBtn = document.getElementById('back-to-top');
        if (backToTopBtn) {
          var ticking = false;
          function updateBackToTopVisibility() {
            if (window.scrollY > 500) {
              backToTopBtn.classList.add('visible');
            } else {
              backToTopBtn.classList.remove('visible');
            }
            ticking = false;
          }
          window.addEventListener('scroll', function () {
            if (!ticking) {
              window.requestAnimationFrame(updateBackToTopVisibility);
              ticking = true;
            }
          }, { passive: true });
          updateBackToTopVisibility();

          backToTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
          });
        }

        // ── Fade-in suave ao rolar até o conteúdo ──
        if ('IntersectionObserver' in window && !reduceMotion) {
          var fadeTargets = document.querySelectorAll('.hist-entry');
          var fadeObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
              }
            });
          }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

          fadeTargets.forEach(function (el) {
            // só aplica o fade em quem já está visível (dentro da view/aba ativa);
            // elementos escondidos (display:none, view/aba ainda não aberta) ficam
            // com opacidade normal e aparecem direto quando a view for aberta depois
            if (el.offsetParent !== null) {
              el.classList.add('fade-in-scroll');
              fadeObserver.observe(el);
            }
          });
        }
      })();
