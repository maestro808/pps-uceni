(function () {
  const STORAGE_KEY = 'pps_study_progress_v2';
  const THEME_KEY = 'pps_study_theme';
  const AUTO_NEXT_KEY = 'pps_study_auto_next';
  const NAV_KEY = 'pps_study_nav_v1';

  const qByMod = window.STUDY_QUESTIONS_BY_MODULE || {};
  const modules = (window.STUDY_MODULES || [])
    .slice()
    .sort((a, b) => (a.order || 99) - (b.order || 99))
    .map(m => ({
      ...m,
      questions: qByMod[m.id] || m.questions || []
    }));

  const allQuestionsFlat = modules.flatMap(m =>
    m.questions.map(q => ({ ...q, _modTitle: m.shortTitle, _modId: m.id }))
  );

  let state = loadState();
  let savedNav = {};
  try { savedNav = JSON.parse(localStorage.getItem(NAV_KEY) || '{}'); } catch (_) {}
  let viewMode = ['module', 'all', 'globalWrong'].includes(savedNav.viewMode) ? savedNav.viewMode : 'module';
  let currentModuleId = modules.some(m => m.id === savedNav.currentModuleId)
    ? savedNav.currentModuleId
    : (modules[0]?.id || null);
  let currentTab = ['learn', 'cheatsheet', 'flashcards', 'quiz'].includes(savedNav.currentTab)
    ? savedNav.currentTab
    : 'learn';
  let allExcludeNetware = Boolean(savedNav.allExcludeNetware);

  // Local transient UI state
  let cheatMasked = false;
  let fcIndex = 0;
  let fcFlipped = false;
  let fcShowKnown = false;
  let quizFilter = ['all', 'unseen', 'wrong'].includes(savedNav.quizFilter) ? savedNav.quizFilter : 'all';
  let quizQueue = [];
  let quizPos = 0;
  let quizSelected = new Set();
  let quizInputVal = '';
  let quizSubmitted = false;
  let quizWasCorrect = false;
  let quizWasRevealed = false;
  let quizLastScore = 0; // 0..1 exact Moodle score
  let quizInTolerance = false;
  let quizShowHint = false;
  let selfcheckShown = false;
  let mockScores = {}; // q.id -> 0..1 for current 25-question mock exam
  let mockFinished = false;
  let mockTimeExpired = false;
  let mockIncludeNetware = false;
  let mockSecondsLeft = 30 * 60;
  let mockTimerId = null;
  let autoNext = localStorage.getItem(AUTO_NEXT_KEY) !== 'false';
  let autoNextTimer = null;

  function clearMockTimer() {
    if (mockTimerId) {
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function startMockTimer() {
    clearMockTimer();
    mockSecondsLeft = 30 * 60;
    mockTimeExpired = false;
    mockTimerId = setInterval(() => {
      if (viewMode !== 'mock' || mockFinished) {
        clearMockTimer();
        return;
      }
      mockSecondsLeft--;
      const el = document.getElementById('mockTimerPill');
      if (el) {
        el.textContent = `⏱️ ${formatMMSS(mockSecondsLeft)}`;
        el.style.color = mockSecondsLeft <= 60 ? 'var(--red)' : (mockSecondsLeft <= 300 ? 'var(--amber)' : '');
      }
      if (mockSecondsLeft <= 0) {
        clearMockTimer();
        clearAutoNext();
        mockFinished = true;
        mockTimeExpired = true;
        renderAll();
      }
    }, 1000);
  }

  function withShuffledOptions(q) {
    if ((q.type !== 'single' && q.type !== 'multi') || !q.options || q.options.length <= 2) {
      return q;
    }
    const idxs = q.options.map((_, i) => i);
    for (let i = idxs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idxs[i], idxs[j]] = [idxs[j], idxs[i]];
    }
    const newOptions = idxs.map(i => q.options[i]);
    const newCorrect = q.correct.map(oldIdx => idxs.indexOf(oldIdx)).sort((a, b) => a - b);
    return { ...q, options: newOptions, correct: newCorrect };
  }

  function clearAutoNext() {
    if (autoNextTimer) {
      clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { answers: {}, fcKnown: {} };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getModule() {
    return modules.find(m => m.id === currentModuleId) || modules[0];
  }

  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[–—−]/g, '-')
      .replace(/\s*-\s*/g, '-')
      .replace(/,/g, '.')
      .replace(/\s+/g, ' ');
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function getModuleStats(mod) {
    const total = mod.questions.length;
    let correct = 0;
    let wrong = 0;
    for (const q of mod.questions) {
      const st = state.answers[q.id];
      if (st === 'correct') correct++;
      else if (st === 'wrong') wrong++;
    }
    return { total, correct, wrong, unseen: total - correct - wrong, remaining: total - correct };
  }

  function renderSidebar() {
    let allTotal = 0, allCorrect = 0, allWrong = 0;
    modules.forEach(m => {
      const s = getModuleStats(m);
      allTotal += s.total;
      allCorrect += s.correct;
      allWrong += s.wrong;
    });
    const pct = allTotal ? Math.round((allCorrect / allTotal) * 100) : 0;

    document.getElementById('overallProgress').innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:600;">
        <span>Celkový pokrok</span>
        <span>${allCorrect} / ${allTotal} (${pct}%)</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
    `;

    document.getElementById('globalWrongCount').textContent = allWrong;
    document.getElementById('mockExamBtn').classList.toggle('active', viewMode === 'mock');
    document.getElementById('allQuestionsBtn').classList.toggle('active', viewMode === 'all');
    document.getElementById('globalWrongBtn').classList.toggle('active', viewMode === 'globalWrong');

    const nav = document.getElementById('activeModulesNav');
    nav.innerHTML = modules.map(m => {
      const s = getModuleStats(m);
      const isActive = viewMode === 'module' && m.id === currentModuleId;
      return `
        <button class="module-nav-btn ${isActive ? 'active' : ''}" data-mod="${m.id}">
          <div class="module-nav-top">
            <span>${m.shortTitle}</span>
            <span>${s.correct}/${s.total}</span>
          </div>
          <div class="module-nav-meta">
            <span>${m.questions.length} ot. · ${m.flashcards.length} kart.</span>
            ${s.wrong ? `<span style="color:var(--red)">${s.wrong} chyb</span>` : ''}
          </div>
        </button>
      `;
    }).join('');

    nav.querySelectorAll('.module-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        viewMode = 'module';
        currentModuleId = btn.dataset.mod;
        fcIndex = 0;
        fcFlipped = false;
        quizFilter = 'all';
        buildQuizQueue();
        setSidebarOpen(false);
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderHeader() {
    const tabBar = document.getElementById('tabBar');
    if (viewMode === 'mock') {
      tabBar.hidden = true;
      document.getElementById('moduleBadge').textContent = 'Zkouška nanečisto (cíl ≥ 15 b)';
      document.getElementById('moduleTitle').textContent = '25 náhodných otázek (bodování UTB)';
      const answeredCnt = Object.keys(mockScores).length;
      const sumPts = Object.values(mockScores).reduce((a, b) => a + b, 0);
      const ptsStr = sumPts.toFixed(2).replace('.', ',');
      const passColor = sumPts >= 15 ? 'var(--green)' : 'var(--text)';
      const timerColor = mockSecondsLeft <= 60 ? 'var(--red)' : (mockSecondsLeft <= 300 ? 'var(--amber)' : '');
      document.getElementById('moduleQuickStats').innerHTML = `
        <span class="stat-pill" id="mockTimerPill" style="color:${timerColor}">⏱️ ${formatMMSS(mockSecondsLeft)}</span>
        <span class="stat-pill">${answeredCnt} / ${quizQueue.length}</span>
        <span class="stat-pill" style="color:${passColor}">${ptsStr} / 25 b</span>
      `;
      return;
    }
    if (viewMode === 'all') {
      tabBar.hidden = true;
      const pool = allExcludeNetware
        ? allQuestionsFlat.filter(q => q._modId !== 'netware')
        : allQuestionsFlat;
      let corr = 0, wrg = 0;
      pool.forEach(q => {
        if (state.answers[q.id] === 'correct') corr++;
        else if (state.answers[q.id] === 'wrong') wrg++;
      });
      document.getElementById('moduleBadge').textContent = 'Maraton';
      document.getElementById('moduleTitle').textContent = `Všechny otázky za sebou (${pool.length})`;
      document.getElementById('moduleQuickStats').innerHTML = `
        <span class="stat-pill" style="color:var(--green)">✓ ${corr} umím</span>
        <span class="stat-pill" style="color:var(--red)">✗ ${wrg} chyb</span>
        <span class="stat-pill">${pool.length - corr} zbývá</span>
      `;
      return;
    }
    if (viewMode === 'globalWrong') {
      tabBar.hidden = true;
      document.getElementById('moduleBadge').textContent = 'Oprava chyb';
      document.getElementById('moduleTitle').textContent = 'Všechny moje chyby napříč okruhy';
      document.getElementById('moduleQuickStats').innerHTML = `
        <span class="stat-pill" style="color:var(--red)">${quizQueue.length} k procvičení</span>
      `;
      return;
    }

    tabBar.hidden = false;
    const mod = getModule();
    const s = getModuleStats(mod);
    document.getElementById('moduleBadge').textContent = mod.badge;
    document.getElementById('moduleTitle').textContent = mod.title;
    document.getElementById('moduleQuickStats').innerHTML = `
      <span class="stat-pill" style="color:var(--green)">✓ ${s.correct} umím</span>
      <span class="stat-pill" style="color:var(--red)">✗ ${s.wrong} k opravě</span>
      <span class="stat-pill">${s.remaining} zbývá</span>
    `;

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === currentTab);
    });
  }

  function renderLearnTab(mod) {
    return `
      ${mod.learnHtml}
      <div class="next-step-bar">
        <span style="color:var(--text-muted);font-size:14px;">Přečteno? Ověř si klíčová čísla v taháku nebo běž rovnou na kvíz.</span>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn-secondary" id="goCheatBtn">⚡ Přejít na tahák</button>
          <button class="btn-primary" id="goQuizBtn">🎯 Rovnou na kvíz (${mod.questions.length} otázek)</button>
        </div>
      </div>
    `;
  }

  function renderCheatTab(mod) {
    return `
      <div class="cheat-toolbar">
        <div>
          <h2 style="margin:0;font-size:18px;">⚡ Rychlý tahák: čísla, zkratky a pravidla</h2>
          <p class="lead" style="margin:4px 0 0;font-size:13px;">Zapni „Zakrýt hodnoty“ a klikáním po jedné si ověř, co si pamatuješ z hlavy.</p>
        </div>
        <button class="btn-primary" id="toggleMaskBtn">
          ${cheatMasked ? '👁️ Zobrazit všechny hodnoty' : '🙈 Zakrýt hodnoty (test z hlavy)'}
        </button>
      </div>
      <div class="cheat-grid">
        ${mod.cheatGroups.map((g, gi) => `
          <div class="cheat-card">
            <h3 class="cheat-group-title">${g.title}</h3>
            ${g.items.map((it, ii) => `
              <div class="cheat-row">
                <span class="cheat-label">${it.label}</span>
                <span class="cheat-val ${cheatMasked ? 'masked' : ''}" data-cheat="${gi}-${ii}">${it.value}</span>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
      <div class="next-step-bar">
        <button class="btn-secondary" id="backLearnBtn">← Zpět na výklad</button>
        <button class="btn-primary" id="goFcBtn">🃏 Procvičit na kartičkách →</button>
      </div>
    `;
  }

  function getVisibleFlashcards(mod) {
    return mod.flashcards
      .map((card, origIdx) => ({ card, origIdx }))
      .filter(({ origIdx }) => fcShowKnown || !state.fcKnown[`${mod.id}:${origIdx}`]);
  }

  function renderFlashcardsTab(mod) {
    const cards = mod.flashcards;
    if (!cards.length) return '<div class="card">Žádné kartičky.</div>';
    const knownCount = cards.filter((_, i) => state.fcKnown[`${mod.id}:${i}`]).length;
    const visible = getVisibleFlashcards(mod);

    const statusBar = `
      <div class="fc-status">
        <span>${visible.length ? `Kartička <strong>${Math.min(fcIndex + 1, visible.length)} / ${visible.length}</strong>` : 'Hotovo!'} · Umím: <strong style="color:var(--green)">${knownCount} / ${cards.length}</strong></span>
        <label class="fc-toggle-label">
          <input type="checkbox" id="fcShowKnownChk" ${fcShowKnown ? 'checked' : ''} />
          <span>Zobrazit i zvládnuté (${knownCount})</span>
        </label>
      </div>
    `;

    if (!visible.length) {
      return `
        <div class="fc-wrap">
          ${statusBar}
          <div class="card" style="text-align:center;padding:32px 20px;">
            <h2 style="justify-content:center;">🎉 Všechny kartičky v tomto modulu už umíš!</h2>
            <p class="lead">Chceš si je zopakovat, nebo přejít na ostrý kvíz?</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn-secondary" id="fcResetModBtn">↺ Procvičit znovu</button>
              <button class="btn-primary" id="fcGoQuizBtn">🎯 Přejít na kvíz</button>
            </div>
          </div>
        </div>
      `;
    }

    if (fcIndex >= visible.length) fcIndex = 0;
    const { card, origIdx } = visible[fcIndex];
    const fcKey = `${mod.id}:${origIdx}`;

    return `
      <div class="fc-wrap">
        ${statusBar}

        <div class="flashcard" id="flashcardEl" tabindex="0">
          <div class="fc-tag">${card.tag}${state.fcKnown[fcKey] ? ' · ✓ Umím' : ''}</div>
          <div class="fc-front">${card.front}</div>
          ${fcFlipped ? `
            <div class="fc-back">
              <div class="fc-answer">${card.answer}</div>
              <div class="fc-note">${card.note}</div>
            </div>
          ` : `<div class="fc-hint">Klikni na kartičku (nebo stiskni Mezerník) pro otočení</div>`}
        </div>

        <div class="fc-controls">
          <button class="btn-secondary" id="fcPrevBtn" ${visible.length <= 1 ? 'disabled style="opacity:0.45"' : ''}>← Předchozí</button>
          ${fcFlipped ? `
            <button class="btn-secondary" id="fcAgainBtn" style="border-color:var(--amber);color:var(--amber)">↻ Ještě procvičit</button>
            <button class="btn-primary" id="fcKnownBtn" style="background:var(--green)">✓ Už umím</button>
          ` : `
            <button class="btn-primary" id="fcFlipBtn">Otočit kartičku</button>
          `}
          <button class="btn-secondary" id="fcNextBtn" ${visible.length <= 1 ? 'disabled style="opacity:0.45"' : ''}>Další →</button>
        </div>
      </div>
    `;
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuizQueue(shuffle = false) {
    if (viewMode === 'mock') {
      const pool = mockIncludeNetware
        ? allQuestionsFlat
        : allQuestionsFlat.filter(q => q._modId !== 'netware');
      quizQueue = shuffleArray(pool).slice(0, 25).map(withShuffledOptions);
      mockScores = {};
      mockFinished = false;
      quizPos = 0;
      resetQuestionUI();
      startMockTimer();
      return;
    }
    clearMockTimer();
    if (viewMode === 'all') {
      const base = (allExcludeNetware
        ? allQuestionsFlat.filter(q => q._modId !== 'netware')
        : allQuestionsFlat
      ).map(withShuffledOptions);
      let list = base;
      if (quizFilter === 'unseen') {
        let fresh = base.filter(q => !state.answers[q.id]);
        let wrong = base.filter(q => state.answers[q.id] === 'wrong');
        if (shuffle) { fresh = shuffleArray(fresh); wrong = shuffleArray(wrong); }
        list = [...fresh, ...wrong];
      } else if (quizFilter === 'wrong') {
        list = base.filter(q => state.answers[q.id] === 'wrong');
        if (shuffle) list = shuffleArray(list);
      } else if (shuffle) {
        list = shuffleArray(list);
      }
      quizQueue = list;
      quizPos = 0;
      resetQuestionUI();
      return;
    }
    if (viewMode === 'globalWrong') {
      quizQueue = allQuestionsFlat.filter(q => state.answers[q.id] === 'wrong').map(withShuffledOptions);
      if (shuffle) quizQueue = shuffleArray(quizQueue);
      quizPos = 0;
      resetQuestionUI();
      return;
    }
    const mod = getModule();
    const base = mod.questions.map(withShuffledOptions);
    let list = base;
    if (quizFilter === 'unseen') {
      let fresh = base.filter(q => !state.answers[q.id]);
      let wrong = base.filter(q => state.answers[q.id] === 'wrong');
      if (shuffle) { fresh = shuffleArray(fresh); wrong = shuffleArray(wrong); }
      list = [...fresh, ...wrong];
    } else if (quizFilter === 'wrong') {
      list = base.filter(q => state.answers[q.id] === 'wrong');
      if (shuffle) list = shuffleArray(list);
    } else if (shuffle) {
      list = shuffleArray(list);
    }
    quizQueue = list;
    quizPos = 0;
    resetQuestionUI();
  }

  function resetQuestionUI() {
    clearAutoNext();
    quizSelected = new Set();
    quizInputVal = '';
    quizSubmitted = false;
    quizWasCorrect = false;
    quizWasRevealed = false;
    quizLastScore = 0;
    quizInTolerance = false;
    quizShowHint = false;
    selfcheckShown = false;
  }

  function renderQuizUI() {
    const isMod = viewMode === 'module';
    const mod = getModule();
    const s = isMod ? getModuleStats(mod) : null;

    const autoBtnHtml = `<button class="auto-next-btn ${autoNext ? 'active' : ''}" id="autoNextToggleBtn" title="Automaticky přejít na další otázku po správné odpovědi">⚡ Auto${autoNext ? ' ✓' : ''}</button>`;

    let toolbar = '';
    if (isMod) {
      toolbar = `
        <div class="quiz-toolbar">
          <div class="filter-pills">
            <button class="pill-btn ${quizFilter === 'all' ? 'active' : ''}" data-qfilter="all">Vše (${s.total})</button>
            <button class="pill-btn ${quizFilter === 'unseen' ? 'active' : ''}" data-qfilter="unseen">Zbývá (${s.remaining})</button>
            <button class="pill-btn ${quizFilter === 'wrong' ? 'active' : ''}" data-qfilter="wrong">Chyby (${s.wrong})</button>
          </div>
          <div class="quiz-toolbar-right">
            ${autoBtnHtml}
            <button class="btn-secondary btn-sm shuffle-btn" id="shuffleQuizBtn" title="Zamíchat pořadí">🔀 <span class="shuffle-lbl">Zamíchat</span></button>
          </div>
        </div>
      `;
    } else if (viewMode === 'mock') {
      toolbar = `
        <div class="quiz-toolbar">
          <label class="fc-toggle-label">
            <input type="checkbox" id="mockNetwareChk" ${mockIncludeNetware ? 'checked' : ''} />
            <span>Včetně NetWare</span>
          </label>
          <div class="quiz-toolbar-right">
            ${autoBtnHtml}
            <button class="btn-primary btn-sm" id="newMockBtn">🎲 Nových 25</button>
          </div>
        </div>
      `;
    } else if (viewMode === 'all') {
      const pool = allExcludeNetware
        ? allQuestionsFlat.filter(q => q._modId !== 'netware')
        : allQuestionsFlat;
      const tot = pool.length;
      const wrg = pool.filter(q => state.answers[q.id] === 'wrong').length;
      const rem = pool.filter(q => state.answers[q.id] !== 'correct').length;
      toolbar = `
        <div class="quiz-toolbar">
          <div class="filter-pills">
            <button class="pill-btn ${quizFilter === 'all' ? 'active' : ''}" data-qfilter="all">Vše (${tot})</button>
            <button class="pill-btn ${quizFilter === 'unseen' ? 'active' : ''}" data-qfilter="unseen">Zbývá (${rem})</button>
            <button class="pill-btn ${quizFilter === 'wrong' ? 'active' : ''}" data-qfilter="wrong">Chyby (${wrg})</button>
          </div>
          <div class="quiz-toolbar-right">
            <label class="fc-toggle-label" style="margin-right:2px;">
              <input type="checkbox" id="allNoNetwareChk" ${allExcludeNetware ? 'checked' : ''} />
              <span>Bez NetWare</span>
            </label>
            ${autoBtnHtml}
            <button class="btn-secondary btn-sm shuffle-btn" id="shuffleQuizBtn" title="Zamíchat pořadí">🔀 <span class="shuffle-lbl">Zamíchat</span></button>
          </div>
        </div>
      `;
    } else if (viewMode === 'globalWrong') {
      toolbar = `
        <div class="quiz-toolbar">
          <span style="font-size:13px;color:var(--text-muted);">Oprava chyb</span>
          <div class="quiz-toolbar-right">${autoBtnHtml}</div>
        </div>
      `;
    }

    if (viewMode === 'mock' && mockFinished) {
      const sumPts = Object.values(mockScores).reduce((a, b) => a + b, 0);
      const passed = sumPts >= 15;
      const grade = sumPts >= 21.5 ? 'A'
        : sumPts >= 19.5 ? 'B'
        : sumPts >= 18 ? 'C'
        : sumPts >= 16.5 ? 'D'
        : sumPts >= 15 ? 'E'
        : 'F';
      const pct = Math.round((sumPts / 25) * 100);
      const fullCnt = Object.values(mockScores).filter(v => v >= 1).length;
      const partCnt = Object.values(mockScores).filter(v => v > 0 && v < 1).length;
      const zeroCnt = quizQueue.length - fullCnt - partCnt;
      const elapsed = 30 * 60 - mockSecondsLeft;
      return `
        ${toolbar}
        <div class="card" style="text-align:center;padding:28px 20px;">
          ${mockTimeExpired ? '<div style="color:var(--amber);font-weight:700;margin-bottom:6px;">⏰ Limit 30:00 vypršel – test byl automaticky uzavřen</div>' : ''}
          <h2 style="justify-content:center;font-size:22px;color:${passed ? 'var(--green)' : 'var(--red)'};">
            ${passed ? `🎉 PROŠEL JSI – ZNÁMKA ${grade}!` : '❌ NEPROŠEL – ZNÁMKA F (potřeba ≥ 15 b)'}
          </h2>
          <div style="font-size:34px;font-weight:800;margin:10px 0 4px;">
            ${sumPts.toFixed(2).replace('.', ',')} / 25,00 b
          </div>
          <p class="lead" style="margin-bottom:14px;">
            Úspěšnost <strong>${pct} %</strong> · Čas: <strong>${formatMMSS(elapsed)}</strong><br/>
            Plný bod: <strong>${fullCnt}</strong> · Částečný: <strong>${partCnt}</strong> · 0 bodů: <strong>${zeroCnt}</strong>
          </p>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:18px;">
            Stupnice UTB: <strong>A</strong> ≥ 21,5 · <strong>B</strong> ≥ 19,5 · <strong>C</strong> ≥ 18 · <strong>D</strong> ≥ 16,5 · <strong>E</strong> ≥ 15 · <strong>F</strong> &lt; 15
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-primary" id="retryMockBtn">🎲 Spustit novou zkoušku (25)</button>
            <button class="btn-secondary" id="reviewWrongAfterMockBtn">🔥 Projít moje chyby</button>
          </div>
        </div>
      `;
    }

    if (!quizQueue.length) {
      return `
        ${toolbar}
        <div class="card" style="text-align:center;padding:36px;">
          <h2 style="justify-content:center;">🎉 Tady už nic nezbývá!</h2>
          <p class="lead">${viewMode === 'globalWrong' ? 'Nemáš žádné neopravené chyby.' : 'V tomto filtru nemáš žádné další otázky.'}</p>
          ${isMod ? `<button class="btn-primary" id="showAllQuizBtn">Zobrazit všechny otázky (${s.total})</button>` : ''}
        </div>
      `;
    }

    const q = quizQueue[quizPos];
    const prevStatus = state.answers[q.id];
    const statusBadge = prevStatus === 'correct'
      ? '<span style="color:var(--green);font-weight:700;">✓ Už umíš</span>'
      : prevStatus === 'wrong'
        ? '<span style="color:var(--red);font-weight:700;">✗ Minule chyba</span>'
        : '<span>Nová otázka</span>';

    const imgs = q.images || (q.image ? [q.image] : []);
    const imgsHtml = imgs.map(src => `<img class="quiz-image" src="${src}" alt="Obrázek k otázce" />`).join('');

    let bodyHtml = '';
    if (q.type === 'single' || q.type === 'multi') {
      const isMulti = q.type === 'multi';
      const isBool = !isMulti && q.options.length === 2 &&
        ['ano', 'ne', 'pravda', 'nepravda'].includes(normalizeText(q.options[0]));
      const typeHint = isMulti
        ? 'Vyberte alespoň jednu odpověď · 0–1 b (částečné bodování jako v testu).'
        : isBool
          ? 'Logická otázka (Pravda / Nepravda) · 1 b (kliknutím se rovnou vyhodnotí).'
          : 'Vyberte jednu odpověď · 1 b (kliknutím se rovnou vyhodnotí).';
      bodyHtml = `
        <div class="quiz-type-note">${typeHint}</div>
        <div class="options-list">
          ${q.options.map((opt, idx) => {
            let cls = '';
            const isSel = quizSelected.has(idx);
            const isCorr = q.correct.includes(idx);
            if (quizSubmitted) {
              if (isCorr) cls = 'correct';
              else if (isSel && !isCorr) cls = 'wrong';
            } else if (isSel) {
              cls = 'selected';
            }
            const mark = quizSubmitted
              ? (isCorr ? '✓' : (isSel ? '✗' : ''))
              : (isSel ? (isMulti ? '✓' : '●') : '');
            return `
              <button class="option-btn ${cls}" data-opt="${idx}" ${quizSubmitted ? 'disabled' : ''}>
                <span class="option-check">${mark}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'input') {
      const isNumQ = q.accepted && q.accepted.some(a => /^-?\d+([.,]\d+)?$/.test(String(a).trim()));
      bodyHtml = `
        <div class="quiz-type-note">${isNumQ ? 'Číselná odpověď · 1 b (desetinná čárka/tečka, u větších čísel tolerance ±25 %).' : 'Slovní odpověď / zkratka · 1 b (bez ohledu na velikost písmen).'}</div>
        <div class="input-answer-row">
          <input type="text" class="text-input" id="quizTextInput" placeholder="Napiš odpověď…" value="${escapeHtml(quizInputVal)}" ${quizSubmitted ? 'disabled' : ''} autocomplete="off" />
          ${!quizSubmitted ? '<button class="btn-primary" id="submitQuizBtn">Ověřit</button>' : ''}
        </div>
      `;
    } else if (q.type === 'selfcheck') {
      bodyHtml = `
        <div class="quiz-type-note">Otevřená otázka – zkus si odpověď nejdřív vybavit v hlavě a pak ji odhal.</div>
        ${selfcheckShown ? `
          <div class="selfcheck-box">
            <div style="font-size:12px;text-transform:uppercase;color:var(--accent);font-weight:700;">Vzorová odpověď:</div>
            <ul>
              ${q.answers.map(a => `<li>${escapeHtml(a)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      `;
    }

    let actionsHtml = '';
    if (!quizSubmitted) {
      if (q.type === 'selfcheck') {
        actionsHtml = !selfcheckShown
          ? `<div class="quiz-actions">
               <button class="btn-primary" id="scRevealBtn">👁️ Ukázat vzorovou odpověď</button>
               <button class="btn-secondary" id="hintBtn">💡 Nápověda</button>
             </div>`
          : `<div class="quiz-actions">
               <button class="btn-primary" id="scKnowBtn" style="background:var(--green)">✓ Věděl jsem</button>
               <button class="btn-secondary" id="scDontKnowBtn" style="border-color:var(--red);color:var(--red)">✗ Nevěděl jsem (zařadit do chyb)</button>
             </div>`;
      } else {
        actionsHtml = `
          <div class="quiz-actions">
            ${q.type === 'multi' ? `<button class="btn-primary" id="submitQuizBtn" ${quizSelected.size === 0 ? 'disabled style="opacity:0.55;cursor:not-allowed;"' : ''}>Ověřit odpověď</button>` : ''}
            <button class="btn-secondary" id="hintBtn">💡 Nápověda</button>
            <button class="btn-ghost" id="revealBtn">🤷 Nevím – ukaž řešení</button>
          </div>
        `;
      }
    }

    const hintHtml = quizShowHint && !quizSubmitted ? `
      <div class="hint-box"><strong>💡 Nápověda:</strong> ${escapeHtml(q.hint)}</div>
    ` : '';

    let expHtml = '';
    if (quizSubmitted) {
      const isPartial = !quizWasRevealed && !quizWasCorrect && quizLastScore > 0;
      const boxCls = quizWasRevealed ? 'is-reveal' : (quizWasCorrect ? '' : (isPartial ? 'is-partial' : 'is-wrong'));
      const ptsStr = quizLastScore.toFixed(2).replace('.', ',');
      const title = quizWasRevealed
        ? '📖 Řešení (0,00 b · zařazeno do chyb)'
        : quizWasCorrect
          ? (quizInTolerance
              ? `✅ V toleranci ±25 % (1,00 b)!`
              : (autoNext ? '✅ Správně (1,00 b)! Přecházím na další…' : '✅ Správně (1,00 b)!'))
          : isPartial
            ? `🟡 Částečně správně: ${ptsStr} / 1,00 b (uloženo do chyb k dopilování)`
            : '❌ Špatně (0,00 b) – uloženo do chyb:';
      const ansLine = q.type === 'input'
        ? `<div style="margin-bottom:4px;"><strong>Správná odpověď:</strong> <code>${escapeHtml(q.displayAnswer)}</code></div>`
        : '';
      const expText = (q.type === 'input' && q.explanation)
        ? q.explanation.replace(/^Správná odpověď je „[^“]*“\.\s*/, '').trim()
        : (q.explanation || '').trim();
      expHtml = `
        <div class="explanation-box ${boxCls}">
          <div class="explanation-title">${title}</div>
          ${ansLine}
          ${expText ? `<div>${escapeHtml(expText)}</div>` : ''}
        </div>
      `;
    }

    const topicLabel = q._modTitle ? `${q._modTitle} · #${q.origNum}` : `Test #${q.origNum} · ${q.subtopic}`;

    return `
      ${toolbar}
      <div class="quiz-card">
        <div class="quiz-meta">
          <span class="quiz-topic-tag">${escapeHtml(topicLabel)}</span>
          <span>Otázka <strong>${quizPos + 1} / ${quizQueue.length}</strong> · ${statusBadge}</span>
        </div>

        <h2 class="quiz-question" style="white-space:pre-line;">${escapeHtml(q.question)}</h2>
        ${imgsHtml}
        ${bodyHtml}
        ${actionsHtml}
        ${hintHtml}
        ${expHtml}

        <div class="quiz-nav-footer">
          <button class="btn-secondary" id="prevQBtn" ${quizPos === 0 ? 'disabled style="opacity:0.45"' : ''}>← Předchozí</button>
          <button class="btn-primary" id="nextQBtn">${quizPos + 1 < quizQueue.length ? 'Další otázka →' : (viewMode === 'mock' ? '🏁 Vyhodnotit zkoušku' : 'Zpět na 1. otázku ↻')}</button>
        </div>
      </div>
    `;
  }

  function advanceQuiz(delta) {
    clearAutoNext();
    const isWrongView = viewMode === 'globalWrong' || ((viewMode === 'module' || viewMode === 'all') && quizFilter === 'wrong');
    const isUnseenView = (viewMode === 'module' || viewMode === 'all') && quizFilter === 'unseen';
    if (quizSubmitted && quizQueue.length > 0 && (isWrongView || isUnseenView)) {
      if (quizWasCorrect) {
        quizQueue.splice(quizPos, 1);
        if (quizQueue.length === 0) {
          quizPos = 0;
        } else if (delta > 0) {
          quizPos = quizPos % quizQueue.length;
        } else {
          quizPos = Math.max(0, quizPos - 1);
        }
      } else if (isUnseenView && delta > 0) {
        // Move missed question to the end of the Zbývá queue so it repeats!
        const [missed] = quizQueue.splice(quizPos, 1);
        quizQueue.push(withShuffledOptions(missed));
        quizPos = quizPos % quizQueue.length;
      } else if (delta > 0) {
        quizPos = (quizPos + 1) % quizQueue.length;
      } else if (quizPos > 0) {
        quizPos--;
      }
    } else if (quizQueue.length > 0) {
      if (delta > 0) {
        if (viewMode === 'mock' && quizPos + 1 >= quizQueue.length) {
          mockFinished = true;
          clearMockTimer();
        } else {
          quizPos = (quizPos + 1) % quizQueue.length;
        }
      } else if (quizPos > 0) {
        quizPos--;
      }
    }
    resetQuestionUI();
    renderAll();
    window.scrollTo(0, 0);
  }

  function submitQuiz(revealOnly = false, selfcheckCorrect = null) {
    const q = quizQueue[quizPos];
    quizSubmitted = true;
    quizWasRevealed = revealOnly;
    quizLastScore = 0;
    quizInTolerance = false;

    if (q.type === 'selfcheck') {
      quizWasCorrect = Boolean(selfcheckCorrect);
      quizLastScore = quizWasCorrect ? 1 : 0;
      state.answers[q.id] = quizWasCorrect ? 'correct' : 'wrong';
    } else if (revealOnly) {
      quizWasCorrect = false;
      quizLastScore = 0;
      state.answers[q.id] = 'wrong';
    } else if (q.type === 'single') {
      const sel = [...quizSelected];
      quizWasCorrect = sel.length === 1 && q.correct.includes(sel[0]);
      quizLastScore = quizWasCorrect ? 1 : 0;
      state.answers[q.id] = quizWasCorrect ? 'correct' : 'wrong';
    } else if (q.type === 'multi') {
      const totalCorrect = q.correct.length;
      const totalWrong = q.options.length - totalCorrect;
      let pickedCorrect = 0;
      let pickedWrong = 0;
      quizSelected.forEach(idx => {
        if (q.correct.includes(idx)) pickedCorrect++;
        else pickedWrong++;
      });
      const rawScore = (totalCorrect ? pickedCorrect / totalCorrect : 0) - (totalWrong ? pickedWrong / totalWrong : 0);
      quizLastScore = Math.max(0, Math.round(rawScore * 100) / 100);
      quizWasCorrect = pickedCorrect === totalCorrect && pickedWrong === 0;
      state.answers[q.id] = quizWasCorrect ? 'correct' : 'wrong';
    } else if (q.type === 'input') {
      const norm = normalizeText(quizInputVal);
      const exactMatch = q.accepted.some(a => normalizeText(a) === norm);
      if (exactMatch) {
        quizWasCorrect = true;
        quizLastScore = 1;
      } else {
        // Check ±25% numeric tolerance for numeric answers >= 10
        const userNum = Number(norm);
        const targetNums = q.accepted
          .map(a => Number(normalizeText(a)))
          .filter(n => Number.isFinite(n) && Math.abs(n) >= 10);
        const tolMatch = Number.isFinite(userNum) && norm !== '' &&
          targetNums.some(t => Math.abs(userNum - t) <= Math.abs(t) * 0.25);
        quizWasCorrect = tolMatch;
        quizInTolerance = tolMatch;
        quizLastScore = tolMatch ? 1 : 0;
      }
      state.answers[q.id] = quizWasCorrect ? 'correct' : 'wrong';
    }

    if (viewMode === 'mock') {
      mockScores[q.id] = quizLastScore;
    }

    saveState();
    renderAll();

    const isWrongView = viewMode === 'globalWrong' || ((viewMode === 'module' || viewMode === 'all') && quizFilter === 'wrong');
    const isUnseenView = (viewMode === 'module' || viewMode === 'all') && quizFilter === 'unseen';
    if (quizWasCorrect && autoNext && (quizQueue.length > 1 || isWrongView || isUnseenView || viewMode === 'mock')) {
      const delay = q.type === 'selfcheck' ? 400 : 750;
      autoNextTimer = setTimeout(() => {
        autoNextTimer = null;
        advanceQuiz(1);
      }, delay);
    }
  }

  function bindQuizHandlers(container) {
    container.querySelectorAll('[data-qfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        quizFilter = btn.dataset.qfilter;
        saveNav();
        buildQuizQueue();
        renderContent();
        window.scrollTo(0, 0);
      });
    });

    document.getElementById('autoNextToggleBtn')?.addEventListener('click', () => {
      autoNext = !autoNext;
      localStorage.setItem(AUTO_NEXT_KEY, String(autoNext));
      if (!autoNext) clearAutoNext();
      renderContent();
    });

    document.getElementById('shuffleQuizBtn')?.addEventListener('click', () => {
      buildQuizQueue(true);
      renderContent();
    });

    document.getElementById('newMockBtn')?.addEventListener('click', () => {
      buildQuizQueue(true);
      renderAll();
    });

    document.getElementById('mockNetwareChk')?.addEventListener('change', e => {
      mockIncludeNetware = e.target.checked;
      buildQuizQueue(true);
      renderAll();
    });

    document.getElementById('retryMockBtn')?.addEventListener('click', () => {
      buildQuizQueue(true);
      renderAll();
    });

    document.getElementById('reviewWrongAfterMockBtn')?.addEventListener('click', () => {
      viewMode = 'globalWrong';
      buildQuizQueue();
      renderAll();
    });

    document.getElementById('allNoNetwareChk')?.addEventListener('change', e => {
      allExcludeNetware = e.target.checked;
      buildQuizQueue();
      renderAll();
    });

    document.getElementById('showAllQuizBtn')?.addEventListener('click', () => {
      quizFilter = 'all';
      buildQuizQueue();
      renderContent();
    });

    const q = quizQueue[quizPos];
    if (!q) return;

    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizSubmitted) return;
        const idx = Number(btn.dataset.opt);
        if (q.type === 'single') {
          quizSelected = new Set([idx]);
          submitQuiz(false);
        } else {
          if (quizSelected.has(idx)) quizSelected.delete(idx);
          else quizSelected.add(idx);
          renderContent();
        }
      });
    });

    const inputEl = document.getElementById('quizTextInput');
    if (inputEl) {
      inputEl.focus();
      inputEl.addEventListener('input', e => { quizInputVal = e.target.value; });
      inputEl.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !quizSubmitted && quizInputVal.trim()) {
          submitQuiz(false);
        }
      });
    }

    document.getElementById('submitQuizBtn')?.addEventListener('click', () => {
      if (q.type === 'input' && !quizInputVal.trim()) return;
      if ((q.type === 'single' || q.type === 'multi') && quizSelected.size === 0) return;
      submitQuiz(false);
    });

    document.getElementById('scRevealBtn')?.addEventListener('click', () => {
      selfcheckShown = true;
      renderContent();
    });
    document.getElementById('scKnowBtn')?.addEventListener('click', () => submitQuiz(false, true));
    document.getElementById('scDontKnowBtn')?.addEventListener('click', () => submitQuiz(false, false));

    document.getElementById('hintBtn')?.addEventListener('click', () => {
      quizShowHint = true;
      renderContent();
    });

    document.getElementById('revealBtn')?.addEventListener('click', () => submitQuiz(true));

    document.getElementById('prevQBtn')?.addEventListener('click', () => {
      if (quizPos > 0) advanceQuiz(-1);
    });

    document.getElementById('nextQBtn')?.addEventListener('click', () => {
      advanceQuiz(1);
    });
  }

  function renderContent() {
    const container = document.getElementById('contentArea');

    if (viewMode !== 'module' || currentTab === 'quiz') {
      container.innerHTML = renderQuizUI();
      bindQuizHandlers(container);
      return;
    }

    const mod = getModule();
    if (currentTab === 'learn') {
      container.innerHTML = renderLearnTab(mod);
      document.getElementById('goCheatBtn')?.addEventListener('click', () => switchTab('cheatsheet'));
      document.getElementById('goQuizBtn')?.addEventListener('click', () => switchTab('quiz'));
    } else if (currentTab === 'cheatsheet') {
      container.innerHTML = renderCheatTab(mod);
      document.getElementById('toggleMaskBtn')?.addEventListener('click', () => {
        cheatMasked = !cheatMasked;
        renderContent();
      });
      container.querySelectorAll('.cheat-val').forEach(el => {
        el.addEventListener('click', () => el.classList.toggle('masked'));
      });
      document.getElementById('backLearnBtn')?.addEventListener('click', () => switchTab('learn'));
      document.getElementById('goFcBtn')?.addEventListener('click', () => switchTab('flashcards'));
    } else if (currentTab === 'flashcards') {
      container.innerHTML = renderFlashcardsTab(mod);
      document.getElementById('fcShowKnownChk')?.addEventListener('change', e => {
        fcShowKnown = e.target.checked;
        fcIndex = 0;
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcResetModBtn')?.addEventListener('click', () => {
        mod.flashcards.forEach((_, i) => delete state.fcKnown[`${mod.id}:${i}`]);
        saveState();
        fcIndex = 0;
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcGoQuizBtn')?.addEventListener('click', () => switchTab('quiz'));

      const visible = getVisibleFlashcards(mod);
      if (!visible.length) return;
      const curItem = visible[Math.min(fcIndex, visible.length - 1)];

      const flip = () => { fcFlipped = !fcFlipped; renderContent(); };
      document.getElementById('flashcardEl')?.addEventListener('click', flip);
      document.getElementById('fcFlipBtn')?.addEventListener('click', flip);
      document.getElementById('fcPrevBtn')?.addEventListener('click', () => {
        fcIndex = (fcIndex - 1 + visible.length) % visible.length;
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcNextBtn')?.addEventListener('click', () => {
        fcIndex = (fcIndex + 1) % visible.length;
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcKnownBtn')?.addEventListener('click', () => {
        state.fcKnown[`${mod.id}:${curItem.origIdx}`] = true;
        saveState();
        if (fcShowKnown) {
          fcIndex = (fcIndex + 1) % visible.length;
        } else {
          const nextLen = visible.length - 1;
          if (nextLen > 0 && fcIndex >= nextLen) fcIndex = 0;
        }
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcAgainBtn')?.addEventListener('click', () => {
        delete state.fcKnown[`${mod.id}:${curItem.origIdx}`];
        saveState();
        fcIndex = (fcIndex + 1) % visible.length;
        fcFlipped = false;
        renderContent();
      });
    }
  }

  function switchTab(tab) {
    clearAutoNext();
    clearMockTimer();
    viewMode = 'module';
    currentTab = tab;
    if (tab === 'quiz') buildQuizQueue();
    saveNav();
    renderHeader();
    renderContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function saveNav() {
    try {
      const toSave = {
        viewMode: viewMode === 'mock' ? 'module' : viewMode,
        currentModuleId,
        currentTab,
        quizFilter,
        allExcludeNetware
      };
      localStorage.setItem(NAV_KEY, JSON.stringify(toSave));
    } catch (_) {}
  }

  function renderAll() {
    saveNav();
    renderSidebar();
    renderHeader();
    renderContent();
  }

  // Global bindings
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  const sidebarEl = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');

  function setSidebarOpen(open) {
    sidebarEl.classList.toggle('open', open);
    sidebarBackdrop.hidden = !open;
  }

  document.getElementById('mockExamBtn').addEventListener('click', () => {
    viewMode = 'mock';
    buildQuizQueue(true);
    setSidebarOpen(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('allQuestionsBtn').addEventListener('click', () => {
    viewMode = 'all';
    quizFilter = 'all';
    buildQuizQueue(false);
    setSidebarOpen(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('globalWrongBtn').addEventListener('click', () => {
    viewMode = 'globalWrong';
    buildQuizQueue();
    setSidebarOpen(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('menuToggle').addEventListener('click', e => {
    e.stopPropagation();
    setSidebarOpen(!sidebarEl.classList.contains('open'));
  });

  document.getElementById('sidebarCloseBtn').addEventListener('click', () => setSidebarOpen(false));
  sidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));

  // Swipe gestures for mobile sidebar drawer
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnore = false;

  document.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
    // Don't hijack horizontal scrolling inside wide tables or SVG diagrams
    const scrollBox = e.target.closest('.table-wrap, .diagram-box');
    touchIgnore = Boolean(scrollBox && scrollBox.scrollWidth > scrollBox.clientWidth + 4);
  }, { passive: true });

  document.addEventListener('touchend', e => {
    if (touchIgnore || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
    const isOpen = sidebarEl.classList.contains('open');
    if (dx > 55 && !isOpen) {
      setSidebarOpen(true);
    } else if (dx < -55 && isOpen) {
      setSidebarOpen(false);
    }
  }, { passive: true });

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark') document.body.classList.add('dark');
  const themeBtn = document.getElementById('themeToggle');
  function syncThemeBtn() {
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️ Světlý' : '🌙 Tmavý';
  }
  syncThemeBtn();
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem(THEME_KEY, document.body.classList.contains('dark') ? 'dark' : 'light');
    syncThemeBtn();
  });

  // --- Compact Hash & URL Sync ---
  const allFcKeys = modules.flatMap(m => m.flashcards.map((_, i) => `${m.id}:${i}`));

  function bytesToBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function encodeProgressHash(st) {
    // 2 bits per question (0=unseen, 1=correct, 2=wrong) for q-1..q-N
    const maxQ = allQuestionsFlat.reduce((mx, q) => Math.max(mx, Number(q.origNum) || 0), 386);
    const qBytes = new Uint8Array(Math.ceil((maxQ * 2) / 8));
    for (let i = 1; i <= maxQ; i++) {
      const val = st.answers[`q-${i}`] === 'correct' ? 1 : (st.answers[`q-${i}`] === 'wrong' ? 2 : 0);
      if (val) {
        const bitIdx = (i - 1) * 2;
        qBytes[bitIdx >> 3] |= val << (bitIdx & 7);
      }
    }
    let qLen = qBytes.length;
    while (qLen > 0 && qBytes[qLen - 1] === 0) qLen--;

    // 1 bit per flashcard
    const fcBytes = new Uint8Array(Math.ceil(allFcKeys.length / 8));
    allFcKeys.forEach((k, idx) => {
      if (st.fcKnown[k]) fcBytes[idx >> 3] |= 1 << (idx & 7);
    });
    let fcLen = fcBytes.length;
    while (fcLen > 0 && fcBytes[fcLen - 1] === 0) fcLen--;

    const qPart = bytesToBase64Url(qBytes.subarray(0, qLen));
    const fcPart = bytesToBase64Url(fcBytes.subarray(0, fcLen));
    return fcPart ? `PPS1.${qPart}.${fcPart}` : `PPS1.${qPart}`;
  }

  function decodeProgressHash(raw) {
    let s = String(raw || '').trim();
    const m = s.match(/PPS1\.[A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]*)?/);
    if (!m) throw new Error('Neplatný formát hashe (musí začínat na PPS1.).');
    const parts = m[0].split('.');
    const qBytes = parts[1] ? base64UrlToBytes(parts[1]) : new Uint8Array(0);
    const fcBytes = parts[2] ? base64UrlToBytes(parts[2]) : new Uint8Array(0);

    const answers = {};
    for (let b = 0; b < qBytes.length; b++) {
      for (let shift = 0; shift < 8; shift += 2) {
        const val = (qBytes[b] >> shift) & 3;
        if (val === 1 || val === 2) {
          const qNum = b * 4 + (shift >> 1) + 1;
          answers[`q-${qNum}`] = val === 1 ? 'correct' : 'wrong';
        }
      }
    }

    const fcKnown = {};
    for (let b = 0; b < fcBytes.length; b++) {
      for (let bit = 0; bit < 8; bit++) {
        if ((fcBytes[b] >> bit) & 1) {
          const key = allFcKeys[b * 8 + bit];
          if (key) fcKnown[key] = true;
        }
      }
    }
    return { answers, fcKnown };
  }

  function applyImportedState(imported, mode) {
    if (mode === 'replace') {
      state = imported;
    } else {
      const mergedAnswers = { ...state.answers };
      for (const [k, v] of Object.entries(imported.answers)) {
        if (v === 'correct' || !mergedAnswers[k]) mergedAnswers[k] = v;
      }
      state = {
        answers: mergedAnswers,
        fcKnown: { ...state.fcKnown, ...imported.fcKnown }
      };
    }
    saveState();
    buildQuizQueue();
    renderAll();
  }

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'sync-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  const syncModal = document.getElementById('syncModal');
  const exportInput = document.getElementById('exportHashInput');
  const importInput = document.getElementById('importHashInput');
  const syncMsg = document.getElementById('syncMsg');

  function openSyncModal() {
    exportInput.value = encodeProgressHash(state);
    importInput.value = '';
    syncMsg.textContent = '';
    syncModal.hidden = false;
  }

  document.getElementById('syncBtn').addEventListener('click', () => {
    setSidebarOpen(false);
    openSyncModal();
  });
  document.getElementById('closeSyncModal').addEventListener('click', () => { syncModal.hidden = true; });
  syncModal.addEventListener('click', e => { if (e.target === syncModal) syncModal.hidden = true; });

  async function copyText(txt, okMsg) {
    try {
      await navigator.clipboard.writeText(txt);
      syncMsg.style.color = 'var(--green)';
      syncMsg.textContent = okMsg;
    } catch (_) {
      exportInput.select();
      document.execCommand('copy');
      syncMsg.style.color = 'var(--green)';
      syncMsg.textContent = okMsg;
    }
  }

  document.getElementById('copyHashBtn').addEventListener('click', () => {
    copyText(exportInput.value, '✓ Hash zkopírován do schránky!');
  });

  document.getElementById('copyLinkBtn').addEventListener('click', () => {
    const baseUrl = window.location.href.split('#')[0];
    copyText(`${baseUrl}#sync=${exportInput.value}`, '✓ Přímý sync odkaz zkopírován! Stačí ho otevřít na druhém zařízení.');
  });

  function handleImport(mode) {
    try {
      const parsed = decodeProgressHash(importInput.value);
      applyImportedState(parsed, mode);
      exportInput.value = encodeProgressHash(state);
      const cnt = Object.keys(parsed.answers).length;
      syncMsg.style.color = 'var(--green)';
      syncMsg.textContent = mode === 'replace'
        ? `✓ Pokrok přepsán (${cnt} otázek).`
        : `✓ Pokrok sloučen (${cnt} otázek z hashe).`;
    } catch (err) {
      syncMsg.style.color = 'var(--red)';
      syncMsg.textContent = '✗ ' + err.message;
    }
  }

  document.getElementById('importMergeBtn').addEventListener('click', () => handleImport('merge'));
  document.getElementById('importReplaceBtn').addEventListener('click', () => handleImport('replace'));

  // Auto-import if opened via #sync=PPS1....
  if (window.location.hash && window.location.hash.includes('sync=PPS1.')) {
    try {
      const parsed = decodeProgressHash(window.location.hash);
      applyImportedState(parsed, 'merge');
      history.replaceState(null, '', window.location.pathname + window.location.search);
      showToast(`✓ Pokrok synchronizován (${Object.keys(parsed.answers).length} otázek)!`);
    } catch (_) {}
  }

  // Reset
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('Opravdu chceš smazat uložený pokrok u všech otázek a kartiček?')) {
      state = { answers: {}, fcKnown: {} };
      saveState();
      buildQuizQueue();
      renderAll();
    }
  });

  document.addEventListener('keydown', e => {
    if (viewMode === 'module' && currentTab === 'flashcards' && e.code === 'Space' && document.activeElement.tagName !== 'BUTTON') {
      e.preventDefault();
      fcFlipped = !fcFlipped;
      renderContent();
    }
  });

  // Register PWA Service Worker (only over http/https)
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  buildQuizQueue();
  renderAll();
})();
