(() => {
  const { visibleLureMove, arcadeRig, arcadeSpriteName, rodPhase } = FishingRules;
  const ctx = document.querySelector('canvas').getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const images = {};
  const pack = globalThis.LureArt;
  const fishPack = globalThis.LureFishArt;
  const arcadeSprites = [
    ['arcade-fishing-v1', ArcadeArt.files, name => !name.startsWith('icon-') && name !== 'fx-bubbles.png'],
    ['arcade-species-v1', ArcadeSpeciesArt.files, () => true],
    ['catch-items-v1', ArcadeItemArt.files, () => true],
  ].flatMap(([folder, assets, include]) => Object.entries(assets)
    .filter(([name, asset]) => include(name, asset)).map(([name, asset]) => [name, asset, folder]));
  const arcadeFiles = Object.fromEntries(arcadeSprites);
  const rodNames = Object.keys(FourRodsArt.files);
  const files = { ...pack.files, ...fishPack.files,
    ...Object.fromEntries(arcadeSprites.map(([name, asset]) => ['arcade/' + name, asset])),
    ...Object.fromEntries(rodNames.map(name => ['rods/' + name, FourRodsArt.files[name]])) };
  const fishScales = { mulloway: 1.5, kingfish: 1.5 };
  const packNames = Object.keys(pack.files).filter(name => !/(?:-silhouette|-strike|^fx-hit)\.png$/.test(name));
  const fishNames = Object.keys(fishPack.files).filter(name => name.endsWith('-idle.png'));
  const usedNames = [...packNames, ...fishNames];
  for (const name of usedNames) {
    const image = new Image();
    image.src = (fishPack.files[name] ? 'assets/lure-strike-fish-v1/' : 'assets/lure-strike-v1/') + name;
    images[name] = image;
  }
  const loaded = name => images[name].complete && images[name].naturalWidth > 0;
  for (const [name, , folder] of arcadeSprites) {
    const image = new Image();
    image.src = 'assets/' + folder + '/' + name;
    images['arcade/' + name] = image;
  }
  for (const name of rodNames) {
    const image = new Image();
    image.src = 'assets/four-rods-v1/' + name;
    images['rods/' + name] = image;
  }
  const ready = () => usedNames.every(loaded) && arcadeSprites.every(([name]) => loaded('arcade/' + name)) &&
    rodNames.every(name => loaded('rods/' + name));
  const rect = (x, y, w, h, colour) => {
    ctx.fillStyle = colour;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  function line(points, colour = '#c4d8e3', width = 1) {
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1];
      const [x2, y2] = points[i];
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))));
      for (let step = 0; step <= steps; step++) {
        rect(x1 + (x2 - x1) * step / steps, y1 + (y2 - y1) * step / steps, width, width, colour);
      }
    }
  }
  function frame(name, time, still) {
    const asset = files[name];
    const step = still || asset.frames === 1 ? 0 : Math.floor(Math.max(0, time) / asset.frameMs);
    if (Array.isArray(asset.loop)) return asset.loop[step % asset.loop.length];
    return asset.loop ? step % asset.frames : Math.min(asset.frames - 1, step);
  }
  function sprite(name, index = 0, at = files[name].at, scale = 1) {
    const [w, h] = files[name].frame;
    ctx.drawImage(images[name], index * w, 0, w, h, Math.round(at[0]), Math.round(at[1]), w * scale, h * scale);
  }
  function polygon(points, colour) {
    const low = Math.ceil(Math.min(...points.map(p => p[1])));
    const high = Math.floor(Math.max(...points.map(p => p[1])));
    for (let y = low; y <= high; y++) {
      const xs = [];
      for (let i = 0; i < points.length; i++) {
        const [ax, ay] = points[i];
        const [bx, by] = points[(i + 1) % points.length];
        if ((ay > y) !== (by > y)) xs.push(ax + (y - ay) * (bx - ax) / (by - ay));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) rect(xs[i], y, xs[i + 1] - xs[i] + 1, 1, colour);
    }
  }
  function water(split, time) {
    const surface = split ? 142 : 28;
    rect(0, 0, 272, 480, '#0f282d');
    if (split) {
      rect(0, 0, 272, surface, '#4682b3');
      rect(0, 104, 272, 38, '#89c3f4');
      rect(0, 129, 272, 17, '#573d27');
      rect(0, 129, 272, 3, '#deb477');
    }
    rect(0, surface, 272, 33, '#317686');
    rect(0, surface, 272, 2, '#40a491');
    rect(0, surface + 33, 272, 75, '#1e4946');
    rect(0, surface + 108, 272, 111, '#163a3b');
    for (let x = 16; x < 255; x += 63) {
      polygon([[x, surface + 2], [x + 9, surface + 2], [x + 59, surface + 104]], '#2b6150');
    }
    polygon([[0, 390], [49, 401], [130, 411], [208, 396], [272, 382], [272, 480], [0, 480]], '#727953');
    polygon([[0, 425], [93, 443], [169, 425], [272, 416], [272, 480], [0, 480]], '#906b3d');
    particles(time, surface + 38);
  }
  function particles(time, top = 92) {
    for (let i = 0; i < 18; i++) {
      const x = (i * 71 + Math.floor(time / 180)) % 272;
      const y = top + (i * 97) % (360 - top);
      rect(x, y, 1, 1, '#6f9b8e');
    }
  }
  function lureScene(s, reduced, large) {
    const time = s.time;
    const hasPack = packNames.every(loaded);
    if (hasPack) {
      sprite('water.png');
      sprite('seabed.png');
      particles(reduced ? 0 : time);
    } else {
      water(false, reduced ? 0 : time);
    }

    const reading = s.phase === 'read' && !s.done;
    const responding = s.phase === 'respond' && !s.done;
    const inMove = reading || responding;
    const age = time - s.at;
    const progress = Math.min(1, age / Math.max(1, s.until - s.at));
    const move = inMove ? visibleLureMove(s) : null;
    const settling = time - s.last;
    const recovery = s.phase === 'recover' && s.at === s.last ? s.until - s.at : 0;
    const twitch = s.action === 'twitch' && settling < Math.min(420, recovery);
    const liftDuration = Math.min(720, recovery);
    const lifted = s.action === 'lift' && settling < liftDuration;
    const fishName = s.fishId + '-idle.png';
    const fishMeta = files[fishName];

    const [mouthX, mouthY] = fishMeta.anchors.mouth;
    const [width, height] = fishMeta.frame;
    const scale = fishScales[s.fishId] || 1;
    let fishX = 111 - mouthX * scale - Math.min(8, s.counters * 2);
    let fishY = 350 - mouthY * scale - Math.min(24, s.counters * 4);
    let pitch = 0;
    const preparation = reduced ? .6 : progress;
    const commit = reduced ? 1 : Math.min(1, age / 105);
    if (move === 'twitch') {
      // First snap, then a raised head before the second snap opens the window.
      const firstDip = reduced ? 0 : Math.sin(progress * Math.PI) ** 4;
      pitch = reading ? .13 - .49 * firstDip : .13 - .53 * commit;
      fishY += reading ? -8 + 14 * firstDip : -8 + 25 * commit;
    } else if (move === 'lift') {
      // A low, level dash with a wide horizontal displacement.
      fishX += reading ? 19 * preparation : 19 - 66 * commit;
      fishY += reading ? 12 : 12 + 22 * commit;
    } else if (move === 'feint') {
      // Break from the borrowed opening pose into a short nip, then recoil.
      const fromLift = s.feintTell === 'lift';
      const opening = 1 - commit;
      const nip = Math.min(commit, reduced ? 1 : Math.max(0, 1 - (age - 105) / 200));
      fishX += (fromLift ? 19 * opening : 0) - 28 * nip;
      fishY += (fromLift ? 12 : -8) * opening - 24 * nip;
      pitch = (fromLift ? 0 : .13) * opening + .14 * nip;
    }

    const pivot = width / 2;
    const cos = Math.cos(pitch);
    const sin = Math.sin(pitch);
    // Keep the larger sprites inside the right safe margin even as their tails swing.
    const rightEdge = (pivot + pivot * cos + Math.max(0, -height * sin)) * scale;
    fishX = scale > 1 ? Math.min(Math.round(fishX), Math.floor(264 - rightEdge)) : Math.round(fishX);
    fishY = Math.round(fishY);
    const fishFrame = frame(fishName, time, reduced);
    const lureName = twitch || lifted ? 'lure-wiggle.png' : 'lure.png';
    const tie = pack.files[lureName].anchors.lineTie;
    const lift = lifted ? (reduced ? 24 : 38 * Math.sin(Math.PI * settling / liftDuration)) : 0;
    const lureAt = [47 + (twitch ? 9 : 0), 301 - lift];
    const target = [lureAt[0] + tie[0], lureAt[1] + tie[1]];
    const top = [101, 69];
    const bow = 17;
    line([top, [(target[0] + top[0]) / 2 - bow, target[1] - 92], target],
      '#c4d8e3', large ? 2 : 1);

    ctx.save();
    ctx.translate(fishX + pivot * scale, fishY);
    ctx.rotate(pitch);
    ctx.scale(scale, scale);
    if (loaded(fishName)) sprite(fishName, fishFrame, [-pivot, 0]);
    ctx.restore();

    if (hasPack) {
      sprite(lureName, frame(lureName, settling, reduced), lureAt);
      sprite('plant-left.png');
      sprite('plant-right.png');
    } else {
      rect(lureAt[0] + 15, lureAt[1] + 18, 28, 6, '#ea6328');
    }

    if (inMove && s.guided) {
      const x = 127;
      const y = 273;
      const strokes = {
        twitch: [[[-8, -1], [-4, 4], [0, -1], [4, 4], [8, -1]]],
        lift: [[[-7, 3], [0, -4], [7, 3]]],
        feint: [[[-3, -5], [-3, 5]], [[3, -5], [3, 5]]],
      };
      const colour = responding ? '#f7d697' : '#c4d8e3';
      const size = large ? 2 : 1;
      for (const stroke of strokes[move]) line(stroke.map(([dx, dy]) => [x + dx, y + dy]), colour, size);
      // Brackets open the timing window. Their shape distinguishes it in monochrome.
      if (responding) {
        line([[x - 12, y - 7], [x - 15, y - 7], [x - 15, y + 7], [x - 12, y + 7]], colour, size);
        line([[x + 12, y - 7], [x + 15, y - 7], [x + 15, y + 7], [x + 12, y + 7]], colour, size);
      }
    }
  }
  function arcadeSprite(name, time, still, at, scale) {
    const key = 'arcade/' + name;
    if (loaded(key)) sprite(key, frame(key, time, still), at, scale);
  }
  function arcadeEffect(name, anchor, at, age, reduced) {
    const asset = arcadeFiles[name];
    if (age >= 0 && age < asset.frames * asset.frameMs) {
      const [x, y] = asset.anchors[anchor];
      arcadeSprite(name, age, reduced, [at[0] - x, at[1] - y]);
    }
  }
  function arcadeScene(s, reduced, large) {
    if (!loaded('arcade/water.png')) water(false, 0);
    for (const name of ['water.png', 'reef-far.png', 'seabed.png']) arcadeSprite(name, 0, true);
    particles(reduced ? 0 : s?.time ?? 0);
    // Keep catchable bodies readable in the plant area near the lower corners.
    for (const name of ['plant-left.png', 'plant-right.png']) arcadeSprite(name, 0, true);
    if (!s) return;
    for (const f of s.fish) {
      const name = arcadeSpriteName(f, false, f.dir === 1 ? 'right' : 'left');
      const [x, y] = arcadeFiles[name].pivot;
      const scale = f.scale ?? 1;
      arcadeSprite(name, s.time, reduced, [f.x - x * scale, f.y - y * scale], scale);
      if (f.treasure && !reduced) {
        arcadeEffect('fx-glint.png', 'centre', [f.x, f.y - y + 5], (s.time - f.appearedAt) % 2400, false);
      }
    }
    const rig = arcadeRig(s);
    line([rig.pivot, rig.lineTie], '#c4d8e3', large ? 2 : 1);
    for (const [index, f] of s.held.entries()) {
      const side = rig.spear ? index % 2 : f.slot;
      const facing = rig.spear || (rig.double && s.held.length === 2) ? (side === 0 ? 'right' : 'left') :
        (rig.centre[0] < rig.pivot[0] ? 'left' : 'right');
      const name = arcadeSpriteName(f, true, facing);
      const { anchors } = arcadeFiles[name];
      const [x, y] = (f.junk || f.treasure) ? anchors.hook : anchors.mouth;
      const [hookX, hookY] = rig.catches[f.slot];
      const trail = rig.spear ? Math.min(56, index * 9) : 0;
      const reelIn = rig.spear ? Math.min(1, rig.extension / 70) : 0;
      const scale = f.scale ?? 1;
      arcadeSprite(name, s.time - f.hookedAt, reduced, [
        hookX - x * scale + trail * reelIn * Math.sin(rig.rotation),
        hookY - y * scale - trail * reelIn * Math.cos(rig.rotation),
      ], scale);
    }
    ctx.save();
    ctx.translate(...rig.centre);
    ctx.rotate(rig.rotation);
    if (rig.spear) {
      // A pixel spear uses the single rig's line tie and collision point.
      const { lineTie, catch: tip } = arcadeFiles[rig.name].anchors;
      const [x, y] = tip.map((value, axis) => value + rig.origin[axis]);
      line([lineTie.map((value, axis) => value + rig.origin[axis]), [x, y]], '#c4d8e3', 2);
      line([[x - 3, y - 4], [x, y], [x + 3, y - 4]], '#ffd07b');
    } else {
      arcadeSprite(rig.name, 0, true, rig.origin);
    }
    ctx.restore();
    for (const f of s.held) arcadeEffect('fx-catch.png', 'centre', rig.catches[f.slot], s.time - f.hookedAt, reduced);
    if (s.banked) arcadeEffect('fx-score.png', 'source', s.banked.origin, s.time - s.banked.at, reduced);
    if (s.chestReveal && s.time - s.chestReveal.at < 1200) {
      const [x, y] = s.chestReveal.origin;
      const [hookX, hookY] = arcadeFiles['chest-open.png'].anchors.hook;
      arcadeSprite('chest-open.png', 0, true, [x - hookX, y - hookY]);
    }
  }
  function rodAnchor(name, index, [x, y], anchor) {
    const key = 'rods/' + name + '.png';
    const [ax, ay] = files[key].anchors[anchor];
    sprite(key, index, [x - ax, y - ay]);
  }
  function rodsScene(s, reduced, large) {
    if (!rodNames.every(name => loaded('rods/' + name))) {
      water(true, 0);
      return;
    }
    const { laneX, rodButt, anglerStand, waterY, baitY, alertY, line: lineStyle } = FourRodsArt.layout;
    sprite('rods/wharf.png');
    const travelling = s.time < s.movingUntil;
    const progress = travelling ? (s.time - s.moveAt) / (s.movingUntil - s.moveAt) : 1;
    const [fromX] = anglerStand[s.from];
    const [toX, standY] = anglerStand[s.to];
    const anglerFeet = [reduced ? toX : fromX + (toX - fromX) * progress, standY];
    const strikeAge = s.time - s.sweepAt;
    const showingStrike = !travelling && s.sweepRod === s.to && strikeAge < 380;
    const angler = showingStrike ? 'angler-strike' : travelling && !reduced
      ? 'angler-walk-' + (toX > fromX ? 'right' : 'left') : 'angler-idle';
    const anglerFrame = showingStrike && reduced ? 4 : frame('rods/' + angler + '.png',
      showingStrike ? strikeAge : s.time - s.moveAt, reduced);
    const lanes = laneX.map((x, i) => {
      const event = s.events.find(e => e.rod === i);
      const phase = event && rodPhase(event, s.time);
      const take = phase === 'take';
      const nibble = phase === 'nibble';
      const strike = showingStrike && i === s.sweepRod;
      const state = take ? 'take' : nibble ? 'nibble' : 'rest';
      const age = event ? s.time - (take ? event.take : event.arrival) : 0;
      const rod = 'rod-' + state;
      const index = reduced && nibble ? 3 : frame('rods/' + rod + '.png', age, reduced);
      const tipAsset = files['rods/' + (strike ? angler : rod) + '.png'];
      const [ax, ay] = tipAsset.anchors[strike ? 'feet' : 'butt'];
      const [bx, by] = strike ? anglerFeet : rodButt[i];
      const [tx, ty] = tipAsset.tips[strike ? anglerFrame : index];
      const tip = [bx + tx - ax, by + ty - ay];
      const bait = [tip[0] + (strike ? 4 : take ? 7 : 0), baitY + (strike ? -40 : take ? 8 : 0)];
      const middle = [tip[0] + (index % 2 ? 1 : -1), (tip[1] + bait[1]) / 2];
      line(nibble && !reduced && !strike ? [tip, middle, bait] : [tip, bait], lineStyle.colour, lineStyle.width);
      return { x, i, event, phase, take, nibble, strike, rod, index, tip, bait, age };
    });
    for (const { i, strike, rod, index } of lanes) {
      rodAnchor('rod-holder', 0, rodButt[i], 'butt');
      if (!strike) rodAnchor(rod, index, rodButt[i], 'butt');
    }
    rodAnchor(angler, anglerFrame, anglerFeet, 'feet');
    for (const { i, event, phase, bait } of lanes) {
      if (!event) continue;
      const [baitX, hookDepth] = bait;
      let x = baitX, y = hookDepth;
      if (phase === 'approach') {
        const progress = (s.time - event.at) / (event.arrival - event.at);
        x += event.drift * (1 - progress);
        y += (500 - y) * (1 - progress);
        if (!reduced) x += 6 * Math.sin(progress * Math.PI * 3) * Math.sin(progress * Math.PI);
      } else if (phase === 'rest' && !reduced) {
        y += 3 + 3 * Math.sin((s.time - event.arrival) / 240);
      }
      const shadow = i < 3 && event.drift > 0 ? 'fish-shadow-left' : 'fish-shadow-right';
      rodAnchor(shadow, frame('rods/' + shadow + '.png', s.time - event.at, reduced), [x, y], 'mouth');
    }
    for (const { x, i, take, nibble, strike, index, tip, bait, age } of lanes) {
      rodAnchor('bait', 0, bait, 'line');
      if (take && !strike) {
        const [tx, ty] = tip;
        const waterX = tx + (bait[0] - tx) * (waterY - ty) / (bait[1] - ty);
        rodAnchor('fx-take-splash', frame('rods/fx-take-splash.png', age, reduced), [waterX, waterY], 'water');
        rodAnchor('fx-alert', frame('rods/fx-alert.png', age, reduced), [tx, alertY], 'centre');
        if (large) line([[tx - 6, alertY + 10], [tx, alertY + 16], [tx + 6, alertY + 10]], '#f7d697', 2);
      } else if (nibble && !strike) {
        rodAnchor('fx-nibble', index, tip, 'tip');
      }
      const landingAge = s.time - s.landed?.at;
      if (s.landed?.rod === i && landingAge < 750) {
        if (landingAge < 480) rodAnchor('fx-catch-splash',
          frame('rods/fx-catch-splash.png', landingAge, reduced), [bait[0], waterY], 'water');
        const catchName = 'rods/catch-' + s.landed.species + '.png';
        const [w, h] = files[catchName].frame;
        const left = Math.max(0, Math.min(272 - w, x - w / 2));
        const bottom = waterY - (reduced ? 10 : Math.min(28, landingAge * .09));
        sprite(catchName, frame(catchName, landingAge, reduced), [left, bottom - h]);
      }
      const escapeAge = s.time - s.escaped?.at;
      if (s.escaped?.rod === i && escapeAge < 600) {
        const origin = s.escaped.taken ? [rodButt[i][0] + 40, baitY + 8] : bait;
        rodAnchor('fx-got-away', frame('rods/fx-got-away.png', escapeAge, reduced), origin, 'source');
      }
      if (i === s.to) {
        const width = large ? 22 : 16;
        rect(x - width / 2, standY + 4, width, travelling ? 2 : 4, '#f7d697');
      }
    }
  }

  globalThis.FishingScene = { ready, paint(game, s, reduced, large, fishId) {
    if (!s) {
      if (game === 'lure') lureScene({ fishId, time: 0, counters: 0, last: -1000, at: 0, until: 1 }, reduced, large);
      else if (game === 'arcade') arcadeScene(null, reduced, large);
      else rodsScene({ time: 0, from: 0, to: 0, movingUntil: 0, events: [] }, reduced, large);
      return;
    }
    ({ lure: lureScene, arcade: arcadeScene, rods: rodsScene })[game](s, reduced, large);
  }};
})();
