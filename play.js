(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('scene');
  const { random, lure, arcade, rods, rodPhase, tuning, lureMoves, visibleLureMove, lureFish, scoreKey } = FishingRules;
  const definitions = {
    lure: { title: 'Lure & Strike', modes: ['challenge', 'practice'], play: lure },
    arcade: { title: 'Arcade Fishing', modes: ['score', 'practice'], play: arcade },
    rods: { title: 'Four Rods', modes: ['classic', 'timed', 'practice'], play: rods },
  };
  const modeNames = { challenge: 'Challenge', score: 'Score attack', classic: 'Classic', timed: 'Timed', practice: 'Practice' };
  let game = 'lure';
  let session;
  let preview;
  let previewStarted;
  let nextPreviewCast;
  let round;
  let elapsed = 0;
  let lastFrame;
  let paused = false;
  let pointer;
  let soundContext;
  let soundOutput;
  const soundEnabled = { lure: true, arcade: false, rods: false };
  let lastCue = '';
  let lastJudgment = '';
  let judgmentStarted;
  let finished = false;
  const scores = new Map();
  const storagePrefix = 'gday-minigames:';
  // Each voice is [delay, waveform, start Hz, end Hz, duration, gain], with times in seconds.
  const effects = {
    twitch: [[0, 'sine', 470, 230, .06, .10], [.055, 'sine', 565, 275, .085, .08]],
    lift: [[0, 'triangle', 155, 390, .15, .075]],
    feint: [[0, 'sine', 790, 420, .065, .08]],
    Perfect: [[0, 'sine', 660, 660, .095, .115], [.067, 'sine', 990, 990, .15, .105]],
    Good: [[0, 'sine', 520, 520, .10, .09], [.055, 'sine', 650, 650, .11, .07]],
    Bad: [[0, 'triangle', 200, 95, .16, .10]],
    take: [[0, 'sine', 365, 365, .17, .12]],
    nibble: [[0, 'sine', 680, 680, .17, .12]],
  };
  $('motion').checked = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function saved(key) {
    try { return Math.max(scores.get(key) || 0, Number(localStorage.getItem(key)) || 0); }
    catch { return scores.get(key) || 0; }
  }
  function storeBest(key, score) {
    if (score <= saved(key)) return;
    scores.set(key, score);
    try { localStorage.setItem(key, String(score)); } catch { /* File storage can be unavailable. */ }
  }
  function setText(id, text) {
    if ($(id).textContent !== text) $(id).textContent = text;
  }
  function options(id, values, labels = {}) {
    $(id).replaceChildren(...values.map(value => new Option(labels[value] || value, value)));
  }
  function rankedMode(mode, aim) { return game === 'arcade' ? mode + '-' + aim : mode; }
  function best() {
    const mode = $('mode').value;
    setText('best', mode === 'practice' ? 'Practice · unranked' :
      'Local best · ' + saved(scoreKey(game, rankedMode(mode, $('aim').value), $('difficulty').value)) + ' pts');
  }
  function renderLeaderboards() {
    const groups = definitions[game].modes.filter(mode => mode !== 'practice').flatMap(mode =>
      game === 'arcade' ? [['Timed swing', mode, 'swing'], ['Drag and release', mode, 'drag']] :
        [[modeNames[mode], mode]]);
    const tables = groups.map(([label, mode, aim]) => {
      const table = document.createElement('table');
      table.createCaption().textContent = label;
      const header = table.createTHead().insertRow();
      for (const title of ['Difficulty', 'Best']) {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = title;
        header.append(th);
      }
      const body = table.createTBody();
      for (const level of Object.keys(tuning)) {
        const points = saved(scoreKey(game, rankedMode(mode, aim), level));
        const row = body.insertRow();
        row.insertCell().textContent = level;
        row.insertCell().textContent = points ? points + ' pts' : '—';
      }
      return table;
    });
    $('leaderboard-scores').replaceChildren(...tables);
  }
  function showPanel(panel, focus = true) {
    const returningFromHelp = panel === 'home' && !$('menu-help').hidden;
    for (const element of $('game-menu').children) {
      element.hidden = element.id !== 'menu-' + panel;
      if (!element.hidden) element.scrollTop = 0;
    }
    if (panel === 'leaderboards') renderLeaderboards();
    if (focus) {
      const targets = {
        home: returningFromHelp || locked() ? $('how-to-play') : $('new-game'),
        new: $('mode'), help: $('help-title'), settings: $('large'), leaderboards: $('leaderboard-title'),
      };
      targets[panel].focus();
    }
  }
  function previewState(stamp) {
    if ($('motion').checked) {
      preview = undefined;
      return;
    }
    if (!preview || preview.s.done || preview.s.time >= 24000) {
      const level = $('mode').value === 'practice' ? 'Normal' : $('difficulty').value;
      preview = definitions[game].play(definitions[game].modes[0], random(9), level, 'swing');
      previewStarted = stamp;
      nextPreviewCast = 1400;
    }
    preview.tick(Math.min(24000, stamp - previewStarted));
    const s = preview.s;
    if (game === 'lure' && s.phase === 'respond' && s.move !== 'feint' && s.time >= s.at + 180) {
      preview.input(s.move);
    }
    if (game === 'arcade' && s.phase === 'aim' && s.time >= nextPreviewCast) {
      preview.input('drop');
      nextPreviewCast = s.time + 2100;
    }
    if (game === 'rods') {
      const next = s.events.reduce((first, event) => !first || event.take < first.take ? event : first, null);
      if (next && s.time >= next.take - 500) {
        preview.input('move', next.rod);
        if (s.rod === next.rod && s.time >= next.take + 180) preview.input('strike');
      }
    }
    return preview.s;
  }
  function locked() { return game !== 'lure' && !$('premium').checked; }
  function cancelInput() {
    const id = pointer?.id;
    pointer = undefined;
    if (id !== undefined && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }
  function clearRound() {
    stopSound();
    cancelInput();
    session = undefined;
    preview = undefined;
    $('game-menu').hidden = false;
    document.body.classList.remove('has-round');
    round = undefined;
    elapsed = 0;
    paused = false;
    finished = false;
    lastCue = '';
    lastFrame = undefined;
    document.body.classList.remove('running');
    $('pause').disabled = true;
    setText('pause', 'Pause');
    setText('start', 'Start round');
    setText('time', 'Ready');
    setText('score', '0 pts');
    setText('signal', '');
    setText('judgment', '');
    lastJudgment = '';
    setText('note', locked() ? 'Enable the demo toggle to try this game.' : '');
  }
  function selectGame(next) {
    clearRound();
    game = next;
    $('sound').checked = soundEnabled[game];
    document.body.dataset.game = game;
    for (const button of $('games').querySelectorAll('button')) button.setAttribute('aria-pressed', button.dataset.game === game);
    setText('game-title', definitions[game].title);
    for (const list of $('menu-help').querySelectorAll('[data-help]')) list.hidden = list.dataset.help !== game;
    $('aim-row').hidden = game !== 'arcade';
    options('mode', definitions[game].modes, modeNames);
    const lureLabels = Object.fromEntries(Object.entries(lureFish).map(([level, fish]) => [level, level + ' · ' + fish.name]));
    options('difficulty', Object.keys(tuning), game === 'lure' ? lureLabels : {});
    $('difficulty').value = 'Normal';
    updateSetup();
    showPanel('home', false);
    controls();
  }
  function updateSetup() {
    $('difficulty').disabled = $('mode').value === 'practice';
    $('start').disabled = locked();
    $('begin').disabled = locked();
    $('new-game').disabled = locked();
    $('locked-message').hidden = !locked();
    setText('note', locked() ? 'Enable the demo toggle to try this game.' : '');
    best();
  }
  function setPaused(value) {
    if (!session || session.s.done) return;
    cancelInput();
    lastFrame = undefined;
    paused = value;
    if (paused) stopSound();
    else enableSound();
    document.body.classList.toggle('running', !paused);
    setText('pause', paused ? 'Resume' : 'Pause');
    setText('start', paused ? 'Restart round' : 'Restart');
  }
  function start() {
    if (locked()) return;
    clearRound();
    round = { mode: $('mode').value, difficulty: $('difficulty').value, aim: $('aim').value };
    const seed = new Uint32Array(1);
    crypto.getRandomValues(seed);
    session = definitions[game].play(round.mode, random(seed[0]), round.difficulty, round.aim);
    enableSound();
    document.body.classList.add('running', 'has-round');
    $('game-menu').hidden = true;
    canvas.focus({ preventScroll: true });
    $('pause').disabled = false;
    setText('start', 'Restart');
    if (matchMedia('(max-width: 660px)').matches) window.scrollTo(0, 0);
  }
  function dispatch(action, value) {
    if (session && !session.s.done && !paused) session.input(action, value);
  }
  function control(label, action, value) {
    const button = document.createElement('button');
    button.textContent = label;
    button.addEventListener('click', () => dispatch(action, value));
    button.dataset.action = action;
    $('controls').append(button);
    return button;
  }
  function controls() {
    $('controls').replaceChildren();
    if (game === 'lure') {
      control('Twitch', 'twitch');
      control('Lift', 'lift');
    } else if (game === 'rods') {
      for (let i = 0; i < 4; i++) {
        const button = control(String(i + 1), 'move', i);
        button.setAttribute('aria-label', 'Move to rod ' + (i + 1));
      }
      control('Strike', 'strike');
    } else {
      control('← Aim', 'aimLeft');
      control('Aim →', 'aimRight');
      control('Drop', 'drop');
      for (const [label, action, icon] of [
        ['Double hook', 'double', 'double-hook'], ['Slow motion', 'slow', 'slow-motion'],
      ]) {
        const image = document.createElement('img');
        image.src = 'assets/arcade-fishing-v1/icon-' + icon + '.png';
        image.alt = '';
        control(label, action).prepend(image);
      }
      for (const button of $('controls').querySelectorAll('[data-action^=aim]')) {
        button.addEventListener('click', () => dispatch('aim', (session?.s.aimX ?? 136) +
          (button.dataset.action === 'aimLeft' ? -16 : 16)));
      }
    }
  }
  function canvasX(event) {
    const bounds = canvas.getBoundingClientRect();
    return 272 * (event.clientX - bounds.left) / bounds.width;
  }
  canvas.addEventListener('pointerdown', event => {
    if (!session || paused || session.s.done || pointer || event.button !== 0) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
    if (game === 'arcade') dispatch('aim', canvasX(event));
  });
  canvas.addEventListener('pointermove', event => {
    if (pointer?.id === event.pointerId && game === 'arcade') dispatch('aim', canvasX(event));
  });
  canvas.addEventListener('pointerup', event => {
    if (pointer?.id !== event.pointerId) return;
    const up = pointer.y - event.clientY;
    const sideways = Math.abs(pointer.x - event.clientX);
    pointer = undefined;
    if (game === 'arcade') {
      dispatch('aim', canvasX(event));
      dispatch('drop');
    } else if (up >= 24 && up > sideways * .65) {
      dispatch(game === 'lure' ? 'lift' : 'strike');
    } else if (up >= -18 && Math.abs(up) <= 18 && sideways <= 18) {
      if (game === 'lure') dispatch('twitch');
      else dispatch('move', Math.max(0, Math.min(3, Math.floor(canvasX(event) / 68))));
    }
  });
  for (const type of ['pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, event => { if (pointer?.id === event.pointerId) pointer = undefined; });
  }
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('button,input,select,a,summary')) return;
    const key = event.key.toLowerCase();
    if (key === 'escape') { setPaused(!paused); return; }
    if (!session || paused || session.s.done || event.repeat) return;
    const controlsByKey = {
      lure: { t: 'twitch', arrowup: 'lift' },
      arcade: { ' ': 'drop', d: 'double', m: 'slow', arrowleft: 'aim', arrowright: 'aim' },
      rods: { '1': 'move', '2': 'move', '3': 'move', '4': 'move', s: 'strike', arrowup: 'strike' },
    };
    const action = controlsByKey[game][key];
    if (!action) return;
    event.preventDefault();
    let value;
    if (action === 'move') value = Number(key) - 1;
    if (action === 'aim') value = session.s.aimX + (key === 'arrowleft' ? -16 : 16);
    dispatch(action, value);
  });
  window.addEventListener('blur', () => setPaused(true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) setPaused(true); });

  function signal(s) {
    if (s.done) return '';
    if (game === 'lure') {
      if (!s.guided || (s.phase !== 'read' && s.phase !== 'respond')) return '';
      const visibleMove = visibleLureMove(s);
      const move = lureMoves[visibleMove];
      const instruction = visibleMove === 'feint' ? 'Wait' : move.name + ' now';
      return move.tell + ' · ' + (s.phase === 'read' ? 'Watch' : instruction);
    }
    if (game === 'rods') {
      const take = s.events.find(e => rodPhase(e, s.time) === 'take');
      if (take) return 'Rod ' + (take.rod + 1) + ' · Deep bend';
      const nibbles = s.events.filter(e => rodPhase(e, s.time) === 'nibble');
      return nibbles.length ? 'Tip twitch · ' + nibbles.map(e => e.rod + 1).sort().join(', ') : '';
    }
    if (s.phase === 'reel') return 'Reeling in';
    const active = s.time < s.powerEnd;
    const effects = [];
    if (active) effects.push((s.power === 'double' ? 'Double Hook' : 'Slow Motion') + ' · ' + Math.ceil((s.powerEnd - s.time) / 1000) + 's');
    if (s.doubleCasts) effects.push('Double Hook next cast' + (s.doubleCasts > 1 ? ' ×' + s.doubleCasts : ''));
    if (s.spearCasts) effects.push('Spear next cast' + (s.spearCasts > 1 ? ' ×' + s.spearCasts : ''));
    if (s.treasureSlowEnd > s.time) effects.push('Watch slow motion · ' + Math.ceil((s.treasureSlowEnd - s.time) / 1000) + 's');
    if (s.charges) effects.push('Power charges: ' + s.charges);
    return effects.join(' · ');
  }
  function enableSound() {
    if (!$('sound').checked || !globalThis.AudioContext) return;
    soundContext ||= new AudioContext();
    soundContext.resume().catch(() => {});
  }
  function stopSound() {
    soundOutput?.disconnect();
    soundOutput = undefined;
  }
  function playEffect(name) {
    if (!$('sound').checked || soundContext?.state !== 'running') return;
    if (!soundOutput) {
      soundOutput = soundContext.createGain();
      soundOutput.connect(soundContext.destination);
    }
    const now = soundContext.currentTime;
    for (const [offset, waveform, from, to, duration, volume] of effects[name]) {
      const start = now + offset;
      const end = start + duration;
      const voice = soundContext.createOscillator();
      const envelope = soundContext.createGain();
      voice.type = waveform;
      voice.frequency.value = from;
      voice.frequency.setValueAtTime(from, start);
      voice.frequency.exponentialRampToValueAtTime(to, end);
      envelope.gain.setValueAtTime(.001, start);
      envelope.gain.linearRampToValueAtTime(volume, start + .009);
      envelope.gain.exponentialRampToValueAtTime(.001, end);
      voice.connect(envelope).connect(soundOutput);
      voice.start(start);
      voice.stop(end);
    }
  }
  function feedback(s) {
    let cue = '';
    if (game === 'lure' && s.phase === 'respond' && !s.done) cue = s.move === 'feint' ? 'nibble' : 'take';
    if (game === 'arcade' && s.phase === 'reel' && !s.done) cue = 'take';
    if (game === 'rods' && !s.done) {
      if (s.events.some(e => rodPhase(e, s.time) === 'take')) cue = 'take';
      else if (s.events.some(e => rodPhase(e, s.time) === 'nibble')) cue = 'nibble';
    }
    if (cue && cue !== lastCue) {
      if ($('vibrate').checked) navigator.vibrate?.(cue === 'take' ? 70 : 22);
      playEffect(game === 'lure' ? s.move : cue);
    }
    lastCue = cue;
  }
  function showJudgment(grade, stamp, duration) {
    const popup = $('judgment');
    if (lastJudgment !== grade) {
      lastJudgment = grade;
      judgmentStarted = stamp;
      popup.dataset.grade = grade;
      setText('judgment', grade);
      if (grade && !paused) playEffect(grade);
    }
    if (!popup.textContent) return;

    const age = (stamp - judgmentStarted) * 700 / duration;
    if (age >= 700 || paused) {
      setText('judgment', '');
      return;
    }
    const rise = Math.min(1, age / 700);
    const scale = age < 100 ? .8 + .36 * (age / 100) : 1 + .16 * Math.max(0, (220 - age) / 120);
    popup.style.opacity = Math.min(1, .25 + age / 55, (700 - age) / 330);
    popup.style.transform = $('motion').checked ? 'none' : 'translateY(' + (-16 * rise) + 'px) scale(' + scale + ')';
  }
  function update(stamp) {
    if (session && !paused && !session.s.done) {
      if (lastFrame !== undefined) elapsed += Math.min(100, stamp - lastFrame);
      session.tick(elapsed);
      lastFrame = stamp;
    }
    const s = session?.s;
    const judgment = game === 'lure' ? s?.judgment || '' : '';
    const feedbackDuration = s?.phase === 'recover' && !s.done ? Math.min(700, s.until - s.at) : 700;
    showJudgment(judgment, stamp, feedbackDuration);
    const selectedFish = game === 'lure' ? lureFish[$('mode').value === 'practice' ? 'Normal' : $('difficulty').value] : null;
    const backdrop = s || previewState(stamp);
    FishingScene.paint(game, backdrop, $('motion').checked, $('large').checked, selectedFish?.id);
    setText('art', game === 'lure' && s && !s.done ? s.counters + (s.counters === 1 ? ' counter' : ' counters') :
      selectedFish?.name || (game === 'rods' ? 'Dusk wharf' : ''));
    for (const [index, button] of Array.from($('controls').children).entries()) {
      let enabled = Boolean(s && !paused && !s.done);
      if (enabled && game === 'arcade') {
        const action = button.dataset.action;
        if (action === 'drop') enabled = s.phase === 'aim';
        if (action.startsWith('aim')) enabled = s.phase === 'aim' && round.aim !== 'swing';
        if (action === 'double' || action === 'slow') enabled = Boolean(s.charges && s.time >= s.powerEnd && s.phase === 'aim');
      }
      if (game === 'rods' && index < 4) {
        const occupied = String(Boolean(s && index === s.rod));
        if (button.getAttribute('aria-pressed') !== occupied) button.setAttribute('aria-pressed', occupied);
      }
      button.disabled = !enabled;
    }
    if (s) {
      const chances = 3 - (game === 'lure' ? s.misses : s.losses);
      setText('time', paused ? 'Paused' : s.done ? 'Round over' : game === 'rods' && round.mode === 'practice' ?
        'Practice ' + (s.lesson + 1) + '/3' : Number.isFinite(s.limit) ?
        Math.ceil((s.limit - s.time) / 1000) + 's' : round.mode === 'practice' ? 'Practice' :
          chances + (chances === 1 ? ' chance' : ' chances'));
      setText('score', s.score + ' pts');
      setText('signal', paused ? '' : signal(s));
      setText('note', paused ? 'Resume when you’re ready.' : s.note);
      if (!paused) feedback(s);
      if (s.done && !finished) {
        cancelInput();
        finished = true;
        document.body.classList.remove('running');
        $('pause').disabled = true;
        setText('start', 'Play again');
        if (round.mode !== 'practice') storeBest(scoreKey(game, rankedMode(round.mode, round.aim), round.difficulty), s.score);
        best();
        if (judgment && matchMedia('(max-width: 660px)').matches) canvas.closest('.play').scrollIntoView();
      }
    }
    requestAnimationFrame(update);
  }

  $('games').addEventListener('click', event => {
    const choice = event.target.closest('[data-game]');
    if (choice) {
      selectGame(choice.dataset.game);
      showPanel('home');
    }
  });
  for (const id of ['mode', 'difficulty', 'aim', 'premium']) {
    $(id).addEventListener('change', () => {
      clearRound();
      updateSetup();
      if (id === 'premium') showPanel('home', false);
    });
  }
  $('game-menu').addEventListener('click', event => {
    const choice = event.target.closest('[data-panel]');
    if (choice) showPanel(choice.dataset.panel);
  });
  $('game-menu').addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('menu-home').hidden) showPanel('home');
  });
  $('return-menu').addEventListener('click', () => {
    clearRound();
    showPanel('home');
  });
  $('sound').addEventListener('change', () => {
    soundEnabled[game] = $('sound').checked;
    if (soundEnabled[game] && session && !paused) enableSound();
    else stopSound();
  });
  $('start').addEventListener('click', start);
  $('begin').addEventListener('click', start);
  $('pause').addEventListener('click', () => setPaused(!paused));
  $('large').addEventListener('change', () => document.body.classList.toggle('large', $('large').checked));
  $('reset').addEventListener('click', () => {
    if (!confirm('Reset all local minigame bests?')) return;
    clearRound();
    try {
      Object.keys(localStorage).filter(key => key.startsWith(storagePrefix)).forEach(key => localStorage.removeItem(key));
    } catch { /* Storage can be unavailable. */ }
    scores.clear();
    best();
  });
  selectGame('lure');
  requestAnimationFrame(update);
})();
