(function () {
  const STORAGE_KEY = 'pps_study_progress_v1';
  const THEME_KEY = 'pps_study_theme';

  const UPCOMING_MODULES = [
    '1. Multiplexy (TDM, FDM, CDM)',
    '2. Agregace, FUP a QoS',
    '5. CATV (kabelový internet)',
    '7. LTE a 5G',
    '9. Ethernet přes 230 V (PLC)',
    '10–12. DNS a BIND',
    '14. DHCP',
    '15. Elektronická pošta',
    '16. NAT a PAT',
    '17. VLAN',
    '18. VPN',
    '19. Firewally',
    '20. UPS',
    '21. Síťové příkazy',
    '22–40. Směrování (RIP, OSPF, BGP)',
    'Doplňky: UMTS, WiMax, ISDN'
  ];

  const modules = window.STUDY_MODULES || [];
  let state = loadState();
  let currentModuleId = modules[0]?.id || null;
  let currentTab = 'learn';

  // Local transient UI state
  let cheatMasked = false;
  let fcIndex = 0;
  let fcFlipped = false;
  let quizFilter = 'all'; // all | unseen | wrong
  let quizQueue = [];
  let quizPos = 0;
  let quizSelected = new Set();
  let quizInputVal = '';
  let quizSubmitted = false;
  let quizWasCorrect = false;
  let quizWasRevealed = false;
  let quizShowHint = false;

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
      .replace(/\s+/g, ' ')
      .replace(',', '.');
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
    return { total, correct, wrong, unseen: total - correct - wrong };
  }

  function renderSidebar() {
    // Overall progress
    let allTotal = 0, allCorrect = 0;
    modules.forEach(m => {
      const s = getModuleStats(m);
      allTotal += s.total;
      allCorrect += s.correct;
    });
    const pct = allTotal ? Math.round((allCorrect / allTotal) * 100) : 0;
    document.getElementById('overallProgress').innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:600;">
        <span>Zvládnuté otázky</span>
        <span>${allCorrect} / ${allTotal} (${pct}%)</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
    `;

    // Active modules
    const nav = document.getElementById('activeModulesNav');
    nav.innerHTML = modules.map(m => {
      const s = getModuleStats(m);
      const isActive = m.id === currentModuleId;
      return `
        <button class="module-nav-btn ${isActive ? 'active' : ''}" data-mod="${m.id}">
          <div class="module-nav-top">
            <span>${m.shortTitle}</span>
            <span>${s.correct}/${s.total}</span>
          </div>
          <div class="module-nav-meta">
            <span>${m.questions.length} otázek · ${m.flashcards.length} kartiček</span>
            ${s.wrong ? `<span style="color:var(--red)">${s.wrong} chyb</span>` : ''}
          </div>
        </button>
      `;
    }).join('');

    nav.querySelectorAll('.module-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentModuleId = btn.dataset.mod;
        fcIndex = 0;
        fcFlipped = false;
        buildQuizQueue();
        document.getElementById('sidebar').classList.remove('open');
        renderAll();
      });
    });

    // Upcoming modules
    document.getElementById('upcomingModulesNav').innerHTML = UPCOMING_MODULES.map(
      name => `<div class="upcoming-item"><span>${name}</span><span>🔒</span></div>`
    ).join('');
  }

  function renderHeader() {
    const mod = getModule();
    const s = getModuleStats(mod);
    document.getElementById('moduleBadge').textContent = mod.badge;
    document.getElementById('moduleTitle').textContent = mod.title;
    document.getElementById('moduleQuickStats').innerHTML = `
      <span class="stat-pill" style="color:var(--green)">✓ ${s.correct} umím</span>
      <span class="stat-pill" style="color:var(--red)">✗ ${s.wrong} k opravě</span>
      <span class="stat-pill">${s.unseen} zbývá</span>
    `;

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === currentTab);
    });
  }

  function renderLearnTab(mod) {
    return `
      ${mod.learnHtml}
      <div class="next-step-bar">
        <span style="color:var(--text-muted);font-size:14px;">Přečteno? Zkus si zakrýt hodnoty v taháku nebo rovnou kartičky.</span>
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

  function renderFlashcardsTab(mod) {
    const cards = mod.flashcards;
    if (!cards.length) return '<div class="card">Žádné kartičky.</div>';
    if (fcIndex >= cards.length) fcIndex = 0;
    const card = cards[fcIndex];
    const fcKey = `${mod.id}:${fcIndex}`;
    const knownCount = cards.filter((_, i) => state.fcKnown[`${mod.id}:${i}`]).length;

    return `
      <div class="fc-wrap">
        <div class="fc-status">
          <span>Kartička <strong>${fcIndex + 1} / ${cards.length}</strong></span>
          <span>Umím: <strong style="color:var(--green)">${knownCount} / ${cards.length}</strong></span>
        </div>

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
          <button class="btn-secondary" id="fcPrevBtn">← Předchozí</button>
          ${fcFlipped ? `
            <button class="btn-secondary" id="fcAgainBtn" style="border-color:var(--amber);color:var(--amber)">↻ Ještě procvičit</button>
            <button class="btn-primary" id="fcKnownBtn" style="background:var(--green)">✓ Už umím</button>
          ` : `
            <button class="btn-primary" id="fcFlipBtn">Otočit kartičku</button>
          `}
          <button class="btn-secondary" id="fcNextBtn">Další →</button>
        </div>
      </div>
    `;
  }

  function buildQuizQueue(shuffle = false) {
    const mod = getModule();
    let list = [...mod.questions];
    if (quizFilter === 'unseen') {
      list = list.filter(q => !state.answers[q.id]);
    } else if (quizFilter === 'wrong') {
      list = list.filter(q => state.answers[q.id] === 'wrong');
    }
    if (shuffle) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    quizQueue = list;
    quizPos = 0;
    resetQuestionUI();
  }

  function resetQuestionUI() {
    quizSelected = new Set();
    quizInputVal = '';
    quizSubmitted = false;
    quizWasCorrect = false;
    quizWasRevealed = false;
    quizShowHint = false;
  }

  function renderQuizTab(mod) {
    const s = getModuleStats(mod);
    const toolbar = `
      <div class="quiz-toolbar">
        <div class="filter-pills">
          <button class="pill-btn ${quizFilter === 'all' ? 'active' : ''}" data-qfilter="all">Všechny (${s.total})</button>
          <button class="pill-btn ${quizFilter === 'unseen' ? 'active' : ''}" data-qfilter="unseen">Neprobrané (${s.unseen})</button>
          <button class="pill-btn ${quizFilter === 'wrong' ? 'active' : ''}" data-qfilter="wrong">Chyby k opravě (${s.wrong})</button>
        </div>
        <button class="btn-secondary btn-sm" id="shuffleQuizBtn">🔀 Zamíchat pořadí</button>
      </div>
    `;

    if (!quizQueue.length) {
      return `
        ${toolbar}
        <div class="card" style="text-align:center;padding:36px;">
          <h2 style="justify-content:center;">🎉 Tady už nic nezbývá!</h2>
          <p class="lead">V tomto filtru nemáš žádné další otázky.</p>
          <button class="btn-primary" id="showAllQuizBtn">Zobrazit všechny otázky (${s.total})</button>
        </div>
      `;
    }

    const q = quizQueue[quizPos];
    const prevStatus = state.answers[q.id];
    const statusBadge = prevStatus === 'correct'
      ? '<span style="color:var(--green);font-weight:700;">✓ Už jsi dal správně</span>'
      : prevStatus === 'wrong'
        ? '<span style="color:var(--red);font-weight:700;">✗ Minule chyba</span>'
        : '<span>Nová otázka</span>';

    let bodyHtml = '';
    if (q.type === 'single' || q.type === 'multi') {
      const isMulti = q.type === 'multi';
      bodyHtml = `
        <div class="quiz-type-note">${isMulti ? 'Více správných odpovědí – vyber všechny správné a klikni na Ověřit.' : 'Jedna správná odpověď.'}</div>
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
                <span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'input') {
      bodyHtml = `
        <div class="quiz-type-note">Písemná odpověď – napiš číslo nebo zkratku (na velikosti písmen ani tečce/čárce nezáleží).</div>
        <div class="input-answer-row">
          <input type="text" class="text-input" id="quizTextInput" placeholder="Napiš odpověď…" value="${quizInputVal.replace(/"/g, '&quot;')}" ${quizSubmitted ? 'disabled' : ''} autocomplete="off" />
          ${!quizSubmitted ? '<button class="btn-primary" id="submitQuizBtn">Ověřit</button>' : ''}
        </div>
      `;
    }

    const actionsHtml = !quizSubmitted ? `
      <div class="quiz-actions">
        ${q.type !== 'input' ? `<button class="btn-primary" id="submitQuizBtn" ${quizSelected.size === 0 ? 'disabled style="opacity:0.55;cursor:not-allowed;"' : ''}>Ověřit odpověď</button>` : ''}
        <button class="btn-secondary" id="hintBtn">💡 Nápověda</button>
        <button class="btn-ghost" id="revealBtn">🤷 Nevím – ukaž a vysvětli</button>
      </div>
    ` : '';

    const hintHtml = quizShowHint && !quizSubmitted ? `
      <div class="hint-box"><strong>💡 Nápověda:</strong> ${q.hint}</div>
    ` : '';

    let expHtml = '';
    if (quizSubmitted) {
      const boxCls = quizWasRevealed ? 'is-reveal' : (quizWasCorrect ? '' : 'is-wrong');
      const title = quizWasRevealed
        ? '📖 Řešení (zařazeno do „Chyby k opravě“, ať si to pak zopakuješ)'
        : quizWasCorrect
          ? '✅ Správně!'
          : '❌ Ne úplně – mrkni na vysvětlení:';
      const ansLine = q.type === 'input'
        ? `<div style="margin-bottom:6px;"><strong>Správná odpověď:</strong> <code>${q.displayAnswer}</code></div>`
        : '';
      expHtml = `
        <div class="explanation-box ${boxCls}">
          <div class="explanation-title">${title}</div>
          ${ansLine}
          <div>${q.explanation}</div>
        </div>
      `;
    }

    return `
      ${toolbar}
      <div class="quiz-card">
        <div class="quiz-meta">
          <span class="quiz-topic-tag">${q.subtopic} · test #${q.origNum}</span>
          <span>Otázka <strong>${quizPos + 1} / ${quizQueue.length}</strong> · ${statusBadge}</span>
        </div>

        <h2 class="quiz-question">${q.question}</h2>
        ${q.image ? `<img class="quiz-image" src="${q.image}" alt="Obrázek k otázce" />` : ''}
        ${bodyHtml}
        ${actionsHtml}
        ${hintHtml}
        ${expHtml}

        <div class="quiz-nav-footer">
          <button class="btn-secondary" id="prevQBtn" ${quizPos === 0 ? 'disabled style="opacity:0.45"' : ''}>← Předchozí</button>
          <button class="btn-primary" id="nextQBtn">${quizPos + 1 < quizQueue.length ? 'Další otázka →' : 'Zpět na 1. otázku ↻'}</button>
        </div>
      </div>
    `;
  }

  function submitQuiz(revealOnly = false) {
    const q = quizQueue[quizPos];
    quizSubmitted = true;
    quizWasRevealed = revealOnly;

    if (revealOnly) {
      quizWasCorrect = false;
      state.answers[q.id] = 'wrong';
    } else if (q.type === 'single' || q.type === 'multi') {
      const sel = [...quizSelected].sort((a, b) => a - b);
      const corr = [...q.correct].sort((a, b) => a - b);
      quizWasCorrect = sel.length === corr.length && sel.every((v, i) => v === corr[i]);
      state.answers[q.id] = quizWasCorrect ? 'correct' : 'wrong';
    } else if (q.type === 'input') {
      const norm = normalizeText(quizInputVal);
      quizWasCorrect = q.accepted.some(a => normalizeText(a) === norm);
      state.answers[q.id] = quizWasCorrect ? 'correct' : 'wrong';
    }

    saveState();
    renderAll();
  }

  function renderContent() {
    const mod = getModule();
    const container = document.getElementById('contentArea');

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
      const flip = () => { fcFlipped = !fcFlipped; renderContent(); };
      document.getElementById('flashcardEl')?.addEventListener('click', flip);
      document.getElementById('fcFlipBtn')?.addEventListener('click', flip);
      document.getElementById('fcPrevBtn')?.addEventListener('click', () => {
        fcIndex = (fcIndex - 1 + mod.flashcards.length) % mod.flashcards.length;
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcNextBtn')?.addEventListener('click', () => {
        fcIndex = (fcIndex + 1) % mod.flashcards.length;
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcKnownBtn')?.addEventListener('click', () => {
        state.fcKnown[`${mod.id}:${fcIndex}`] = true;
        saveState();
        fcIndex = (fcIndex + 1) % mod.flashcards.length;
        fcFlipped = false;
        renderContent();
      });
      document.getElementById('fcAgainBtn')?.addEventListener('click', () => {
        delete state.fcKnown[`${mod.id}:${fcIndex}`];
        saveState();
        fcIndex = (fcIndex + 1) % mod.flashcards.length;
        fcFlipped = false;
        renderContent();
      });
    } else if (currentTab === 'quiz') {
      container.innerHTML = renderQuizTab(mod);

      container.querySelectorAll('[data-qfilter]').forEach(btn => {
        btn.addEventListener('click', () => {
          quizFilter = btn.dataset.qfilter;
          buildQuizQueue();
          renderContent();
        });
      });

      document.getElementById('shuffleQuizBtn')?.addEventListener('click', () => {
        buildQuizQueue(true);
        renderContent();
      });

      document.getElementById('showAllQuizBtn')?.addEventListener('click', () => {
        quizFilter = 'all';
        buildQuizQueue();
        renderContent();
      });

      const q = quizQueue[quizPos];
      if (q) {
        container.querySelectorAll('.option-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            if (quizSubmitted) return;
            const idx = Number(btn.dataset.opt);
            if (q.type === 'single') {
              quizSelected = new Set([idx]);
            } else {
              if (quizSelected.has(idx)) quizSelected.delete(idx);
              else quizSelected.add(idx);
            }
            renderContent();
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

        document.getElementById('hintBtn')?.addEventListener('click', () => {
          quizShowHint = true;
          renderContent();
        });

        document.getElementById('revealBtn')?.addEventListener('click', () => {
          submitQuiz(true);
        });

        document.getElementById('prevQBtn')?.addEventListener('click', () => {
          if (quizPos > 0) {
            quizPos--;
            resetQuestionUI();
            renderContent();
          }
        });

        document.getElementById('nextQBtn')?.addEventListener('click', () => {
          quizPos = (quizPos + 1) % quizQueue.length;
          resetQuestionUI();
          renderContent();
        });
      }
    }
  }

  function switchTab(tab) {
    currentTab = tab;
    if (tab === 'quiz' && !quizQueue.length) buildQuizQueue();
    renderHeader();
    renderContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAll() {
    renderSidebar();
    renderHeader();
    renderContent();
  }

  // Global bindings
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark') document.body.classList.add('dark');
  const themeBtn = document.getElementById('themeToggle');
  function syncThemeBtn() {
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️ Světlý režim' : '🌙 Tmavý režim';
  }
  syncThemeBtn();
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem(THEME_KEY, document.body.classList.contains('dark') ? 'dark' : 'light');
    syncThemeBtn();
  });

  // Reset
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('Opravdu chceš smazat uložený pokrok u všech otázek a kartiček?')) {
      state = { answers: {}, fcKnown: {} };
      saveState();
      buildQuizQueue();
      renderAll();
    }
  });

  // Keyboard shortcut for flashcards
  document.addEventListener('keydown', e => {
    if (currentTab === 'flashcards' && e.code === 'Space' && document.activeElement.tagName !== 'BUTTON') {
      e.preventDefault();
      fcFlipped = !fcFlipped;
      renderContent();
    }
  });

  // Init
  buildQuizQueue();
  renderAll();
})();
