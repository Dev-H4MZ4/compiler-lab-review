// ============================================================================
// Compiler Algorithms Engine:
// 1. Arithmetic Grammar Parser -> Leftmost & Rightmost Derivations + Parse Tree
// 2. Regex -> Format -> Postfix -> Thompson's NFA -> Subset Construction DFA
// ============================================================================

// ----------------------------------------------------------------------------
// PART A: Syntax Analysis & Derivations (Question 2)
// Grammar:
//   E -> E + T | E - T | T
//   T -> T * F | T / F | F
//   F -> ( E ) | num (or id)
// ----------------------------------------------------------------------------

export function tokenizeArithmetic(input) {
  const tokens = [];
  let i = 0;
  const src = input.trim();
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if ('+-*/()'.includes(ch)) {
      tokens.push({ type: ch, value: ch });
      i++;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let num = '';
      while (i < src.length && /[0-9.]/.test(src[i])) {
        num += src[i++];
      }
      tokens.push({ type: 'VAL', value: num });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let id = '';
      while (i < src.length && /[a-zA-Z0-9_]/.test(src[i])) {
        id += src[i++];
      }
      tokens.push({ type: 'VAL', value: id });
      continue;
    }
    throw new Error(`رمز غير مدعوم في التعبير: "${ch}"`);
  }
  if (tokens.length === 0) {
    throw new Error('أدخل تعبيراً حسابياً مثل 19 + 97 * 8.9 أو 6 + 7 / 2');
  }
  return tokens;
}

export function buildParseTree(input, terminalLabel = 'num') {
  const tokens = tokenizeArithmetic(input);
  let pos = 0;
  let nextId = 1;

  const node = (symbol, children = [], rule = null, lexeme = null) => ({
    id: nextId++,
    symbol,
    children,
    rule,
    lexeme,
    isNonTerminal: ['E', 'T', 'F'].includes(symbol)
  });

  function parseE() {
    let left = node('E', [parseT()], 'E → T');
    while (pos < tokens.length && (tokens[pos].type === '+' || tokens[pos].type === '-')) {
      const op = tokens[pos++].value;
      const right = parseT();
      left = node('E', [left, node(op), right], `E → E ${op} T`);
    }
    return left;
  }

  function parseT() {
    let left = node('T', [parseF()], 'T → F');
    while (pos < tokens.length && (tokens[pos].type === '*' || tokens[pos].type === '/')) {
      const op = tokens[pos++].value;
      const right = parseF();
      left = node('T', [left, node(op), right], `T → T ${op} F`);
    }
    return left;
  }

  function parseF() {
    if (pos >= tokens.length) {
      throw new Error('التعبير غير مكتمل! تحقق من الأرقام والعمليات.');
    }
    if (tokens[pos].type === '(') {
      pos++;
      const inner = parseE();
      if (pos >= tokens.length || tokens[pos].type !== ')') {
        throw new Error('يوجد قوس مفتوح ( بدون إغلاق ).');
      }
      pos++;
      return node('F', [node('('), inner, node(')')], 'F → ( E )');
    }
    if (tokens[pos].type === 'VAL') {
      const val = tokens[pos++].value;
      return node('F', [node(terminalLabel, [], null, val)], `F → ${terminalLabel}`);
    }
    throw new Error(`رمز غير متوقع: "${tokens[pos].value}"`);
  }

  const root = parseE();
  if (pos < tokens.length) {
    throw new Error(`رمز زائد غير متوقع: "${tokens[pos].value}"`);
  }
  return root;
}

export function generateDerivation(input, mode = 'rightmost', terminalLabel = 'num') {
  const root = buildParseTree(input, terminalLabel);
  const steps = [];
  let frontier = [root];
  const expandedIds = new Set();

  steps.push({
    stepIndex: 0,
    rule: 'بداية الاشتقاق (Start Symbol)',
    activeIndex: 0,
    replacedNodeId: null,
    frontier: frontier.map((n) => ({ id: n.id, symbol: n.symbol, lexeme: n.lexeme, isNT: n.isNonTerminal })),
    expandedIds: new Set(expandedIds)
  });

  let stepIndex = 1;
  while (true) {
    let targetIdx = -1;
    if (mode === 'leftmost') {
      targetIdx = frontier.findIndex((n) => n.isNonTerminal);
    } else {
      for (let i = frontier.length - 1; i >= 0; i--) {
        if (frontier[i].isNonTerminal) {
          targetIdx = i;
          break;
        }
      }
    }

    if (targetIdx === -1) break;

    const targetNode = frontier[targetIdx];
    expandedIds.add(targetNode.id);
    const newFrontier = [
      ...frontier.slice(0, targetIdx),
      ...targetNode.children,
      ...frontier.slice(targetIdx + 1)
    ];

    steps.push({
      stepIndex: stepIndex++,
      rule: targetNode.rule,
      activeIndex: targetIdx,
      replacedNodeId: targetNode.id,
      expandedRange: [targetIdx, targetIdx + targetNode.children.length - 1],
      frontier: newFrontier.map((n) => ({ id: n.id, symbol: n.symbol, lexeme: n.lexeme, isNT: n.isNonTerminal })),
      expandedIds: new Set(expandedIds)
    });

    frontier = newFrontier;
  }

  return { root, steps };
}

// ----------------------------------------------------------------------------
// PART B: Regular Expression -> Format -> Postfix -> NFA -> DFA (Question 3)
// ----------------------------------------------------------------------------

function isSymbol(ch) {
  return ch !== '(' && ch !== ')' && ch !== '|' && ch !== '*' && ch !== '+' && ch !== '?' && ch !== '.';
}

export function formatRegex(raw) {
  const cleaned = raw.replace(/\s+/g, '');
  if (!cleaned) throw new Error('أدخل تعبيراً نمطياً مثل (a|b)*abb');

  let balance = 0;
  for (const ch of cleaned) {
    if (ch === '(') balance++;
    if (ch === ')') balance--;
    if (balance < 0) throw new Error('الأقواس غير متوازنة في التعبير النمطي.');
  }
  if (balance !== 0) throw new Error('يوجد قوس مفتوح بدون إغلاق في التعبير النمطي.');

  let formatted = '';
  for (let i = 0; i < cleaned.length; i++) {
    const c1 = cleaned[i];
    formatted += c1;
    if (i + 1 < cleaned.length) {
      const c2 = cleaned[i + 1];
      const c1EndsAtom = isSymbol(c1) || c1 === ')' || c1 === '*' || c1 === '+' || c1 === '?';
      const c2StartsAtom = isSymbol(c2) || c2 === '(';
      if (c1EndsAtom && c2StartsAtom) {
        formatted += '.';
      }
    }
  }
  return formatted;
}

export function toPostfix(formatted) {
  const prec = { '|': 1, '.': 2, '*': 3, '+': 3, '?': 3 };
  const output = [];
  const stack = [];

  for (const ch of formatted) {
    if (isSymbol(ch)) {
      output.push(ch);
    } else if (ch === '(') {
      stack.push(ch);
    } else if (ch === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push(stack.pop());
      }
      if (!stack.length) throw new Error('أقواس غير صالحة.');
      stack.pop();
    } else if (prec[ch]) {
      while (
        stack.length &&
        stack[stack.length - 1] !== '(' &&
        prec[stack[stack.length - 1]] >= prec[ch]
      ) {
        output.push(stack.pop());
      }
      stack.push(ch);
    }
  }
  while (stack.length) {
    const top = stack.pop();
    if (top === '(') throw new Error('أقواس غير مغلقة.');
    output.push(top);
  }
  return output.join('');
}

export function buildNFAFromPostfix(postfix) {
  let stateCounter = 0;
  const newState = () => {
    const id = stateCounter++;
    return { id, transitions: new Map(), eps: [] };
  };

  const stack = [];
  const alphabetSet = new Set();

  for (const ch of postfix) {
    if (isSymbol(ch)) {
      alphabetSet.add(ch);
      const start = newState();
      const end = newState();
      start.transitions.set(ch, [end.id]);
      stack.push({ start, end, states: [start, end] });
    } else if (ch === '.') {
      const f2 = stack.pop();
      const f1 = stack.pop();
      if (!f1 || !f2) throw new Error('تعبير نمطي غير مكتمل عند عملية الدمج.');
      // Classic Thompson: epsilon from f1.end to f2.start
      f1.end.eps.push(f2.start.id);
      stack.push({
        start: f1.start,
        end: f2.end,
        states: [...f1.states, ...f2.states]
      });
    } else if (ch === '|') {
      const f2 = stack.pop();
      const f1 = stack.pop();
      if (!f1 || !f2) throw new Error('تعبير نمطي غير مكتمل عند الرمز |.');
      const start = newState();
      const end = newState();
      start.eps.push(f1.start.id, f2.start.id);
      f1.end.eps.push(end.id);
      f2.end.eps.push(end.id);
      stack.push({
        start,
        end,
        states: [start, ...f1.states, ...f2.states, end]
      });
    } else if (ch === '*') {
      const f = stack.pop();
      if (!f) throw new Error('لا يوجد عنصر قبل الرمز *.');
      const start = newState();
      const end = newState();
      start.eps.push(f.start.id, end.id);
      f.end.eps.push(f.start.id, end.id);
      stack.push({
        start,
        end,
        states: [start, ...f.states, end]
      });
    } else if (ch === '+') {
      const f = stack.pop();
      if (!f) throw new Error('لا يوجد عنصر قبل الرمز +.');
      const start = newState();
      const end = newState();
      start.eps.push(f.start.id);
      f.end.eps.push(f.start.id, end.id);
      stack.push({
        start,
        end,
        states: [start, ...f.states, end]
      });
    } else if (ch === '?') {
      const f = stack.pop();
      if (!f) throw new Error('لا يوجد عنصر قبل الرمز ?.');
      const start = newState();
      const end = newState();
      start.eps.push(f.start.id, end.id);
      f.end.eps.push(end.id);
      stack.push({
        start,
        end,
        states: [start, ...f.states, end]
      });
    }
  }

  if (stack.length !== 1) {
    throw new Error('صيغة التعبير النمطي غير صحيحة.');
  }

  const nfa = stack[0];
  const alphabet = Array.from(alphabetSet).sort();

  // BFS order from start for clean display & graph layout
  const stateMap = new Map(nfa.states.map((s) => [s.id, s]));
  const orderedIds = [];
  const visited = new Set();
  const queue = [nfa.start.id];
  visited.add(nfa.start.id);

  while (queue.length) {
    const curr = queue.shift();
    orderedIds.push(curr);
    const st = stateMap.get(curr);
    for (const sym of alphabet) {
      for (const nxt of st.transitions.get(sym) || []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
    }
    for (const nxt of st.eps) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push(nxt);
      }
    }
  }

  // Renumber cleanly 0..N-1 in BFS order or keep readable s0..sN-1
  const idToLabel = new Map();
  orderedIds.forEach((oldId, idx) => {
    idToLabel.set(oldId, idx);
  });

  const states = orderedIds.map((oldId, idx) => {
    const raw = stateMap.get(oldId);
    const trans = {};
    for (const sym of alphabet) {
      trans[sym] = (raw.transitions.get(sym) || []).map((t) => idToLabel.get(t));
    }
    const eps = raw.eps.map((t) => idToLabel.get(t));
    return {
      id: idx,
      label: `s${idx}`,
      isStart: oldId === nfa.start.id,
      isAccept: oldId === nfa.end.id,
      transitions: trans,
      eps
    };
  });

  let transitionCount = 0;
  for (const s of states) {
    for (const sym of alphabet) transitionCount += s.transitions[sym].length;
    transitionCount += s.eps.length;
  }

  return {
    states,
    alphabet,
    startId: idToLabel.get(nfa.start.id),
    acceptId: idToLabel.get(nfa.end.id),
    transitionCount
  };
}

export function buildDFAFromNFA(nfa) {
  const { states, alphabet, startId, acceptId } = nfa;

  const epsClosure = (idSet) => {
    const closure = new Set(idSet);
    const stack = Array.from(idSet);
    while (stack.length) {
      const curr = stack.pop();
      for (const nxt of states[curr].eps) {
        if (!closure.has(nxt)) {
          closure.add(nxt);
          stack.push(nxt);
        }
      }
    }
    return Array.from(closure).sort((a, b) => a - b);
  };

  const move = (idArr, sym) => {
    const res = new Set();
    for (const id of idArr) {
      for (const nxt of states[id].transitions[sym] || []) {
        res.add(nxt);
      }
    }
    return Array.from(res);
  };

  const startClosure = epsClosure([startId]);
  const keyOf = (arr) => arr.join(',');

  const dfaMap = new Map();
  const dfaStates = [];
  const queue = [];

  const createDFAState = (nfaSet) => {
    const id = dfaStates.length;
    const st = {
      id,
      label: `s${id}`,
      nfaSet,
      isStart: id === 0,
      isAccept: nfaSet.includes(acceptId),
      transitions: {}
    };
    dfaStates.push(st);
    dfaMap.set(keyOf(nfaSet), st);
    queue.push(st);
    return st;
  };

  createDFAState(startClosure);

  let transitionCount = 0;
  while (queue.length) {
    const curr = queue.shift();
    for (const sym of alphabet) {
      const moved = move(curr.nfaSet, sym);
      if (moved.length === 0) {
        curr.transitions[sym] = null;
        continue;
      }
      const nextSet = epsClosure(moved);
      const key = keyOf(nextSet);
      let target = dfaMap.get(key);
      if (!target) {
        target = createDFAState(nextSet);
      }
      curr.transitions[sym] = target.id;
      transitionCount++;
    }
  }

  return {
    states: dfaStates,
    alphabet,
    startId: 0,
    transitionCount
  };
}

export function compileRegexToAutomata(rawPattern) {
  const formatted = formatRegex(rawPattern);
  const postfix = toPostfix(formatted);
  const nfa = buildNFAFromPostfix(postfix);
  const dfa = buildDFAFromNFA(nfa);
  return {
    original: rawPattern.replace(/\s+/g, ''),
    formatted,
    postfix,
    nfa,
    dfa
  };
}
