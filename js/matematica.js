// SCIENTIA — js/matematica.js
// Matemática (abas e anotações), Aritmética (+ minijogos), Álgebra (+ minijogos) e Geometria.

      // ════════════════════════════════════════
      // MATEMÁTICA — TABS
      // ════════════════════════════════════════
      function switchTab(id, btn) {
        document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.getElementById('panel-' + id).classList.add('active');
        btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // MATEMÁTICA — ANOTAÇÕES
      // ════════════════════════════════════════
      const NOTES_KEY = 'scientia_mat_notes';
      let currentFilter = 'todos';

      function getNotes() {
        return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
      }
      function saveNotes(notes) {
        localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      }

      function addNote() {
        const text = document.getElementById('note-textarea').value.trim();
        if (!text) return;
        const tag = document.getElementById('note-tag-select').value;
        const ramo = document.getElementById('note-ramo-select').value;
        const notes = getNotes();
        const dateStr = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' });
        notes.unshift({ id: Date.now(), text, tag, ramo, date: dateStr });
        saveNotes(notes);
        document.getElementById('note-textarea').value = '';
        renderNotes();
        updateHeroCount();
      }

      function deleteNote(id) {
        saveNotes(getNotes().filter((n) => n.id !== id));
        renderNotes();
        updateHeroCount();
      }

      function filterNotes(tag, btn) {
        currentFilter = tag;
        document.querySelectorAll('.notes-filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderNotes();
      }

      function escHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
      }

      function renderNotes() {
        const notes = getNotes();
        const filtered = currentFilter === 'todos' ? notes : notes.filter((n) => n.tag === currentFilter);
        const list = document.getElementById('notes-list');
        if (filtered.length === 0) {
          list.innerHTML = `<div class="notes-empty">Nenhuma anotação${currentFilter !== 'todos' ? ' do tipo "' + currentFilter + '"' : ''} ainda.</div>`;
          return;
        }
        list.innerHTML = filtered
          .map(
            (n) => `
    <div class="note-card" data-tag="${n.tag}">
      <div class="note-card-meta">
        <span class="note-tag tag-${n.tag}">${n.tag}</span>
        <span class="note-ramo-label">${n.ramo}</span>
        <span class="note-date">${n.date}</span>
      </div>
      <div class="note-body">${escHtml(n.text)}</div>
      <button class="note-delete" onclick="deleteNote(${n.id})" title="Excluir">✕</button>
    </div>`
          )
          .join('');
      }

      function updateHeroCount() {
        document.getElementById('notes-count-hero').textContent = getNotes().length;
      }

      // ════════════════════════════════════════
      // ARITMÉTICA — DADOS
      // ════════════════════════════════════════
      const ARIT_KEY = 'scientia_arit_progress';
      const ARIT_SECTIONS = [
        { num: '01', title: 'Introdução' },
        { num: '02', title: 'Números' },
        { num: '03', title: 'Números Negativos' },
        { num: '04', title: 'Adição' },
        { num: '05', title: 'Subtração' },
        { num: '06', title: 'Multiplicação' },
        { num: '07', title: 'Divisão' },
        { num: '08', title: 'Frações' },
        { num: '09', title: 'Decimais' },
        { num: '10', title: 'Porcentagem' },
        { num: '11', title: 'Potências e Raízes' },
        { num: '12', title: 'Números Primos' },
        { num: '13', title: 'Múltiplos e Divisores' },
        { num: '14', title: 'MMC e MDC' },
        { num: '15', title: 'Razão e Proporção' },
        { num: '16', title: 'Padrões Numéricos' },
        { num: '17', title: 'Aplicações' },
        { num: '★', title: 'Arithmetic Master' },
      ];

      let aritCurrentSec = 0;

      // ── persistência ──
      function getAritProgress() {
        try {
          return JSON.parse(localStorage.getItem(ARIT_KEY) || '{}');
        } catch (e) {
          return {};
        }
      }
      function saveAritProgress(data) {
        try {
          localStorage.setItem(ARIT_KEY, JSON.stringify(data));
        } catch (e) {}
      }

      // ── total de seções com todos tópicos concluídos ──
      function countDoneSections() {
        let done = 0;
        for (let i = 0; i < 17; i++) {
          const { total, done: d } = countTopics(i);
          if (total > 0 && d === total) done++;
        }
        return done;
      }

      // ── total de tópicos checados no geral ──
      function countAllChecked() {
        let total = 0;
        for (let i = 0; i < 17; i++) {
          total += countTopics(i).done;
        }
        return total;
      }

      // ── atualizar barra de progresso de uma seção ──
      function updateSecProgress(secIdx) {
        const { total, done } = countTopics(secIdx);
        const pct = total > 0 ? Math.round((done / total) * 100) : 0;
        const fill = document.getElementById('arit-fill-' + secIdx);
        const label = document.getElementById('arit-prog-' + secIdx);
        if (fill) fill.style.width = pct + '%';
        if (label) label.textContent = pct + '%';
      }

      // ── atualizar hero stats ──
      function updateAritHero() {
        const doneEl = document.getElementById('arit-done-count');
        const topicsEl = document.getElementById('arit-topics-count');
        if (doneEl) doneEl.textContent = countDoneSections();
        if (topicsEl) topicsEl.textContent = countAllChecked();
      }

      // ── atualizar estado do desafio final ──
      function updateChallengeState() {
        const done = countDoneSections();
        const btn = document.getElementById('arit-challenge-btn');
        const status = document.getElementById('arit-challenge-status');
        if (!btn || !status) return;
        if (done >= 10) {
          btn.disabled = false;
          status.textContent = done + ' seções concluídas — Desafio disponível';
          status.style.color = 'rgba(196,162,80,0.7)';
        } else {
          btn.disabled = true;
          status.textContent = done + ' / 10 seções concluídas para desbloquear';
        }
      }

      // ── sidebar nav ──
      function buildAritNav() {
        const nav = document.getElementById('arit-nav');
        if (!nav) return;
        nav.innerHTML = ARIT_SECTIONS.map((s, i) => {
          const { total, done } = countTopics(i < 17 ? i : -1);
          const isDone = i < 17 && total > 0 && done === total;
          return `<div class="arit-nav-item${i === aritCurrentSec ? ' active' : ''}${isDone ? ' done' : ''}"
      onclick="goAritSec(${i})">
      <span class="arit-nav-num">${s.num}</span>
      <span>${s.title}</span>
      ${isDone ? '<span class="arit-nav-check">✓</span>' : ''}
    </div>`;
        }).join('');
      }

      // ── navegar entre seções ──
      function goAritSec(idx) {
        // esconder atual
        const cur = document.getElementById('arit-sec-' + aritCurrentSec);
        if (cur) cur.classList.remove('active');

        aritCurrentSec = idx;

        // mostrar novo
        const next = document.getElementById('arit-sec-' + idx);
        if (next) next.classList.add('active');

        // rebuild nav
        buildAritNav();
        updateChallengeState();
        updateAritHero();

        // scroll suave ao topo do conteúdo
        const content = document.getElementById('arit-content');
        if (content) content.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // ── accordion: abrir/fechar corpo ──
      function toggleTopicOpen(headEl) {
        const item = headEl.closest('.arit-topic-item');
        const isOpen = item.classList.contains('open');
        // fechar todos do mesmo container
        const container = item.closest('.arit-topics');
        container.querySelectorAll('.arit-topic-item.open').forEach((i) => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      }

      // ── checkbox: marcar como estudado ──
      function toggleTopic(cbEl, secIdx) {
        const item = cbEl.closest('.arit-topic-item');
        item.classList.toggle('checked');
        cbEl.textContent = item.classList.contains('checked') ? '✓' : '';

        const prog = getAritProgress();
        const container = document.getElementById('arit-topics-' + secIdx);
        if (container) {
          const items = container.querySelectorAll('.arit-topic-item');
          const state = [];
          items.forEach((it) => state.push(it.classList.contains('checked')));
          prog['sec_' + secIdx] = state;
          saveAritProgress(prog);
        }
        updateSecProgress(secIdx);
        updateAritHero();
        updateChallengeState();
        buildAritNav();
      }

      // ── restaurar estado salvo ──
      function restoreAritState() {
        const prog = getAritProgress();
        for (let i = 0; i < 17; i++) {
          const state = prog['sec_' + i];
          if (!state) continue;
          const container = document.getElementById('arit-topics-' + i);
          if (!container) continue;
          const items = container.querySelectorAll('.arit-topic-item');
          items.forEach((item, idx) => {
            if (state[idx]) {
              item.classList.add('checked');
              const cb = item.querySelector('.arit-topic-cb');
              if (cb) cb.textContent = '✓';
            }
          });
          updateSecProgress(i);
        }
      }

      // ── contar tópicos para progresso (novo formato) ──
      function countTopics(secIdx) {
        const container = document.getElementById('arit-topics-' + secIdx);
        if (!container) return { total: 0, done: 0 };
        const items = container.querySelectorAll('.arit-topic-item');
        const done = container.querySelectorAll('.arit-topic-item.checked').length;
        return { total: items.length, done };
      }

      // ── inicializar página de aritmética ──
      function initAritmetica() {
        aritCurrentSec = 0;
        // garantir que só sec-0 esteja ativa
        document.querySelectorAll('.arit-section').forEach((s, i) => {
          s.classList.toggle('active', i === 0);
        });
        restoreAritState();
        buildAritNav();
        updateAritHero();
        updateChallengeState();
      }

      // ── ARITMÉTICA — TROCA DE TAB DE PÁGINA ──
      function switchAritTab(id, btn) {
        document.querySelectorAll('.arit-view-panel').forEach(function (p) {
          p.classList.remove('active');
        });
        document.querySelectorAll('.arit-page-tab').forEach(function (b) {
          b.classList.remove('active');
        });
        document.getElementById('arit-panel-' + id).classList.add('active');
        btn.classList.add('active');
      }

      // ════════════════════════════════════════
      // MINIJOGOS
      // ════════════════════════════════════════

      // ── seletor de jogos ──
      function selectGame(id, btn) {
        document.querySelectorAll('.game-arena').forEach((a) => a.classList.remove('active'));
        document.querySelectorAll('.game-sel-btn').forEach((b) => b.classList.remove('active'));
        document.getElementById('game-' + id).classList.add('active');
        btn.classList.add('active');
      }

      // ── helpers ──
      function showFeedback(id, msg, type) {
        var el = document.getElementById(id);
        el.className = 'game-feedback show ' + type;
        el.innerHTML = msg;
      }
      function hideFeedback(id) {
        document.getElementById(id).className = 'game-feedback';
      }

      // ════════════════════════════════════════
      // JOGO I — KAPREKAR
      // ════════════════════════════════════════
      var kapState = { current: 0, steps: [], score: 0, running: false };

      function kapDigits(n) {
        var s = String(n)
          .padStart(4, '0')
          .split('')
          .map(Number)
          .sort((a, b) => a - b);
        var lo = parseInt(s.join(''));
        var hi = parseInt(s.slice().reverse().join(''));
        return { lo: lo, hi: hi, diff: hi - lo };
      }

      function kapStart() {
        var val = parseInt(document.getElementById('kap-input').value);
        if (isNaN(val) || val < 1000 || val > 9999) {
          showFeedback('kap-feedback', 'Digite um número entre 1000 e 9999.', 'err');
          return;
        }
        var digits = String(val).split('');
        if (new Set(digits).size === 1) {
          showFeedback('kap-feedback', 'Todos os dígitos são iguais — escolha outro número.', 'err');
          return;
        }
        kapState.current = val;
        kapState.steps = [val];
        kapState.running = true;
        document.getElementById('kap-steps-area').style.display = 'block';
        kapRenderSteps();
        hideFeedback('kap-feedback');
        document.getElementById('kap-next-input').value = '';
        document.getElementById('kap-next-input').className = 'game-input';
      }

      function kapRenderSteps() {
        var html = '';
        kapState.steps.forEach(function (n, i) {
          var d = kapDigits(n);
          html += '<div>' + (i + 1) + '. ' + String(n).padStart(4, '0') + (i < kapState.steps.length - 1 || n === 6174 ? '' : ' → ' + String(d.hi).padStart(4, '0') + ' − ' + String(d.lo).padStart(4, '0') + ' = ?') + '</div>';
        });
        if (kapState.steps[kapState.steps.length - 1] === 6174) {
          html += '<div style="color:var(--gold);font-weight:700">✓ 6174 em ' + (kapState.steps.length - 1) + ' passos!</div>';
        }
        document.getElementById('kap-steps-list').innerHTML = html;
        var pct = Math.min(((kapState.steps.length - 1) / 7) * 100, 100);
        document.getElementById('kap-prog').style.width = pct + '%';
      }

      function kapStep() {
        if (!kapState.running) return;
        var cur = kapState.current;
        var expected = kapDigits(cur).diff;
        var userVal = parseInt(document.getElementById('kap-next-input').value);
        var inp = document.getElementById('kap-next-input');
        if (isNaN(userVal)) {
          showFeedback('kap-feedback', 'Digite um número.', 'err');
          return;
        }
        if (userVal === expected) {
          inp.className = 'game-input correct';
          kapState.steps.push(expected);
          kapState.current = expected;
          kapState.score += 5;
          document.getElementById('kap-score').textContent = kapState.score;
          if (expected === 6174) {
            var bonus = Math.max(0, 30 - (kapState.steps.length - 1) * 3);
            kapState.score += bonus;
            document.getElementById('kap-score').textContent = kapState.score;
            kapState.running = false;
            showFeedback('kap-feedback', '🎯 Chegou em 6174 em ' + (kapState.steps.length - 1) + ' passos! Bônus: +' + bonus + ' pontos.', 'ok');
            localStorage.setItem('scientia_kap_score', kapState.score);
          } else {
            showFeedback('kap-feedback', '✓ Correto! Continue.', 'ok');
            document.getElementById('kap-next-input').value = '';
            inp.className = 'game-input';
          }
          kapRenderSteps();
        } else {
          inp.className = 'game-input wrong';
          kapState.score = Math.max(0, kapState.score - 2);
          document.getElementById('kap-score').textContent = kapState.score;
          var d = kapDigits(cur);
          showFeedback('kap-feedback', '✗ Incorreto. Lembre: forme ' + d.hi + ' (maior) − ' + d.lo + ' (menor).', 'err');
        }
      }

      function kapShowNext() {
        if (!kapState.running) return;
        var expected = kapDigits(kapState.current).diff;
        document.getElementById('kap-next-input').value = expected;
        kapState.score = Math.max(0, kapState.score - 3);
        document.getElementById('kap-score').textContent = kapState.score;
        showFeedback('kap-feedback', 'Resposta revelada (−3 pontos).', 'info');
      }

      function kapAuto() {
        var val = parseInt(document.getElementById('kap-input').value);
        if (isNaN(val) || val < 1000 || val > 9999) {
          val = 3524;
        }
        kapState.current = val;
        kapState.steps = [val];
        kapState.running = false;
        document.getElementById('kap-steps-area').style.display = 'block';
        var iter = 0;
        function step() {
          if (kapState.steps[kapState.steps.length - 1] === 6174 || iter > 10) {
            kapRenderSteps();
            showFeedback('kap-feedback', 'Demonstração completa. Todo número de 4 dígitos distintos chega em 6174!', 'info');
            return;
          }
          kapState.current = kapDigits(kapState.current).diff;
          kapState.steps.push(kapState.current);
          iter++;
          kapRenderSteps();
          setTimeout(step, 800);
        }
        step();
      }

      function kapReset() {
        kapState = { current: 0, steps: [], score: kapState.score, running: false };
        document.getElementById('kap-steps-area').style.display = 'none';
        document.getElementById('kap-input').value = '';
        document.getElementById('kap-next-input').value = '';
        hideFeedback('kap-feedback');
        document.getElementById('kap-prog').style.width = '0%';
      }

      // ════════════════════════════════════════
      // JOGO II — PRIMOS
      // ════════════════════════════════════════
      var priState = { score: 0, found: 0, total: 0, timer: null, timeLeft: 60 };

      function isPrime(n) {
        if (n < 2) return false;
        if (n === 2) return true;
        if (n % 2 === 0) return false;
        for (var i = 3; i <= Math.sqrt(n); i += 2) if (n % i === 0) return false;
        return true;
      }

      function priStart() {
        clearInterval(priState.timer);
        priState = { score: priState.score, found: 0, total: 0, timer: null, timeLeft: 60 };
        hideFeedback('pri-feedback');
        var min = 2 + Math.floor(Math.random() * 20);
        var max = min + 49;
        var grid = document.getElementById('pri-grid');
        grid.innerHTML = '';
        for (var n = min; n <= max; n++) {
          (function (num) {
            var cell = document.createElement('div');
            cell.className = 'game-cell';
            cell.textContent = num;
            cell.dataset.num = num;
            cell.dataset.prime = isPrime(num) ? '1' : '0';
            if (isPrime(num)) priState.total++;
            cell.onclick = function () {
              priClickCell(this);
            };
            grid.appendChild(cell);
          })(n);
        }
        document.getElementById('pri-total').textContent = priState.total;
        document.getElementById('pri-found').textContent = 0;
        document.getElementById('pri-timer').textContent = 60;
        priState.timer = setInterval(function () {
          priState.timeLeft--;
          document.getElementById('pri-timer').textContent = priState.timeLeft;
          if (priState.timeLeft <= 0) {
            clearInterval(priState.timer);
            priEnd();
          }
        }, 1000);
      }

      function priClickCell(cell) {
        if (priState.timeLeft <= 0) return;
        if (cell.classList.contains('prime') || cell.classList.contains('composite')) return;
        if (cell.dataset.prime === '1') {
          cell.classList.add('prime');
          priState.score += 10;
          priState.found++;
          document.getElementById('pri-score').textContent = priState.score;
          document.getElementById('pri-found').textContent = priState.found;
          if (priState.found === priState.total) {
            clearInterval(priState.timer);
            var bonus = priState.timeLeft * 2;
            priState.score += bonus;
            document.getElementById('pri-score').textContent = priState.score;
            showFeedback('pri-feedback', '🎯 Todos os primos encontrados! Bônus de tempo: +' + bonus + ' pontos.', 'ok');
          }
        } else {
          cell.classList.add('composite');
          cell.classList.add('error');
          priState.score = Math.max(0, priState.score - 5);
          document.getElementById('pri-score').textContent = priState.score;
          setTimeout(function () {
            cell.classList.remove('error');
          }, 300);
          showFeedback('pri-feedback', cell.dataset.num + ' não é primo — tem outros divisores além de 1 e ele mesmo.', 'err');
        }
      }

      function priEnd() {
        document.querySelectorAll('#pri-grid .game-cell').forEach(function (cell) {
          if (cell.dataset.prime === '1' && !cell.classList.contains('prime')) {
            cell.style.border = '2px dashed var(--gold)';
            cell.style.color = 'var(--gold)';
          }
        });
        showFeedback('pri-feedback', 'Tempo esgotado! Você encontrou ' + priState.found + ' de ' + priState.total + ' primos.', 'info');
      }

      // ════════════════════════════════════════
      // JOGO III — SEQUÊNCIA
      // ════════════════════════════════════════
      var seqState = { score: 0, qnum: 0, questions: [], current: null };

      var SEQ_BANK = [
        { seq: [1, 4, 9, 16, 25, null], answer: 36, rule: 'Quadrados perfeitos: n²', hint: '1²,2²,3²,4²,5²,6²' },
        { seq: [1, 1, 2, 3, 5, null], answer: 8, rule: 'Fibonacci: cada termo = soma dos dois anteriores', hint: '1+1=2, 1+2=3, 2+3=5, 3+5=?' },
        { seq: [2, 6, 18, 54, null], answer: 162, rule: 'PG com razão 3: multiplicar por 3 a cada passo', hint: '2×3=6, 6×3=18, 18×3=54, 54×3=?' },
        { seq: [100, 91, 82, 73, null], answer: 64, rule: 'PA com razão −9: subtrair 9 a cada passo', hint: '100−9=91, 91−9=82, ...' },
        { seq: [1, 2, 4, 8, 16, null], answer: 32, rule: 'PG com razão 2: dobrar a cada passo (potências de 2)', hint: '2⁰,2¹,2²,2³,2⁴,2⁵' },
        { seq: [1, 3, 6, 10, 15, null], answer: 21, rule: 'Números triangulares: soma dos n primeiros naturais', hint: '1,1+2,1+2+3,...' },
        { seq: [3, 6, 12, 24, null], answer: 48, rule: 'PG com razão 2', hint: 'Dobrar a cada passo' },
        { seq: [1, 8, 27, 64, null], answer: 125, rule: 'Cubos perfeitos: n³', hint: '1³,2³,3³,4³,5³' },
        { seq: [2, 3, 5, 7, 11, null], answer: 13, rule: 'Números primos em ordem crescente', hint: 'Qual é o próximo primo após 11?' },
        { seq: [0, 1, 3, 6, 10, null], answer: 15, rule: 'Números triangulares começando em 0', hint: 'Diferenças: 1,2,3,4,5,...' },
        { seq: [5, 10, 20, 40, null], answer: 80, rule: 'PG com razão 2', hint: 'Dobrar' },
        { seq: [1, 4, 7, 10, null], answer: 13, rule: 'PA com razão 3', hint: 'Somar 3 a cada passo' },
        { seq: [64, 32, 16, 8, null], answer: 4, rule: 'PG com razão 1/2: dividir por 2', hint: '64÷2=32, 32÷2=16,...' },
        { seq: [2, 5, 10, 17, 26, null], answer: 37, rule: 'n²+1: quadrados+1', hint: '1²+1=2, 2²+1=5, 3²+1=10,...' },
        { seq: [1, 2, 6, 24, null], answer: 120, rule: 'Fatoriais: n!', hint: '1!=1, 2!=2, 3!=6, 4!=24, 5!=?' },
      ];

      function seqStart() {
        seqState.score = 0;
        seqState.qnum = 0;
        var shuffled = SEQ_BANK.slice()
          .sort(() => Math.random() - 0.5)
          .slice(0, 10);
        seqState.questions = shuffled;
        document.getElementById('seq-score').textContent = 0;
        hideFeedback('seq-feedback');
        document.getElementById('seq-rule-area').style.display = 'none';
        seqNext();
      }

      function seqNext() {
        if (seqState.qnum >= seqState.questions.length) {
          showFeedback('seq-feedback', 'Partida concluída! Pontuação final: ' + seqState.score + ' pontos.', 'info');
          document.getElementById('seq-display').innerHTML = '';
          return;
        }
        seqState.current = seqState.questions[seqState.qnum];
        seqState.qnum++;
        document.getElementById('seq-qnum').textContent = seqState.qnum;
        document.getElementById('seq-prog').style.width = ((seqState.qnum - 1) / 10) * 100 + '%';
        hideFeedback('seq-feedback');
        document.getElementById('seq-rule-area').style.display = 'none';
        document.getElementById('seq-input').value = '';
        document.getElementById('seq-input').className = 'game-input';
        var html = '';
        seqState.current.seq.forEach(function (v) {
          if (v === null) {
            html += '<div class="game-seq-item hidden">?</div>';
          } else {
            html += '<div class="game-seq-item">' + v + '</div>';
          }
          html += '<div class="game-seq-sep">,</div>';
        });
        document.getElementById('seq-display').innerHTML = html;
      }

      function seqCheck() {
        var val = parseInt(document.getElementById('seq-input').value);
        if (isNaN(val)) {
          showFeedback('seq-feedback', 'Digite um número.', 'err');
          return;
        }
        var inp = document.getElementById('seq-input');
        if (val === seqState.current.answer) {
          inp.className = 'game-input correct';
          seqState.score += 15;
          document.getElementById('seq-score').textContent = seqState.score;
          var ruleEl = document.getElementById('seq-rule-area');
          ruleEl.style.display = 'block';
          ruleEl.innerHTML = '✓ <strong>Correto!</strong> Regra: <em>' + seqState.current.rule + '</em>';
          showFeedback('seq-feedback', '+ 15 pontos!', 'ok');
          setTimeout(seqNext, 1800);
        } else {
          inp.className = 'game-input wrong';
          seqState.score = Math.max(0, seqState.score - 3);
          document.getElementById('seq-score').textContent = seqState.score;
          showFeedback('seq-feedback', '✗ Incorreto. Dica: ' + seqState.current.hint, 'err');
        }
      }

      function seqSkip() {
        seqState.score = Math.max(0, seqState.score - 2);
        document.getElementById('seq-score').textContent = seqState.score;
        var ruleEl = document.getElementById('seq-rule-area');
        ruleEl.style.display = 'block';
        ruleEl.innerHTML = 'Resposta: <strong>' + seqState.current.answer + '</strong>. Regra: <em>' + seqState.current.rule + '</em>';
        setTimeout(seqNext, 2000);
      }

      // ════════════════════════════════════════
      // JOGO IV — COCOS
      // ════════════════════════════════════════
      var cocState = { score: 50, hintsUsed: 0 };

      var COC_HINTS = ['Dica 1: pense em congruências. Cada divisão por 5 com sobra 1 significa que o número é ≡ 1 (mod 5).', 'Dica 2: a solução mágica — comece com −4 cocos. Funciona algebricamente! Para obter o menor positivo, some 5⁶ = 15625 ao −4.', 'Dica 3: a resposta é 15625 − 4 = ?'];

      function cocHint(n) {
        if (cocState.hintsUsed < n) {
          cocState.score = Math.max(0, cocState.score - 5);
          cocState.hintsUsed = n;
          document.getElementById('coc-score').textContent = cocState.score;
          var hints = document.getElementById('coc-hints');
          hints.innerHTML = COC_HINTS.slice(0, n)
            .map((h, i) => '<div style="margin-bottom:6px"><strong>' + (i + 1) + '.</strong> ' + h + '</div>')
            .join('');
          if (n < 3) document.getElementById('coc-hint' + (n + 1)).disabled = false;
        }
      }

      function cocCheck() {
        var val = parseInt(document.getElementById('coc-input').value);
        if (isNaN(val)) {
          showFeedback('coc-feedback', 'Digite um número.', 'err');
          return;
        }
        if (val === 3121) {
          cocState.score += 30;
          document.getElementById('coc-score').textContent = cocState.score;
          showFeedback('coc-feedback', '🎯 Correto! 3121 é a resposta. +30 pontos. Este é um problema Diofantino — a solução usa aritmética modular de Gauss.', 'ok');
          document.getElementById('coc-solution').style.display = 'block';
        } else if (val === 15621) {
          showFeedback('coc-feedback', 'Quase! 15621 é uma solução válida, mas não a menor. O menor número positivo é 3121 (= 15625 − 4, com k=1).', 'err');
        } else {
          cocState.score = Math.max(0, cocState.score - 5);
          document.getElementById('coc-score').textContent = cocState.score;
          showFeedback('coc-feedback', '✗ Incorreto. Use as dicas para guiar o raciocínio.', 'err');
        }
      }

      function cocReveal() {
        document.getElementById('coc-solution').style.display = 'block';
        cocState.score = Math.max(0, cocState.score - 10);
        document.getElementById('coc-score').textContent = cocState.score;
      }

      // ════════════════════════════════════════
      // JOGO V — CÁLCULO MENTAL
      // ════════════════════════════════════════
      var menState = { score: 0, qnum: 0, questions: [], streak: 0, timer: null, timeLeft: 0 };

      function menGenQuestions() {
        var qs = [];
        // Adição com complementos (Lockhart)
        for (var i = 0; i < 3; i++) {
          var a = 90 + Math.floor(Math.random() * 10),
            b = 30 + Math.floor(Math.random() * 70);
          var ans = a + b;
          qs.push({ prob: a + ' + ' + b, answer: ans, type: 'Adição (complemento)' });
        }
        // Multiplicação por 9
        for (var i = 0; i < 2; i++) {
          var a = 3 + Math.floor(Math.random() * 10);
          var ans = a * 9;
          qs.push({ prob: a + ' × 9', answer: ans, type: 'Multiplicação por 9 (×10−1)' });
        }
        // Porcentagem mental
        for (var i = 0; i < 2; i++) {
          var pcts = [10, 20, 25, 50];
          var pct = pcts[Math.floor(Math.random() * pcts.length)];
          var base = (pct === 25 ? 4 : 2) * (2 + Math.floor(Math.random() * 10));
          var ans = (base * pct) / 100;
          qs.push({ prob: pct + '% de ' + base, answer: ans, type: 'Porcentagem mental' });
        }
        // Quadrados
        for (var i = 0; i < 2; i++) {
          var a = 4 + Math.floor(Math.random() * 8);
          qs.push({ prob: a + '²', answer: a * a, type: 'Quadrado perfeito' });
        }
        // Divisão com resto (Kordemsky)
        for (var i = 0; i < 1; i++) {
          var b = 3 + Math.floor(Math.random() * 7),
            a = b * (3 + Math.floor(Math.random() * 6)) + Math.floor(Math.random() * b);
          var ans = Math.floor(a / b);
          qs.push({ prob: a + ' ÷ ' + b + ' (quociente)', answer: ans, type: 'Divisão — quociente (Kordemsky)' });
        }
        return qs.sort(() => Math.random() - 0.5);
      }

      function menGenOptions(answer) {
        var opts = new Set([answer]);
        var deltas = [-3, -2, -1, 1, 2, 3, 5, -5, 10, -10];
        deltas.sort(() => Math.random() - 0.5);
        for (var i = 0; i < deltas.length && opts.size < 4; i++) {
          var v = answer + deltas[i];
          if (v > 0) opts.add(v);
        }
        return Array.from(opts).sort(() => Math.random() - 0.5);
      }

      function menStart() {
        clearTimeout(menState.timer);
        menState = { score: 0, qnum: 0, questions: menGenQuestions(), streak: 0, timer: null, timeLeft: 0 };
        document.getElementById('men-score').textContent = 0;
        document.getElementById('men-streak').textContent = 0;
        document.getElementById('men-next-btn').style.display = 'none';
        hideFeedback('men-feedback');
        menNextQ();
      }

      function menNextQ() {
        clearTimeout(menState.timer);
        document.getElementById('men-next-btn').style.display = 'none';
        hideFeedback('men-feedback');
        if (menState.qnum >= menState.questions.length) {
          document.getElementById('men-problem').textContent = 'Fim!';
          document.getElementById('men-options').innerHTML = '';
          showFeedback('men-feedback', 'Partida concluída! Pontuação: ' + menState.score + ' | Sequência máxima: ' + menState.streak, 'info');
          return;
        }
        var q = menState.questions[menState.qnum];
        menState.qnum++;
        menState.timeLeft = 12;
        document.getElementById('men-qnum').textContent = menState.qnum;
        document.getElementById('men-prog').style.width = '100%';
        document.getElementById('men-problem').textContent = q.prob;
        document.getElementById('men-timer').textContent = 'Tempo: ' + menState.timeLeft + 's';
        document.getElementById('men-timer').className = 'game-timer';

        var opts = menGenOptions(q.answer);
        var html = '';
        var letters = ['A', 'B', 'C', 'D'];
        opts.forEach(function (opt, i) {
          html += '<div class="game-option" onclick="menSelectOpt(this,' + opt + ',' + q.answer + ')">' + '<span class="game-option-letter">' + letters[i] + '</span>' + opt + '</div>';
        });
        document.getElementById('men-options').innerHTML = html;

        menState.timer = setInterval(function () {
          menState.timeLeft--;
          document.getElementById('men-timer').textContent = 'Tempo: ' + menState.timeLeft + 's';
          var pct = (menState.timeLeft / 12) * 100;
          document.getElementById('men-prog').style.width = pct + '%';
          if (menState.timeLeft <= 4) document.getElementById('men-timer').className = 'game-timer urgent';
          if (menState.timeLeft <= 0) {
            clearInterval(menState.timer);
            menState.streak = 0;
            document.getElementById('men-streak').textContent = 0;
            document.querySelectorAll('#men-options .game-option').forEach(function (el) {
              el.style.pointerEvents = 'none';
            });
            document.querySelectorAll('#men-options .game-option').forEach(function (el) {
              if (parseInt(el.textContent.replace(/[A-D]/, '')) === q.answer) el.classList.add('correct');
            });
            showFeedback('men-feedback', '⏱ Tempo esgotado! A resposta era ' + q.answer + ' (' + q.type + ')', 'err');
            document.getElementById('men-next-btn').style.display = 'inline-block';
          }
        }, 1000);
      }

      function menSelectOpt(el, chosen, answer) {
        clearInterval(menState.timer);
        document.querySelectorAll('#men-options .game-option').forEach(function (o) {
          o.style.pointerEvents = 'none';
        });
        var q = menState.questions[menState.qnum - 1];
        if (chosen === answer) {
          el.classList.add('correct');
          var pts = Math.max(5, menState.timeLeft * 2);
          var streakBonus = menState.streak >= 2 ? menState.streak * 2 : 0;
          menState.score += pts + streakBonus;
          menState.streak++;
          document.getElementById('men-score').textContent = menState.score;
          document.getElementById('men-streak').textContent = menState.streak;
          var msg = '✓ Correto! +' + pts + ' pontos';
          if (streakBonus) msg += ' + ' + streakBonus + ' bônus sequência (' + menState.streak + '×)';
          msg += '. Tipo: ' + q.type;
          showFeedback('men-feedback', msg, 'ok');
        } else {
          el.classList.add('wrong');
          menState.streak = 0;
          document.getElementById('men-streak').textContent = 0;
          document.querySelectorAll('#men-options .game-option').forEach(function (o) {
            var v = parseInt(o.textContent.replace(/[A-D]/, '').trim());
            if (v === answer) o.classList.add('correct');
          });
          showFeedback('men-feedback', '✗ Incorreto. A resposta era ' + answer + '. Tipo: ' + q.type, 'err');
        }
        document.getElementById('men-next-btn').style.display = 'inline-block';
      }

      // ── inicializar sequência ao entrar na aba ──
      document.addEventListener('DOMContentLoaded', function () {
        if (document.getElementById('seq-score')) seqStart();
      });

      // ════════════════════════════════════════
      // ÁLGEBRA — JS
      // ════════════════════════════════════════
      var ALG_KEY = 'scientia_alg_progress';
      var ALG_SECTIONS = [
        { num: '01', title: 'O que é Álgebra?' },
        { num: '02', title: 'Expressões Algébricas' },
        { num: '03', title: 'Equações do 1º Grau' },
        { num: '04', title: 'Inequações' },
        { num: '05', title: 'Fatoração' },
        { num: '06', title: 'Equações do 2º Grau' },
        { num: '07', title: 'Sistemas de Equações' },
        { num: '08', title: 'Funções' },
        { num: '09', title: 'Frações Algébricas' },
        { num: '10', title: 'Potências e Radicais' },
        { num: '11', title: 'Logaritmos' },
        { num: '12', title: 'Progressões PA e PG' },
        { num: '13', title: 'Binômio de Newton' },
        { num: '14', title: 'Álgebra Abstrata' },
        { num: '15', title: 'Aplicações' },
      ];
      var algCurrentSec = 0;

      function getAlgProgress() {
        try {
          return JSON.parse(localStorage.getItem(ALG_KEY) || '{}');
        } catch (e) {
          return {};
        }
      }
      function saveAlgProgress(d) {
        try {
          localStorage.setItem(ALG_KEY, JSON.stringify(d));
        } catch (e) {}
      }

      function countAlgTopics(i) {
        var c = document.getElementById('alg-topics-' + i);
        if (!c) return { total: 0, done: 0 };
        return { total: c.querySelectorAll('.arit-topic-item').length, done: c.querySelectorAll('.arit-topic-item.checked').length };
      }
      function countAlgDone() {
        var d = 0;
        for (var i = 0; i < 15; i++) {
          var t = countAlgTopics(i);
          if (t.total > 0 && t.done === t.total) d++;
        }
        return d;
      }
      function countAlgChecked() {
        var t = 0;
        for (var i = 0; i < 15; i++) t += countAlgTopics(i).done;
        return t;
      }

      function updateAlgSecProgress(i) {
        var t = countAlgTopics(i),
          pct = t.total > 0 ? Math.round((t.done / t.total) * 100) : 0;
        var f = document.getElementById('alg-fill-' + i),
          l = document.getElementById('alg-prog-' + i);
        if (f) f.style.width = pct + '%';
        if (l) l.textContent = pct + '%';
      }
      function updateAlgHero() {
        var d = document.getElementById('alg-done-count'),
          t = document.getElementById('alg-topics-count');
        if (d) d.textContent = countAlgDone();
        if (t) t.textContent = countAlgChecked();
        var d2 = document.getElementById('alg-done-sidebar'),
          t2 = document.getElementById('alg-topics-sidebar');
        if (d2) d2.textContent = countAlgDone();
        if (t2) t2.textContent = countAlgChecked();
      }

      function toggleAlgTopic(cbEl, secIdx) {
        var item = cbEl.closest('.arit-topic-item');
        item.classList.toggle('checked');
        cbEl.textContent = item.classList.contains('checked') ? '✓' : '';
        var prog = getAlgProgress(),
          c = document.getElementById('alg-topics-' + secIdx);
        if (c) {
          var items = c.querySelectorAll('.arit-topic-item'),
            state = [];
          items.forEach(function (it) {
            state.push(it.classList.contains('checked'));
          });
          prog['sec_' + secIdx] = state;
          saveAlgProgress(prog);
        }
        updateAlgSecProgress(secIdx);
        updateAlgHero();
        buildAlgNav();
      }

      function restoreAlgState() {
        var prog = getAlgProgress();
        for (var i = 0; i < 15; i++) {
          var state = prog['sec_' + i];
          if (!state) continue;
          var c = document.getElementById('alg-topics-' + i);
          if (!c) continue;
          var items = c.querySelectorAll('.arit-topic-item');
          items.forEach(function (item, idx) {
            if (state[idx]) {
              item.classList.add('checked');
              var cb = item.querySelector('.arit-topic-cb');
              if (cb) cb.textContent = '✓';
            }
          });
          updateAlgSecProgress(i);
        }
      }

      function buildAlgNav() {
        var nav = document.getElementById('alg-nav');
        if (!nav) return;
        nav.innerHTML = ALG_SECTIONS.map(function (s, i) {
          var t = countAlgTopics(i),
            isDone = t.total > 0 && t.done === t.total;
          return '<div class="arit-nav-item' + (i === algCurrentSec ? ' active' : '') + (isDone ? ' done' : '') + '" onclick="goAlgSec(' + i + ')">' + '<span class="arit-nav-num">' + s.num + '</span><span>' + s.title + '</span>' + (isDone ? '<span class="arit-nav-check">✓</span>' : '') + '</div>';
        }).join('');
      }

      function goAlgSec(idx) {
        var cur = document.getElementById('alg-sec-' + algCurrentSec);
        if (cur) cur.classList.remove('active');
        algCurrentSec = idx;
        var next = document.getElementById('alg-sec-' + idx);
        if (next) next.classList.add('active');
        buildAlgNav();
        updateAlgHero();
        var c = document.getElementById('alg-content');
        if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      function switchAlgTab(id, btn) {
        var view = document.getElementById('view-algebra');
        if (!view) return;
        view.querySelectorAll('.arit-view-panel').forEach(function (p) {
          p.classList.remove('active');
        });
        view.querySelectorAll('.arit-page-tab').forEach(function (b) {
          b.classList.remove('active');
        });
        var panel = document.getElementById('alg-panel-' + id);
        if (panel) panel.classList.add('active');
        btn.classList.add('active');
      }

      function initAlgebra() {
        algCurrentSec = 0;
        var view = document.getElementById('view-algebra');
        if (!view) return;
        view.querySelectorAll('.arit-section').forEach(function (s, i) {
          s.classList.toggle('active', i === 0);
        });
        view.querySelectorAll('.arit-view-panel').forEach(function (p) {
          p.classList.remove('active');
        });
        var sp = document.getElementById('alg-panel-secoes');
        if (sp) sp.classList.add('active');
        view.querySelectorAll('.arit-page-tab').forEach(function (b, i) {
          b.classList.toggle('active', i === 0);
        });
        restoreAlgState();
        buildAlgNav();
        updateAlgHero();
      }

      // ════════════════════════════════════════
      // ÁLGEBRA — MINIJOGOS
      // ════════════════════════════════════════
      function algShowGame(html) {
        var area = document.getElementById('alg-game-area');
        var content = document.getElementById('alg-game-content');
        if (area) area.style.display = 'block';
        if (content) content.innerHTML = html;
        if (area) area.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // ── JOGO 1: Balança de Jacobs ──────────────────────────────
      var algG1Data = [
        { eq: '2x + 3 = 11', ans: 4, hint: 'Subtraia 3 de ambos os lados, depois divida por 2.' },
        { eq: '3x - 5 = 7', ans: 4, hint: 'Some 5 a ambos, depois divida por 3.' },
        { eq: '5x + 1 = 21', ans: 4, hint: 'Subtraia 1, depois divida por 5.' },
        { eq: '4x - 8 = 0', ans: 2, hint: 'Some 8 a ambos, depois divida por 4.' },
        { eq: '6x + 2 = 20', ans: 3, hint: 'Subtraia 2, depois divida por 6.' },
        { eq: 'x + 9 = 15', ans: 6, hint: 'Subtraia 9 de ambos os lados.' },
        { eq: '7x - 14 = 0', ans: 2, hint: 'Some 14 a ambos, depois divida por 7.' },
        { eq: '3x + 4 = 19', ans: 5, hint: 'Subtraia 4, depois divida por 3.' },
        { eq: '2x - 6 = 10', ans: 8, hint: 'Some 6, depois divida por 2.' },
        { eq: '9x + 0 = 27', ans: 3, hint: 'Divida ambos por 9.' },
      ];
      var algG1Idx = 0,
        algG1Score = 0;

      function algGame1Start() {
        algG1Idx = 0;
        algG1Score = 0;
        algGame1Render();
      }
      function algGame1Render() {
        if (algG1Idx >= algG1Data.length) {
          algShowGame(
            '<div style="text-align:center;padding:20px">' +
              '<div style="font-family:\'IM Fell English\',serif;font-size:22px;color:var(--ink1);margin-bottom:12px">⚖️ Balança concluída!</div>' +
              '<div style="font-family:\'Libre Baskerville\',serif;font-size:16px;color:var(--ink2)">Acertos: <strong>' +
              algG1Score +
              ' / ' +
              algG1Data.length +
              '</strong></div>' +
              '<button onclick="algGame1Start()" style="margin-top:20px;padding:10px 24px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">JOGAR NOVAMENTE</button>' +
              '</div>'
          );
          return;
        }
        var q = algG1Data[algG1Idx];
        algShowGame(
          '<div style="font-family:\'Courier Prime\',monospace;font-size:10px;color:var(--ink4);letter-spacing:2px;text-transform:uppercase;margin-bottom:16px">⚖️ Balança de Jacobs · ' +
            (algG1Idx + 1) +
            '/' +
            algG1Data.length +
            '</div>' +
            '<div style="font-family:\'IM Fell English\',serif;font-size:26px;color:var(--ink1);text-align:center;margin:20px 0;letter-spacing:1px">' +
            q.eq +
            '</div>' +
            '<div style="font-family:\'Libre Baskerville\',serif;font-size:13px;color:var(--ink3);margin-bottom:20px;text-align:center">Qual é o valor de <strong>x</strong>?</div>' +
            '<div style="display:flex;gap:10px;align-items:center;justify-content:center;margin-bottom:16px">' +
            '<input type="number" id="alg-g1-input" style="padding:10px 16px;width:100px;border:1px solid var(--border);background:var(--paper);font-family:\'Courier Prime\',monospace;font-size:18px;text-align:center;border-radius:4px;color:var(--ink1)" placeholder="x = ?" onkeydown="if(event.key===\'Enter\')algGame1Check()">' +
            '<button onclick="algGame1Check()" style="padding:10px 20px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">VERIFICAR</button>' +
            '</div>' +
            '<div id="alg-g1-feedback" style="text-align:center;font-family:\'Libre Baskerville\',serif;font-size:13px;min-height:20px"></div>' +
            '<div style="margin-top:16px;text-align:center"><button onclick="algGame1Hint()" style="background:none;border:1px solid var(--border);padding:6px 16px;font-family:\'Courier Prime\',monospace;font-size:10px;color:var(--ink4);cursor:pointer;border-radius:4px;letter-spacing:1px">DICA</button></div>'
        );
        setTimeout(function () {
          var el = document.getElementById('alg-g1-input');
          if (el) el.focus();
        }, 100);
      }
      function algGame1Check() {
        var inp = document.getElementById('alg-g1-input');
        var fb = document.getElementById('alg-g1-feedback');
        if (!inp || !fb) return;
        var val = parseFloat(inp.value);
        var q = algG1Data[algG1Idx];
        if (val === q.ans) {
          algG1Score++;
          fb.innerHTML = '<span style="color:#4a7c59">✓ Correto! x = ' + q.ans + '</span>';
          algG1Idx++;
          setTimeout(algGame1Render, 1200);
        } else {
          fb.innerHTML = '<span style="color:var(--crimson)">✗ Tente novamente.</span>';
          inp.value = '';
          inp.focus();
        }
      }
      function algGame1Hint() {
        var fb = document.getElementById('alg-g1-feedback');
        if (fb) fb.innerHTML = '<em style="color:var(--ink4)">' + algG1Data[algG1Idx].hint + '</em>';
      }

      // ── JOGO 2: Fatoração ─────────────────────────────────────
      var algG2Data = [
        { expr: 'x² + 5x + 6', p: 2, q: 3, display: 'x² + 5x + 6' },
        { expr: 'x² + 7x + 12', p: 3, q: 4, display: 'x² + 7x + 12' },
        { expr: 'x² - 5x + 6', p: -2, q: -3, display: 'x² − 5x + 6' },
        { expr: 'x² + x - 6', p: -2, q: 3, display: 'x² + x − 6' },
        { expr: 'x² - x - 12', p: 3, q: -4, display: 'x² − x − 12' },
        { expr: 'x² + 8x + 15', p: 3, q: 5, display: 'x² + 8x + 15' },
        { expr: 'x² - 7x + 10', p: -2, q: -5, display: 'x² − 7x + 10' },
        { expr: 'x² + 2x - 8', p: -2, q: 4, display: 'x² + 2x − 8' },
      ];
      var algG2Idx = 0,
        algG2Score = 0;
      function algGame2Start() {
        algG2Idx = 0;
        algG2Score = 0;
        algGame2Render();
      }
      function algGame2Render() {
        if (algG2Idx >= algG2Data.length) {
          algShowGame(`
      <div style="text-align:center;padding:20px">
        <div style="font-family:'IM Fell English',serif;font-size:22px;color:var(--ink1);margin-bottom:12px">🧩 Fatoração completa!</div>
        <div style="font-family:'Libre Baskerville',serif;font-size:16px;color:var(--ink2)">Acertos: <strong>${algG2Score} / ${algG2Data.length}</strong></div>
        <button onclick="algGame2Start()" style="margin-top:20px;padding:10px 24px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:'Courier Prime',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">JOGAR NOVAMENTE</button>
      </div>
    `);
          return;
        }
        var q = algG2Data[algG2Idx];
        algShowGame(`
    <div style="font-family:'Courier Prime',monospace;font-size:10px;color:var(--ink4);letter-spacing:2px;text-transform:uppercase;margin-bottom:16px">🧩 Fatoração · ${algG2Idx + 1}/${algG2Data.length}</div>
    <div style="font-family:'Libre Baskerville',serif;font-size:13px;color:var(--ink3);text-align:center;margin-bottom:8px">Fatore o trinômio — encontre <strong>p</strong> e <strong>q</strong> tal que <strong>(x+p)(x+q)</strong></div>
    <div style="font-family:'IM Fell English',serif;font-size:26px;color:var(--ink1);text-align:center;margin:16px 0">${q.display}</div>
    <div style="display:flex;gap:10px;align-items:center;justify-content:center;margin-bottom:16px">
      (x + <input type="number" id="alg-g2-p" style="width:60px;padding:8px;border:1px solid var(--border);background:var(--paper);font-family:'Courier Prime',monospace;font-size:16px;text-align:center;border-radius:4px;color:var(--ink1)" placeholder="p">)
      &nbsp;(x + <input type="number" id="alg-g2-q" style="width:60px;padding:8px;border:1px solid var(--border);background:var(--paper);font-family:'Courier Prime',monospace;font-size:16px;text-align:center;border-radius:4px;color:var(--ink1)" placeholder="q">)
    </div>
    <div style="text-align:center"><button onclick="algGame2Check()" style="padding:10px 20px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:'Courier Prime',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">VERIFICAR</button></div>
    <div id="alg-g2-feedback" style="text-align:center;font-family:'Libre Baskerville',serif;font-size:13px;min-height:20px;margin-top:12px"></div>
  `);
      }
      function algGame2Check() {
        var p = parseFloat(document.getElementById('alg-g2-p').value);
        var q = parseFloat(document.getElementById('alg-g2-q').value);
        var data = algG2Data[algG2Idx];
        var fb = document.getElementById('alg-g2-feedback');
        // aceitar qualquer ordem: (p,q) ou (q,p)
        if ((p === data.p && q === data.q) || (p === data.q && q === data.p)) {
          algG2Score++;
          fb.innerHTML = '<span style="color:#4a7c59">✓ Correto! (' + data.display + ') = (x+' + data.p + ')(x+' + data.q + ')</span>';
          algG2Idx++;
          setTimeout(algGame2Render, 1500);
        } else {
          fb.innerHTML = '<span style="color:var(--crimson)">✗ Verifique: p+q deve ser o coeficiente de x, e p×q o termo constante.</span>';
        }
      }

      // ── JOGO 3: O Teu e o Meu ────────────────────────────────
      var algG3Cards = [
        {
          text: 'Tenho o dobro da sua quantidade',
          fn: function (y) {
            return 2 * y;
          },
        },
        {
          text: 'Tenho o triplo da sua quantidade',
          fn: function (y) {
            return 3 * y;
          },
        },
        {
          text: 'A soma das nossas quantidades é 20',
          fn: function (y) {
            return 20 - y;
          },
        },
        {
          text: 'Tenho 5 a mais que você',
          fn: function (y) {
            return y + 5;
          },
        },
        {
          text: 'Se eu te der 3, ficaremos com a mesma quantidade',
          fn: function (y) {
            return y + 6;
          },
        },
        {
          text: 'Tenho o dobro do seu, mais 4',
          fn: function (y) {
            return 2 * y + 4;
          },
        },
        {
          text: 'A diferença entre nós é 8 e eu tenho mais',
          fn: function (y) {
            return y + 8;
          },
        },
        {
          text: 'Você tem a metade da minha quantidade',
          fn: function (y) {
            return 2 * y;
          },
        },
      ];
      var algG3Idx = 0,
        algG3Score = 0,
        algG3You = 0;
      function algGame3Start() {
        algG3Idx = 0;
        algG3Score = 0;
        algGame3Render();
      }
      function algGame3Render() {
        if (algG3Idx >= algG3Cards.length) {
          algShowGame(
            '<div style="text-align:center;padding:20px">' +
              '<div style="font-family:\'IM Fell English\',serif;font-size:22px;color:var(--ink1);margin-bottom:12px">🃏 Jogo concluído!</div>' +
              '<div style="font-family:\'Libre Baskerville\',serif;font-size:16px;color:var(--ink2)">Acertos: <strong>' +
              algG3Score +
              ' / ' +
              algG3Cards.length +
              '</strong></div>' +
              '<div style="font-family:\'Libre Baskerville\',serif;font-size:11px;color:var(--ink4);margin-top:8px">Baseado em Araujo, E.A., PUC-Campinas, 2004</div>' +
              '<button onclick="algGame3Start()" style="margin-top:20px;padding:10px 24px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">JOGAR NOVAMENTE</button>' +
              '</div>'
          );
          return;
        }
        algG3You = Math.floor(Math.random() * 8) + 2;
        var card = algG3Cards[algG3Idx];
        algShowGame(
          '<div style="font-family:\'Courier Prime\',monospace;font-size:10px;color:var(--ink4);letter-spacing:2px;text-transform:uppercase;margin-bottom:16px">🃏 O Teu e o Meu · ' +
            (algG3Idx + 1) +
            '/' +
            algG3Cards.length +
            '</div>' +
            '<div style="background:var(--surface2);border:1px solid var(--border);border-radius:6px;padding:20px;margin-bottom:16px;text-align:center">' +
            '<div style="font-family:\'Courier Prime\',monospace;font-size:11px;color:var(--ink4);margin-bottom:8px;text-transform:uppercase;letter-spacing:1px">Carta</div>' +
            '<div style="font-family:\'IM Fell English\',serif;font-size:18px;color:var(--ink1);font-style:italic">"' +
            card.text +
            '"</div>' +
            '</div>' +
            '<div style="font-family:\'Libre Baskerville\',serif;font-size:14px;color:var(--ink2);text-align:center;margin-bottom:16px">Sua quantidade (você): <strong>' +
            algG3You +
            '</strong><br><em style="font-size:12px;color:var(--ink4)">Quanto EU tenho?</em></div>' +
            '<div style="display:flex;gap:10px;align-items:center;justify-content:center;margin-bottom:16px">' +
            '<input type="number" id="alg-g3-input" style="padding:10px 16px;width:100px;border:1px solid var(--border);background:var(--paper);font-family:\'Courier Prime\',monospace;font-size:18px;text-align:center;border-radius:4px;color:var(--ink1)" placeholder="?" onkeydown="if(event.key==\'Enter\')algGame3Check()">' +
            '<button onclick="algGame3Check()" style="padding:10px 20px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">VERIFICAR</button>' +
            '</div>' +
            '<div id="alg-g3-feedback" style="text-align:center;font-family:\'Libre Baskerville\',serif;font-size:13px;min-height:20px"></div>'
        );
        setTimeout(function () {
          var el = document.getElementById('alg-g3-input');
          if (el) el.focus();
        }, 100);
      }
      function algGame3Check() {
        var inp = document.getElementById('alg-g3-input');
        var fb = document.getElementById('alg-g3-feedback');
        if (!inp || !fb) return;
        var val = parseFloat(inp.value);
        var correct = algG3Cards[algG3Idx].fn(algG3You);
        if (val === correct) {
          algG3Score++;
          fb.innerHTML = '<span style="color:#4a7c59">✓ Correto! Eu tenho ' + correct + '</span>';
          algG3Idx++;
          setTimeout(algGame3Render, 1200);
        } else {
          fb.innerHTML = '<span style="color:var(--crimson)">✗ Tente: leia a carta como uma equação.</span>';
          inp.value = '';
          inp.focus();
        }
      }

      // ── JOGO 4: Detetive das Identidades ────────────────────
      var algG4Data = [
        { expanded: 'a² + 2ab + b²', identity: '(a+b)²', options: ['(a+b)²', '(a−b)²', '(a+b)(a−b)', '(a+b)³'] },
        { expanded: 'a² − 2ab + b²', identity: '(a−b)²', options: ['(a+b)²', '(a−b)²', 'a²−b²', '(a−b)³'] },
        { expanded: 'a² − b²', identity: '(a+b)(a−b)', options: ['(a+b)²', '(a−b)²', '(a+b)(a−b)', 'a²+b²'] },
        { expanded: 'a³ + 3a²b + 3ab² + b³', identity: '(a+b)³', options: ['(a+b)²', '(a+b)³', '(a−b)³', '(a+b)(a²+b²)'] },
        { expanded: 'a³ − 3a²b + 3ab² − b³', identity: '(a−b)³', options: ['(a+b)³', '(a−b)³', '(a−b)²', 'a³−b³'] },
        { expanded: 'a³ − b³', identity: '(a−b)(a²+ab+b²)', options: ['(a−b)²', '(a+b)(a−b)', '(a−b)(a²+ab+b²)', '(a−b)(a²−ab+b²)'] },
      ];
      var algG4Idx = 0,
        algG4Score = 0;
      function algGame4Start() {
        algG4Idx = 0;
        algG4Score = 0;
        algGame4Render();
      }
      function algGame4Render() {
        if (algG4Idx >= algG4Data.length) {
          algShowGame(
            '<div style="text-align:center;padding:20px">' +
              '<div style="font-family:\'IM Fell English\',serif;font-size:22px;color:var(--ink1);margin-bottom:12px">🔍 Detetive concluído!</div>' +
              '<div style="font-family:\'Libre Baskerville\',serif;font-size:16px;color:var(--ink2)">Acertos: <strong>' +
              algG4Score +
              ' / ' +
              algG4Data.length +
              '</strong></div>' +
              '<button onclick="algGame4Start()" style="margin-top:20px;padding:10px 24px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">JOGAR NOVAMENTE</button>' +
              '</div>'
          );
          return;
        }
        var q = algG4Data[algG4Idx];
        var opts = q.options
          .map(function (o) {
            var opt = o.replace(/'/g, "\\'");
            return '<button onclick="algGame4Check(\'' + opt + '\')" style="padding:10px 18px;margin:5px;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:13px;color:var(--ink1);cursor:pointer">' + o + '</button>';
          })
          .join('');
        algShowGame(
          '<div style="font-family:\'Courier Prime\',monospace;font-size:10px;color:var(--ink4);letter-spacing:2px;text-transform:uppercase;margin-bottom:16px">🔍 Detetive das Identidades · ' +
            (algG4Idx + 1) +
            '/' +
            algG4Data.length +
            '</div>' +
            '<div style="font-family:\'Libre Baskerville\',serif;font-size:13px;color:var(--ink3);text-align:center;margin-bottom:8px">Esta expressão expandida é qual identidade?</div>' +
            '<div style="font-family:\'IM Fell English\',serif;font-size:22px;color:var(--ink1);text-align:center;margin:20px 0;letter-spacing:1px">' +
            q.expanded +
            '</div>' +
            '<div style="text-align:center;margin-bottom:12px">' +
            opts +
            '</div>' +
            '<div id="alg-g4-feedback" style="text-align:center;font-family:\'Libre Baskerville\',serif;font-size:13px;min-height:20px"></div>'
        );
      }
      function algGame4Check(chosen) {
        var q = algG4Data[algG4Idx];
        var fb = document.getElementById('alg-g4-feedback');
        if (chosen === q.identity) {
          algG4Score++;
          if (fb) fb.innerHTML = '<span style="color:#4a7c59">✓ Correto! É ' + q.identity + '</span>';
          algG4Idx++;
          setTimeout(algGame4Render, 1200);
        } else {
          if (fb) fb.innerHTML = '<span style="color:var(--crimson)">✗ Não é essa. Observe o padrão dos termos.</span>';
        }
      }

      // ── JOGO 5: Oráculo do Discriminante ─────────────────────
      var algG5Data = [
        { eq: 'x² − 5x + 6 = 0', a: 1, b: -5, c: 6, delta: 1, ans: 'dois' },
        { eq: 'x² + 4x + 4 = 0', a: 1, b: 4, c: 4, delta: 0, ans: 'dupla' },
        { eq: 'x² + x + 1 = 0', a: 1, b: 1, c: 1, delta: -3, ans: 'complexas' },
        { eq: '2x² − 3x − 2 = 0', a: 2, b: -3, c: -2, delta: 25, ans: 'dois' },
        { eq: 'x² + 6x + 9 = 0', a: 1, b: 6, c: 9, delta: 0, ans: 'dupla' },
        { eq: 'x² − 2x + 5 = 0', a: 1, b: -2, c: 5, delta: -16, ans: 'complexas' },
        { eq: '3x² − x − 2 = 0', a: 3, b: -1, c: -2, delta: 25, ans: 'dois' },
        { eq: 'x² + 4x + 5 = 0', a: 1, b: 4, c: 5, delta: -4, ans: 'complexas' },
      ];
      var algG5Idx = 0,
        algG5Score = 0;
      function algGame5Start() {
        algG5Idx = 0;
        algG5Score = 0;
        algGame5Render();
      }
      function algGame5Render() {
        if (algG5Idx >= algG5Data.length) {
          algShowGame(
            '<div style="text-align:center;padding:20px">' +
              '<div style="font-family:\'IM Fell English\',serif;font-size:22px;color:var(--ink1);margin-bottom:12px">Δ Oráculo concluído!</div>' +
              '<div style="font-family:\'Libre Baskerville\',serif;font-size:16px;color:var(--ink2)">Acertos: <strong>' +
              algG5Score +
              ' / ' +
              algG5Data.length +
              '</strong></div>' +
              '<button onclick="algGame5Start()" style="margin-top:20px;padding:10px 24px;background:var(--crimson);color:#fff;border:none;border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;cursor:pointer;letter-spacing:1px">JOGAR NOVAMENTE</button>' +
              '</div>'
          );
          return;
        }
        var q = algG5Data[algG5Idx];
        algShowGame(
          '<div style="font-family:\'Courier Prime\',monospace;font-size:10px;color:var(--ink4);letter-spacing:2px;text-transform:uppercase;margin-bottom:16px">Δ Oráculo do Discriminante · ' +
            (algG5Idx + 1) +
            '/' +
            algG5Data.length +
            '</div>' +
            '<div style="font-family:\'IM Fell English\',serif;font-size:24px;color:var(--ink1);text-align:center;margin:20px 0">' +
            q.eq +
            '</div>' +
            '<div style="font-family:\'Libre Baskerville\',serif;font-size:13px;color:var(--ink3);text-align:center;margin-bottom:20px">Calcule Δ = b²−4ac e determine o tipo de raízes:</div>' +
            '<div style="text-align:center">' +
            '<button onclick="algGame5Check(\'dois\')" style="padding:12px 20px;margin:6px;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;color:var(--ink1);cursor:pointer">Dois reais distintos<br><small>(Δ&gt;0)</small></button>' +
            '<button onclick="algGame5Check(\'dupla\')" style="padding:12px 20px;margin:6px;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;color:var(--ink1);cursor:pointer">Raiz dupla<br><small>(Δ=0)</small></button>' +
            '<button onclick="algGame5Check(\'complexas\')" style="padding:12px 20px;margin:6px;background:var(--surface2);border:1px solid var(--border);border-radius:4px;font-family:\'Courier Prime\',monospace;font-size:12px;color:var(--ink1);cursor:pointer">Complexas<br><small>(Δ&lt;0)</small></button>' +
            '</div>' +
            '<div id="alg-g5-feedback" style="text-align:center;font-family:\'Libre Baskerville\',serif;font-size:13px;min-height:20px;margin-top:16px"></div>'
        );
      }
      function algGame5Check(chosen) {
        var q = algG5Data[algG5Idx];
        var fb = document.getElementById('alg-g5-feedback');
        if (chosen === q.ans) {
          algG5Score++;
          var dStr = q.delta > 0 ? 'Δ = ' + q.delta + ' > 0' : q.delta === 0 ? 'Δ = 0' : 'Δ = ' + q.delta + ' < 0';
          if (fb) fb.innerHTML = '<span style="color:#4a7c59">✓ Correto! ' + dStr + '</span>';
          algG5Idx++;
          setTimeout(algGame5Render, 1300);
        } else {
          if (fb) fb.innerHTML = '<span style="color:var(--crimson)">✗ Calcule Δ = b²−4ac com a=' + q.a + ', b=' + q.b + ', c=' + q.c + '</span>';
        }
      }

      // ════════════════════════════════════════
      // INIT
      // ════════════════════════════════════════

      // ════════════════════════════════════════
      // GEOMETRIA
      // ════════════════════════════════════════
      var GEO_KEY = 'scientia_geo_progress';
      var geoCurrentSec = 0;
      var GEO_SECTIONS = [
        { num: '01', title: 'O que é Geometria?' },
        { num: '02', title: 'Os Elementos de Euclides' },
        { num: '03', title: 'Triângulos e Pitágoras' },
        { num: '04', title: 'Círculos e Arquimedes' },
        { num: '05', title: 'Geometria Analítica' },
        { num: '06', title: 'Geometria Espacial' },
        { num: '07', title: 'Geometrias Não-Euclidianas' },
        { num: '08', title: 'Transformações' },
        { num: '09', title: 'Geometria Diferencial' },
        { num: '10', title: 'Topologia' },
        { num: '11', title: 'Geometria Projetiva' },
        { num: '12', title: 'Fractais e Caos' },
        { num: '13', title: 'Centros do Triângulo e Ceva' },
        { num: '14', title: 'Construções Possíveis e Impossíveis' },
        { num: '15', title: 'Axiomas de Hilbert' },
        { num: '16', title: 'Trigonometria' },
        { num: '17', title: 'Geometria Espacial Profunda' },
        { num: '18', title: 'Filosofia da Prova Geométrica' },
        { num: '19', title: 'Geometria Neutra' },
        { num: '20', title: 'Teoria das Áreas' },
        { num: '21', title: 'Inversão em Círculos' },
        { num: '22', title: 'Modelos Não-Euclidianos' },
        { num: '23', title: 'Independência dos Axiomas' }
      ];
      function getGeoProgress() { try { return JSON.parse(localStorage.getItem(GEO_KEY) || '{}'); } catch(e) { return {}; } }
      function saveGeoProgress(d) { try { localStorage.setItem(GEO_KEY, JSON.stringify(d)); } catch(e) {} }
      function countGeoTopics(i) { var c = document.getElementById('geo-topics-' + i); if (!c) return { total:0, done:0 }; return { total: c.querySelectorAll('.arit-topic-item').length, done: c.querySelectorAll('.arit-topic-item.checked').length }; }
      function countGeoDone() { var d = 0; for (var i = 0; i < 23; i++) { var t = countGeoTopics(i); if (t.total > 0 && t.done === t.total) d++; } return d; }
      function countGeoChecked() { var t = 0; for (var i = 0; i < 23; i++) t += countGeoTopics(i).done; return t; }
      function updateGeoSecProgress(i) { var t = countGeoTopics(i), pct = t.total > 0 ? Math.round((t.done/t.total)*100) : 0; var f = document.getElementById('geo-fill-'+i), l = document.getElementById('geo-prog-'+i); if (f) f.style.width = pct+'%'; if (l) l.textContent = pct+'%'; }
      function updateGeoHero() { var d = document.getElementById('geo-done-count'), t = document.getElementById('geo-topics-count'); if (d) d.textContent = countGeoDone(); if (t) t.textContent = countGeoChecked(); var d2 = document.getElementById('geo-done-sidebar'), t2 = document.getElementById('geo-topics-sidebar'); if (d2) d2.textContent = countGeoDone(); if (t2) t2.textContent = countGeoChecked(); }
      function toggleGeoTopic(cbEl, secIdx) { var item = cbEl.closest('.arit-topic-item'); item.classList.toggle('checked'); cbEl.textContent = item.classList.contains('checked') ? '✓' : ''; var prog = getGeoProgress(), c = document.getElementById('geo-topics-'+secIdx); if (c) { var items = c.querySelectorAll('.arit-topic-item'), state = []; items.forEach(function(it) { state.push(it.classList.contains('checked')); }); prog['sec_'+secIdx] = state; saveGeoProgress(prog); } updateGeoSecProgress(secIdx); updateGeoHero(); buildGeoNav(); }
      function restoreGeoState() { var prog = getGeoProgress(); for (var i = 0; i < 23; i++) { var state = prog['sec_'+i]; if (!state) continue; var c = document.getElementById('geo-topics-'+i); if (!c) continue; var items = c.querySelectorAll('.arit-topic-item'); items.forEach(function(item, idx) { if (state[idx]) { item.classList.add('checked'); var cb = item.querySelector('.arit-topic-cb'); if (cb) cb.textContent = '✓'; } }); updateGeoSecProgress(i); } }
      function buildGeoNav() { var nav = document.getElementById('geo-nav'); if (!nav) return; nav.innerHTML = GEO_SECTIONS.map(function(s, i) { var t = countGeoTopics(i), isDone = t.total > 0 && t.done === t.total; return '<div class="arit-nav-item'+(i===geoCurrentSec?' active':'')+(isDone?' done':'')+'" onclick="goGeoSec('+i+')">'+'<span class="arit-nav-num">'+s.num+'</span><span>'+s.title+'</span>'+(isDone?'<span class="arit-nav-check">✓</span>':'')+'</div>'; }).join(''); }
      function goGeoSec(idx) { var cur = document.getElementById('geo-sec-'+geoCurrentSec); if (cur) cur.classList.remove('active'); geoCurrentSec = idx; var next = document.getElementById('geo-sec-'+idx); if (next) next.classList.add('active'); buildGeoNav(); updateGeoHero(); var c = document.getElementById('geo-content'); if (c) c.scrollIntoView({ behavior:'smooth', block:'start' }); }
      function geoNavSec(dir) { var next = geoCurrentSec + dir; if (next < 0 || next >= 23) return; goGeoSec(next); }
      function switchGeoTab(id, btn) { var view = document.getElementById('view-geometria'); if (!view) return; view.querySelectorAll('.arit-view-panel').forEach(function(p) { p.classList.remove('active'); }); view.querySelectorAll('.arit-page-tab').forEach(function(b) { b.classList.remove('active'); }); var panel = document.getElementById('geo-panel-'+id); if (panel) panel.classList.add('active'); btn.classList.add('active'); }
      function initGeometria() { geoCurrentSec = 0; var view = document.getElementById('view-geometria'); if (!view) return; view.querySelectorAll('.arit-section').forEach(function(s,i) { s.classList.toggle('active', i===0); }); view.querySelectorAll('.arit-view-panel').forEach(function(p) { p.classList.remove('active'); }); var sp = document.getElementById('geo-panel-secoes'); if (sp) sp.classList.add('active'); view.querySelectorAll('.arit-page-tab').forEach(function(b,i) { b.classList.toggle('active', i===0); }); restoreGeoState(); buildGeoNav(); updateGeoHero(); }

