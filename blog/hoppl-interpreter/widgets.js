(function () {
  const TIMEOUT_MS = 30000;
  const here = document.currentScript.src;

  /** One interpreter in a worker. call() rejects on error, stop() or timeout. */
  function interpreter() {
    let worker = null, pending = null, timer = 0;
    function settle(how, x) {
      clearTimeout(timer);
      const p = pending;
      pending = null;
      if (p) p[how](x);
    }
    function stop(reason) {
      if (worker) worker.terminate();
      worker = null;
      settle('reject', new Error(reason));
    }
    function call(fn, ...args) {
      if (pending) stop('replaced by a new run');
      if (!worker) {
        worker = new Worker(new URL('worker.js', here));
        worker.onmessage = ({ data }) =>
          'error' in data ? settle('reject', new Error(data.error)) : settle('resolve', data.ok);
        worker.onerror = () => stop('the interpreter could not be loaded');
      }
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
        timer = setTimeout(() => stop('stopped after 30 seconds'), TIMEOUT_MS);
        worker.postMessage({ fn, args });
      });
    }
    return { call, stop };
  }

  function el(tag, props, ...children) {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...children);
    return e;
  }
  const fmt = x => Number.isInteger(x) ? String(x) : Number(x.toPrecision(4)).toString();
  // Shorten long decimals for display only.
  const brief = s => s.replace(/-?\d+\.\d{5,}(e[-+]?\d+)?/gi, d => fmt(Number(d)));

  function table(head, rows) {
    return el('div', { className: 'hoppl-scroll' }, el('table', {},
      el('thead', {}, el('tr', {}, ...head.map(h => el('th', { textContent: h })))),
      el('tbody', {}, ...rows.map(r => el('tr', {}, ...r.map(c => el('td', { textContent: c })))))));
  }

  /* ---------- shell ---------- */

  const EXAMPLES = {
    'Gaussian mean': {
      alg: 'lw',
      src: `; mu has a normal prior; we observe two points near it.
; The exact posterior is normal with mean 5/3 and variance 1/3.
(let [mu (sample (normal 0 1))]
  (observe (normal mu 1) 2)
  (observe (normal mu 1) 3)
  mu)`,
    },
    'Biased coin': {
      alg: 'mh',
      src: `; Four heads and one tail: how biased is the coin?
(defn toss-all [p tosses]
  (if (empty? tosses)
    p
    (let []
      (observe (flip p) (first tosses))
      (toss-all p (rest tosses)))))

(toss-all (sample (beta 1 1))
          (vector true true false true true))`,
    },
    'Geometric (recursion)': {
      alg: 'lw',
      src: `; Each run makes a different number of random choices.
(defn geom []
  (if (sample (bernoulli 0.3))
    0
    (+ 1 (geom))))

(geom)`,
    },
    'Linear regression': {
      alg: 'mh',
      src: `; Fit y = slope * x + bias and return the slope.
(let [slope (sample (normal 0 5))
      bias  (sample (normal 0 5))
      line  (fn [x] (+ (* slope x) bias))]
  (observe (normal (line 1) 0.5) 2.1)
  (observe (normal (line 2) 0.5) 3.9)
  (observe (normal (line 3) 0.5) 6.2)
  (observe (normal (line 4) 0.5) 7.8)
  slope)`,
    },
    'Closures (no randomness)': {
      alg: 'once',
      src: `(let [twice (fn [f] (fn [x] (f (f x))))
      inc   (fn [n] (+ n 1))]
  ((twice (twice inc)) 10))`,
    },
    'Observe in one branch (breaks SMC)': {
      alg: 'smc',
      src: `; Only some runs reach the observe, so SMC cannot line them up.
; The other algorithms handle it.
(let [b (sample (flip 0.5))]
  (if b (observe (normal 0 1) 2) 0)
  b)`,
    },
  };

  /** Weighted draws -> bars {label, p}. Few distinct integers get one bar each. */
  function bin(nums, weights) {
    let lo = Infinity, hi = -Infinity;
    for (const x of nums) { if (x < lo) lo = x; if (x > hi) hi = x; }
    const discrete = nums.every(Number.isInteger) && hi - lo < 40;
    // Draws with almost no weight can lie far out and squash the plot, so cut the extreme tails.
    let trimmed = false;
    if (!discrete && lo < hi) {
      const order = nums.map((x, i) => i).sort((a, b) => nums[a] - nums[b]);
      const quantile = q => {
        let acc = 0;
        for (const i of order) { acc += weights[i]; if (acc >= q) return nums[i]; }
        return hi;
      };
      const a = quantile(0.001), b = quantile(0.999);
      if (a < b) { trimmed = a > lo || b < hi; lo = a; hi = b; }
    }
    const n = discrete ? hi - lo + 1 : lo === hi ? 1 : 30;
    const width = discrete ? 1 : (hi - lo) / n || 1;
    const p = new Array(n).fill(0);
    nums.forEach((x, i) => { if (x >= lo && x <= hi) p[Math.min(n - 1, Math.floor((x - lo) / width))] += weights[i]; });
    return {
      lo, hi, trimmed,
      bars: p.map((v, i) => ({
        p: v,
        label: discrete ? fmt(lo + i) : `${fmt(lo + i * width)} to ${fmt(lo + (i + 1) * width)}`,
      })),
    };
  }

  function histogram({ lo, hi, trimmed, bars }) {
    const NS = 'http://www.w3.org/2000/svg', W = 600, H = 160;
    const node = (tag, attrs) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      return e;
    };
    const svg = node('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img',
      'aria-label': 'Histogram of the returned values' });
    const readout = el('div', { className: 'hoppl-readout', 
      textContent: 'Hover or tap a bar for its probability.' + (trimmed ? ' The outer 0.1% on each side is not drawn.' : '') });
    const top = Math.max(...bars.map(b => b.p)), slot = W / bars.length;
    const w = Math.min(slot - 2, 60);
    bars.forEach((b, i) => {
      const h = b.p / top * (H - 8), x = i * slot + (slot - w) / 2, r = Math.min(4, w / 2, h);
      const g = node('g', { class: 'hoppl-bar' });
      g.append(
        node('rect', { x: i * slot, y: 0, width: slot, height: H, fill: 'transparent' }),
        node('path', { d: `M${x} ${H}v${r - h}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - r}z` }));
      g.addEventListener('pointerenter', () => { readout.textContent = `${b.label}: ${(100 * b.p).toFixed(1)}%`; });
      svg.append(g);
    });
    svg.append(node('line', { x1: 0, y1: H - 0.5, x2: W, y2: H - 0.5, stroke: '#999' }));
    const axis = bars.length === 1 ? [bars[0].label] : [fmt(lo), fmt(hi)];
    return [svg, el('div', { className: 'hoppl-axis' }, ...axis.map(t => el('span', { textContent: t }))), readout];
  }

  function showOnce(out, r) {
    out.append(el('pre', { textContent: '=> ' + r.value }));
    if (!r.trace.length) return;
    out.append(
      el('div', { textContent: `Trace (log-weight ${fmt(r.logW)})` }),
      table(['', 'address', 'value', 'log prob'],
        r.trace.map(t => [t.kind, t.addr, brief(t.value), fmt(t.logp)])));
  }

  function showPosterior(out, r) {
    const draws = r.nums || r.labels;
    const weights = r.weights || draws.map(() => 1 / draws.length);
    if (weights.some(Number.isNaN)) throw new Error('every run had probability zero, so there is nothing to weight');
    if (r.labels) {
      const tally = new Map();
      draws.forEach((d, i) => tally.set(d, (tally.get(d) || 0) + weights[i]));
      const best = [...tally].sort((a, b) => b[1] - a[1]).slice(0, 10);
      out.append(el('div', { textContent: 'Most likely results' }),
        table(['value', 'probability'], best.map(([v, p]) => [brief(v), (100 * p).toFixed(1) + '%'])));
      return;
    }
    const mean = draws.reduce((s, x, i) => s + weights[i] * x, 0);
    const sd = draws.every(x => x === draws[0]) ? 0   // no rounding noise for constants
      : Math.sqrt(draws.reduce((s, x, i) => s + weights[i] * (x - mean) ** 2, 0));
    out.append(el('div', { className: 'hoppl-stats', textContent: `mean ${fmt(mean)}   sd ${fmt(sd)}` }));
    if (!draws.every(Number.isFinite)) return;
    const h = bin(draws, weights);
    out.append(...histogram(h), el('details', {}, el('summary', { textContent: 'Show as table' }),
      table(['value', 'probability'], h.bars.map(b => [b.label, (100 * b.p).toFixed(1) + '%']))));
  }

  function shell(root) {
    const $ = s => root.querySelector(s);
    const src = $('textarea'), pick = $('[name=example]'), alg = $('[name=algorithm]');
    const n = $('[name=n]'), run = $('[name=run]'), stop = $('[name=stop]'), out = $('.hoppl-out');
    const hoppl = interpreter();

    for (const name in EXAMPLES) pick.append(new Option(name));
    function load() {
      const e = EXAMPLES[pick.value];
      src.value = e.src;
      alg.value = e.alg;
      syncN();
      out.replaceChildren();
    }
    function syncN() { n.disabled = alg.value === 'once'; }

    async function go() {
      if (run.disabled) return;
      const count = Math.min(100000, Math.max(1, Math.floor(Number(n.value)) || 5000));
      n.value = count;
      run.disabled = true;
      stop.disabled = false;
      out.replaceChildren('Running…');
      try {
        const once = alg.value === 'once';
        const r = await (once ? hoppl.call('runOnce', src.value) : hoppl.call('infer', src.value, alg.value, count));
        out.replaceChildren();
        (once ? showOnce : showPosterior)(out, r);
      } catch (e) {
        out.replaceChildren(el('pre', { className: 'hoppl-error', textContent: 'error: ' + e.message }));
      }
      run.disabled = false;
      stop.disabled = true;
    }

    pick.addEventListener('change', load);
    alg.addEventListener('change', syncN);
    run.addEventListener('click', go);
    stop.addEventListener('click', () => hoppl.stop('stopped'));
    src.addEventListener('keydown', e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go(); }
    });
    pick.selectedIndex = 0;
    load();
    go();
  }

  /* ---------- stepper ---------- */

  function explain(frame) {
    if (!frame) return 'C is empty. The value left on V is the result.';
    switch (frame.kind) {
      case 'eval': return frame.text[0] === '('
        ? 'Next: take this expression apart and push a frame for each piece.'
        : 'Next: push the value of this literal or name onto V.';
      case 'let': return 'Next: pop a value off V and bind it to the name.';
      case 'if': return 'Next: pop the test result off V and push only the chosen branch.';
      case 'call': return 'Next: pop the arguments and the function off V, then apply it.';
      case 'discard': return 'Next: drop a value that nothing uses.';
      case 'sample': return 'Pause: hand the distribution on V to the controller, which sends back a value.';
      case 'observe': return 'Pause: hand the distribution and the value to the controller, which scores them and sends the value back.';
      default: return '';
    }
  }

  function stepper(root) {
    const $ = s => root.querySelector(s);
    const src = $('textarea'), load = $('[name=load]'), back = $('[name=back]'), next = $('[name=next]');
    const range = $('[type=range]'), note = $('.hoppl-note'), count = $('.hoppl-count');
    const hoppl = interpreter();
    let trace = { steps: [] };

    function stack(list, items, pauses) {
      list.replaceChildren(...items.reverse().map((t, i) =>
        el('li', { textContent: brief(t), className: i === 0 && pauses ? 'hoppl-pause' : '' })));
    }
    function draw() {
      const i = Number(range.value), last = trace.steps.length - 1;
      const { c, v } = trace.steps[i];
      const top = c[c.length - 1];
      stack($('.hoppl-c'), c.map(f => f.text), top && (top.kind === 'sample' || top.kind === 'observe'));
      stack($('.hoppl-v'), [...v], false);
      count.textContent = `step ${i} of ${last}${trace.truncated ? ' (cut off)' : ''}`;
      note.textContent = explain(top);
      back.disabled = i === 0;
      next.disabled = i === last;
    }
    async function start() {
      load.disabled = true;
      try {
        trace = await hoppl.call('traceSteps', src.value, 500);
        range.max = trace.steps.length - 1;
        range.value = 0;
        range.disabled = false;
        draw();
      } catch (e) {
        range.disabled = back.disabled = next.disabled = true;
        $('.hoppl-c').replaceChildren();
        $('.hoppl-v').replaceChildren();
        count.textContent = '';
        note.textContent = 'error: ' + e.message;
      }
      load.disabled = false;
    }
    const move = d => { range.value = Number(range.value) + d; draw(); };
    back.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    range.addEventListener('input', draw);
    load.addEventListener('click', start);
    src.value = `(let [mu (sample (normal 0 1))]
  (observe (normal mu 1) 2)
  mu)`;
    start();
  }

  shell(document.getElementById('hoppl-shell'));
  stepper(document.getElementById('hoppl-stepper'));
})();
