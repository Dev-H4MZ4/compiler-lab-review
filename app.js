// ============================================================================
// Compiler Lab Review — Interactive Controller (Mobile-First)
// ============================================================================

import {
  THEMES,
  COMPILATION_PIPELINE,
  BUILD_COMMANDS,
  LEX_TABLE_1,
  LEX_TABLE_2,
  LEX_PREDEFINED,
  Q1_QUIZ,
  Q2_PRESETS,
  Q3_PRESETS
} from './data.js';

import {
  generateDerivation,
  compileRegexToAutomata
} from './compiler-engine.js';

// ============================================================================
// 1. COMPACT THEME SWITCHER (Single-word names + Prev/Next arrows)
// ============================================================================

const themeSelect = document.getElementById('theme-select');

function initThemeSwitcher() {
  THEMES.forEach((t, idx) => {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = `${idx + 1}. ${t.label}`;
    themeSelect.appendChild(opt);
  });

  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  const savedTheme = localStorage.getItem('compiler-lab-theme');
  const validIds = new Set(THEMES.map((t) => t.id));
  const initialTheme = validIds.has(urlTheme)
    ? urlTheme
    : validIds.has(savedTheme)
    ? savedTheme
    : 'liquid-glass';

  applyTheme(initialTheme, false);

  themeSelect.addEventListener('change', (e) => {
    applyTheme(e.target.value, true);
  });

  document.getElementById('prev-theme-btn').addEventListener('click', () => cycleTheme(-1));
  document.getElementById('next-theme-btn').addEventListener('click', () => cycleTheme(1));
}

function cycleTheme(delta) {
  const currentId = document.documentElement.getAttribute('data-theme');
  const idx = THEMES.findIndex((t) => t.id === currentId);
  const nextIdx = (idx + delta + THEMES.length) % THEMES.length;
  applyTheme(THEMES[nextIdx].id, true);
}

function updateEraBanner(theme) {
  const nameEl = document.getElementById('era-name');
  const yearsEl = document.getElementById('era-years');
  const descEl = document.getElementById('era-desc');
  if (nameEl) nameEl.textContent = theme.era || theme.label;
  if (yearsEl) yearsEl.textContent = theme.years || '';
  if (descEl) descEl.textContent = theme.desc || '';
}

function positionNavLens(animateStretch = false) {
  const nav = document.querySelector('.nav-tabs');
  const lens = document.getElementById('nav-lens-indicator');
  if (!nav || !lens) return;
  const tabBtns = Array.from(nav.querySelectorAll('.tab-btn'));
  const activeIdx = Math.max(0, tabBtns.findIndex((b) => b.getAttribute('aria-selected') === 'true'));
  nav.setAttribute('data-active-index', String(activeIdx));

  if (animateStretch) {
    lens.classList.remove('is-moving');
    void lens.offsetWidth;
    lens.classList.add('is-moving');
    clearTimeout(lens._stretchTimer);
    lens._stretchTimer = setTimeout(() => lens.classList.remove('is-moving'), 380);
  }
}

function applyTheme(themeId, persist = true) {
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  document.documentElement.setAttribute('data-theme', theme.id);
  themeSelect.value = theme.id;
  updateEraBanner(theme);

  if (persist) {
    localStorage.setItem('compiler-lab-theme', theme.id);
    const url = new URL(window.location.href);
    url.searchParams.set('theme', theme.id);
    window.history.replaceState({}, '', url);
  }
}

// ============================================================================
// 2. TAB NAVIGATION (Scrolls cleanly to top on mobile tab switch)
// ============================================================================

function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      panels.forEach((p) => p.classList.toggle('active', p.id === `panel-${target}`));
      positionNavLens(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  positionNavLens(false);
}

// ============================================================================
// 3. QUESTION 1: PIPELINE, LEX TABLES, SANDBOX & QUIZ
// ============================================================================

function initQuestion1() {
  const grid = document.getElementById('pipeline-grid');
  const detail = document.getElementById('pipeline-detail');

  function selectStep(stepNum) {
    const item = COMPILATION_PIPELINE.find((s) => s.step === stepNum) || COMPILATION_PIPELINE[0];
    grid.querySelectorAll('.pipeline-step').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.step) === item.step);
    });
    detail.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.45rem; margin-bottom:0.4rem;">
        <h3 style="margin:0;">المرحلة ${item.step}: ${item.nameAr}</h3>
        <span class="badge">${item.tool}</span>
      </div>
      <p style="margin-bottom:0.45rem;">${item.desc}</p>
      <div><strong>مثال الملزمة:</strong> <code>${escapeHtml(item.example)}</code></div>
    `;
  }

  grid.innerHTML = COMPILATION_PIPELINE.map(
    (s) => `
      <button type="button" class="pipeline-step" data-step="${s.step}">
        <span class="pipeline-num">${s.step}</span>
        <div style="font-weight:800; font-size:0.9rem; margin-bottom:0.15rem;">${s.nameAr}</div>
        <div class="mono" style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(s.name)}</div>
      </button>
    `
  ).join('');

  grid.querySelectorAll('.pipeline-step').forEach((btn) => {
    btn.addEventListener('click', () => selectStep(Number(btn.dataset.step)));
  });
  selectStep(1);

  document.getElementById('build-commands-grid').innerHTML = BUILD_COMMANDS.map(
    (c) => `
      <div class="sub-card">
        <span class="badge" style="margin-bottom:0.45rem;">خطوة ${c.step}</span>
        <pre style="margin-top:0;">${escapeHtml(c.cmd)}</pre>
        <div style="margin-bottom:0.35rem; font-size:0.86rem;"><strong>ينتج:</strong> <code>${escapeHtml(c.outputs)}</code></div>
        <p style="font-size:0.85rem; margin:0;">${c.desc}</p>
      </div>
    `
  ).join('');

  document.getElementById('lex-predefined-grid').innerHTML = LEX_PREDEFINED.map(
    (item) => `
      <div class="sub-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
          <code style="font-weight:800; font-size:0.92rem;">${escapeHtml(item.name)}</code>
          <span class="badge">${item.type}</span>
        </div>
        <p style="font-size:0.85rem; margin:0;">${item.desc}</p>
      </div>
    `
  ).join('');

  const t1Body = document.getElementById('lex-table-1-body');
  const t2Body = document.getElementById('lex-table-2-body');
  const filterInput = document.getElementById('table-filter-input');
  const sandboxPattern = document.getElementById('sandbox-pattern');
  const sandboxTest = document.getElementById('sandbox-test');
  const sandboxOutput = document.getElementById('sandbox-output');

  function runSandbox() {
    const pat = sandboxPattern.value;
    const txt = sandboxTest.value;
    try {
      const re = new RegExp(pat);
      const matched = re.test(txt);
      sandboxOutput.className = `regex-result ${matched ? 'match' : 'nomatch'}`;
      sandboxOutput.textContent = matched
        ? `✓ مطابقة ناجحة! النص "${txt}" يطابق النمط /${pat}/`
        : `✗ لا يطابق! النص "${txt}" لا يطابق النمط /${pat}/`;
    } catch (err) {
      sandboxOutput.className = 'regex-result nomatch';
      sandboxOutput.textContent = `خطأ في النمط: ${err.message}`;
    }
  }

  function renderTables(query = '') {
    const q = query.trim().toLowerCase();
    const f1 = LEX_TABLE_1.filter(
      (r) =>
        !q ||
        r.meta.toLowerCase().includes(q) ||
        r.matches.toLowerCase().includes(q) ||
        r.ar.includes(q)
    );
    const f2 = LEX_TABLE_2.filter(
      (r) =>
        !q ||
        r.expr.toLowerCase().includes(q) ||
        r.matches.toLowerCase().includes(q) ||
        r.ar.includes(q)
    );

    t1Body.innerHTML = f1
      .map(
        (r) => `
          <tr style="cursor:pointer;" data-regex="${escapeAttr(r.regex)}" data-sample="${escapeAttr(r.sample)}" title="اضغط للتجربة في المختبر">
            <th>${escapeHtml(r.meta)}</th>
            <td data-label="الملزمة">${escapeHtml(r.matches)}</td>
            <td data-label="الشرح">${r.ar}</td>
            <td data-label="أمثلة">
              <span class="ex-good">✓ ${escapeHtml(r.good)}</span>
              <span style="margin:0 0.35rem; opacity:0.5;">|</span>
              <span class="ex-bad">✗ ${escapeHtml(r.bad)}</span>
            </td>
          </tr>
        `
      )
      .join('');

    t2Body.innerHTML = f2
      .map(
        (r) => `
          <tr style="cursor:pointer;" data-regex="${escapeAttr(r.jsRegex)}" data-sample="${escapeAttr(r.sample)}" title="اضغط للتجربة في المختبر">
            <th>${escapeHtml(r.expr)}</th>
            <td data-label="الملزمة" class="mono">${escapeHtml(r.matches)}</td>
            <td data-label="الشرح">${r.ar}</td>
            <td data-label="مثال / فخ">
              <span class="ex-good">✓ ${escapeHtml(r.good)}</span>
              <span style="margin:0 0.35rem; opacity:0.5;">|</span>
              <span class="ex-bad">✗ ${escapeHtml(r.bad)}</span>
            </td>
          </tr>
        `
      )
      .join('');

    [t1Body, t2Body].forEach((tbody) => {
      tbody.querySelectorAll('tr').forEach((tr) => {
        tr.addEventListener('click', () => {
          sandboxPattern.value = tr.dataset.regex;
          sandboxTest.value = tr.dataset.sample;
          runSandbox();
          sandboxOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    });
  }

  filterInput.addEventListener('input', () => renderTables(filterInput.value));
  document.getElementById('sandbox-run-btn').addEventListener('click', runSandbox);
  sandboxPattern.addEventListener('input', runSandbox);
  sandboxTest.addEventListener('input', runSandbox);
  renderTables();
  runSandbox();

  renderQuiz();
}

function renderQuiz() {
  const container = document.getElementById('quiz-container');
  const scoreBadge = document.getElementById('quiz-score-badge');
  const answered = new Map();

  function updateScore() {
    let score = 0;
    answered.forEach((ok) => {
      if (ok) score++;
    });
    scoreBadge.textContent = `النتيجة: ${score} / ${Q1_QUIZ.length}`;
  }

  container.innerHTML = Q1_QUIZ.map(
    (item, qi) => `
      <div class="sub-card" style="margin-bottom:0.8rem;" data-qi="${qi}">
        <p style="font-weight:800; color:var(--text-primary); margin-bottom:0.6rem;">${qi + 1}. ${escapeHtml(item.q)}</p>
        <div>
          ${item.options
            .map(
              (opt, oi) =>
                `<button type="button" class="quiz-option" data-qi="${qi}" data-oi="${oi}">${escapeHtml(opt)}</button>`
            )
            .join('')}
        </div>
        <div class="quiz-feedback" id="quiz-fb-${qi}" style="font-size:0.86rem; margin-top:0.4rem;" hidden></div>
      </div>
    `
  ).join('');

  container.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qi = Number(btn.dataset.qi);
      const oi = Number(btn.dataset.oi);
      if (answered.has(qi)) return;

      const item = Q1_QUIZ[qi];
      const isCorrect = oi === item.correct;
      answered.set(qi, isCorrect);

      const card = container.querySelector(`[data-qi="${qi}"]`);
      card.querySelectorAll('.quiz-option').forEach((optBtn) => {
        const idx = Number(optBtn.dataset.oi);
        optBtn.disabled = true;
        if (idx === item.correct) optBtn.classList.add('correct');
        else if (idx === oi) optBtn.classList.add('wrong');
      });

      const fb = document.getElementById(`quiz-fb-${qi}`);
      fb.hidden = false;
      fb.style.color = isCorrect ? 'var(--success)' : 'var(--danger)';
      fb.innerHTML = `<strong>${isCorrect ? '✓ إجابة صحيحة!' : '✗ إجابة غير صحيحة.'}</strong> ${item.explain}`;
      updateScore();
    });
  });
}

// ============================================================================
// 4. QUESTION 2: DERIVATIONS & PARSE TREE SIMULATOR
// ============================================================================

let q2State = { root: null, steps: [], current: 0, timer: null };

function initQuestion2() {
  const presetsEl = document.getElementById('q2-presets');
  const exprInput = document.getElementById('q2-expr-input');
  const modeSelect = document.getElementById('q2-mode-select');
  const termSelect = document.getElementById('q2-terminal-select');

  presetsEl.innerHTML = Q2_PRESETS.map(
    (p, idx) => `<button type="button" class="btn btn-secondary btn-sm" data-preset="${idx}">${p.label}</button>`
  ).join('');

  presetsEl.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = Q2_PRESETS[Number(btn.dataset.preset)];
      exprInput.value = p.expr;
      modeSelect.value = p.mode;
      termSelect.value = p.terminal;
      runQ2();
    });
  });

  document.getElementById('q2-run-btn').addEventListener('click', runQ2);
  modeSelect.addEventListener('change', runQ2);
  termSelect.addEventListener('change', runQ2);

  document.getElementById('q2-first-btn').addEventListener('click', () => setQ2Step(0));
  document.getElementById('q2-prev-btn').addEventListener('click', () => setQ2Step(q2State.current - 1));
  document.getElementById('q2-next-btn').addEventListener('click', () => setQ2Step(q2State.current + 1));
  document.getElementById('q2-last-btn').addEventListener('click', () => setQ2Step(q2State.steps.length - 1));
  document.getElementById('q2-play-btn').addEventListener('click', toggleQ2Play);

  runQ2();
}

function stopQ2Play() {
  if (q2State.timer) {
    clearInterval(q2State.timer);
    q2State.timer = null;
    document.getElementById('q2-play-btn').textContent = '▶ تشغيل';
  }
}

function toggleQ2Play() {
  if (q2State.timer) {
    stopQ2Play();
    return;
  }
  if (q2State.current >= q2State.steps.length - 1) setQ2Step(0);
  document.getElementById('q2-play-btn').textContent = '⏸ إيقاف';
  q2State.timer = setInterval(() => {
    if (q2State.current < q2State.steps.length - 1) {
      setQ2Step(q2State.current + 1);
    } else {
      stopQ2Play();
    }
  }, 950);
}

function runQ2() {
  stopQ2Play();
  const expr = document.getElementById('q2-expr-input').value;
  const mode = document.getElementById('q2-mode-select').value;
  const term = document.getElementById('q2-terminal-select').value;
  const errBox = document.getElementById('q2-error');

  try {
    const result = generateDerivation(expr, mode, term);
    errBox.hidden = true;
    q2State.root = result.root;
    q2State.steps = result.steps;
    renderQ2Trace();
    setQ2Step(0);
  } catch (err) {
    errBox.hidden = false;
    errBox.textContent = err.message;
  }
}

function renderQ2Trace() {
  const list = document.getElementById('q2-trace-list');
  list.innerHTML = q2State.steps
    .map((st, idx) => {
      const formStr = st.frontier.map((n) => n.symbol).join(' ');
      return `
        <li class="trace-item" data-step="${idx}">
          <span class="mono" style="font-weight:700;">${idx === 0 ? '' : '==> '}${escapeHtml(formStr)}</span>
          <span class="badge">${escapeHtml(st.rule)}</span>
        </li>
      `;
    })
    .join('');

  list.querySelectorAll('.trace-item').forEach((li) => {
    li.addEventListener('click', () => {
      stopQ2Play();
      setQ2Step(Number(li.dataset.step));
    });
  });
}

function setQ2Step(idx) {
  if (!q2State.steps.length) return;
  const clamped = Math.max(0, Math.min(idx, q2State.steps.length - 1));
  q2State.current = clamped;
  const st = q2State.steps[clamped];
  const nextStep = q2State.steps[clamped + 1];

  document.getElementById('q2-step-counter').textContent = `الخطوة ${clamped} / ${q2State.steps.length - 1}`;
  document.getElementById('q2-rule-applied').textContent = `القاعدة: ${st.rule}`;

  const formEl = document.getElementById('q2-current-form');
  formEl.innerHTML = st.frontier
    .map((sym, i) => {
      const classes = ['sym-pill'];
      if (sym.isNT) classes.push('nt');
      if (nextStep && nextStep.activeIndex === i) classes.push('active-nt');
      if (st.expandedRange && i >= st.expandedRange[0] && i <= st.expandedRange[1]) {
        classes.push('newly-expanded');
      }
      const sub = sym.lexeme ? `<small style="opacity:0.75; font-size:0.7em;">(${escapeHtml(sym.lexeme)})</small>` : '';
      return `<span class="${classes.join(' ')}">${escapeHtml(sym.symbol)}${sub}</span>`;
    })
    .join('');

  document.querySelectorAll('#q2-trace-list .trace-item').forEach((li) => {
    li.classList.toggle('current', Number(li.dataset.step) === clamped);
  });

  renderParseTreeSVG(q2State.root, st.expandedIds);
}

function renderParseTreeSVG(root, expandedIds) {
  const container = document.getElementById('q2-tree-svg');
  if (!root) return;

  let leafX = 0;
  const xSpacing = 58;
  const ySpacing = 66;
  const nodes = [];
  const edges = [];

  function layout(node, depth) {
    const showChildren = node.children.length > 0 && expandedIds.has(node.id);
    let x;
    if (!showChildren) {
      x = leafX * xSpacing + 44;
      leafX++;
    } else {
      const childCoords = node.children.map((ch) => layout(ch, depth + 1));
      x = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;
      childCoords.forEach((cc) => {
        edges.push({ x1: x, y1: depth * ySpacing + 34, x2: cc.x, y2: cc.y });
      });
    }
    const y = depth * ySpacing + 34;
    nodes.push({ node, x, y });
    return { x, y };
  }

  layout(root, 0);

  const width = Math.max(320, leafX * xSpacing + 52);
  const maxY = Math.max(...nodes.map((n) => n.y)) + 44;

  const edgesSvg = edges
    .map((e) => `<line class="graph-edge" x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" />`)
    .join('');

  const nodesSvg = nodes
    .map(({ node, x, y }) => {
      const sub = node.lexeme
        ? `<text x="${x}" y="${y + 28}" style="font-size:11px; fill:var(--accent); font-family:var(--font-mono); text-anchor:middle;">${escapeHtml(node.lexeme)}</text>`
        : '';
      return `
        <g class="graph-node ${node.isNonTerminal ? '' : 'highlighted'}">
          <circle cx="${x}" cy="${y}" r="18" />
          <text x="${x}" y="${y}">${escapeHtml(node.symbol)}</text>
          ${sub}
        </g>
      `;
    })
    .join('');

  container.innerHTML = `
    <svg width="${width}" height="${maxY}" viewBox="0 0 ${width} ${maxY}" role="img" aria-label="شجرة الإعراب">
      ${edgesSvg}
      ${nodesSvg}
    </svg>
  `;
}

// ============================================================================
// 5. QUESTION 3: RE -> NFA -> DFA TABLES & INTERACTIVE SVG DIAGRAMS
// ============================================================================

function initQuestion3() {
  const presetsEl = document.getElementById('q3-presets');
  const regexInput = document.getElementById('q3-regex-input');

  presetsEl.innerHTML = Q3_PRESETS.map(
    (p, idx) => `<button type="button" class="btn btn-secondary btn-sm" data-preset="${idx}">${p.label}</button>`
  ).join('');

  presetsEl.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      regexInput.value = Q3_PRESETS[Number(btn.dataset.preset)].regex;
      runQ3();
    });
  });

  document.getElementById('q3-run-btn').addEventListener('click', runQ3);
  regexInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runQ3();
  });

  runQ3();
}

function runQ3() {
  const raw = document.getElementById('q3-regex-input').value;
  const errBox = document.getElementById('q3-error');

  try {
    const res = compileRegexToAutomata(raw);
    errBox.hidden = true;

    document.getElementById('q3-stats-box').innerHTML = `
      <div><strong>Statistics (نفس برنامج اللاب — ص 9)</strong></div>
      <div>Original pattern:       ${escapeHtml(res.original)}</div>
      <div>Pattern after formatting: ${escapeHtml(res.formatted)}</div>
      <div>Pattern after postfix:  ${escapeHtml(res.postfix)}</div>
      <div style="margin-top:0.3rem; opacity:0.88;">NFA States: ${res.nfa.states.length} | DFA States: ${res.dfa.states.length}</div>
    `;

    renderAutomatonTableAndGraph('dfa', res.dfa, false);
    renderAutomatonTableAndGraph('nfa', res.nfa, true);
  } catch (err) {
    errBox.hidden = false;
    errBox.textContent = err.message;
  }
}

function formatStateName(st) {
  let name = st.label;
  if (st.isAccept) name = `{${name}}`;
  if (st.isStart) name = `>${name}`;
  return name;
}

function renderAutomatonTableAndGraph(prefix, automaton, hasEpsilon) {
  const headEl = document.getElementById(`${prefix}-table-head`);
  const bodyEl = document.getElementById(`${prefix}-table-body`);
  const svgStage = document.getElementById(`${prefix}-svg-stage`);
  const cols = [...automaton.alphabet];

  headEl.innerHTML = `
    <tr>
      <th>State</th>
      ${cols.map((c) => `<th class="mono" style="text-align:center;">${escapeHtml(c)}</th>`).join('')}
      <th class="mono" style="text-align:center;">epsilon</th>
    </tr>
  `;

  bodyEl.innerHTML = automaton.states
    .map((st) => {
      const symCells = cols
        .map((c) => {
          if (hasEpsilon) {
            const arr = st.transitions[c] || [];
            const txt = arr.length ? arr.map((id) => formatStateName(automaton.states[id]).replace('>', '')).join(', ') : '--';
            return `<td class="mono" style="text-align:center;">${escapeHtml(txt)}</td>`;
          } else {
            const target = st.transitions[c];
            const txt = target !== null && target !== undefined ? formatStateName(automaton.states[target]).replace('>', '') : '--';
            return `<td class="mono" style="text-align:center;">${escapeHtml(txt)}</td>`;
          }
        })
        .join('');

      const epsTxt =
        hasEpsilon && st.eps.length
          ? st.eps.map((id) => formatStateName(automaton.states[id]).replace('>', '')).join(', ')
          : '--';

      return `
        <tr data-state-id="${st.id}" style="cursor:pointer;">
          <th>${escapeHtml(formatStateName(st))}</th>
          ${symCells}
          <td class="mono" style="text-align:center;">${escapeHtml(epsTxt)}</td>
        </tr>
      `;
    })
    .join('');

  renderAutomatonSVG(svgStage, prefix, automaton, hasEpsilon);

  function highlightState(stateId) {
    bodyEl.querySelectorAll('tr').forEach((tr) => {
      tr.classList.toggle('row-active', Number(tr.dataset.stateId) === stateId);
    });
    svgStage.querySelectorAll('.graph-node').forEach((g) => {
      g.classList.toggle('highlighted', Number(g.dataset.stateId) === stateId);
    });
    svgStage.querySelectorAll('.graph-edge').forEach((p) => {
      p.classList.toggle('highlighted', Number(p.dataset.from) === stateId);
    });
  }

  bodyEl.querySelectorAll('tr').forEach((tr) => {
    const sid = Number(tr.dataset.stateId);
    tr.addEventListener('mouseenter', () => highlightState(sid));
    tr.addEventListener('click', () => highlightState(sid));
  });

  svgStage.querySelectorAll('.graph-node').forEach((g) => {
    const sid = Number(g.dataset.stateId);
    g.addEventListener('mouseenter', () => highlightState(sid));
    g.addEventListener('click', () => highlightState(sid));
  });
}

function renderAutomatonSVG(container, prefix, automaton, hasEpsilon) {
  const { states, alphabet } = automaton;
  const n = states.length;
  const r = 20;

  const coords = [];
  if (n <= 7) {
    const stepX = 104;
    const midY = 122;
    for (let i = 0; i < n; i++) {
      coords.push({ x: 66 + i * stepX, y: midY });
    }
  } else {
    const perRow = Math.ceil(n / 2);
    const stepX = 94;
    for (let i = 0; i < n; i++) {
      const row = i < perRow ? 0 : 1;
      const col = row === 0 ? i : i - perRow;
      coords.push({ x: 64 + col * stepX, y: row === 0 ? 90 : 215 });
    }
  }

  const width = Math.max(400, Math.max(...coords.map((c) => c.x)) + 70);
  const height = n <= 7 ? 235 : 305;
  const markerId = `arrow-${prefix}`;

  const edgeMap = new Map();
  const addEdge = (from, to, label) => {
    const key = `${from}->${to}`;
    if (!edgeMap.has(key)) edgeMap.set(key, { from, to, labels: [] });
    edgeMap.get(key).labels.push(label);
  };

  states.forEach((st) => {
    alphabet.forEach((sym) => {
      if (hasEpsilon) {
        (st.transitions[sym] || []).forEach((t) => addEdge(st.id, t, sym));
      } else if (st.transitions[sym] !== null && st.transitions[sym] !== undefined) {
        addEdge(st.id, st.transitions[sym], sym);
      }
    });
    if (hasEpsilon) {
      st.eps.forEach((t) => addEdge(st.id, t, 'ε'));
    }
  });

  const edgePaths = [];
  edgeMap.forEach(({ from, to, labels }) => {
    const labelText = labels.join(', ');
    const p1 = coords[from];
    const p2 = coords[to];

    if (from === to) {
      const d = `M ${p1.x - 10} ${p1.y - r + 2} C ${p1.x - 28} ${p1.y - 68}, ${p1.x + 28} ${p1.y - 68}, ${p1.x + 10} ${p1.y - r + 2}`;
      edgePaths.push(`
        <path class="graph-edge" data-from="${from}" d="${d}" marker-end="url(#${markerId})" />
        <text class="graph-edge-label" x="${p1.x}" y="${p1.y - 54}" text-anchor="middle">${escapeHtml(labelText)}</text>
      `);
      return;
    }

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;

    const reverseExists = edgeMap.has(`${to}->${from}`);
    const isLongJump = Math.abs(to - from) > 1 && Math.abs(dy) < 10;
    let curve = 0;
    if (reverseExists) curve = from < to ? -32 : 36;
    else if (isLongJump) curve = from < to ? -44 : 48;
    else if (from > to) curve = 42;

    const sx = p1.x + ux * r;
    const sy = p1.y + uy * r;
    const ex = p2.x - ux * (r + 5);
    const ey = p2.y - uy * (r + 5);

    const mx = (sx + ex) / 2 - uy * curve;
    const my = (sy + ey) / 2 + ux * curve;
    const lx = (sx + 2 * mx + ex) / 4;
    const ly = (sy + 2 * my + ey) / 4 - (curve >= 0 ? -12 : 6);

    edgePaths.push(`
      <path class="graph-edge" data-from="${from}" d="M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}" marker-end="url(#${markerId})" />
      <text class="graph-edge-label" x="${lx}" y="${ly}" text-anchor="middle">${escapeHtml(labelText)}</text>
    `);
  });

  const startCoord = coords[automaton.startId];
  const startArrow = `
    <line class="graph-edge highlighted" x1="${startCoord.x - 52}" y1="${startCoord.y}" x2="${startCoord.x - r - 6}" y2="${startCoord.y}" marker-end="url(#${markerId})" />
    <text class="graph-edge-label" x="${startCoord.x - 40}" y="${startCoord.y - 10}" text-anchor="middle">start</text>
  `;

  const nodeShapes = states
    .map((st, i) => {
      const c = coords[i];
      const innerAccept = st.isAccept ? `<circle cx="${c.x}" cy="${c.y}" r="${r - 4.5}" fill="none" />` : '';
      return `
        <g class="graph-node" data-state-id="${st.id}">
          <circle cx="${c.x}" cy="${c.y}" r="${r}" />
          ${innerAccept}
          <text x="${c.x}" y="${c.y}">${escapeHtml(st.label)}</text>
        </g>
      `;
    })
    .join('');

  container.innerHTML = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="مخطط حالات ${prefix.toUpperCase()}">
      <defs>
        <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" style="color:var(--svg-edge);" />
        </marker>
      </defs>
      ${startArrow}
      ${edgePaths.join('')}
      ${nodeShapes}
    </svg>
  `;
}

// ============================================================================
// Utilities & Boot
// ============================================================================

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, '&#39;');
}

function initThemePhysics() {
  // 1. Dynamic Specular Light Tracking for Liquid Glass / Glassmorphism / Cyberpunk
  let rafId = 0;
  let lastTarget = null;
  let lastX = 50;
  let lastY = 20;

  document.addEventListener(
    'pointermove',
    (e) => {
      const theme = document.documentElement.getAttribute('data-theme');
      if (theme !== 'liquid-glass' && theme !== 'glassmorphism' && theme !== 'cyberpunk') return;
      const surface = e.target.closest('.card, .tip-banner, .era-strip, .nav-tabs, .btn, .tab-btn');
      if (!surface) return;
      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      lastTarget = surface;
      lastX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      lastY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (lastTarget) {
            lastTarget.style.setProperty('--mx', `${lastX.toFixed(1)}%`);
            lastTarget.style.setProperty('--my', `${lastY.toFixed(1)}%`);
          }
          rafId = 0;
        });
      }
    },
    { passive: true }
  );

  // 2. Scroll-reactive specular shimmer (especially tactile on mobile phones!)
  let scrollRaf = 0;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        const scrollRatio = (window.scrollY % 600) / 600;
        const wave = 20 + Math.sin(scrollRatio * Math.PI * 2) * 35 + 30;
        document.documentElement.style.setProperty('--scroll-glint', `${wave.toFixed(1)}%`);
        scrollRaf = 0;
      });
    },
    { passive: true }
  );

  // 3. Authentic Google Material Design Ink Ripple on pointerdown
  document.addEventListener('pointerdown', (e) => {
    if (document.documentElement.getAttribute('data-theme') !== 'material') return;
    const target = e.target.closest('.btn, .tab-btn, .pipeline-step, .quiz-option, .icon-btn');
    if (!target || target.disabled) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.9;
    const ripple = document.createElement('span');
    ripple.className = 'md-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 620);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initTabs();
  initThemePhysics();
  initQuestion1();
  initQuestion2();
  initQuestion3();
});
