// SCIENTIA — js/materias.js
// Abas e anotações das demais matérias e ramos (História ... Justiça, Suplícios e Punição).

      // ════════════════════════════════════════
      // HISTÓRIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabHist(panelId, btn) {
        const panels = document.querySelectorAll('#view-historia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-historia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // HISTÓRIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const HIST_NOTES_KEY = 'scientia_hist_notes';

      function loadHistNotes() {
        try { return JSON.parse(localStorage.getItem(HIST_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveHistNotes(notes) {
        localStorage.setItem(HIST_NOTES_KEY, JSON.stringify(notes));
        updateHistNotesCount();
      }
      function updateHistNotesCount() {
        const n = loadHistNotes().length;
        const el = document.getElementById('hist-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteHist() {
        const tag = document.getElementById('hist-note-tag-select').value;
        const ramo = document.getElementById('hist-note-ramo-select').value;
        const text = document.getElementById('hist-note-textarea').value.trim();
        if (!text) return;
        const notes = loadHistNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveHistNotes(notes);
        document.getElementById('hist-note-textarea').value = '';
        renderHistNotes('todos');
      }
      function deleteHistNote(id) {
        const notes = loadHistNotes().filter(n => n.id !== id);
        saveHistNotes(notes);
        const activeBtn = document.querySelector('#hist-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderHistNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesHist(type, btn) {
        document.querySelectorAll('#hist-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderHistNotes(type);
      }
      function renderHistNotes(filter) {
        let notes = loadHistNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('hist-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteHistNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // COMPUTAÇÃO — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabComp(panelId, btn) {
        const panels = document.querySelectorAll('#view-computacao .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-computacao .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // COMPUTAÇÃO — ANOTAÇÕES
      // ════════════════════════════════════════
      const COMP_NOTES_KEY = 'scientia_comp_notes';

      function loadCompNotes() {
        try { return JSON.parse(localStorage.getItem(COMP_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveCompNotes(notes) {
        localStorage.setItem(COMP_NOTES_KEY, JSON.stringify(notes));
        updateCompNotesCount();
      }
      function updateCompNotesCount() {
        const n = loadCompNotes().length;
        const el = document.getElementById('comp-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteComp() {
        const tag = document.getElementById('comp-note-tag-select').value;
        const ramo = document.getElementById('comp-note-ramo-select').value;
        const text = document.getElementById('comp-note-textarea').value.trim();
        if (!text) return;
        const notes = loadCompNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveCompNotes(notes);
        document.getElementById('comp-note-textarea').value = '';
        renderCompNotes('todos');
      }
      function deleteCompNote(id) {
        const notes = loadCompNotes().filter(n => n.id !== id);
        saveCompNotes(notes);
        const activeBtn = document.querySelector('#comp-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderCompNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesComp(type, btn) {
        document.querySelectorAll('#comp-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderCompNotes(type);
      }
      function renderCompNotes(filter) {
        let notes = loadCompNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('comp-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteCompNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // PSICOLOGIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabPsi(panelId, btn) {
        const panels = document.querySelectorAll('#view-psicologia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-psicologia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // PSICOLOGIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const PSI_NOTES_KEY = 'scientia_psi_notes';

      function loadPsiNotes() {
        try { return JSON.parse(localStorage.getItem(PSI_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function savePsiNotes(notes) {
        localStorage.setItem(PSI_NOTES_KEY, JSON.stringify(notes));
        updatePsiNotesCount();
      }
      function updatePsiNotesCount() {
        const n = loadPsiNotes().length;
        const el = document.getElementById('psi-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNotePsi() {
        const tag = document.getElementById('psi-note-tag-select').value;
        const ramo = document.getElementById('psi-note-ramo-select').value;
        const text = document.getElementById('psi-note-textarea').value.trim();
        if (!text) return;
        const notes = loadPsiNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        savePsiNotes(notes);
        document.getElementById('psi-note-textarea').value = '';
        renderPsiNotes('todos');
      }
      function deletePsiNote(id) {
        const notes = loadPsiNotes().filter(n => n.id !== id);
        savePsiNotes(notes);
        const activeBtn = document.querySelector('#psi-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderPsiNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesPsi(type, btn) {
        document.querySelectorAll('#psi-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderPsiNotes(type);
      }
      function renderPsiNotes(filter) {
        let notes = loadPsiNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('psi-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deletePsiNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // LITERATURA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabLit(panelId, btn) {
        const panels = document.querySelectorAll('#view-literatura .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-literatura .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // LITERATURA — ANOTAÇÕES
      // ════════════════════════════════════════
      const LIT_NOTES_KEY = 'scientia_lit_notes';

      function loadLitNotes() {
        try { return JSON.parse(localStorage.getItem(LIT_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveLitNotes(notes) {
        localStorage.setItem(LIT_NOTES_KEY, JSON.stringify(notes));
        updateLitNotesCount();
      }
      function updateLitNotesCount() {
        const n = loadLitNotes().length;
        const el = document.getElementById('lit-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteLit() {
        const tag = document.getElementById('lit-note-tag-select').value;
        const ramo = document.getElementById('lit-note-ramo-select').value;
        const text = document.getElementById('lit-note-textarea').value.trim();
        if (!text) return;
        const notes = loadLitNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveLitNotes(notes);
        document.getElementById('lit-note-textarea').value = '';
        renderLitNotes('todos');
      }
      function deleteLitNote(id) {
        const notes = loadLitNotes().filter(n => n.id !== id);
        saveLitNotes(notes);
        const activeBtn = document.querySelector('#lit-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderLitNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesLit(type, btn) {
        document.querySelectorAll('#lit-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderLitNotes(type);
      }
      function renderLitNotes(filter) {
        let notes = loadLitNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('lit-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteLitNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // CIÊNCIA POLÍTICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabPol(panelId, btn) {
        const panels = document.querySelectorAll('#view-politica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-politica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // CIÊNCIA POLÍTICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const POL_NOTES_KEY = 'scientia_pol_notes';

      function loadPolNotes() {
        try { return JSON.parse(localStorage.getItem(POL_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function savePolNotes(notes) {
        localStorage.setItem(POL_NOTES_KEY, JSON.stringify(notes));
        updatePolNotesCount();
      }
      function updatePolNotesCount() {
        const n = loadPolNotes().length;
        const el = document.getElementById('pol-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNotePol() {
        const tag = document.getElementById('pol-note-tag-select').value;
        const ramo = document.getElementById('pol-note-ramo-select').value;
        const text = document.getElementById('pol-note-textarea').value.trim();
        if (!text) return;
        const notes = loadPolNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        savePolNotes(notes);
        document.getElementById('pol-note-textarea').value = '';
        renderPolNotes('todos');
      }
      function deletePolNote(id) {
        const notes = loadPolNotes().filter(n => n.id !== id);
        savePolNotes(notes);
        const activeBtn = document.querySelector('#pol-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderPolNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesPol(type, btn) {
        document.querySelectorAll('#pol-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderPolNotes(type);
      }
      function renderPolNotes(filter) {
        let notes = loadPolNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('pol-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deletePolNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ECONOMIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabEco(panelId, btn) {
        const panels = document.querySelectorAll('#view-economia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-economia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ECONOMIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const ECO_NOTES_KEY = 'scientia_eco_notes';

      function loadEcoNotes() {
        try { return JSON.parse(localStorage.getItem(ECO_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveEcoNotes(notes) {
        localStorage.setItem(ECO_NOTES_KEY, JSON.stringify(notes));
        updateEcoNotesCount();
      }
      function updateEcoNotesCount() {
        const n = loadEcoNotes().length;
        const el = document.getElementById('eco-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteEco() {
        const tag = document.getElementById('eco-note-tag-select').value;
        const ramo = document.getElementById('eco-note-ramo-select').value;
        const text = document.getElementById('eco-note-textarea').value.trim();
        if (!text) return;
        const notes = loadEcoNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveEcoNotes(notes);
        document.getElementById('eco-note-textarea').value = '';
        renderEcoNotes('todos');
      }
      function deleteEcoNote(id) {
        const notes = loadEcoNotes().filter(n => n.id !== id);
        saveEcoNotes(notes);
        const activeBtn = document.querySelector('#eco-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderEcoNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesEco(type, btn) {
        document.querySelectorAll('#eco-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderEcoNotes(type);
      }
      function renderEcoNotes(filter) {
        let notes = loadEcoNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('eco-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteEcoNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // GEOGRAFIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabGeo(panelId, btn) {
        const panels = document.querySelectorAll('#view-geografia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-geografia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // GEOGRAFIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const GEO_NOTES_KEY = 'scientia_geo_notes';

      function loadGeoNotes() {
        try { return JSON.parse(localStorage.getItem(GEO_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveGeoNotes(notes) {
        localStorage.setItem(GEO_NOTES_KEY, JSON.stringify(notes));
        updateGeoNotesCount();
      }
      function updateGeoNotesCount() {
        const n = loadGeoNotes().length;
        const el = document.getElementById('geo-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteGeo() {
        const tag = document.getElementById('geo-note-tag-select').value;
        const ramo = document.getElementById('geo-note-ramo-select').value;
        const text = document.getElementById('geo-note-textarea').value.trim();
        if (!text) return;
        const notes = loadGeoNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveGeoNotes(notes);
        document.getElementById('geo-note-textarea').value = '';
        renderGeoNotes('todos');
      }
      function deleteGeoNote(id) {
        const notes = loadGeoNotes().filter(n => n.id !== id);
        saveGeoNotes(notes);
        const activeBtn = document.querySelector('#geo-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderGeoNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesGeo(type, btn) {
        document.querySelectorAll('#geo-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderGeoNotes(type);
      }
      function renderGeoNotes(filter) {
        let notes = loadGeoNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('geo-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteGeoNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ASTRONOMIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabAst(panelId, btn) {
        const panels = document.querySelectorAll('#view-astronomia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-astronomia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ASTRONOMIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const AST_NOTES_KEY = 'scientia_ast_notes';

      function loadAstNotes() {
        try { return JSON.parse(localStorage.getItem(AST_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveAstNotes(notes) {
        localStorage.setItem(AST_NOTES_KEY, JSON.stringify(notes));
        updateAstNotesCount();
      }
      function updateAstNotesCount() {
        const n = loadAstNotes().length;
        const el = document.getElementById('ast-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteAst() {
        const tag = document.getElementById('ast-note-tag-select').value;
        const ramo = document.getElementById('ast-note-ramo-select').value;
        const text = document.getElementById('ast-note-textarea').value.trim();
        if (!text) return;
        const notes = loadAstNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveAstNotes(notes);
        document.getElementById('ast-note-textarea').value = '';
        renderAstNotes('todos');
      }
      function deleteAstNote(id) {
        const notes = loadAstNotes().filter(n => n.id !== id);
        saveAstNotes(notes);
        const activeBtn = document.querySelector('#ast-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderAstNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesAst(type, btn) {
        document.querySelectorAll('#ast-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderAstNotes(type);
      }
      function renderAstNotes(filter) {
        let notes = loadAstNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('ast-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteAstNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ENGENHARIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabEng(panelId, btn) {
        const panels = document.querySelectorAll('#view-engenharia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-engenharia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ENGENHARIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const ENG_NOTES_KEY = 'scientia_eng_notes';

      function loadEngNotes() {
        try { return JSON.parse(localStorage.getItem(ENG_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveEngNotes(notes) {
        localStorage.setItem(ENG_NOTES_KEY, JSON.stringify(notes));
        updateEngNotesCount();
      }
      function updateEngNotesCount() {
        const n = loadEngNotes().length;
        const el = document.getElementById('eng-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteEng() {
        const tag = document.getElementById('eng-note-tag-select').value;
        const ramo = document.getElementById('eng-note-ramo-select').value;
        const text = document.getElementById('eng-note-textarea').value.trim();
        if (!text) return;
        const notes = loadEngNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveEngNotes(notes);
        document.getElementById('eng-note-textarea').value = '';
        renderEngNotes('todos');
      }
      function deleteEngNote(id) {
        const notes = loadEngNotes().filter(n => n.id !== id);
        saveEngNotes(notes);
        const activeBtn = document.querySelector('#eng-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderEngNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesEng(type, btn) {
        document.querySelectorAll('#eng-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderEngNotes(type);
      }
      function renderEngNotes(filter) {
        let notes = loadEngNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('eng-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteEngNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // PROBABILIDADE — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabProb(panelId, btn) {
        const panels = document.querySelectorAll('#view-probabilidade .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-probabilidade .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // PROBABILIDADE — ANOTAÇÕES
      // ════════════════════════════════════════
      const PROB_NOTES_KEY = 'scientia_prob_notes';

      function loadProbNotes() {
        try { return JSON.parse(localStorage.getItem(PROB_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveProbNotes(notes) {
        localStorage.setItem(PROB_NOTES_KEY, JSON.stringify(notes));
        updateProbNotesCount();
      }
      function updateProbNotesCount() {
        const n = loadProbNotes().length;
        const el = document.getElementById('prob-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteProb() {
        const tag = document.getElementById('prob-note-tag-select').value;
        const ramo = document.getElementById('prob-note-ramo-select').value;
        const text = document.getElementById('prob-note-textarea').value.trim();
        if (!text) return;
        const notes = loadProbNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveProbNotes(notes);
        document.getElementById('prob-note-textarea').value = '';
        renderProbNotes('todos');
      }
      function deleteProbNote(id) {
        const notes = loadProbNotes().filter(n => n.id !== id);
        saveProbNotes(notes);
        const activeBtn = document.querySelector('#prob-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderProbNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesProb(type, btn) {
        document.querySelectorAll('#prob-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderProbNotes(type);
      }
      function renderProbNotes(filter) {
        let notes = loadProbNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('prob-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteProbNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ZOOLOGIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabZoo(panelId, btn) {
        const panels = document.querySelectorAll('#view-zoologia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-zoologia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ZOOLOGIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const ZOO_NOTES_KEY = 'scientia_zoo_notes';

      function loadZooNotes() {
        try { return JSON.parse(localStorage.getItem(ZOO_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveZooNotes(notes) {
        localStorage.setItem(ZOO_NOTES_KEY, JSON.stringify(notes));
        updateZooNotesCount();
      }
      function updateZooNotesCount() {
        const n = loadZooNotes().length;
        const el = document.getElementById('zoo-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteZoo() {
        const tag = document.getElementById('zoo-note-tag-select').value;
        const ramo = document.getElementById('zoo-note-ramo-select').value;
        const text = document.getElementById('zoo-note-textarea').value.trim();
        if (!text) return;
        const notes = loadZooNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveZooNotes(notes);
        document.getElementById('zoo-note-textarea').value = '';
        renderZooNotes('todos');
      }
      function deleteZooNote(id) {
        const notes = loadZooNotes().filter(n => n.id !== id);
        saveZooNotes(notes);
        const activeBtn = document.querySelector('#zoo-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderZooNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesZoo(type, btn) {
        document.querySelectorAll('#zoo-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderZooNotes(type);
      }
      function renderZooNotes(filter) {
        let notes = loadZooNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('zoo-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteZooNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // LÓGICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabLog(panelId, btn) {
        const panels = document.querySelectorAll('#view-logica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-logica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // LÓGICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const LOG_NOTES_KEY = 'scientia_log_notes';

      function loadLogNotes() {
        try { return JSON.parse(localStorage.getItem(LOG_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveLogNotes(notes) {
        localStorage.setItem(LOG_NOTES_KEY, JSON.stringify(notes));
        updateLogNotesCount();
      }
      function updateLogNotesCount() {
        const n = loadLogNotes().length;
        const el = document.getElementById('log-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteLog() {
        const tag = document.getElementById('log-note-tag-select').value;
        const ramo = document.getElementById('log-note-ramo-select').value;
        const text = document.getElementById('log-note-textarea').value.trim();
        if (!text) return;
        const notes = loadLogNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveLogNotes(notes);
        document.getElementById('log-note-textarea').value = '';
        renderLogNotes('todos');
      }
      function deleteLogNote(id) {
        const notes = loadLogNotes().filter(n => n.id !== id);
        saveLogNotes(notes);
        const activeBtn = document.querySelector('#log-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderLogNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesLog(type, btn) {
        document.querySelectorAll('#log-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderLogNotes(type);
      }
      function renderLogNotes(filter) {
        let notes = loadLogNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('log-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteLogNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // FILOSOFIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabFil(panelId, btn) {
        const panels = document.querySelectorAll('#view-filosofia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-filosofia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // FILOSOFIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const FIL_NOTES_KEY = 'scientia_fil_notes';

      function loadFilNotes() {
        try { return JSON.parse(localStorage.getItem(FIL_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveFilNotes(notes) {
        localStorage.setItem(FIL_NOTES_KEY, JSON.stringify(notes));
        updateFilNotesCount();
      }
      function updateFilNotesCount() {
        const n = loadFilNotes().length;
        const el = document.getElementById('fil-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteFil() {
        const tag = document.getElementById('fil-note-tag-select').value;
        const ramo = document.getElementById('fil-note-ramo-select').value;
        const text = document.getElementById('fil-note-textarea').value.trim();
        if (!text) return;
        const notes = loadFilNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveFilNotes(notes);
        document.getElementById('fil-note-textarea').value = '';
        renderFilNotes('todos');
      }
      function deleteFilNote(id) {
        const notes = loadFilNotes().filter(n => n.id !== id);
        saveFilNotes(notes);
        const activeBtn = document.querySelector('#fil-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderFilNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesFil(type, btn) {
        document.querySelectorAll('#fil-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderFilNotes(type);
      }
      function renderFilNotes(filter) {
        let notes = loadFilNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('fil-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteFilNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ROBÓTICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabRob(panelId, btn) {
        const panels = document.querySelectorAll('#view-robotica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-robotica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ROBÓTICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const ROB_NOTES_KEY = 'scientia_rob_notes';

      function loadRobNotes() {
        try { return JSON.parse(localStorage.getItem(ROB_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveRobNotes(notes) {
        localStorage.setItem(ROB_NOTES_KEY, JSON.stringify(notes));
        updateRobNotesCount();
      }
      function updateRobNotesCount() {
        const n = loadRobNotes().length;
        const el = document.getElementById('rob-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteRob() {
        const tag = document.getElementById('rob-note-tag-select').value;
        const ramo = document.getElementById('rob-note-ramo-select').value;
        const text = document.getElementById('rob-note-textarea').value.trim();
        if (!text) return;
        const notes = loadRobNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveRobNotes(notes);
        document.getElementById('rob-note-textarea').value = '';
        renderRobNotes('todos');
      }
      function deleteRobNote(id) {
        const notes = loadRobNotes().filter(n => n.id !== id);
        saveRobNotes(notes);
        const activeBtn = document.querySelector('#rob-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderRobNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesRob(type, btn) {
        document.querySelectorAll('#rob-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderRobNotes(type);
      }
      function renderRobNotes(filter) {
        let notes = loadRobNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('rob-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteRobNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // QUÍMICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabQui(panelId, btn) {
        const panels = document.querySelectorAll('#view-quimica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-quimica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // QUÍMICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const QUI_NOTES_KEY = 'scientia_qui_notes';

      function loadQuiNotes() {
        try { return JSON.parse(localStorage.getItem(QUI_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveQuiNotes(notes) {
        localStorage.setItem(QUI_NOTES_KEY, JSON.stringify(notes));
        updateQuiNotesCount();
      }
      function updateQuiNotesCount() {
        const n = loadQuiNotes().length;
        const el = document.getElementById('qui-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteQui() {
        const tag = document.getElementById('qui-note-tag-select').value;
        const ramo = document.getElementById('qui-note-ramo-select').value;
        const text = document.getElementById('qui-note-textarea').value.trim();
        if (!text) return;
        const notes = loadQuiNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveQuiNotes(notes);
        document.getElementById('qui-note-textarea').value = '';
        renderQuiNotes('todos');
      }
      function deleteQuiNote(id) {
        const notes = loadQuiNotes().filter(n => n.id !== id);
        saveQuiNotes(notes);
        const activeBtn = document.querySelector('#qui-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderQuiNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesQui(type, btn) {
        document.querySelectorAll('#qui-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderQuiNotes(type);
      }
      function renderQuiNotes(filter) {
        let notes = loadQuiNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('qui-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteQuiNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ADMINISTRAÇÃO — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabAdm(panelId, btn) {
        const panels = document.querySelectorAll('#view-administracao .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-administracao .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ADMINISTRAÇÃO — ANOTAÇÕES
      // ════════════════════════════════════════
      const ADM_NOTES_KEY = 'scientia_adm_notes';

      function loadAdmNotes() {
        try { return JSON.parse(localStorage.getItem(ADM_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveAdmNotes(notes) {
        localStorage.setItem(ADM_NOTES_KEY, JSON.stringify(notes));
        updateAdmNotesCount();
      }
      function updateAdmNotesCount() {
        const n = loadAdmNotes().length;
        const el = document.getElementById('adm-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteAdm() {
        const tag = document.getElementById('adm-note-tag-select').value;
        const ramo = document.getElementById('adm-note-ramo-select').value;
        const text = document.getElementById('adm-note-textarea').value.trim();
        if (!text) return;
        const notes = loadAdmNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveAdmNotes(notes);
        document.getElementById('adm-note-textarea').value = '';
        renderAdmNotes('todos');
      }
      function deleteAdmNote(id) {
        const notes = loadAdmNotes().filter(n => n.id !== id);
        saveAdmNotes(notes);
        const activeBtn = document.querySelector('#adm-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderAdmNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesAdm(type, btn) {
        document.querySelectorAll('#adm-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderAdmNotes(type);
      }
      function renderAdmNotes(filter) {
        let notes = loadAdmNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('adm-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteAdmNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ESTATÍSTICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabEst(panelId, btn) {
        const panels = document.querySelectorAll('#view-estatistica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-estatistica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ESTATÍSTICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const EST_NOTES_KEY = 'scientia_est_notes';

      function loadEstNotes() {
        try { return JSON.parse(localStorage.getItem(EST_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveEstNotes(notes) {
        localStorage.setItem(EST_NOTES_KEY, JSON.stringify(notes));
        updateEstNotesCount();
      }
      function updateEstNotesCount() {
        const n = loadEstNotes().length;
        const el = document.getElementById('est-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteEst() {
        const tag = document.getElementById('est-note-tag-select').value;
        const ramo = document.getElementById('est-note-ramo-select').value;
        const text = document.getElementById('est-note-textarea').value.trim();
        if (!text) return;
        const notes = loadEstNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveEstNotes(notes);
        document.getElementById('est-note-textarea').value = '';
        renderEstNotes('todos');
      }
      function deleteEstNote(id) {
        const notes = loadEstNotes().filter(n => n.id !== id);
        saveEstNotes(notes);
        const activeBtn = document.querySelector('#est-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderEstNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesEst(type, btn) {
        document.querySelectorAll('#est-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderEstNotes(type);
      }
      function renderEstNotes(filter) {
        let notes = loadEstNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('est-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteEstNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // CÁLCULO — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabCal(panelId, btn) {
        const panels = document.querySelectorAll('#view-calculo .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-calculo .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // CÁLCULO — ANOTAÇÕES
      // ════════════════════════════════════════
      const CAL_NOTES_KEY = 'scientia_cal_notes';

      function loadCalNotes() {
        try { return JSON.parse(localStorage.getItem(CAL_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveCalNotes(notes) {
        localStorage.setItem(CAL_NOTES_KEY, JSON.stringify(notes));
        updateCalNotesCount();
      }
      function updateCalNotesCount() {
        const n = loadCalNotes().length;
        const el = document.getElementById('cal-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteCal() {
        const tag = document.getElementById('cal-note-tag-select').value;
        const ramo = document.getElementById('cal-note-ramo-select').value;
        const text = document.getElementById('cal-note-textarea').value.trim();
        if (!text) return;
        const notes = loadCalNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveCalNotes(notes);
        document.getElementById('cal-note-textarea').value = '';
        renderCalNotes('todos');
      }
      function deleteCalNote(id) {
        const notes = loadCalNotes().filter(n => n.id !== id);
        saveCalNotes(notes);
        const activeBtn = document.querySelector('#cal-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderCalNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesCal(type, btn) {
        document.querySelectorAll('#cal-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderCalNotes(type);
      }
      function renderCalNotes(filter) {
        let notes = loadCalNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('cal-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteCalNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // CONTABILIDADE — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabCont(panelId, btn) {
        const panels = document.querySelectorAll('#view-contabilidade .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-contabilidade .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // CONTABILIDADE — ANOTAÇÕES
      // ════════════════════════════════════════
      const CONT_NOTES_KEY = 'scientia_cont_notes';

      function loadContNotes() {
        try { return JSON.parse(localStorage.getItem(CONT_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveContNotes(notes) {
        localStorage.setItem(CONT_NOTES_KEY, JSON.stringify(notes));
        updateContNotesCount();
      }
      function updateContNotesCount() {
        const n = loadContNotes().length;
        const el = document.getElementById('cont-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteCont() {
        const tag = document.getElementById('cont-note-tag-select').value;
        const ramo = document.getElementById('cont-note-ramo-select').value;
        const text = document.getElementById('cont-note-textarea').value.trim();
        if (!text) return;
        const notes = loadContNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveContNotes(notes);
        document.getElementById('cont-note-textarea').value = '';
        renderContNotes('todos');
      }
      function deleteContNote(id) {
        const notes = loadContNotes().filter(n => n.id !== id);
        saveContNotes(notes);
        const activeBtn = document.querySelector('#cont-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderContNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesCont(type, btn) {
        document.querySelectorAll('#cont-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderContNotes(type);
      }
      function renderContNotes(filter) {
        let notes = loadContNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('cont-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteContNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // DIREITO — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabDir(panelId, btn) {
        const panels = document.querySelectorAll('#view-direito .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-direito .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // DIREITO — ANOTAÇÕES
      // ════════════════════════════════════════
      const DIR_NOTES_KEY = 'scientia_dir_notes';

      function loadDirNotes() {
        try { return JSON.parse(localStorage.getItem(DIR_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveDirNotes(notes) {
        localStorage.setItem(DIR_NOTES_KEY, JSON.stringify(notes));
        updateDirNotesCount();
      }
      function updateDirNotesCount() {
        const n = loadDirNotes().length;
        const el = document.getElementById('dir-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteDir() {
        const tag = document.getElementById('dir-note-tag-select').value;
        const ramo = document.getElementById('dir-note-ramo-select').value;
        const text = document.getElementById('dir-note-textarea').value.trim();
        if (!text) return;
        const notes = loadDirNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveDirNotes(notes);
        document.getElementById('dir-note-textarea').value = '';
        renderDirNotes('todos');
      }
      function deleteDirNote(id) {
        const notes = loadDirNotes().filter(n => n.id !== id);
        saveDirNotes(notes);
        const activeBtn = document.querySelector('#dir-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderDirNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesDir(type, btn) {
        document.querySelectorAll('#dir-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderDirNotes(type);
      }
      function renderDirNotes(filter) {
        let notes = loadDirNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('dir-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteDirNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // BIOLOGIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabBio(panelId, btn) {
        const panels = document.querySelectorAll('#view-biologia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-biologia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // BIOLOGIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const BIO_NOTES_KEY = 'scientia_bio_notes';

      function loadBioNotes() {
        try { return JSON.parse(localStorage.getItem(BIO_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveBioNotes(notes) {
        localStorage.setItem(BIO_NOTES_KEY, JSON.stringify(notes));
        updateBioNotesCount();
      }
      function updateBioNotesCount() {
        const n = loadBioNotes().length;
        const el = document.getElementById('bio-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteBio() {
        const tag = document.getElementById('bio-note-tag-select').value;
        const ramo = document.getElementById('bio-note-ramo-select').value;
        const text = document.getElementById('bio-note-textarea').value.trim();
        if (!text) return;
        const notes = loadBioNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveBioNotes(notes);
        document.getElementById('bio-note-textarea').value = '';
        renderBioNotes('todos');
      }
      function deleteBioNote(id) {
        const notes = loadBioNotes().filter(n => n.id !== id);
        saveBioNotes(notes);
        const activeBtn = document.querySelector('#bio-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderBioNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesBio(type, btn) {
        document.querySelectorAll('#bio-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderBioNotes(type);
      }
      function renderBioNotes(filter) {
        let notes = loadBioNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('bio-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteBioNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // GENÉTICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabGen(panelId, btn) {
        const panels = document.querySelectorAll('#view-genetica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-genetica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // GENÉTICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const GEN_NOTES_KEY = 'scientia_gen_notes';

      function loadGenNotes() {
        try { return JSON.parse(localStorage.getItem(GEN_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveGenNotes(notes) {
        localStorage.setItem(GEN_NOTES_KEY, JSON.stringify(notes));
        updateGenNotesCount();
      }
      function updateGenNotesCount() {
        const n = loadGenNotes().length;
        const el = document.getElementById('gen-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteGen() {
        const tag = document.getElementById('gen-note-tag-select').value;
        const ramo = document.getElementById('gen-note-ramo-select').value;
        const text = document.getElementById('gen-note-textarea').value.trim();
        if (!text) return;
        const notes = loadGenNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveGenNotes(notes);
        document.getElementById('gen-note-textarea').value = '';
        renderGenNotes('todos');
      }
      function deleteGenNote(id) {
        const notes = loadGenNotes().filter(n => n.id !== id);
        saveGenNotes(notes);
        const activeBtn = document.querySelector('#gen-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderGenNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesGen(type, btn) {
        document.querySelectorAll('#gen-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderGenNotes(type);
      }
      function renderGenNotes(filter) {
        let notes = loadGenNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('gen-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteGenNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // NEUROCIÊNCIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabNeu(panelId, btn) {
        const panels = document.querySelectorAll('#view-neurociencia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-neurociencia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // NEUROCIÊNCIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const NEU_NOTES_KEY = 'scientia_neu_notes';

      function loadNeuNotes() {
        try { return JSON.parse(localStorage.getItem(NEU_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveNeuNotes(notes) {
        localStorage.setItem(NEU_NOTES_KEY, JSON.stringify(notes));
        updateNeuNotesCount();
      }
      function updateNeuNotesCount() {
        const n = loadNeuNotes().length;
        const el = document.getElementById('neu-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteNeu() {
        const tag = document.getElementById('neu-note-tag-select').value;
        const ramo = document.getElementById('neu-note-ramo-select').value;
        const text = document.getElementById('neu-note-textarea').value.trim();
        if (!text) return;
        const notes = loadNeuNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveNeuNotes(notes);
        document.getElementById('neu-note-textarea').value = '';
        renderNeuNotes('todos');
      }
      function deleteNeuNote(id) {
        const notes = loadNeuNotes().filter(n => n.id !== id);
        saveNeuNotes(notes);
        const activeBtn = document.querySelector('#neu-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderNeuNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesNeu(type, btn) {
        document.querySelectorAll('#neu-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderNeuNotes(type);
      }
      function renderNeuNotes(filter) {
        let notes = loadNeuNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('neu-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteNeuNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // ANATOMIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabAna(panelId, btn) {
        const panels = document.querySelectorAll('#view-anatomia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-anatomia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ANATOMIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const ANA_NOTES_KEY = 'scientia_ana_notes';

      function loadAnaNotes() {
        try { return JSON.parse(localStorage.getItem(ANA_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveAnaNotes(notes) {
        localStorage.setItem(ANA_NOTES_KEY, JSON.stringify(notes));
        updateAnaNotesCount();
      }
      function updateAnaNotesCount() {
        const n = loadAnaNotes().length;
        const el = document.getElementById('ana-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteAna() {
        const tag = document.getElementById('ana-note-tag-select').value;
        const ramo = document.getElementById('ana-note-ramo-select').value;
        const text = document.getElementById('ana-note-textarea').value.trim();
        if (!text) return;
        const notes = loadAnaNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveAnaNotes(notes);
        document.getElementById('ana-note-textarea').value = '';
        renderAnaNotes('todos');
      }
      function deleteAnaNote(id) {
        const notes = loadAnaNotes().filter(n => n.id !== id);
        saveAnaNotes(notes);
        const activeBtn = document.querySelector('#ana-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderAnaNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesAna(type, btn) {
        document.querySelectorAll('#ana-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderAnaNotes(type);
      }
      function renderAnaNotes(filter) {
        let notes = loadAnaNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('ana-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteAnaNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // LÍNGUA PORTUGUESA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabPor(panelId, btn) {
        const panels = document.querySelectorAll('#view-portugues .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-portugues .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // LÍNGUA PORTUGUESA — ANOTAÇÕES
      // ════════════════════════════════════════
      const POR_NOTES_KEY = 'scientia_por_notes';

      function loadPorNotes() {
        try { return JSON.parse(localStorage.getItem(POR_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function savePorNotes(notes) {
        localStorage.setItem(POR_NOTES_KEY, JSON.stringify(notes));
        updatePorNotesCount();
      }
      function updatePorNotesCount() {
        const n = loadPorNotes().length;
        const el = document.getElementById('por-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNotePor() {
        const tag = document.getElementById('por-note-tag-select').value;
        const ramo = document.getElementById('por-note-ramo-select').value;
        const text = document.getElementById('por-note-textarea').value.trim();
        if (!text) return;
        const notes = loadPorNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        savePorNotes(notes);
        document.getElementById('por-note-textarea').value = '';
        renderPorNotes('todos');
      }
      function deletePorNote(id) {
        const notes = loadPorNotes().filter(n => n.id !== id);
        savePorNotes(notes);
        const activeBtn = document.querySelector('#por-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderPorNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesPor(type, btn) {
        document.querySelectorAll('#por-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderPorNotes(type);
      }
      function renderPorNotes(filter) {
        let notes = loadPorNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('por-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deletePorNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // LINGUÍSTICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabLin(panelId, btn) {
        const panels = document.querySelectorAll('#view-linguistica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-linguistica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // LINGUÍSTICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const LIN_NOTES_KEY = 'scientia_lin_notes';

      function loadLinNotes() {
        try { return JSON.parse(localStorage.getItem(LIN_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveLinNotes(notes) {
        localStorage.setItem(LIN_NOTES_KEY, JSON.stringify(notes));
        updateLinNotesCount();
      }
      function updateLinNotesCount() {
        const n = loadLinNotes().length;
        const el = document.getElementById('lin-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteLin() {
        const tag = document.getElementById('lin-note-tag-select').value;
        const ramo = document.getElementById('lin-note-ramo-select').value;
        const text = document.getElementById('lin-note-textarea').value.trim();
        if (!text) return;
        const notes = loadLinNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveLinNotes(notes);
        document.getElementById('lin-note-textarea').value = '';
        renderLinNotes('todos');
      }
      function deleteLinNote(id) {
        const notes = loadLinNotes().filter(n => n.id !== id);
        saveLinNotes(notes);
        const activeBtn = document.querySelector('#lin-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderLinNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesLin(type, btn) {
        document.querySelectorAll('#lin-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderLinNotes(type);
      }
      function renderLinNotes(filter) {
        let notes = loadLinNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('lin-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteLinNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // FÍSICA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabFis(panelId, btn) {
        const panels = document.querySelectorAll('#view-fisica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-fisica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // FÍSICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const FIS_NOTES_KEY = 'scientia_fis_notes';

      function loadFisNotes() {
        try { return JSON.parse(localStorage.getItem(FIS_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveFisNotes(notes) {
        localStorage.setItem(FIS_NOTES_KEY, JSON.stringify(notes));
        updateFisNotesCount();
      }
      function updateFisNotesCount() {
        const n = loadFisNotes().length;
        const el = document.getElementById('fis-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteFis() {
        const tag = document.getElementById('fis-note-tag-select').value;
        const ramo = document.getElementById('fis-note-ramo-select').value;
        const text = document.getElementById('fis-note-textarea').value.trim();
        if (!text) return;
        const notes = loadFisNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveFisNotes(notes);
        document.getElementById('fis-note-textarea').value = '';
        renderFisNotes('todos');
      }
      function deleteFisNote(id) {
        const notes = loadFisNotes().filter(n => n.id !== id);
        saveFisNotes(notes);
        const activeBtn = document.querySelector('#fis-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderFisNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesFis(type, btn) {
        document.querySelectorAll('#fis-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderFisNotes(type);
      }
      function renderFisNotes(filter) {
        let notes = loadFisNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('fis-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteFisNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // FISIOLOGIA — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabFsl(panelId, btn) {
        const panels = document.querySelectorAll('#view-fisiologia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-fisiologia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // FISIOLOGIA — ANOTAÇÕES
      // ════════════════════════════════════════
      const FSL_NOTES_KEY = 'scientia_fsl_notes';

      function loadFslNotes() {
        try { return JSON.parse(localStorage.getItem(FSL_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveFslNotes(notes) {
        localStorage.setItem(FSL_NOTES_KEY, JSON.stringify(notes));
        updateFslNotesCount();
      }
      function updateFslNotesCount() {
        const n = loadFslNotes().length;
        const el = document.getElementById('fsl-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteFsl() {
        const tag = document.getElementById('fsl-note-tag-select').value;
        const ramo = document.getElementById('fsl-note-ramo-select').value;
        const text = document.getElementById('fsl-note-textarea').value.trim();
        if (!text) return;
        const notes = loadFslNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveFslNotes(notes);
        document.getElementById('fsl-note-textarea').value = '';
        renderFslNotes('todos');
      }
      function deleteFslNote(id) {
        const notes = loadFslNotes().filter(n => n.id !== id);
        saveFslNotes(notes);
        const activeBtn = document.querySelector('#fsl-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderFslNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesFsl(type, btn) {
        document.querySelectorAll('#fsl-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderFslNotes(type);
      }
      function renderFslNotes(filter) {
        let notes = loadFslNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('fsl-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteFslNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // HISTÓRIA MEDIEVAL (ramo de História) — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabMedv(panelId, btn) {
        const panels = document.querySelectorAll('#view-hist-medieval .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-hist-medieval .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // HISTÓRIA MEDIEVAL — ANOTAÇÕES
      // ════════════════════════════════════════
      const MEDV_NOTES_KEY = 'scientia_medv_notes';

      function loadMedvNotes() {
        try { return JSON.parse(localStorage.getItem(MEDV_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveMedvNotes(notes) {
        localStorage.setItem(MEDV_NOTES_KEY, JSON.stringify(notes));
        updateMedvNotesCount();
      }
      function updateMedvNotesCount() {
        const n = loadMedvNotes().length;
        const el = document.getElementById('medv-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteMedv() {
        const tag = document.getElementById('medv-note-tag-select').value;
        const ramo = document.getElementById('medv-note-ramo-select').value;
        const text = document.getElementById('medv-note-textarea').value.trim();
        if (!text) return;
        const notes = loadMedvNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveMedvNotes(notes);
        document.getElementById('medv-note-textarea').value = '';
        renderMedvNotes('todos');
      }
      function deleteMedvNote(id) {
        const notes = loadMedvNotes().filter(n => n.id !== id);
        saveMedvNotes(notes);
        const activeBtn = document.querySelector('#medv-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderMedvNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesMedv(type, btn) {
        document.querySelectorAll('#medv-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderMedvNotes(type);
      }
      function renderMedvNotes(filter) {
        let notes = loadMedvNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('medv-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteMedvNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      // ════════════════════════════════════════
      // HISTÓRIA POLÍTICA (ramo de História) — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabHPol(panelId, btn) {
        const panels = document.querySelectorAll('#view-hist-politica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-hist-politica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // HISTÓRIA POLÍTICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const HPOL_NOTES_KEY = 'scientia_hpol_notes';

      function loadHPolNotes() {
        try { return JSON.parse(localStorage.getItem(HPOL_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveHPolNotes(notes) {
        localStorage.setItem(HPOL_NOTES_KEY, JSON.stringify(notes));
        updateHPolNotesCount();
      }
      function updateHPolNotesCount() {
        const n = loadHPolNotes().length;
        const el = document.getElementById('hpol-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteHPol() {
        const tag = document.getElementById('hpol-note-tag-select').value;
        const ramo = document.getElementById('hpol-note-ramo-select').value;
        const text = document.getElementById('hpol-note-textarea').value.trim();
        if (!text) return;
        const notes = loadHPolNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveHPolNotes(notes);
        document.getElementById('hpol-note-textarea').value = '';
        renderHPolNotes('todos');
      }
      function deleteHPolNote(id) {
        const notes = loadHPolNotes().filter(n => n.id !== id);
        saveHPolNotes(notes);
        const activeBtn = document.querySelector('#hpol-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderHPolNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesHPol(type, btn) {
        document.querySelectorAll('#hpol-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderHPolNotes(type);
      }
      function renderHPolNotes(filter) {
        let notes = loadHPolNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('hpol-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteHPolNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }

      function switchTabHPais(panelId, btn) {
        const panels = document.querySelectorAll('#view-hist-paises .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-hist-paises .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // A POLÍTICA DOS PAÍSES — ANOTAÇÕES
      // ════════════════════════════════════════
      const HPAIS_NOTES_KEY = 'scientia_hpais_notes';

      function loadHPaisNotes() {
        try { return JSON.parse(localStorage.getItem(HPAIS_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveHPaisNotes(notes) {
        localStorage.setItem(HPAIS_NOTES_KEY, JSON.stringify(notes));
        updateHPaisNotesCount();
      }
      function updateHPaisNotesCount() {
        const n = loadHPaisNotes().length;
        const el = document.getElementById('hpais-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteHPais() {
        const tag = document.getElementById('hpais-note-tag-select').value;
        const ramo = document.getElementById('hpais-note-ramo-select').value;
        const text = document.getElementById('hpais-note-textarea').value.trim();
        if (!text) return;
        const notes = loadHPaisNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveHPaisNotes(notes);
        document.getElementById('hpais-note-textarea').value = '';
        renderHPaisNotes('todos');
      }
      function deleteHPaisNote(id) {
        const notes = loadHPaisNotes().filter(n => n.id !== id);
        saveHPaisNotes(notes);
        const activeBtn = document.querySelector('#hpais-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderHPaisNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesHPais(type, btn) {
        document.querySelectorAll('#hpais-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderHPaisNotes(type);
      }
      function renderHPaisNotes(filter) {
        let notes = loadHPaisNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('hpais-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag === 'personagem' ? 'figura histórica' : n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteHPaisNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }

      function switchTabHBr(panelId, btn) {
        const panels = document.querySelectorAll('#view-hist-brasil .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-hist-brasil .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // POLÍTICA DO BRASIL — ANOTAÇÕES
      // ════════════════════════════════════════
      const HBR_NOTES_KEY = 'scientia_hbr_notes';

      function loadHBrNotes() {
        try { return JSON.parse(localStorage.getItem(HBR_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveHBrNotes(notes) {
        localStorage.setItem(HBR_NOTES_KEY, JSON.stringify(notes));
        updateHBrNotesCount();
      }
      function updateHBrNotesCount() {
        const n = loadHBrNotes().length;
        const el = document.getElementById('hbr-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteHBr() {
        const tag = document.getElementById('hbr-note-tag-select').value;
        const ramo = document.getElementById('hbr-note-ramo-select').value;
        const text = document.getElementById('hbr-note-textarea').value.trim();
        if (!text) return;
        const notes = loadHBrNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveHBrNotes(notes);
        document.getElementById('hbr-note-textarea').value = '';
        renderHBrNotes('todos');
      }
      function deleteHBrNote(id) {
        const notes = loadHBrNotes().filter(n => n.id !== id);
        saveHBrNotes(notes);
        const activeBtn = document.querySelector('#hbr-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderHBrNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesHBr(type, btn) {
        document.querySelectorAll('#hbr-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderHBrNotes(type);
      }
      function renderHBrNotes(filter) {
        let notes = loadHBrNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('hbr-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag === 'personagem' ? 'figura histórica' : n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteHBrNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }

      // ════════════════════════════════════════
      // A POLÍTICA DOS PAÍSES — FILTRO E BUSCA
      // ════════════════════════════════════════
      let hpaisCont = 'todos';
      function hpaisNorm(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
      function applyPaisesFilter() {
        const q = hpaisNorm((document.getElementById('hpais-search') || { value: '' }).value.trim());
        let shown = 0;
        document.querySelectorAll('#hpais-grid .branch-card').forEach(c => {
          const ok = (hpaisCont === 'todos' || c.dataset.cont === hpaisCont) && (!q || c.dataset.nome.indexOf(q) !== -1);
          c.style.display = ok ? '' : 'none';
          if (ok) shown++;
        });
        const cnt = document.getElementById('hpais-count');
        if (cnt) cnt.textContent = shown;
        const emp = document.getElementById('hpais-empty');
        if (emp) emp.style.display = shown ? 'none' : '';
      }
      function filterPaises(cont, btn) {
        hpaisCont = cont;
        document.querySelectorAll('#hpais-cont-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        applyPaisesFilter();
      }
      function searchPaises() { applyPaisesFilter(); }

      // ════════════════════════════════════════
      // IDEOLOGIAS POLÍTICAS (ramo de Ciência Política) — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabIde(panelId, btn) {
        const panels = document.querySelectorAll('#view-pol-ideologias .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-pol-ideologias .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // IDEOLOGIAS POLÍTICAS — ANOTAÇÕES
      // ════════════════════════════════════════
      const IDE_NOTES_KEY = 'scientia_ide_notes';

      function loadIdeNotes() {
        try { return JSON.parse(localStorage.getItem(IDE_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveIdeNotes(notes) {
        localStorage.setItem(IDE_NOTES_KEY, JSON.stringify(notes));
        updateIdeNotesCount();
      }
      function updateIdeNotesCount() {
        const n = loadIdeNotes().length;
        const el = document.getElementById('ide-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteIde() {
        const tag = document.getElementById('ide-note-tag-select').value;
        const ramo = document.getElementById('ide-note-ramo-select').value;
        const text = document.getElementById('ide-note-textarea').value.trim();
        if (!text) return;
        const notes = loadIdeNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveIdeNotes(notes);
        document.getElementById('ide-note-textarea').value = '';
        renderIdeNotes('todos');
      }
      function deleteIdeNote(id) {
        const notes = loadIdeNotes().filter(n => n.id !== id);
        saveIdeNotes(notes);
        const activeBtn = document.querySelector('#ide-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderIdeNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesIde(type, btn) {
        document.querySelectorAll('#ide-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderIdeNotes(type);
      }
      function renderIdeNotes(filter) {
        let notes = loadIdeNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('ide-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteIdeNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }

      // ════════════════════════════════════════
      // COMUNISMO (ramo de Ideologias Políticas) — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabCom(panelId, btn) {
        const panels = document.querySelectorAll('#view-pol-comunismo .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-pol-comunismo .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // CONSERVADORISMO (ramo de Ideologias Políticas) — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabCons(panelId, btn) {
        const panels = document.querySelectorAll('#view-pol-conservadorismo .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-pol-conservadorismo .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // CIÊNCIA MILITAR (matéria) — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabMil(panelId, btn) {
        const panels = document.querySelectorAll('#view-militar .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-militar .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // CIÊNCIA MILITAR — ANOTAÇÕES
      // ════════════════════════════════════════
      const MIL_NOTES_KEY = 'scientia_mil_notes';

      function loadMilNotes() {
        try { return JSON.parse(localStorage.getItem(MIL_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveMilNotes(notes) {
        localStorage.setItem(MIL_NOTES_KEY, JSON.stringify(notes));
        updateMilNotesCount();
      }
      function updateMilNotesCount() {
        const n = loadMilNotes().length;
        const el = document.getElementById('mil-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteMil() {
        const tag = document.getElementById('mil-note-tag-select').value;
        const ramo = document.getElementById('mil-note-ramo-select').value;
        const text = document.getElementById('mil-note-textarea').value.trim();
        if (!text) return;
        const notes = loadMilNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveMilNotes(notes);
        document.getElementById('mil-note-textarea').value = '';
        renderMilNotes('todos');
      }
      function deleteMilNote(id) {
        const notes = loadMilNotes().filter(n => n.id !== id);
        saveMilNotes(notes);
        const activeBtn = document.querySelector('#mil-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderMilNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesMil(type, btn) {
        document.querySelectorAll('#mil-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderMilNotes(type);
      }
      function renderMilNotes(filter) {
        let notes = loadMilNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('mil-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteMilNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }

      // ════════════════════════════════════════
      // JUSTIÇA, SUPLÍCIOS E PUNIÇÃO (ramo de História Medieval) — TAB SWITCHING
      // ════════════════════════════════════════
      function switchTabJus(panelId, btn) {
        const panels = document.querySelectorAll('#view-hist-justica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-hist-justica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      function switchTabEngEl(panelId, btn) {
        const panels = document.querySelectorAll('#view-eng-eletrica .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-eng-eletrica .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      /* ── Engenharia de Produtos: busca + índice A–Z / 0–9 ── */
      var prodLetraAtual = '';
      function prodNorm(t) {
        return (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      }
      function prodInicial(item) {
        var c = prodNorm(item.getAttribute('data-nome')).charAt(0).toUpperCase();
        return c;
      }
      function prodFiltrar() {
        var inp = document.getElementById('prod-search-input');
        var q = prodNorm(inp ? inp.value : '').trim();
        var clr = document.getElementById('prod-search-clear');
        if (clr) clr.classList.toggle('show', q.length > 0);
        var itens = document.querySelectorAll('#prod-lista .manual-item');
        var vis = 0;
        itens.forEach(function (it) {
          var alvo = prodNorm(it.getAttribute('data-nome') + ' ' + (it.getAttribute('data-busca') || '') + ' ' + it.textContent);
          var okQ = !q || alvo.indexOf(q) !== -1;
          var okL = !prodLetraAtual || prodInicial(it) === prodLetraAtual;
          var ok = okQ && okL;
          it.style.display = ok ? '' : 'none';
          if (ok) vis++;
        });
        var st = document.getElementById('prod-status');
        if (st) st.textContent = vis + (vis === 1 ? ' produto' : ' produtos') + (prodLetraAtual ? ' · letra ' + prodLetraAtual : '') + (q ? ' · busca "' + inp.value.trim() + '"' : '');
        var vz = document.getElementById('prod-vazio');
        if (vz) vz.style.display = vis === 0 ? 'block' : 'none';
      }
      function prodLetra(l, btn) {
        prodLetraAtual = (l === prodLetraAtual) ? '' : l;
        var todos = document.querySelectorAll('#prod-az .prod-az-btn');
        todos.forEach(function (b) {
          var on = prodLetraAtual ? b.getAttribute('data-l') === prodLetraAtual : b.getAttribute('data-l') === '';
          b.classList.toggle('on', on);
        });
        prodFiltrar();
      }
      function prodLimpar() {
        var inp = document.getElementById('prod-search-input');
        if (inp) { inp.value = ''; inp.focus(); }
        prodFiltrar();
      }
      function prodIndiceInit() {
        var iniciais = {};
        document.querySelectorAll('#prod-lista .manual-item').forEach(function (it) { iniciais[prodInicial(it)] = true; });
        document.querySelectorAll('#prod-az .prod-az-btn').forEach(function (b) {
          var l = b.getAttribute('data-l');
          if (l === '') return;
          var has = !!iniciais[l];
          b.classList.toggle('has', has);
          b.disabled = !has;
        });
        prodFiltrar();
      }
      prodIndiceInit();

      /* ── Peças do Controle PlayStation 5: dados + motor (pastas empilhadas) ──
         Para adicionar uma peça: acrescente um objeto em PC_PECAS_PS5.
         Campos: id, nome, cat, icone, img (webp ~720 px de largura), resumo, qtd,
         ficha [{k, v, alerta?, larga?}], liga [ids de outras peças]. Tudo é opcional, menos id/nome/cat. */
      (function () {
        'use strict';
        var PC_PECAS_PS5 = [
          { id: 'carcaca', nome: 'Carcaça', cat: 'Estrutura', icone: '🛡️', img: 'img/produtos/pecas/carcaca.webp',
            resumo: 'Duas conchas de plástico (frontal e traseira) que fecham o controle e sustentam os grips.',
            ficha: [
              { k: 'Material', v: 'Plástico ABS' },
              { k: 'Como abre', v: 'Parafusos Phillips escondidos sob os grips emborrachados e sob um friso plástico na parte de baixo, que se solta com uma espátula' },
              { k: 'Grips', v: 'Textura em relevo com os símbolos do PlayStation, só atrás e nas laterais', larga: true }
            ], liga: ['placa'] },
          { id: 'placa', nome: 'Placa principal', cat: 'Eletrônica', icone: '🧠',  img: 'img/produtos/pecas/placa-principal.webp',
            resumo: 'A placa-mãe do controle: onde se ligam bateria, analógicos, atuadores, gatilhos e a porta USB-C.',
            ficha: [
              { k: 'Códigos de revisão', v: 'BDM-010, BDM-020 ou BDM-030, conforme o lote' },
              { k: 'Antes de comprar reposição', v: 'Conferir o modelo exato atrás do controle: o layout interno muda entre revisões', alerta: true }
            ], liga: ['bateria', 'analogico', 'atuador', 'gatilho'] },
          { id: 'bateria', nome: 'Bateria', cat: 'Energia', icone: '🔋', img: 'img/produtos/pecas/bateria.webp',
            resumo: 'Bateria de íon-lítio presa num compartimento plástico próprio.',
            ficha: [
              { k: 'Especificação', v: '3,65 V, cerca de 1.560 mAh (aprox. 5,7 Wh)' },
              { k: 'Ligação', v: 'Par de fios com conector — sai sem solda' },
              { k: 'Atenção', v: 'O manual da Sony diz que a bateria é integrada e só deve ser substituída por profissionais qualificados', alerta: true, larga: true }
            ], liga: ['placa'] },
          { id: 'analogico', nome: 'Módulo do analógico', cat: 'Controle', icone: '🕹️', qtd: 2, img: 'img/produtos/pecas/modulo-analogico.webp',
            resumo: 'Cada analógico é um módulo potenciométrico, do mesmo tipo usado no DualShock 4 (herdado, não redesenhado).',
            ficha: [
              { k: 'Ligação', v: 'Soldado direto na placa, sem conector removível: a troca é trabalhosa' },
              { k: 'Falha comum', v: 'Stick drift, por desgaste da trilha do potenciômetro', alerta: true }
            ], liga: ['placa'] },
          { id: 'atuador', nome: 'Atuador háptico', cat: 'Háptico', icone: '📳', qtd: 2, img: 'img/produtos/pecas/atuador-haptico.webp',
            resumo: 'Motor de bobina de voz (o mesmo princípio de um alto-falante, sem som audível) que gera o feedback háptico.',
            ficha: [
              { k: 'Modelos mais antigos', v: 'FCC ID terminado em "1": fios soldados direto na placa' },
              { k: 'Modelos mais novos', v: 'FCC ID terminado em "A" (e DualSense Edge): cabo com conector JST plugável, troca sem solda' }
            ], liga: ['placa'] },
          { id: 'gatilho', nome: 'Gatilho adaptativo (R2/L2)', cat: 'Háptico', icone: '🎯', qtd: 2, img: 'img/produtos/pecas/gatilho-adaptativo.webp',
            resumo: 'Um motor pequeno acoplado a uma engrenagem, com um sensor que mede a rotação em tempo real: é essa leitura que deixa o jogo variar a resistência do gatilho.',
            ficha: [
              { k: 'Ligação', v: 'Cabo flex (ribbon) com conector, 16 pinos e cerca de 8,5 mm de largura — plugável, sem solda' }
            ], liga: ['placa', 'atuador'] }
        ];

        var raiz = document.getElementById('pc-lista');
        if (!raiz) return;
        var chips = document.getElementById('pc-chips');
        var busca = document.getElementById('pc-busca');
        var contador = document.getElementById('pc-count');
        var vazio = document.getElementById('pc-vazio');
        var catAtual = '';

        function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
        function norm(t) { return (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
        function porId(id) { return PC_PECAS_PS5.filter(function (x) { return x.id === id; })[0]; }

        raiz.innerHTML = PC_PECAS_PS5.map(function (it, n) {
          var bid = 'pc-b-' + it.id, src = esc(it.img || '');
          var ficha = (it.ficha || []).map(function (f) {
            return '<div class="pc-ficha-i' + (f.alerta ? ' alerta' : '') + (f.larga ? ' larga' : '') + '"><div class="pc-ficha-k">' + esc(f.k) + '</div><div class="pc-ficha-v">' + esc(f.v) + '</div></div>';
          }).join('');
          var liga = (it.liga || []).map(function (id) { var o = porId(id); return o ? '<button type="button" class="pc-liga-b" data-go="' + esc(id) + '">' + esc(o.nome) + '</button>' : ''; }).join('');
          return '<div class="pc-f" data-id="' + esc(it.id) + '" data-cat="' + esc(it.cat) + '" style="--i:' + n + '">' +
            '<span class="pc-ft">' + String(n + 1).padStart(2, '0') + '</span>' +
            '<div class="pc-fx">' +
            (src ? '<img class="pc-bg" src="' + src + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : '') +
            '<button type="button" class="pc-fh" aria-expanded="false" aria-controls="' + bid + '"><span class="pc-th">' + esc(it.icone || '🔩') + '</span>' +
            '<span class="pc-fl">' + esc(it.nome) + (it.qtd ? '<span class="pc-qtd">× ' + esc(it.qtd) + '</span>' : '') + '</span><span class="pc-cat">' + esc(it.cat) + '</span><span class="pc-fc" aria-hidden="true">▾</span></button>' +
            '<div class="pc-fb" id="' + bid + '" inert><div class="pc-fi"><div class="pc-corpo">' +
            '<div class="pc-img sem">' + (src ? '<img src="' + src + '" alt="' + esc(it.nome) + '" loading="lazy" onload="this.parentNode.classList.remove(\'sem\');this.parentNode.classList.add(\'ok\')" onerror="this.style.display=\'none\'">' : '') +
            '<div class="pc-ph"><span class="pc-ph-ico">🖼️</span><span class="pc-ph-t">Espaço reservado — imagem da peça (720 px de largura)</span><span class="pc-ph-s">WEBP · ' + (src || 'img/produtos/pecas/' + esc(it.id) + '.webp') + '</span></div></div>' +
            (it.resumo ? '<p class="pc-resumo">' + esc(it.resumo) + '</p>' : '') +
            (ficha ? '<div class="pc-ficha">' + ficha + '</div>' : '') +
            (liga ? '<div class="pc-liga"><span class="pc-liga-k">Conecta com</span>' + liga + '</div>' : '') +
            '</div></div></div></div></div>';
        }).join('');

        var cats = []; PC_PECAS_PS5.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
        chips.innerHTML = ['Todas'].concat(cats).map(function (c, i) { return '<button type="button" class="pc-chip' + (i === 0 ? ' on' : '') + '" data-cat="' + (i === 0 ? '' : esc(c)) + '">' + esc(c) + '</button>'; }).join('');

        function abrirFecha(f, on) {
          f.classList.toggle('open', on);
          f.querySelector('.pc-fh').setAttribute('aria-expanded', on);
          f.querySelector('.pc-fb').inert = !on;
        }
        function filtrar() {
          var q = norm(busca.value).trim(), k = 0, total = 0;
          raiz.querySelectorAll('.pc-f').forEach(function (f) {
            var it = porId(f.getAttribute('data-id'));
            var texto = norm(it.nome + ' ' + it.cat + ' ' + (it.resumo || '') + ' ' + (it.ficha || []).map(function (x) { return x.k + ' ' + x.v; }).join(' '));
            var ok = (!catAtual || it.cat === catAtual) && (!q || texto.indexOf(q) !== -1);
            f.hidden = !ok;
            if (ok) {
              total++;
              f.classList.toggle('pc-first', k === 0);
              f.classList.toggle('pc-k0', k % 3 === 0);
              f.style.setProperty('--tabx', ((k % 3) * 80) + 'px');
              k++;
            } else if (f.classList.contains('open')) { abrirFecha(f, false); }
          });
          contador.textContent = total + (total === 1 ? ' peça' : ' peças') + (catAtual ? ' · ' + catAtual : '') + (q ? ' · busca "' + busca.value.trim() + '"' : '');
          vazio.style.display = total === 0 ? 'block' : 'none';
        }
        function abrirPeca(id) {
          var f = raiz.querySelector('.pc-f[data-id="' + id + '"]');
          if (!f) return;
          if (f.hidden) { catAtual = ''; busca.value = ''; chips.querySelectorAll('.pc-chip').forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-cat') === ''); }); filtrar(); }
          raiz.querySelectorAll('.pc-f.open').forEach(function (o) { if (o !== f) abrirFecha(o, false); });
          abrirFecha(f, true);
          setTimeout(function () { f.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }, 420);
        }
        raiz.addEventListener('click', function (e) {
          var go = e.target.closest('.pc-liga-b');
          if (go) { abrirPeca(go.getAttribute('data-go')); return; }
          var h = e.target.closest('.pc-fh');
          if (!h) return;
          var f = h.closest('.pc-f'), abrir = !f.classList.contains('open');
          raiz.querySelectorAll('.pc-f.open').forEach(function (o) { abrirFecha(o, false); });
          if (abrir) { abrirFecha(f, true); setTimeout(function () { f.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }, 420); }
        });
        chips.addEventListener('click', function (e) {
          var c = e.target.closest('.pc-chip'); if (!c) return;
          catAtual = c.getAttribute('data-cat') || '';
          chips.querySelectorAll('.pc-chip').forEach(function (x) { x.classList.toggle('on', x === c); });
          filtrar();
        });
        busca.addEventListener('input', filtrar);

        /* mantém a altura do card-pai (acordeão) acompanhando as pastas que abrem/fecham */
        if (window.ResizeObserver) {
          var ro = new ResizeObserver(function () {
            var item = document.getElementById('manual-ps5-produto');
            if (!item || !item.classList.contains('open')) return;
            var corpo = item.querySelector('.manual-body');
            corpo.style.transition = 'none';
            corpo.style.maxHeight = corpo.scrollHeight + 'px';
            requestAnimationFrame(function () { requestAnimationFrame(function () { corpo.style.transition = ''; }); });
          });
          ro.observe(raiz);
        }
        filtrar();
      })();

      function switchTabMet(panelId, btn) {
        const panels = document.querySelectorAll('#view-metalurgia .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-metalurgia .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      function switchTabEngSoft(panelId, btn) {
        const panels = document.querySelectorAll('#view-eng-software .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-eng-software .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // ENGENHARIA DE SOFTWARE — ANOTAÇÕES
      // ════════════════════════════════════════
      const ENGSOFT_NOTES_KEY = 'scientia_engsoft_notes';

      function loadEngSoftNotes() {
        try { return JSON.parse(localStorage.getItem(ENGSOFT_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveEngSoftNotes(notes) {
        localStorage.setItem(ENGSOFT_NOTES_KEY, JSON.stringify(notes));
        updateEngSoftNotesCount();
      }
      function updateEngSoftNotesCount() {
        const n = loadEngSoftNotes().length;
        const el = document.getElementById('engsoft-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteEngSoft() {
        const tag = document.getElementById('engsoft-note-tag-select').value;
        const ramo = document.getElementById('engsoft-note-ramo-select').value;
        const text = document.getElementById('engsoft-note-textarea').value.trim();
        if (!text) return;
        const notes = loadEngSoftNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveEngSoftNotes(notes);
        document.getElementById('engsoft-note-textarea').value = '';
        renderEngSoftNotes('todos');
      }
      function deleteEngSoftNote(id) {
        const notes = loadEngSoftNotes().filter(n => n.id !== id);
        saveEngSoftNotes(notes);
        const activeBtn = document.querySelector('#engsoft-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderEngSoftNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesEngSoft(type, btn) {
        document.querySelectorAll('#engsoft-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderEngSoftNotes(type);
      }
      function renderEngSoftNotes(filter) {
        let notes = loadEngSoftNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('engsoft-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteEngSoftNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }


      function switchTabDevWeb(panelId, btn) {
        const panels = document.querySelectorAll('#view-dev-web .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('panel-' + panelId);
        if (target) target.classList.add('active');
        const btns = document.querySelectorAll('#view-dev-web .tab-btn');
        btns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      function switchMetSubTab(subId, btn) {
        const raiz = document.getElementById('panel-met-fundamentos');
        raiz.querySelectorAll('.met-subpanel').forEach(p => p.classList.remove('active'));
        const alvo = document.getElementById(subId);
        if (alvo) alvo.classList.add('active');
        raiz.querySelectorAll('.met-subtab-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
      }

      function metLeverUpdate() {
        const c0El = document.getElementById('met-lever-c0');
        const csEl = document.getElementById('met-lever-cs');
        const clEl = document.getElementById('met-lever-cl');
        if (!c0El || !csEl || !clEl) return;
        const c0 = parseFloat(c0El.value);
        const cs = parseFloat(csEl.value);
        const cl = parseFloat(clEl.value);
        document.getElementById('met-lever-c0val').textContent = c0.toFixed(0);
        document.getElementById('met-lever-csval').textContent = cs.toFixed(0);
        document.getElementById('met-lever-clval').textContent = cl.toFixed(0);

        let fSolid, fLiquid, note;
        if (cl === cs) {
          fSolid = 0.5; fLiquid = 0.5;
          note = 'Defina CS e CL diferentes pra calcular a regra da alavanca.';
        } else if (c0 <= Math.min(cs, cl) ) {
          fSolid = (cs <= cl) ? 1 : 0; fLiquid = 1 - fSolid;
          note = 'C0 fora da região bifásica — apenas uma fase presente.';
        } else if (c0 >= Math.max(cs, cl)) {
          fSolid = (cs >= cl) ? 1 : 0; fLiquid = 1 - fSolid;
          note = 'C0 fora da região bifásica — apenas uma fase presente.';
        } else {
          fSolid = (cl - c0) / (cl - cs);
          fLiquid = (c0 - cs) / (cl - cs);
          note = 'C0 dentro da região bifásica (sólido + líquido coexistindo).';
        }
        fSolid = Math.max(0, Math.min(1, fSolid));
        fLiquid = Math.max(0, Math.min(1, fLiquid));

        document.getElementById('met-lever-fsolid').textContent = (fSolid * 100).toFixed(1) + '%';
        document.getElementById('met-lever-fliquid').textContent = (fLiquid * 100).toFixed(1) + '%';
        document.getElementById('met-lever-note').textContent = note;
        const barSolid = document.getElementById('met-lever-bar-solid');
        const barLiquid = document.getElementById('met-lever-bar-liquid');
        if (barSolid) barSolid.style.width = (fSolid * 100) + '%';
        if (barLiquid) barLiquid.style.width = (fLiquid * 100) + '%';
      }

      function toggleMetGuide(id) {
        const body = document.getElementById(id + '-body');
        const chevron = document.getElementById(id + '-chevron');
        const header = document.getElementById(id + '-header');
        if (!body) return;
        const isOpen = body.style.display === 'block';
        body.style.display = isOpen ? 'none' : 'block';
        if (chevron) chevron.textContent = isOpen ? '▾' : '▴';
        if (header) header.classList.toggle('active', !isOpen);
      }

      const RESISTOR_COLORS = {
        preto:    { digit: 0, mult: 1,          hex: '#1a1a1a' },
        marrom:   { digit: 1, mult: 10,         hex: '#7b4b26', tol: 1    },
        vermelho: { digit: 2, mult: 100,        hex: '#e2231a', tol: 2    },
        laranja:  { digit: 3, mult: 1000,       hex: '#f2811d' },
        amarelo:  { digit: 4, mult: 10000,      hex: '#f4e11d' },
        verde:    { digit: 5, mult: 100000,     hex: '#1a7a34', tol: 0.5  },
        azul:     { digit: 6, mult: 1000000,    hex: '#1c4fa1', tol: 0.25 },
        violeta:  { digit: 7, mult: 10000000,   hex: '#6b3fa0', tol: 0.1  },
        cinza:    { digit: 8, mult: 100000000,  hex: '#808080' },
        branco:   { digit: 9, mult: 1000000000,hex: '#ffffff' },
        dourado:  { mult: 0.1,  hex: '#cfa03c', tol: 5  },
        prateado: { mult: 0.01, hex: '#c0c0c0', tol: 10 },
        nenhuma:  { hex: 'transparent', tol: 20 }
      };

      function formatOhms(v) {
        if (v >= 1000000) return (v/1000000).toString().replace(/\.0+$/,'') + 'MΩ';
        if (v >= 1000) return (v/1000).toString().replace(/\.0+$/,'') + 'kΩ';
        return v.toString().replace(/\.0+$/,'') + 'Ω';
      }

      function calcResistorColor() {
        const b1 = document.getElementById('rc-band1').value;
        const b2 = document.getElementById('rc-band2').value;
        const b3 = document.getElementById('rc-band3').value;
        const b4 = document.getElementById('rc-band4').value;
        ['rc-band1','rc-band2','rc-band3','rc-band4'].forEach((id, i) => {
          const val = [b1,b2,b3,b4][i];
          const swatch = document.getElementById('sw-' + (i+1));
          if (swatch && RESISTOR_COLORS[val]) swatch.style.background = RESISTOR_COLORS[val].hex;
        });
        const d1 = RESISTOR_COLORS[b1].digit;
        const d2 = RESISTOR_COLORS[b2].digit;
        const mult = RESISTOR_COLORS[b3].mult;
        const tol = RESISTOR_COLORS[b4].tol;
        const value = (d1 * 10 + d2) * mult;
        const out = document.getElementById('rc-result');
        if (out) out.textContent = formatOhms(value) + '  ±' + tol + '%';
      }

      function toggleQC(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('open');
        const btn = document.getElementById(id + '-btn');
        if (btn) btn.textContent = el.classList.contains('open') ? 'esconder ▴' : 'ver resposta ▾';
      }

      /* ── SIMULADOR DE OHM AO VIVO ── */
      let ohmCurrentAmps = 9/220;
      let ohmDotPositions = [0, 0.25, 0.5, 0.75];
      let ohmLastTs = null;

      function ohmPathPoint(t) {
        const w = 260, h = 80, x0 = 20, y0 = 20;
        const perim = 2 * (w + h);
        const d = t * perim;
        if (d < w) return { x: x0 + d, y: y0 };
        if (d < w + h) return { x: x0 + w, y: y0 + (d - w) };
        if (d < 2 * w + h) return { x: x0 + w - (d - w - h), y: y0 + h };
        return { x: x0, y: y0 + h - (d - 2 * w - h) };
      }

      function ohmSimUpdate() {
        const vEl = document.getElementById('ohm-v');
        const rEl = document.getElementById('ohm-r');
        if (!vEl || !rEl) return;
        const v = parseFloat(vEl.value);
        const r = parseFloat(rEl.value);
        const i = v / r;
        const p = v * i;
        document.getElementById('ohm-v-val').textContent = v;
        document.getElementById('ohm-r-val').textContent = r;
        document.getElementById('ohm-i-val').textContent = (i * 1000).toFixed(1);
        document.getElementById('ohm-p-val').textContent = p.toFixed(3);
        const bulb = document.getElementById('ohm-bulb');
        if (bulb) {
          const glow = Math.min(p / 0.5, 1);
          bulb.setAttribute('fill', 'rgba(255,225,120,' + (0.15 + glow * 0.85).toFixed(2) + ')');
        }
        ohmCurrentAmps = i;
      }

      function ohmAnimate(ts) {
        if (!ohmLastTs) ohmLastTs = ts;
        const dt = (ts - ohmLastTs) / 1000;
        ohmLastTs = ts;
        const speed = Math.min(Math.max(ohmCurrentAmps * 3, 0.06), 2.2);
        for (let idx = 0; idx < ohmDotPositions.length; idx++) {
          ohmDotPositions[idx] = (ohmDotPositions[idx] + speed * dt) % 1;
          const pos = ohmPathPoint(ohmDotPositions[idx]);
          const dot = document.getElementById('ohm-dot-' + idx);
          if (dot) { dot.setAttribute('cx', pos.x); dot.setAttribute('cy', pos.y); }
        }
        requestAnimationFrame(ohmAnimate);
      }

      /* ── MONTADOR DE SÉRIE / PARALELO ── */
      const rcValues = [100, 220, 330, 470, 1000, 2200, 4700, 10000];
      let rcSeriesList = [220, 330];
      let rcParallelList = [220, 330];

      function rcFormatOhm(v) {
        v = Math.round(v * 100) / 100;
        if (v >= 1e6) return (v / 1e6).toFixed(2).replace(/\.00$/, '') + 'MΩ';
        if (v >= 1e3) return (v / 1e3).toFixed(2).replace(/\.00$/, '') + 'kΩ';
        return v + 'Ω';
      }

      function rcAdd(type) {
        const val = rcValues[Math.floor(Math.random() * rcValues.length)];
        if (type === 'series') rcSeriesList.push(val); else rcParallelList.push(val);
        rcRender();
      }

      function rcRemove(type, idx) {
        if (type === 'series') rcSeriesList.splice(idx, 1); else rcParallelList.splice(idx, 1);
        rcRender();
      }

      function rcRender() {
        const sEl = document.getElementById('rc-series-chips');
        const pEl = document.getElementById('rc-parallel-chips');
        if (sEl) {
          sEl.innerHTML = rcSeriesList.map(function (v, i) {
            return '<span class="rc-chip">' + rcFormatOhm(v) + '<span class="rc-chip-x" onclick="rcRemove(\'series\',' + i + ')">×</span></span>';
          }).join('');
        }
        if (pEl) {
          pEl.innerHTML = rcParallelList.map(function (v, i) {
            return '<span class="rc-chip">' + rcFormatOhm(v) + '<span class="rc-chip-x" onclick="rcRemove(\'parallel\',' + i + ')">×</span></span>';
          }).join('');
        }
        const sTotal = rcSeriesList.reduce(function (a, b) { return a + b; }, 0);
        const pTotal = rcParallelList.length ? 1 / rcParallelList.reduce(function (a, b) { return a + 1 / b; }, 0) : 0;
        const sOut = document.getElementById('rc-series-total');
        const pOut = document.getElementById('rc-parallel-total');
        if (sOut) sOut.textContent = rcFormatOhm(sTotal);
        if (pOut) pOut.textContent = rcFormatOhm(pTotal);
      }

      /* ── OSCILOSCÓPIO AO VIVO ── */
      let oscA = 1, oscF = 1, oscPhase = 0, oscTime = 0, oscLastTs = null;

      function oscUpdate() {
        const aEl = document.getElementById('osc-a');
        const fEl = document.getElementById('osc-f');
        const pEl = document.getElementById('osc-p');
        if (!aEl || !fEl || !pEl) return;
        oscA = parseFloat(aEl.value);
        oscF = parseFloat(fEl.value);
        oscPhase = parseFloat(pEl.value);
        document.getElementById('osc-a-val').textContent = oscA.toFixed(1);
        document.getElementById('osc-f-val').textContent = oscF.toFixed(1);
        document.getElementById('osc-p-val').textContent = Math.round(oscPhase);
      }

      function oscDraw(ts) {
        if (!oscLastTs) oscLastTs = ts;
        const dt = (ts - oscLastTs) / 1000;
        oscLastTs = ts;
        oscTime += dt;
        const canvas = document.getElementById('osc-canvas');
        if (canvas && canvas.getContext) {
          const ctx = canvas.getContext('2d');
          const w = canvas.width, h = canvas.height;
          ctx.clearRect(0, 0, w, h);
          ctx.strokeStyle = 'rgba(138,104,32,0.15)';
          ctx.lineWidth = 1;
          for (let gx = 0; gx <= w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
          for (let gy = 0; gy <= h; gy += 30) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
          ctx.strokeStyle = 'rgba(107,35,21,0.4)';
          ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
          ctx.strokeStyle = '#2a9d8f';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          const midY = h / 2;
          const ampPx = (h / 2 - 10) * (oscA / 2);
          const phaseRad = oscPhase * Math.PI / 180;
          for (let px = 0; px <= w; px++) {
            const t = (px / w) * 3;
            const y = midY - ampPx * Math.sin(2 * Math.PI * oscF * (t + oscTime) + phaseRad);
            if (px === 0) ctx.moveTo(px, y); else ctx.lineTo(px, y);
          }
          ctx.stroke();
        }
        requestAnimationFrame(oscDraw);
      }

      function toggleGloss(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('open');
      }

      function toggleManual(itemId) {
        const item = document.getElementById(itemId);
        if (!item) return;
        const body = item.querySelector('.manual-body');
        const isOpen = item.classList.contains('open');
        // fecha os outros itens do mesmo grupo (acordeão exclusivo)
        document.querySelectorAll('.manual-item.open').forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            other.querySelector('.manual-body').style.maxHeight = null;
          }
        });
        if (isOpen) {
          item.classList.remove('open');
          body.style.maxHeight = null;
        } else {
          item.classList.add('open');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      }

      function switchManualSubTab(itemId, subId, btn) {
        const item = document.getElementById(itemId);
        if (!item) return;
        item.querySelectorAll('.manual-subtab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        item.querySelectorAll('.manual-subpanel').forEach(p => p.classList.remove('active'));
        const panel = document.getElementById(subId);
        if (panel) panel.classList.add('active');
        // recalcula a altura do acordeão pai, já que o conteúdo visível mudou de aba
        if (item.classList.contains('open')) {
          const body = item.querySelector('.manual-body');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      }

      function toggleProblemBlock(id, itemId) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('open');
        // recalcula a altura do acordeão pai, já que o bloco mudou de tamanho
        const item = document.getElementById(itemId);
        if (item && item.classList.contains('open')) {
          const body = item.querySelector('.manual-body');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      }

      // ════════════════════════════════════════
      // JUSTIÇA, SUPLÍCIOS E PUNIÇÃO — ANOTAÇÕES
      // ════════════════════════════════════════
      const JUS_NOTES_KEY = 'scientia_jus_notes';

      function loadJusNotes() {
        try { return JSON.parse(localStorage.getItem(JUS_NOTES_KEY) || '[]'); }
        catch(e) { return []; }
      }
      function saveJusNotes(notes) {
        localStorage.setItem(JUS_NOTES_KEY, JSON.stringify(notes));
        updateJusNotesCount();
      }
      function updateJusNotesCount() {
        const n = loadJusNotes().length;
        const el = document.getElementById('jus-notes-count-hero');
        if (el) el.textContent = n;
      }
      function addNoteJus() {
        const tag = document.getElementById('jus-note-tag-select').value;
        const ramo = document.getElementById('jus-note-ramo-select').value;
        const text = document.getElementById('jus-note-textarea').value.trim();
        if (!text) return;
        const notes = loadJusNotes();
        notes.unshift({ id: Date.now(), tag, ramo, text, date: new Date().toLocaleDateString('pt-BR') });
        saveJusNotes(notes);
        document.getElementById('jus-note-textarea').value = '';
        renderJusNotes('todos');
      }
      function deleteJusNote(id) {
        const notes = loadJusNotes().filter(n => n.id !== id);
        saveJusNotes(notes);
        const activeBtn = document.querySelector('#jus-notes-filter .notes-filter-btn.active');
        const filter = activeBtn ? activeBtn.textContent.toLowerCase() : 'todos';
        renderJusNotes(filter === 'todos' ? 'todos' : filter);
      }
      function filterNotesJus(type, btn) {
        document.querySelectorAll('#jus-notes-filter .notes-filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderJusNotes(type);
      }
      function renderJusNotes(filter) {
        let notes = loadJusNotes();
        if (filter !== 'todos') notes = notes.filter(n => n.tag === filter);
        const list = document.getElementById('jus-notes-list');
        if (!list) return;
        if (!notes.length) {
          list.innerHTML = '<div style="color:var(--ink4);font-style:italic;padding:24px 0;text-align:center;">Nenhuma anotação ainda.</div>';
          return;
        }
        list.innerHTML = notes.map(n => `
          <div class="note-item">
            <div class="note-item-header">
              <span class="note-tag-badge" data-tag="${n.tag}">${n.tag}</span>
              <span class="note-ramo-badge">${n.ramo}</span>
              <span class="note-date">${n.date}</span>
              <button class="note-delete-btn" onclick="deleteJusNote(${n.id})">×</button>
            </div>
            <div class="note-item-text">${n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>
          </div>`).join('');
      }

