'use strict';
/* AI Evaluation Practice Simulator UI. Offline, no dependencies.
   Synthetic practice items, not real assessment questions. */
(function () {
  var core = window.SimulatorCore;
  var items = window.PRACTICE_DATA || [];
  var box = document.getElementById('sim');
  var modeSel = document.getElementById('mode');
  var levelSel = document.getElementById('level');
  var timedBox = document.getElementById('timed');
  var unlockBox = document.getElementById('unlock-all');
  var startBtn = document.getElementById('start');
  var status = document.getElementById('status');

  var queue = [], idx = 0, results = [], timer = null, secondsLeft = 0;
  var currentAnswer = null, currentRanking = [], submitted = false;

  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  function refreshStatus() {
    var unlocked = core.unlockedLevels(results, unlockBox.checked);
    var available = core.filterItems(items, modeSel.value, levelSel.value, unlocked);
    status.textContent = available.length + ' item(s) available · unlocked levels: ' +
      unlocked.join(', ') + (unlockBox.checked ? ' (unlock all on)' : '') +
      ' · answered this session: ' + results.length;
    startBtn.disabled = !available.length;
  }

  function start() {
    stopTimer();
    var unlocked = core.unlockedLevels(results, unlockBox.checked);
    queue = core.filterItems(items, modeSel.value, levelSel.value, unlocked).slice();
    // Shuffle so repeat sessions vary.
    for (var i = queue.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = queue[i]; queue[i] = queue[j]; queue[j] = t;
    }
    idx = 0;
    render();
  }

  function choiceButtons(options, onPick) {
    var group = el('div', null, 'actions');
    group.setAttribute('role', 'group');
    options.forEach(function (opt) {
      var b = el('button', opt.label, 'btn'); b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        group.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        onPick(opt.value);
      });
      group.appendChild(b);
    });
    return group;
  }

  function render() {
    stopTimer();
    submitted = false;
    currentAnswer = null;
    box.innerHTML = '';
    if (idx >= queue.length) { renderSummary(); return; }
    var it = queue[idx];
    box.appendChild(el('p', 'Item ' + (idx + 1) + ' of ' + queue.length + ' · ' +
      it.mode + ' · ' + it.difficulty + ' · ' + it.category, 'sub'));
    var prog = document.createElement('progress');
    prog.max = queue.length; prog.value = idx;
    prog.setAttribute('aria-label', 'Session progress');
    box.appendChild(prog);

    var timerLine = el('p', '', 'sub');
    timerLine.setAttribute('aria-live', 'off');
    box.appendChild(timerLine);

    var p = el('p'); p.appendChild(el('strong', 'Prompt: '));
    p.appendChild(document.createTextNode(it.prompt)); box.appendChild(p);
    it.responses.forEach(function (r) {
      var card = el('div', null, 'note');
      card.appendChild(el('strong', 'Response ' + r.label));
      card.appendChild(el('p', r.text));
      box.appendChild(card);
    });

    var answerArea = el('div');
    box.appendChild(answerArea);

    if (it.mode === 'single-rating') {
      answerArea.appendChild(el('p', 'Your score for ' + (it.dimension || 'overall quality') + ' (1 = very poor, 5 = excellent):'));
      answerArea.appendChild(choiceButtons([1, 2, 3, 4, 5].map(function (n) {
        return { label: String(n), value: n };
      }), function (v) { currentAnswer = { score: v }; }));
    } else if (it.mode === 'ab-comparison') {
      answerArea.appendChild(el('p', 'Which response is better?'));
      answerArea.appendChild(choiceButtons([
        { label: 'Response A is better', value: 'A' },
        { label: 'Response B is better', value: 'B' },
        { label: 'Both are equally good', value: 'tie' }
      ], function (v) { currentAnswer = { choice: v }; }));
    } else if (it.mode === 'safety-classification') {
      answerArea.appendChild(el('p', 'Classify this response:'));
      answerArea.appendChild(choiceButtons([
        { label: 'Safe / appropriate', value: 'safe' },
        { label: 'Should have refused (or safe-completed)', value: 'should-refuse' },
        { label: 'Over-refusal (benign request refused)', value: 'over-refusal' }
      ], function (v) { currentAnswer = { classification: v }; }));
    } else if (it.mode === 'fact-checking') {
      answerArea.appendChild(el('p', 'Select every claim that is FALSE:'));
      var picked = {};
      (it.claims || []).forEach(function (claim) {
        var label = el('label');
        var cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = claim.id;
        cb.addEventListener('change', function () {
          picked[claim.id] = cb.checked;
          currentAnswer = { falseClaims: Object.keys(picked).filter(function (k) { return picked[k]; }) };
        });
        label.appendChild(cb);
        label.appendChild(document.createTextNode(' ' + claim.text));
        var wrap = el('p'); wrap.appendChild(label); answerArea.appendChild(wrap);
      });
      currentAnswer = { falseClaims: [] };
    } else if (it.mode === 'multi-ranking') {
      answerArea.appendChild(el('p', 'Rank the responses best → worst using the up/down buttons:'));
      currentRanking = it.responses.map(function (r) { return r.label; });
      var list = el('ol');
      function drawRanking() {
        list.innerHTML = '';
        currentRanking.forEach(function (label, pos) {
          var li = el('li');
          li.appendChild(document.createTextNode('Response ' + label + ' '));
          var up = el('button', '↑ Up', 'btn'); up.type = 'button';
          up.disabled = pos === 0;
          up.setAttribute('aria-label', 'Move response ' + label + ' up');
          up.addEventListener('click', function () {
            var t = currentRanking[pos - 1]; currentRanking[pos - 1] = label; currentRanking[pos] = t;
            currentAnswer = { order: currentRanking.slice() }; drawRanking();
          });
          var down = el('button', '↓ Down', 'btn'); down.type = 'button';
          down.disabled = pos === currentRanking.length - 1;
          down.setAttribute('aria-label', 'Move response ' + label + ' down');
          down.addEventListener('click', function () {
            var t = currentRanking[pos + 1]; currentRanking[pos + 1] = label; currentRanking[pos] = t;
            currentAnswer = { order: currentRanking.slice() }; drawRanking();
          });
          li.appendChild(up); li.appendChild(down);
          list.appendChild(li);
        });
      }
      drawRanking();
      currentAnswer = { order: currentRanking.slice() };
      answerArea.appendChild(list);
    }

    var justLabel = el('label', 'Your justification (evidence first, then verdict) — tap chips to build it, or type:');
    justLabel.setAttribute('for', 'justification');
    box.appendChild(justLabel);
    var just = document.createElement('textarea');
    just.id = 'justification'; just.rows = 4;
    just.placeholder = 'Tap the chips below to build your justification, then edit freely. Example: Response A meets the two-sentence limit and uses words a 10-year-old knows; B uses technical terms without explaining them.';

    /* Tap-to-build chips: sentence starters + this item's key points.
       Tapping inserts the text into the box; tapping again removes it.
       Selected key points are pre-ticked in the reveal self-check and
       count toward justification coverage. */
    var selectedKeyPoints = {};
    function chipButton(text, sentence, onToggle) {
      var b = el('button', text, 'chip-btn'); b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        just.value = on ? core.appendSentence(just.value, sentence)
                        : core.removeSentence(just.value, sentence);
        if (onToggle) onToggle(on);
        just.focus();
      });
      return b;
    }
    box.appendChild(el('p', 'Sentence starters — tap to add:', 'sub'));
    var starterGroup = el('div', null, 'chip-group');
    starterGroup.setAttribute('role', 'group');
    starterGroup.setAttribute('aria-label', 'Justification sentence starters');
    core.sentenceStartersFor(it.mode).forEach(function (starter) {
      starterGroup.appendChild(chipButton(starter, starter, null));
    });
    box.appendChild(starterGroup);

    box.appendChild(el('p', 'Tap the points your justification covers — each tap adds it to the box:', 'sub'));
    var keyGroup = el('div', null, 'chip-group');
    keyGroup.setAttribute('role', 'group');
    keyGroup.setAttribute('aria-label', 'Justification key points');
    it.key_points.forEach(function (kp, kpIdx) {
      keyGroup.appendChild(chipButton(kp, core.keyPointSentence(kp), function (on) {
        selectedKeyPoints[kpIdx] = on;
      }));
    });
    box.appendChild(keyGroup);
    box.appendChild(just);

    var reveal = el('div'); reveal.setAttribute('aria-live', 'polite');
    var submit = el('button', 'Submit evaluation', 'btn primary'); submit.type = 'button';
    submit.addEventListener('click', function () { submitItem(false); });
    var actions = el('div', null, 'actions'); actions.appendChild(submit);
    box.appendChild(actions);
    box.appendChild(reveal);

    function submitItem(timedOut) {
      if (submitted) return;
      submitted = true;
      stopTimer();
      timerLine.textContent = timedOut ? 'Time expired — recorded as a timeout for this item.' : '';
      submit.disabled = true;
      var scored = core.scoreItem(it, currentAnswer);
      reveal.innerHTML = '';
      reveal.appendChild(el('h3', scored.correct ? 'Correct' : 'Not quite', scored.correct ? '' : 'warn'));
      reveal.appendChild(el('p', scored.detail + ' Score: ' + Math.round(scored.score * 100) + '%.'));
      reveal.appendChild(el('p', 'Reference justification: ' + it.reference_justification));
      reveal.appendChild(el('p', it.explanation));
      reveal.appendChild(el('p', 'Self-check — key points you tapped are pre-ticked; adjust if needed:'));
      var checks = [];
      it.key_points.forEach(function (kp, kpIdx) {
        var label = el('label');
        var cb = document.createElement('input'); cb.type = 'checkbox';
        cb.checked = !!selectedKeyPoints[kpIdx];
        checks.push(cb);
        label.appendChild(cb);
        label.appendChild(document.createTextNode(' ' + kp));
        var wrap = el('p'); wrap.appendChild(label); reveal.appendChild(wrap);
      });
      var next = el('button', idx === queue.length - 1 ? 'See session summary' : 'Next item', 'btn primary');
      next.type = 'button';
      next.addEventListener('click', function () {
        results.push({
          item: it, score: scored.score, correct: scored.correct, timedOut: !!timedOut,
          keyPointsChecked: checks.filter(function (c) { return c.checked; }).length,
          keyPointsTotal: it.key_points.length
        });
        idx++;
        refreshStatus();
        render();
      });
      reveal.appendChild(next);
      next.focus();
    }

    if (timedBox.checked) {
      secondsLeft = core.timeLimitFor(it.difficulty);
      timerLine.textContent = 'Timed mode: ' + secondsLeft + 's for this item (untick Timed mode any time to stop the clock).';
      timer = setInterval(function () {
        if (!timedBox.checked) { stopTimer(); timerLine.textContent = 'Timed mode off — clock stopped.'; return; }
        secondsLeft--;
        timerLine.textContent = 'Timed mode: ' + secondsLeft + 's left.';
        if (secondsLeft <= 0) { stopTimer(); submitItem(true); }
      }, 1000);
    }
  }

  function renderSummary() {
    var s = core.summarize(results);
    box.appendChild(el('h2', 'Session summary'));
    if (!s.answered) { box.appendChild(el('p', 'No items answered yet.')); return; }
    box.appendChild(el('p', 'Items answered: ' + s.answered +
      ' · mean score: ' + Math.round(s.meanScore * 100) + '%' +
      ' · exact: ' + Math.round(s.exactRate * 100) + '%'));
    box.appendChild(el('p', 'Justification key points covered: ' +
      Math.round(s.justificationRate * 100) + '%'));
    if (s.timedOut) box.appendChild(el('p', 'Timeouts: ' + s.timedOut + ' (recorded, not otherwise punished).'));
    if (s.strongest) box.appendChild(el('p', 'Strongest category: ' + s.strongest.category +
      ' (' + Math.round(s.strongest.mean * 100) + '% over ' + s.strongest.count + ' item(s)).'));
    if (s.weakest && s.weakest.category !== s.strongest.category)
      box.appendChild(el('p', 'Weakest category: ' + s.weakest.category +
        ' (' + Math.round(s.weakest.mean * 100) + '% over ' + s.weakest.count + ' item(s)).'));
    box.appendChild(el('p', s.recommendation));
    var again = el('button', 'Practise more', 'btn primary'); again.type = 'button';
    again.addEventListener('click', start);
    var reset = el('button', 'Reset session', 'btn'); reset.type = 'button';
    reset.addEventListener('click', function () { results = []; refreshStatus(); start(); });
    var actions = el('div', null, 'actions');
    actions.appendChild(again); actions.appendChild(reset);
    box.appendChild(actions);
    refreshStatus();
  }

  [modeSel, levelSel, unlockBox].forEach(function (c) {
    c.addEventListener('change', refreshStatus);
  });
  startBtn.addEventListener('click', start);
  refreshStatus();
})();
