/* Gameplay uses elapsed round time in milliseconds. Rendering owns no game state. */
(() => {
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  function random(seed) {
    let state = seed >>> 0;
    return () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  const tuning = {
    Easy:    { speed: .72, target: 1.12, spawn: 1450, route: 0, rods: 2, rodGap: 2700, take: 2400 },
    Normal:  { speed: 1, target: 1, spawn: 1120, route: 3, rods: 2, rodGap: 1500, take: 2100 },
    Hard:    { speed: 1.22, target: .96, spawn: 940, route: 8, rods: 3, rodGap: 1350, take: 1800 },
    Extreme: { speed: 1.46, target: .92, spawn: 800, route: 14, rods: 4, rodGap: 1150, take: 1600 },
  };

  const lureFish = {
    Easy: { id: 'bream', name: 'Bream' },
    Normal: { id: 'flathead', name: 'Flathead' },
    Hard: { id: 'mulloway', name: 'Mulloway' },
    Extreme: { id: 'kingfish', name: 'Kingfish' },
  };
  const lureTuning = {
    Easy: { read: 850, response: 1550, pace: 1250, minPace: 350, feintChance: .12 },
    Normal: { read: 700, response: 1270, pace: 1100, minPace: 300, feintChance: .24 },
    Hard: { read: 550, response: 1040, pace: 950, minPace: 250, feintChance: .34 },
    Extreme: { read: 440, response: 850, pace: 800, minPace: 200, feintChance: .42 },
  };
  const lureMoves = {
    twitch: { tell: 'Double nose dip', name: 'Twitch', good: 'The lure darted and the fish moved in.' },
    lift: { tell: 'Low sweep', name: 'Lift', good: 'You lifted the lure clear of the sweep.' },
    feint: { tell: 'Short nip', name: 'Wait', good: 'You waited out the short nip.' },
  };

  function visibleLureMove(s) {
    return s.phase === 'read' && s.move === 'feint' ? s.feintTell : s.move;
  }

  function lure(mode, rng, difficulty = 'Normal') {
    const practice = mode === 'practice';
    const fish = lureFish[practice ? 'Normal' : difficulty];
    const config = practice ? { read: 900, response: 2100, pace: 1100 } :
      lureTuning[difficulty];
    const s = {
      time: 0, score: 0, phase: 'ready',
      last: -10000, action: '', at: 0, until: 1200, move: null, guided: practice,
      counters: 0, misses: 0, judgment: '',
      fishId: fish.id, note: 'Watch the ' + fish.name.toLowerCase() + ' prepare its next move.',
    };
    let previousCounter;
    let practicedFeints = 0;
    let retry;

    function phase(value, delay = 0) {
      Object.assign(s, { phase: value, at: s.time, until: s.time + delay });
    }
    function recover() {
      const delay = practice ? config.pace :
        config.minPace + (config.pace - config.minPace) * Math.exp(-s.score / 700);
      phase('recover', delay);
    }
    function choose() {
      const lastMove = s.move;
      if (retry) {
        s.move = retry;
        retry = undefined;
      } else if (practice) {
        s.move = s.counters === 0 ? 'twitch' : s.counters === 1 ? 'lift' : 'feint';
        if (s.move === 'feint') s.feintTell = practicedFeints === 0 ? 'twitch' : 'lift';
      } else {
        const nextCounter = previousCounter === 'twitch' ? 'lift' : 'twitch';
        const feintRoll = s.counters > 0 && lastMove !== 'feint' ? rng() : 1;
        if (feintRoll < config.feintChance) {
          s.move = 'feint';
          // Easy alternates genuine counters, so its feint must use the expected opening.
          s.feintTell = difficulty === 'Easy' ? nextCounter : feintRoll < config.feintChance / 2 ? 'twitch' : 'lift';
        } else {
          const repeat = difficulty !== 'Easy' && rng() < .26;
          s.move = previousCounter && !repeat ? nextCounter : rng() < .5 ? 'twitch' : 'lift';
        }
      }
      s.judgment = '';
      s.note = '';
      phase('read', config.read);
    }
    function miss(note) {
      s.judgment = 'Bad';
      s.note = note;
      if (practice) retry = s.move;
      else s.misses++;
      if (s.misses >= 3) {
        s.done = true;
        s.note += ' The ' + fish.name.toLowerCase() + ' got away.';
      }
      recover();
    }
    function timingBonus() {
      return Math.max(0, Math.round(40 * (s.until - s.time) / (s.until - s.at)));
    }
    function expire() {
      if (s.phase === 'ready' || s.phase === 'recover') {
        choose();
      } else if (s.phase === 'read') {
        phase('respond', s.move === 'feint' ? 750 : config.response);
      } else if (s.move === 'feint') {
        s.score += 40;
        s.judgment = 'Perfect';
        s.note = lureMoves.feint.good;
        if (practice && ++practicedFeints === 2) {
          s.done = true;
          s.note = 'Practice complete. Try Challenge for a faster round.';
        }
        recover();
      } else {
        miss('Missed the ' + lureMoves[s.move].tell.toLowerCase() + '. React as the fish commits.');
      }
    }
    function tick(time) {
      while (s.until <= time && !s.done) {
        s.time = s.until;
        expire();
      }
      if (!s.done) s.time = time;
    }
    function input(action) {
      if (s.done || (s.phase !== 'read' && s.phase !== 'respond')) return;
      if (action !== 'twitch' && action !== 'lift') return;
      if (s.move === 'feint') {
        miss('Bit on the feint. Wait through the short nip.');
      } else if (s.phase === 'read') {
        miss('Too early. Wait for the fish to commit.');
      } else if (action !== s.move) {
        miss('Wrong response to ' + lureMoves[s.move].tell.toLowerCase() + '.' + (practice ? ' Try ' + lureMoves[s.move].name + '.' : ''));
      } else {
        const reaction = s.time - s.at;
        const duration = s.until - s.at;
        const judgment = reaction <= duration * .4 ? 'Perfect' : 'Good';
        Object.assign(s, { last: s.time, action, judgment });
        s.note = lureMoves[s.move].good;
        s.score += 100 + timingBonus();
        s.counters++;
        previousCounter = action;
        recover();
      }
    }
    return { s, tick, input };
  }

  const arcadeArt = typeof module === 'object' ? require('./assets/arcade-fishing-v1/pack.json') : globalThis.ArcadeArt;
  const speciesArt = typeof module === 'object' ? require('./assets/arcade-species-v1/pack.json') : globalThis.ArcadeSpeciesArt;
  const itemArt = typeof module === 'object' ? require('./assets/catch-items-v1/pack.json') : globalThis.ArcadeItemArt;
  const arcadeFiles = { ...arcadeArt.files, ...speciesArt.files, ...itemArt.files };
  // Weight uses game units, with 1 the reference load for a 200 px/s retrieve.
  const targets = [
    { id: 'sardine', label: 'Sardine', speed: 55, points: 20, weight: .35, odds: 16, school: true, scale: .85, depth: [123, 156] },
    { id: 'puffer', label: 'Pufferfish', speed: 22, points: 30, weight: .55, odds: 11, depth: [146, 185] },
    { id: 'yakka', label: 'Yakka', speed: 48, points: 50, weight: .50, odds: 13, school: true, scale: .85, depth: [172, 214] },
    { id: 'bream', label: 'Bream', speed: 33, points: 100, weight: .85, odds: 16, depth: [205, 252] },
    { id: 'squid', label: 'Squid', speed: 36, points: 120, weight: .70, odds: 11, depth: [237, 285] },
    { id: 'flathead', label: 'Flathead', speed: 44, points: 140, weight: 1.10, odds: 10, depth: [273, 317] },
    { id: 'snapper', label: 'Snapper', speed: 40, points: 180, weight: 1.35, odds: 7, depth: [302, 348] },
    { id: 'kingfish', label: 'Kingfish', speed: 82, points: 220, weight: 1.70, odds: 5, depth: [335, 378] },
    { id: 'marlin', label: 'Marlin', speed: 104, points: 500, weight: 2.5, odds: 2, depth: [363, 386] },
  ];
  const junkWeights = { boot: 1.2, seaweed: .6, twig: .45, driftwood: 1.6, 'tin-can': .65, tyre: 2.4, thong: .55 };
  for (const [id, weight] of Object.entries(junkWeights)) {
    const { label, rarity } = itemArt.files[id + '.png'];
    targets.push({ id, label, junk: true, speed: 22, points: 0, weight,
      odds: rarity === 'uncommon' ? .6 : 1.4, depth: [371, 392] });
  }
  const totalOdds = targets.reduce((total, target) => total + target.odds, 0);

  const treasureTypes = [
    { id: 'gold-coin', points: 75, weight: .3, odds: 25 },
    { id: 'coin-pile', points: 150, weight: .55, odds: 22 },
    { id: 'coin-pouch', points: 250, weight: .75, odds: 16 },
    { id: 'pearl-oyster', points: 350, weight: .8, odds: 13 },
    { id: 'ruby-ring', points: 450, weight: .4, odds: 9 },
    { id: 'message-bottle', reward: 'double', points: 0, weight: .6, odds: 7 },
    { id: 'pocket-watch', reward: 'slow', points: 0, weight: .65, odds: 6 },
    { id: 'chest-closed', reward: 'spear', points: 0, weight: 1.8, odds: 2 },
  ].map(type => ({ ...type, treasure: true, label: itemArt.files[type.id + '.png'].label }));

  function arcadeSpriteName(target, caught, facing) {
    if (target.junk || target.treasure) return target.id + '.png';
    return target.id + (caught ? '-caught-' : '-swim-') + facing + '.png';
  }

  const arcadePivot = [136, 28];
  const idleLine = 56;
  const bottom = 414;
  const dropSpeed = 270;
  const reelSpeed = 300;

  function arcadeRig(s) {
    const aiming = s.phase === 'aim';
    const spear = aiming ? s.spearCasts > 0 : s.castSpear;
    const double = !spear && (aiming
      ? s.doubleCasts > 0 || (s.power === 'double' && s.time < s.powerEnd)
      : s.castDouble);
    const name = double ? 'hook-double.png' : 'hook.png';
    const { anchors } = arcadeArt.files[name];
    const catches = double ? [anchors.catchLeft, anchors.catchRight] : [anchors.catch];
    const sin = Math.sin(s.angle);
    const cos = Math.cos(s.angle);
    const centre = [arcadePivot[0] + sin * s.distance, arcadePivot[1] + cos * s.distance];
    const origin = [-anchors.lineTie[0], -catches[0][1]];
    function world([x, y]) {
      const localX = x + origin[0];
      const localY = y + origin[1];
      return [centre[0] + cos * localX + sin * localY, centre[1] - sin * localX + cos * localY];
    }
    return { name, double, spear, extension: s.distance - idleLine, pivot: arcadePivot, centre, rotation: -s.angle, origin,
      lineTie: world(anchors.lineTie), catches: catches.map(world) };
  }

  function arcade(mode, rng, difficulty = 'Normal', aim = 'drag') {
    const config = mode === 'practice' ? tuning.Easy : tuning[difficulty];
    const s = { time: 0, limit: mode === 'practice' ? Infinity : 75000, score: 0, combo: 0, fish: [], held: [],
      angle: 0, distance: idleLine, aimX: arcadePivot[0],
      phase: 'aim', note: 'Aim at a fish and drop the hook.', power: null, powerEnd: 0, charges: 0,
      doubleCasts: 0, castDouble: false, treasureSlowEnd: 0, spearCasts: 0, castSpear: false };
    // Seed treasures from the opening fish roll without changing the fish sequence.
    let firstFishRoll = rng();
    const treasureRandom = random(Math.floor(firstFishRoll * 4294967296));
    const treasureDelay = () => 5000 + 10 * Math.floor(treasureRandom() * 2501);
    let nextTreasure = treasureDelay();
    let nextSpawn = 0;
    let catchCount = 0;
    let simulationTime = 0;
    let swingTime = 0;
    let castLimit = 0;
    function reset(note) {
      Object.assign(s, { phase: 'aim', distance: idleLine, held: [], note });
    }
    function spawnTreasure() {
      let roll = treasureRandom() * 100;
      const type = treasureTypes.find(target => (roll -= target.odds) < 0) ?? treasureTypes.at(-1);
      const dir = treasureRandom() < .5 ? 1 : -1;
      const y = 108 + Math.floor(treasureRandom() * 282);
      const { frame, pivot, hitbox } = itemArt.files[type.id + '.png'];
      const x = dir === 1 ? pivot[0] - frame[0] : 272 + pivot[0];
      const body = hitbox.map((edge, i) => edge - pivot[i % 2]);
      s.fish.push({ ...type, x, y, baseY: y, body, travelWidth: frame[0], dir, speed: 20,
        routePhase: 0, appearedAt: s.time });
      nextTreasure = s.time + treasureDelay();
    }
    function step(dt) {
      const slow = s.time < s.treasureSlowEnd || (s.time < s.powerEnd && s.power === 'slow');
      if (s.time >= nextSpawn) {
        let roll = (firstFishRoll ?? rng()) * totalOdds;
        firstFishRoll = undefined;
        const type = targets.find(target => (roll -= target.odds) < 0) ?? targets.at(-1);
        const dir = rng() < .5 ? 1 : -1;
        const [shallow, deep] = type.depth;
        const y = shallow + Math.floor(rng() * (deep - shallow + 1));
        const facing = dir === 1 ? 'right' : 'left';
        const { frame, pivot, hitbox } = arcadeFiles[arcadeSpriteName(type, false, facing)];
        const scale = type.scale ?? 1;
        const body = hitbox.map((edge, i) => (edge - pivot[i % 2]) * scale * config.target);
        const travelWidth = frame[0] * scale;
        const x = dir === 1 ? -travelWidth / 2 : 272 + travelWidth / 2;
        const route = rng();
        const routePhase = route * Math.PI * 2;
        // Stagger the school along the route so each fish enters and can be hooked separately.
        const offsets = type.school ? [[0, 0], [16, -9], [30, 8], [45, -3]].slice(0, route < .5 ? 3 : 4) : [[0, 0]];
        for (const [lag, spread] of offsets) {
          const baseY = clamp(y + spread, shallow, deep);
          s.fish.push({ ...type, travelWidth, body, x: x - dir * lag, y: baseY, baseY, routePhase, dir });
        }
        nextSpawn += config.spawn + Math.floor(rng() * 550);
      }
      for (const fish of s.fish) {
        if (fish.treasure) {
          fish.x += fish.dir * fish.speed * dt;
        } else {
          fish.x += fish.dir * fish.speed * config.speed * dt * (slow ? .5 : 1);
          fish.y = fish.baseY + Math.sin(fish.x / 40 + fish.routePhase) * config.route;
        }
      }
      if (s.time >= nextTreasure) spawnTreasure();
      s.fish = s.fish.filter(f => f.dir === 1 ? f.x < 272 + f.travelWidth : f.x > -f.travelWidth);
      if (s.phase === 'aim' && aim === 'swing') {
        swingTime += dt * 1000;
        s.angle = .38 * Math.sin(swingTime / 620);
      }
      if (s.phase === 'drop') {
        drop(dt);
      } else if (s.phase === 'reel') {
        // Only the descent can hook targets. Crossing a target on the way up has no effect.
        s.distance = Math.max(idleLine, s.distance - s.reelSpeed * dt);
        if (s.distance === idleLine) {
          bankCatch();
        }
      }
    }
    function drop(dt) {
      const previousTip = s.castSpear ? arcadeRig(s).catches[0] : null;
      s.distance = Math.min(castLimit, s.distance + dt * dropSpeed * (s.castSpear ? 2 : 1));
      const rig = arcadeRig(s);
      for (const [slot, tip] of rig.catches.entries()) {
        if (!rig.spear && s.held.some(target => target.slot === slot)) continue;
        const hits = s.fish.filter(target => overlaps(target, tip, previousTip ?? tip));
        for (const target of (rig.spear ? hits : hits.slice(0, 1))) {
          s.held.push({ ...target, slot, hookedAt: s.time });
          s.fish = s.fish.filter(candidate => candidate !== target);
        }
      }

      const atLimit = s.distance === castLimit;
      const full = !rig.spear && s.held.length === rig.catches.length;
      if ((full || atLimit) && s.held.length) {
        s.phase = 'reel';
        const weight = s.held.reduce((total, target) => total + target.weight, 0);
        s.reelSpeed = rig.spear ? reelSpeed : reelSpeed / (1 + .5 * weight);
        const load = rig.spear ? s.held.length + (s.held.length === 1 ? ' catch' : ' catches') : s.held.map(target => target.label).join(' and ');
        s.note = 'Reeling in ' + load + '…';
      } else if (atLimit) {
        s.combo = 0;
        reset('Miss. Track a fish and try the next drop.');
      } else if (rig.double && s.held.length) {
        s.note = s.held[0].label + ' hooked. Dropping for a second catch…';
      }
    }

    function overlaps(target, tip, previousTip) {
      let enter = 0;
      let exit = 1;
      for (const axis of [0, 1]) {
        const base = axis === 0 ? target.x : target.y;
        const lower = base + target.body[axis];
        const upper = base + target.body[axis + 2];
        const start = previousTip[axis];
        const travel = tip[axis] - start;
        if (!travel) {
          if (start < lower || start >= upper) return false;
          continue;
        }
        const from = (lower - start) / travel;
        const to = (upper - start) / travel;
        enter = Math.max(enter, Math.min(from, to));
        exit = Math.min(exit, Math.max(from, to));
      }
      return enter <= exit;
    }

    function bankCatch() {
      const fish = s.held.filter(target => !target.junk && !target.treasure);
      const hasJunk = s.held.some(target => target.junk);
      if (hasJunk) s.combo = 0;
      else if (fish.length) s.combo++;
      const points = s.held.reduce((total, target) => total + target.points, 0) +
        (fish.length ? 20 * Math.max(0, s.combo - 1) : 0);
      s.score += points;
      catchCount += fish.length;
      if (catchCount >= 3) {
        s.charges = Math.min(2, s.charges + 1);
        catchCount %= 3;
      }

      const rig = arcadeRig(s);
      const notes = [];
      if (points) {
        s.banked = { at: s.time, origin: rig.centre };
        notes.push('Banked ' + points + ' points.');
      }
      for (const target of s.held) {
        if (target.reward === 'double') {
          s.doubleCasts++;
          notes.push('Message in a bottle · Double Hook on your next cast.');
        } else if (target.reward === 'slow') {
          s.treasureSlowEnd = Math.max(s.time, s.treasureSlowEnd) + 7000;
          notes.push('Pocket watch · Slow Motion for 7 seconds.');
        } else if (target.reward === 'spear') {
          s.spearCasts++;
          s.chestReveal = { at: s.time, origin: rig.catches[target.slot] };
          notes.push('Treasure chest · Spear on your next cast.');
        }
      }
      if (hasJunk) notes.push(points ? 'Combo ended.' : 'Junk · 0 points. Combo ended.');
      reset(notes.join(' '));
    }
    function tick(time) {
      const stop = Math.min(time, s.limit);
      while (simulationTime + 10 <= stop && simulationTime + 10 < s.limit && !s.done) {
        simulationTime += 10;
        s.time = simulationTime;
        step(.01);
      }
      s.time = stop;
      if (!s.done && time >= s.limit) {
        s.done = true;
        reset('Time. Only reeled-in catches count.');
      }
    }
    function input(action, x) {
      if (s.done) return;
      if (action === 'aim' && aim !== 'swing' && s.phase === 'aim') {
        s.aimX = clamp(x, 18, 254);
        s.angle = Math.atan2(s.aimX - arcadePivot[0], bottom - arcadePivot[1]);
      }
      if (action === 'drop' && s.phase === 'aim') {
        const toBottom = (bottom - arcadePivot[1]) / Math.cos(s.angle);
        const toSide = (arcadePivot[0] - 8) / Math.abs(Math.sin(s.angle));
        castLimit = Math.min(toBottom, toSide);
        const rig = arcadeRig(s);
        s.castSpear = rig.spear;
        s.castDouble = rig.double;
        if (s.castSpear) s.spearCasts--;
        else if (s.doubleCasts) s.doubleCasts--;
        s.phase = 'drop';
      }
      if ((action === 'double' || action === 'slow') && s.charges && s.time >= s.powerEnd && s.phase === 'aim') {
        s.charges--;
        s.power = action;
        s.powerEnd = s.time + 7000;
        s.note = action === 'double' ? 'Double hook active for 7 seconds.' : 'Slow motion active for 7 seconds.';
      }
    }
    return { s, tick, input };
  }

  const rodPhase = (event, time) => {
    if (time < event.arrival) return 'approach';
    if (time >= event.take) return 'take';
    return time < event.nibbleEnd ? 'nibble' : 'rest';
  };
  const rodLessons = ['nibble', 'both', 'hard'];

  function rods(mode, rng, difficulty = 'Normal') {
    const practice = mode === 'practice';
    const config = practice ? tuning.Easy : tuning[difficulty];
    const s = { time: 0, limit: mode === 'timed' ? 90000 : Infinity, score: 0, streak: 0, losses: 0,
      rod: 0, from: 0, to: 0, movingUntil: 0, events: [], landed: null,
      lesson: practice ? 0 : null,
      note: practice ? 'Watch a light twitch and let the fish go.' : 'Move to a rod, then sweep only on a deep bend.' };
    let next = 1400;
    const takeGap = 1500;
    // Reserve a full response window plus recovery before the next deep bend.
    let lastTakeEnd = -takeGap;
    function loss(note) {
      s.streak = 0;
      if (!practice) s.losses++;
      s.note = note;
      if (mode === 'classic' && s.losses >= 3) s.done = true;
    }
    function spawn(at) {
      const free = [0, 1, 2, 3].filter(rod => !s.events.some(e => e.rod === rod));
      if (!free.length) return;
      const rod = free[Math.floor(rng() * free.length)];
      const kind = practice ? rodLessons[s.lesson] : (rng() < .75 ? 'both' : 'hard');
      const duration = 1100 + Math.floor(rng() * 1001);
      const arrival = at + duration;
      const drift = Math.floor(rng() * 31) - 15;
      const nibbleEnd = arrival + (kind === 'hard' ? 0 : 570 + Math.floor(rng() * 390));
      const pause = kind === 'both' ? 360 + Math.floor(rng() * 330) : 0;
      const take = kind === 'nibble' ? Infinity : Math.max(nibbleEnd + pause, lastTakeEnd + takeGap);
      const end = kind === 'nibble' ? nibbleEnd : take + (practice ? 2700 : config.take);
      if (end > s.limit) return;
      if (kind !== 'nibble') lastTakeEnd = end;
      s.events.push({ rod, kind, at, arrival, drift, nibbleEnd, take, end });
    }
    function tick(time) {
      while (s.time < Math.min(time, s.limit) && !s.done) {
        s.time = Math.min(time, s.limit, next, ...s.events.map(e => e.end));
        if (s.time >= s.limit) break;
        if (s.time >= s.movingUntil) s.rod = s.to;
        for (const event of s.events.filter(e => e.end <= s.time)) {
          if (event.kind !== 'nibble' && !s.done) {
            s.escaped = { rod: event.rod, at: s.time, taken: true };
            loss('Missed a committed take. Watch for the next deep bend.');
          }
          if (practice && s.lesson === 0 && event.kind === 'nibble') {
            s.lesson++;
            s.note = 'Good wait. Next, a nibble may pause before the deep bend.';
          }
        }
        s.events = s.events.filter(e => e.end > s.time);
        if (s.time === next && !s.done) {
          const active = practice ? 1 : Math.min(config.rods, 2 + Math.floor(s.score / 130));
          if (s.events.length < active) spawn(next);
          next += practice ? 3100 : config.rodGap;
        }
      }
      if (time >= s.limit && !s.done) {
        s.done = true;
        s.note = 'Time. Landed catches are counted.';
      }
    }
    function input(action, rod) {
      if (s.done) return;
      if (action === 'move' && Number.isInteger(rod) && rod >= 0 && rod < 4 && rod !== s.to) {
        if (s.time < s.movingUntil) return;
        Object.assign(s, { from: s.rod, to: rod, moveAt: s.time, movingUntil: s.time + 80 + 85 * Math.abs(rod - s.rod) });
      }
      if (action !== 'strike') return;
      if (s.time < s.movingUntil) {
        s.note = 'Finish moving before sweeping.';
        return;
      }
      s.sweepAt = s.time;
      s.sweepRod = s.rod;
      const event = s.events.find(e => e.rod === s.rod);
      if (!event) {
        s.note = 'This rod has no fish on the line.';
        return;
      }
      s.events = s.events.filter(e => e !== event);
      if (s.time < event.take) {
        if (s.time >= event.arrival) s.escaped = { rod: event.rod, at: s.time, taken: false };
        loss(rodPhase(event, s.time) === 'nibble' ? 'Swept a nibble. Wait for a deep bend.' : 'Swept before the fish took.');
      } else {
        s.streak++;
        const bonus = s.time - event.take <= 400 ? 30 : 0;
        const points = 100 + bonus + 15 * (s.streak - 1);
        s.score += points;
        const species = ['bream', 'flathead', 'mulloway'][Math.floor(event.arrival / 100) % 3];
        s.landed = { rod: s.rod, at: s.time, species };
        s.note = 'Landed +' + points + (bonus ? ' · +30 quick strike included' : '');
        if (practice) {
          s.lesson++;
          if (s.lesson === rodLessons.length) {
            s.done = true;
            s.note = 'Practice complete. You waited out a nibble and landed both kinds of take.';
          } else {
            s.note = 'Landed. Watch for a hard take without a nibble.';
          }
        }
      }
    }
    return { s, tick, input };
  }

  const scoreKey = (game, mode, difficulty) => 'gday-minigames:' + (game === 'lure' ? 'v6:' : game === 'arcade' ? 'v3:' : 'v4:') + [game, mode, difficulty].join(':');
  const rules = { random, lure, arcade, arcadeRig, arcadeSpriteName, rods, rodPhase, tuning, lureTuning, lureMoves, visibleLureMove, lureFish, scoreKey };
  if (typeof module !== 'undefined') module.exports = rules;
  else globalThis.FishingRules = rules;
})();
