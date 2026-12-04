// SCIENTIA — js/nucleo.js
// Roteamento entre páginas (goHome/goPage), Continuar Estudando, progresso, lista de matérias e busca da home.

      // ════════════════════════════════════════
      // ROTEAMENTO DE VIEWS
      // ════════════════════════════════════════
      function goHome() {
        // site dividido em páginas: fora do index.html, a home é outro arquivo
        if (!document.getElementById('view-home')) { location.href = 'index.html'; return; }
        document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
        document.getElementById('view-home').classList.add('active');
        document.body.removeAttribute('data-theme');
        document.getElementById('topbar-back').classList.remove('visible');
        document.getElementById('topbar-divider').classList.remove('visible');
        document.getElementById('topbar-page-title').classList.remove('visible');
        document.getElementById('topbar-logo').style.display = '';
        document.getElementById('topbar-search-wrap').style.display = '';
        document.title = 'SCIENTIA — Plataforma de Estudos';
        renderRecent();
      }

      function goPage(pageId, title) {
        // site dividido em páginas: se a matéria não está nesta página, abre o arquivo dela (lista PAGINAS em dados/materias.js)
        if (!document.getElementById('view-' + pageId) && PAGINAS.indexOf(pageId) !== -1) { location.href = pageId + '.html'; return; }
        document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
        const view = document.getElementById('view-' + pageId);
        if (!view) {
          handleUnavailableMsg(title);
          return;
        }
        view.classList.add('active');
        document.body.setAttribute('data-theme', pageId);
        document.getElementById('topbar-back').classList.add('visible');
        document.getElementById('topbar-divider').classList.add('visible');
        const pt = document.getElementById('topbar-page-title');
        pt.textContent = title;
        pt.classList.add('visible');
        document.getElementById('topbar-logo').style.display = 'none';
        document.getElementById('topbar-search-wrap').style.display = 'none';
        document.title = title + ' — SCIENTIA';
        // registrar visita
        try {
          const recent = JSON.parse(localStorage.getItem('scientia_recent') || '[]').filter((id) => id !== pageId);
          recent.unshift(pageId);
          localStorage.setItem('scientia_recent', JSON.stringify(recent.slice(0, 10)));
          const prog = JSON.parse(localStorage.getItem('scientia_progress_' + pageId) || '{}');
          prog.visited = true;
          localStorage.setItem('scientia_progress_' + pageId, JSON.stringify(prog));
        } catch (e) {}
        // inicializar page se necessário
        if (pageId === 'matematica') {
          renderNotes();
          updateHeroCount();
        }
        if (pageId === 'aritmetica') {
          initAritmetica();
        }
        if (pageId === 'algebra') {
          initAlgebra();
        }
        if (pageId === 'geometria') {
          initGeometria();
        }
        if (pageId === 'trigonometria') {
          initTrigonometria();
        }
        // Matérias novas — inicializar notas e contadores
        const notesInitMap = {
          'historia':       [updateHistNotesCount, () => renderHistNotes('todos')],
          'computacao':     [updateCompNotesCount, () => renderCompNotes('todos')],
          'psicologia':     [updatePsiNotesCount,  () => renderPsiNotes('todos')],
          'literatura':     [updateLitNotesCount,  () => renderLitNotes('todos')],
          'politica':       [updatePolNotesCount,  () => renderPolNotes('todos')],
          'economia':       [updateEcoNotesCount,  () => renderEcoNotes('todos')],
          'geografia':      [updateGeoNotesCount,  () => renderGeoNotes('todos')],
          'astronomia':     [updateAstNotesCount,  () => renderAstNotes('todos')],
          'engenharia':     [updateEngNotesCount,  () => renderEngNotes('todos')],
          'probabilidade':  [updateProbNotesCount, () => renderProbNotes('todos')],
          'zoologia':       [updateZooNotesCount,  () => renderZooNotes('todos')],
          'logica':         [updateLogNotesCount,  () => renderLogNotes('todos')],
          'filosofia':      [updateFilNotesCount,  () => renderFilNotes('todos')],
          'robotica':       [updateRobNotesCount,  () => renderRobNotes('todos')],
          'quimica':        [updateQuiNotesCount,  () => renderQuiNotes('todos')],
          'administracao':  [updateAdmNotesCount,  () => renderAdmNotes('todos')],
          'estatistica':    [updateEstNotesCount,  () => renderEstNotes('todos')],
          'calculo':        [updateCalNotesCount,  () => renderCalNotes('todos')],
          'contabilidade':  [updateContNotesCount, () => renderContNotes('todos')],
          'direito':        [updateDirNotesCount,  () => renderDirNotes('todos')],
          'biologia':       [updateBioNotesCount,  () => renderBioNotes('todos')],
          'genetica':       [updateGenNotesCount,  () => renderGenNotes('todos')],
          'neurociencia':   [updateNeuNotesCount,  () => renderNeuNotes('todos')],
          'anatomia':       [updateAnaNotesCount,  () => renderAnaNotes('todos')],
          'portugues':      [updatePorNotesCount,  () => renderPorNotes('todos')],
          'linguistica':    [updateLinNotesCount,  () => renderLinNotes('todos')],
          'fisica':         [updateFisNotesCount,  () => renderFisNotes('todos')],
          'fisiologia':     [updateFslNotesCount,  () => renderFslNotes('todos')],
          'hist-medieval':  [updateMedvNotesCount, () => renderMedvNotes('todos')],
          'eng-software':   [updateEngSoftNotesCount, () => renderEngSoftNotes('todos')],
          'hist-justica':   [updateJusNotesCount,  () => renderJusNotes('todos')],
          'hist-politica':  [updateHPolNotesCount, () => renderHPolNotes('todos')],
          'hist-paises':    [updateHPaisNotesCount, () => renderHPaisNotes('todos')],
          'hist-brasil':    [updateHBrNotesCount, () => renderHBrNotes('todos')],
          'pol-ideologias': [updateIdeNotesCount,  () => renderIdeNotes('todos')],
          'militar':        [updateMilNotesCount,  () => renderMilNotes('todos')],
        };
        if (notesInitMap[pageId]) {
          notesInitMap[pageId].forEach(fn => fn());
        }
        // ícones e imagens por tópico (Images/ICONS e Images/IMAGENS) — ver SISTEMA DE IMAGENS E ÍCONES
        if (typeof aplicarIcones === 'function') { aplicarIcones(view); aplicarImagens(view); }
        window.scrollTo(0, 0);
      }

      // ════════════════════════════════════════
      // HOME — RECENT
      // ════════════════════════════════════════
      function getRecent() {
        return JSON.parse(localStorage.getItem('scientia_recent') || '[]');
      }


      function renderRecent() {
        const container = document.getElementById('recent-container');
        const recent = getRecent();
        if (recent.length === 0) {
          container.innerHTML = '<div class="recent-empty">Nenhuma matéria visitada ainda. Clique em uma matéria abaixo para começar.</div>';
          return;
        }
        const allSubjects = DOMAINS.flatMap((d) => d.subjects.map((s) => ({ ...s, domain: d.name })));
        const lookup = {};
        allSubjects.forEach((s) => { lookup[s.id] = s; });
        // ancestrais de uma sub-página (ex.: hist-justica -> hist-medieval -> historia)
        const ancestors = (id) => {
          const out = [];
          let p = SUBPAGES[id] && SUBPAGES[id].parent;
          while (p) { out.push(p); p = SUBPAGES[p] && SUBPAGES[p].parent; }
          return out;
        };
        // o tema geral some se um ramo dele foi visitado depois (mais recente)
        const hidden = new Set();
        recent.forEach((id, i) => ancestors(id).forEach((a) => { if (recent.indexOf(a) > i) hidden.add(a); }));
        const cards = recent
          .filter((id) => !hidden.has(id))
          .map((id) => {
            let item = null;
            if (SUBPAGES[id]) {
              const sp = SUBPAGES[id];
              const par = lookup[sp.parent] || SUBPAGES[sp.parent];
              item = { id, name: sp.name, icon: sp.icon, domain: par ? par.name : '' };
            } else if (lookup[id]) {
              item = lookup[id];
            }
            if (!item) return '';
            return `<div class="recent-card" onclick="goPage('${item.id}','${item.name}')">
      <div class="recent-card-icon" data-icon="materia-${item.id}">${item.icon}</div>
      <div class="recent-card-name">${item.name}</div>
      <div class="recent-card-domain">${item.domain}</div>
    </div>`;
          })
          .filter(Boolean)
          .slice(0, 3)
          .join('');
        container.innerHTML = `<div class="recent-grid">${cards}</div>`;
      }

      // ════════════════════════════════════════
      // HOME — PROGRESSO
      // ════════════════════════════════════════
      function getSubjectProgress(id) {
        return JSON.parse(localStorage.getItem('scientia_progress_' + id) || '{"visited":false,"topicsDone":0,"topicsTotal":0}');
      }
      function getDomainProgress(domain) {
        const visited = domain.subjects.filter((s) => getSubjectProgress(s.id).visited).length;
        return { done: visited, total: domain.subjects.length };
      }
      function getSubjectStatus(id) {
        const p = getSubjectProgress(id);
        if (!p.visited) return 'new';
        if (p.topicsDone > 0 && p.topicsDone < p.topicsTotal) return 'progress';
        if (p.topicsDone >= p.topicsTotal && p.topicsTotal > 0) return 'done';
        return 'progress';
      }
      function statusLabel(status) {
        if (status === 'new') return ['Novo', 'status-new'];
        if (status === 'progress') return ['Em progresso', 'status-progress'];
        return ['Concluído', 'status-done'];
      }

      // ════════════════════════════════════════
      // HOME — RENDER DOMAINS
      // ════════════════════════════════════════
      function renderDomains(filterQuery = '') {
        const grid = document.getElementById('domains-grid');
        grid.innerHTML = '';
        DOMAINS.forEach((domain) => {
          const filtered = domain.subjects.filter((s) => !filterQuery || s.name.toLowerCase().includes(filterQuery.toLowerCase()));
          if (filterQuery && filtered.length === 0) return;
          const prog = getDomainProgress(domain);
          const pct = prog.total > 0 ? (prog.done / prog.total) * 100 : 0;
          const subjectsHtml = (filterQuery ? filtered : domain.subjects)
            .map((sub) => {
              const status = getSubjectStatus(sub.id);
              const [label, cls] = statusLabel(status);
              const available = !!sub.page;
              const action = available ? `onclick="goPage('${sub.id}','${sub.name}')"` : `onclick="handleUnavailableMsg('${sub.name}')"`;
              return `<div class="subject-link" ${action}>
        <span class="subject-link-icon" data-icon="materia-${sub.id}">${sub.icon}</span>
        <span class="subject-link-name">${sub.name}</span>
        <span class="subject-link-status ${cls}">${available ? label : 'Em breve'}</span>
      </div>`;
            })
            .join('');
          const block = document.createElement('div');
          block.className = 'domain-block';
          block.id = 'domain-' + domain.id;
          block.innerHTML = `
      <div class="domain-header ${filterQuery ? 'open' : ''}" onclick="toggleDomain('${domain.id}', this)">
        <span class="domain-icon" data-icon="dominio-${domain.id}">${domain.icon}</span>
        <div class="domain-info">
          <div class="domain-name">${domain.name}</div>
          <div class="domain-count">${domain.subjects.length} matérias · ${prog.done} visitadas</div>
        </div>
        <span class="domain-arrow">▼</span>
      </div>
      <div class="domain-prog-bar"><div class="domain-prog-fill" style="width:${pct}%"></div></div>
      <div class="domain-subjects ${filterQuery ? 'open' : ''}" id="subjects-${domain.id}">
        ${subjectsHtml}
      </div>`;
          grid.appendChild(block);
        });
      }

      function toggleDomain(id, headerEl) {
        const subjects = document.getElementById('subjects-' + id);
        const isOpen = subjects.classList.contains('open');
        subjects.classList.toggle('open', !isOpen);
        headerEl.classList.toggle('open', !isOpen);
      }

      function handleUnavailableMsg(name) {
        alert('"' + name + '" ainda não está disponível. Aguarde as próximas entregas!');
      }

      // ════════════════════════════════════════
      // HOME — SEARCH
      // ════════════════════════════════════════
      let searchTimeout = null;
      document.getElementById('search-input').addEventListener('input', function () {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => handleSearch(this.value.trim()), 200);
      });

      function handleSearch(query) {
        const searchResults = document.getElementById('search-results');
        const searchList = document.getElementById('search-results-list');
        const domainsView = document.getElementById('domains-view');
        if (!query) {
          searchResults.classList.remove('visible');
          domainsView.style.display = '';
          renderDomains();
          return;
        }
        domainsView.style.display = 'none';
        searchResults.classList.add('visible');
        const allSubjects = DOMAINS.flatMap((d) => d.subjects.map((s) => ({ ...s, domain: d.name })));
        const matches = allSubjects.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.domain.toLowerCase().includes(query.toLowerCase()));
        if (matches.length === 0) {
          searchList.innerHTML = `<div class="search-result-empty">Nenhuma matéria encontrada para "${query}"</div>`;
          return;
        }
        searchList.innerHTML = matches
          .map((s) => {
            const action = s.page ? `onclick="goPage('${s.id}','${s.name}')"` : `onclick="handleUnavailableMsg('${s.name}')"`;
            return `<div class="search-result-item" ${action}>
      <span class="search-result-icon" data-icon="materia-${s.id}">${s.icon}</span>
      <div>
        <div class="search-result-name">${s.name}</div>
        <div class="search-result-domain">${s.domain}</div>
      </div>
    </div>`;
          })
          .join('');
      }

      // ════════════════════════════════════════
      // INICIALIZAÇÃO DA HOME (só roda no index.html)
      // ════════════════════════════════════════
      if (document.getElementById('view-home')) {
        renderRecent();
        renderDomains();
      }
      // voltar pelo botão do navegador reaproveita a página em cache: atualiza "Continuar Estudando" como o goHome fazia
      window.addEventListener('pageshow', function (e) {
        if (e.persisted && document.getElementById('view-home')) renderRecent();
      });
