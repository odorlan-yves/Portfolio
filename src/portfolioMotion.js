export function mountPortfolioMotion() {
  const controller = new AbortController();
  const observers = [];
  const savedSlots = new Map();
  const backdropColumns = [];

  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, { ...options, signal: controller.signal });
  }

  function observe(handler, target) {
    const observer = new ResizeObserver(handler);
    observer.observe(target);
    observers.push(observer);
  }

  const projectsSection = document.getElementById('projetos');
  const projectStories = [...projectsSection.querySelectorAll('.project-story')];

  function projectRamp(value, start, end) {
    const progress = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return progress * progress * (3 - 2 * progress);
  }

  function updateProjectStories() {
    const viewport = window.innerHeight;
    const bounds = projectsSection.getBoundingClientRect();
    const motion = document.body.dataset.scrollMotion === 'on';
    const light = (1 - projectRamp(bounds.top, 0, viewport * .78)) *
      projectRamp(bounds.bottom, viewport * .08, viewport * .88);
    document.body.style.setProperty('--scene-light', light);
    for (const story of projectStories) {
      const frame = story.getBoundingClientRect();
      const distance = Math.abs(frame.top + frame.height / 2 - viewport * .51);
      const focus = motion ? 1 - projectRamp(distance, viewport * .10, viewport * .60) : 1;
      story.style.setProperty('--story-scale', .88 + focus * .12);
    }
  }

  listen(projectsSection, 'click', event => {
    const button = event.target.closest('.project-story-open');
    if (button) document.getElementById(button.getAttribute('aria-controls')).showModal();
  });
  const backdrop = document.querySelector('.code-backdrop');
  const snippets = [
    'from pathlib import Path\nimport cv2\n\nframes = Path("frames")\nfor path in frames.glob("*.png"):\n    image = cv2.imread(str(path))\n    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)\n    height, width = gray.shape',
    'const sections = document.querySelectorAll("section");\n\nfor (const section of sections) {\n  const bounds = section.getBoundingClientRect();\n  const visible = bounds.top < window.innerHeight;\n  section.dataset.visible = String(visible);\n}\n\nrequestAnimationFrame(render);',
    '.interface {\n  display: grid;\n  gap: 1rem;\n  color: var(--ink);\n  background: var(--surface);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .interface { transition: none; }\n}'
  ];
  for (const snippet of snippets) {
    const column = document.createElement('pre');
    column.textContent = Array(10).fill(snippet).join('\n\n');
    backdrop.append(column);
    backdropColumns.push(column);
  }
  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('.dust');
  const context = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  let paused = false;
  let animationFrame;

  const points = Array.from({length: 125}, () => ({
    x: Math.random(), y: Math.random(), size: .5 + Math.random() * 1.3,
    phase: Math.random() * Math.PI * 2
  }));

  const scene = hero.closest('.hero-scene');
  const openingStage = hero.closest('.opening-stage');
  const sections = [...document.querySelectorAll('.section')];
  const composition = hero.querySelector('.portrait-composition');
  const portrait = composition.querySelector('.portrait-stage');
  const badges = [...composition.querySelectorAll('.orbit-badge')];
  const travelLayer = document.querySelector('.travel-icons');
  const aboutPhoto = document.querySelector('.about-photo');
  const skillSlots = [...document.querySelectorAll('#sobre .skills .tech-icon')]
    .filter(slot => !slot.matches('.tech-ux, .tech-ui'));
  for (const slot of skillSlots) {
    slot.dataset.flightSlot = '';
    savedSlots.set(slot, [...slot.childNodes]);
    slot.replaceChildren();
  }
  const badgePositions = badges.map(() => ({x: 0, y: 0, exchange: 0}));
  const travelingIcons = badges.map(badge => {
    const tile = document.createElement('span');
    tile.className = 'travel-icon';
    const emblem = badge.querySelector('.orbit-emblem');
    if (emblem) {
      tile.dataset.emblem = '';
      tile.classList.add(...[...emblem.classList].filter(name => name !== 'orbit-emblem'));
    }
    const art = badge.querySelector('svg').cloneNode(true);
    for (const definition of art.querySelectorAll('[id]')) {
      const oldId = definition.id;
      definition.id = 'travel-' + oldId;
      for (const shape of art.querySelectorAll('[fill="url(#' + oldId + ')"]')) {
        shape.setAttribute('fill', 'url(#' + definition.id + ')');
      }
    }
    tile.append(art);
    travelLayer.append(tile);
    return tile;
  });

  const scatteredIcons = [
    [.13,.27,1.3,-22,-20], [.88,.69,1.6,-14,15], [.48,.23,.65,-16,-15],
    [.72,.45,.72,-7,20], [.06,.63,.95,-12,-21], [.30,.80,.85,-30,17],
    [.96,.32,1.2,-5,24], [.25,.43,1.1,-19,-12], [.74,.86,.70,-23,15],
    [.60,.59,.78,-10,20]
  ];

  const iconScenes = [
    {at: 0, layout: 'scattered'},
    {at: .13, layout: 'floor'},
    {at: .25, layout: 'scattered'},
    {at: .38, layout: 'grid'},
    {at: .49, layout: 'column'},
    {at: .62, layout: 'floor'},
    {at: .73, layout: 'scattered'},
    {at: .84, layout: 'grid'},
    {at: 1, layout: 'column'}
  ];

  function iconPose(layout, index) {
    const column = index % 4;
    const row = Math.floor(index / 4);
    if (layout === 'floor') return [.12 + column * .245 + row * .035, .51 + row * .18, .67 + row * .33, -57, -18 + column * 11];
    if (layout === 'grid') return [.50 + column * .116 - row * .025, .32 + row * .168 + column * .021, 1.22, -9, -14];
    if (layout === 'column') return [.48 + Math.sin(index * 2.1) * .20, .08 + index * .10, .68 + (index % 3) * .28, -23 + index * 3, index % 2 ? 23 : -19];
    return scatteredIcons[index];
  }

  function animateTravelingIcons(time) {
    if (scrollProgress < .77) {
      travelLayer.hidden = true;
      return;
    }
    travelLayer.hidden = false;
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const launch = window.scrollY + scene.getBoundingClientRect().top + (scene.offsetHeight - openingStage.offsetHeight) * .77;
    const distance = Math.max(1, document.documentElement.scrollHeight - height - launch);
    const progress = clamp((window.scrollY - launch) / distance);
    const next = iconScenes.findIndex((scene, index) => index > 0 && scene.at >= progress);
    const from = iconScenes[next - 1];
    const to = iconScenes[next];
    const narrow = width < 681;
    const origin = scrollProgress < 1 ? composition.getBoundingClientRect() : null;
    const landingZone = skillSlots[0].closest('.skills').getBoundingClientRect();
    travelLayer.toggleAttribute('data-landing', landingZone.top < height);

    const photo = aboutPhoto.getBoundingClientRect();
    if (photo.bottom > 0 && photo.top < height) {
      const { left, top, right, bottom } = photo;
      const radius = parseFloat(getComputedStyle(aboutPhoto).borderTopLeftRadius);
      // Cut the photo out of the icon layer, including during the photo's reveal.
      const viewportPath = `M0 0H${width}V${height}H0Z`;
      const photoPath = `M${left + radius} ${top}H${right - radius}
        Q${right} ${top} ${right} ${top + radius}V${bottom - radius}
        Q${right} ${bottom} ${right - radius} ${bottom}H${left + radius}
        Q${left} ${bottom} ${left} ${bottom - radius}V${top + radius}
        Q${left} ${top} ${left + radius} ${top}Z`;
      travelLayer.style.clipPath = `path(evenodd, "${viewportPath} ${photoPath.replace(/\s+/g, ' ')}")`;
    } else {
      travelLayer.style.removeProperty('clip-path');
    }

    for (const [index, tile] of travelingIcons.entries()) {
      const badge = badgePositions[index];
      const slot = skillSlots[index];
      const target = slot && landingZone.top < height ? slot.getBoundingClientRect() : null;
      const delayDistance = (index % 4) * 18;
      const landing = target ? 1 - projectRamp(target.top, height * .58 - delayDistance, height * .96 - delayDistance) : 0;
      const keepsTraveling = tile.matches('.orbit-claude, .orbit-codex');
      const exit = slot || keepsTraveling ? 0 : 1 - projectRamp(landingZone.top, height * .65, height * .98);
      if (landing === 1) {
        if (tile.parentElement !== slot) slot.append(tile);
        continue;
      }
      if (tile.parentElement !== travelLayer) travelLayer.append(tile);
      const start = iconPose(from.layout, index);
      const end = iconPose(to.layout, index);
      const delay = ((index * 7 + next * 3) % travelingIcons.length) * .026;
      const interval = to.at - from.at;
      const blend = projectRamp(progress, from.at + interval * delay, from.at + interval * (.70 + delay));
      const [x, y, scale, pitch, yaw] = start.map((value, component) => value + (end[component] - value) * blend);
      const drift = time / (2150 + index * 120) + index * 2.4;
      const lift = Math.sin(blend * Math.PI);
      const flightX = clamp(x) * width + Math.cos(drift) * 13 + lift * (index % 2 ? 30 : -30);
      const flightY = clamp(y) * height + Math.sin(drift) * 11 - lift * (24 + index * 3);
      const mix = origin ? badge.exchange : 1;
      const centerX = origin ? (origin.left + badge.x) * (1 - mix) + flightX * mix : flightX;
      const centerY = origin ? (origin.top + badge.y) * (1 - mix) + flightY * mix : flightY;
      const targetX = target ? target.left + target.width / 2 : centerX;
      const targetY = target ? target.top + target.height / 2 : centerY;
      const targetScale = target ? target.width / tile.offsetWidth : 1;
      const flying = 1 - landing;
      tile.style.setProperty('--icon-x', (centerX * flying + targetX * landing) + 'px');
      tile.style.setProperty('--icon-y', (centerY * flying + targetY * landing) + 'px');
      tile.style.setProperty('--icon-yaw', ((yaw + Math.cos(drift) * 23) * flying) + 'deg');
      tile.style.setProperty('--icon-pitch', ((pitch + Math.sin(drift) * 14) * flying) + 'deg');
      tile.style.setProperty('--icon-roll', ((yaw * .6 + Math.sin(drift) * 9) * flying) + 'deg');
      tile.style.setProperty('--icon-scale', scale * (narrow ? .76 : 1.12) * flying + targetScale * landing);
      tile.style.setProperty('--icon-opacity', (badge.exchange * (narrow ? .66 : .82) * flying + landing) * (1 - exit));
      tile.style.zIndex = String(10 + Math.round(scale * 10));
    }
  }
  const tiles = [...composition.querySelectorAll('.name-tile')];
  const sectionItems = sections.flatMap(section => [...section.querySelectorAll('[data-reveal]')]);
  const revealProgress = new WeakMap();
  const band = document.querySelector('.scroll-band');
  const statement = document.querySelector('.scroll-statement');
  const statementWords = statement.textContent.trim().split(/\s+/);
  const savedStatement = [...statement.childNodes];
  statement.replaceChildren();
  for (const [index, word] of statementWords.entries()) {
    if (index) statement.append(' ');
    const span = document.createElement('span');
    span.textContent = word;
    span.style.setProperty('--word', index);
    statement.append(span);
  }
  const expertiseTrack = document.querySelector('.expertise-track');
  const expertiseStage = expertiseTrack.querySelector('.expertise-stage');
  const expertiseScenes = [...expertiseStage.querySelectorAll('.expertise-scene')];

  let badgeTargets = [];
  let orbitWidth = 0;
  let orbitHeight = 0;


  function measureOrbit() {
    orbitWidth = composition.clientWidth;
    orbitHeight = portrait.clientHeight;
    badgeTargets = tiles.map(tile => {
      // The positioned name heading is the tiles' offset parent.
      const heading = tile.offsetParent;
      return {
        x: heading.offsetLeft + tile.offsetLeft + tile.offsetWidth / 2,
        y: heading.offsetTop + tile.offsetTop + tile.offsetHeight / 2
      };
    });
  }

  let scrollFrame;
  let scrollProgress = 0;
  const clamp = value => Math.max(0, Math.min(1, value));

  function updateExpertise() {
    const bounds = expertiseTrack.getBoundingClientRect();
    const travel = Math.max(1, bounds.height - expertiseStage.offsetHeight);
    const position = clamp(-bounds.top / travel) * (expertiseScenes.length - 1);
    const width = expertiseStage.clientWidth;
    const height = expertiseStage.clientHeight;
    for (const [index, card] of expertiseScenes.entries()) {
      const offset = index - position;
      const distance = Math.abs(offset);
      const angle = offset * 1.12;
      const depth = 1 - Math.cos(angle);
      card.style.setProperty('--area-x', (Math.sin(angle) * width * .23) + 'px');
      card.style.setProperty('--area-y', (offset * height * .34) + 'px');
      card.style.setProperty('--area-z', (-depth * Math.min(270, width * .32)) + 'px');
      card.style.setProperty('--area-turn', (-angle * .86) + 'rad');
      card.style.setProperty('--area-light', 1 - Math.min(.64, distance * .56));
      card.style.setProperty('--area-opacity', clamp((1.72 - distance) * 1.45));
      card.style.setProperty('--area-layer', 20 - Math.round(distance * 9));
    }
  }

  function updateScroll() {
    const openingDistance = Math.max(1, scene.offsetHeight - openingStage.offsetHeight);
    const travel = Math.max(0, -scene.getBoundingClientRect().top);
    scrollProgress = paused ? 0 : clamp(travel / openingDistance);
    updatePortraitCamera();
    updateProjectStories();
    const remainingScroll = document.documentElement.scrollHeight - window.scrollY - innerHeight;
    const pageEnd = clamp(1 - remainingScroll / (innerHeight * .16));
    for (const item of sectionItems) {
      const previous = revealProgress.get(item) ?? 1;
      const lift = item.matches('h2') ? 60 : 44;
      const resting = paused || item.matches(':focus-within') || item.closest('.section').matches(':target');
      const top = item.getBoundingClientRect().top - (resting ? 0 : (1 - previous) * lift);
      const staggered = item.matches('.grid details, .profile-info > div');
      const cardDelay = staggered ? Array.from(item.parentElement.children).indexOf(item) * .06 : 0;
      const progress = Math.max(pageEnd, clamp((innerHeight * (.95 - cardDelay) - top) / (innerHeight * .36)));
      const reveal = progress * progress * (3 - 2 * progress);
      revealProgress.set(item, reveal);
      item.style.setProperty('--reveal', reveal);
    }

    if (!paused) {
      updateExpertise();
      const bandTop = band.getBoundingClientRect().top;
      band.style.setProperty('--band', clamp((innerHeight - bandTop) / (innerHeight + band.offsetHeight)));
      const bounds = statement.getBoundingClientRect();
      const reading = clamp((innerHeight * .88 - bounds.top) / Math.max(innerHeight * .5, bounds.height * .72));
      statement.style.setProperty('--reading', reading * statement.children.length);
    }
  }

  function updatePortraitCamera() {
    const fade = projectRamp(scrollProgress, .87, 1);
    const zoom = projectRamp(scrollProgress, .72, 1);
    const homeScale = Number(getComputedStyle(portrait).getPropertyValue('--portrait-home-scale'));
    openingStage.style.setProperty('--opening-opacity', 1 - fade);
    openingStage.style.setProperty('--portrait-labels', 1 - fade);
    openingStage.style.setProperty('--portrait-visibility', fade === 1 ? 'hidden' : 'visible');
    portrait.style.setProperty('--portrait-zoom', homeScale * (1 + .13 * zoom));
  }
  function animatePortrait(time) {
    if (!orbitWidth || !badgeTargets.length) return;
    const progress = scrollProgress;
    hero.style.setProperty('--formation-opacity', paused ? 1 : projectRamp(progress, .62, .73));
    const radiusX = Math.min(orbitWidth * .40, orbitHeight * .69);
    const radiusY = orbitHeight * .45;
    const phase = (paused ? 0 : time / 4200) + Math.min(progress / .57, 1) * Math.PI * 2;
    for (const [index, tile] of tiles.entries()) {
      const delay = index * .008;
      const exchange = projectRamp(progress, .57 + delay, .66 + delay);
      tile.style.opacity = paused ? 1 : exchange;
      tile.style.setProperty('--rise', ((paused ? 0 : 1 - exchange) * 10) + 'px');
    }
    for (const [index, badge] of badges.entries()) {
      const angle = index * Math.PI * 2 / badges.length + phase - Math.PI / 2;
      const depth = Math.sin(angle);
      const x = orbitWidth / 2 + Math.cos(angle) * radiusX;
      const y = orbitHeight * .56 + depth * radiusY;
      const target = badgeTargets[index];
      const fall = clamp((progress - .29 - index * .008) / .23);
      const ease = fall * fall * (3 - 2 * fall);
      const letter = projectRamp(progress, .57 + index * .008, .66 + index * .008);
      const exchange = projectRamp(progress, .77 + index * .008, .89 + index * .008);
      const position = badgePositions[index];
      position.x = x + (target.x - x) * ease;
      position.y = y + (target.y - y) * ease;
      position.exchange = exchange;
      badge.style.translate = position.x + 'px ' + position.y + 'px';
      badge.style.zIndex = depth < 0 && ease < .5 ? -2 : 0;
      badge.style.opacity = (1 - letter) * (.88 + depth * .12);
      badge.style.setProperty('--turn', (Math.sin(angle) * 12 * (1 - ease)) + 'deg');
      badge.style.setProperty('--badge-scale', .91 + depth * .17 - ease * .22);
    }
  }

  function scheduleScroll() {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(updateScroll);
  }

  listen(window, 'scroll', scheduleScroll, {passive: true});
  listen(window, 'resize', scheduleScroll);

  function draw(time = 0) {
    if (!context) return;
    const {width, height} = canvas;
    context.clearRect(0, 0, width, height);
    for (const point of points) {
      const wave = Math.sin(time / 2200 + point.phase);
      context.fillStyle = 'rgba(232,132,185,' + (.13 + .09 * wave) + ')';
      context.beginPath();
      context.arc(point.x * width + wave * 12, point.y * height + wave * 8 - scrollProgress * 24, point.size, 0, Math.PI * 2);
      context.fill();
    }
  }

  const ink = [];
  const inkHues = [268, 280, 292];
  let lastPointer;
  let lastFrame;

  function releaseInk(x, y, dx, dy, amount) {
    for (let index = 0; index < amount; index++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1 + Math.random() * 5;
      const drift = .22 + Math.random() * .38;
      ink.push({
        x: x + Math.cos(angle) * radius,
        y: y + Math.sin(angle) * radius,
        vx: dx * .12 - Math.sin(angle) * drift,
        vy: dy * .12 + Math.cos(angle) * drift,
        curl: (Math.random() - .5) * .13,
        life: 1,
        hue: inkHues[index % inkHues.length],
        width: .75 + Math.random() * 2
      });
    }
    if (ink.length > 100) ink.splice(0, ink.length - 100);
  }

  function stirInk(event) {
    if (paused || event.pointerType === 'touch') return;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const previous = lastPointer;
    lastPointer = {x, y};
    if (!previous) {
      releaseInk(x, y, 0, 0, 2);
      return;
    }
    const dx = x - previous.x;
    const dy = y - previous.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 2) return;
    const steps = Math.min(5, Math.ceil(distance / 14));
    const speed = Math.min(distance, 28);
    for (let step = 1; step <= steps; step++) {
      const fraction = step / steps;
      releaseInk(previous.x + dx * fraction, previous.y + dy * fraction,
        dx / distance * speed, dy / distance * speed, 2);
    }
  }

  const mouseScene = {x:0, y:0, light:0, targetX:0, targetY:0, inside:false};

  function pointMouseScene(event) {
    if (paused || event.pointerType !== 'mouse') return;
    mouseScene.targetX = event.clientX / Math.max(1, innerWidth) - .5;
    mouseScene.targetY = event.clientY / Math.max(1, innerHeight) - .5;
    mouseScene.inside = true;
  }

  function clearMouseScene() {
    mouseScene.targetX = 0;
    mouseScene.targetY = 0;
    mouseScene.inside = false;
  }

  function animateMouseScene(step) {
    const ease = 1 - .86 ** step;
    const lightTarget = Number(mouseScene.inside);
    if (Math.abs(mouseScene.targetX - mouseScene.x) < .0001 &&
        Math.abs(mouseScene.targetY - mouseScene.y) < .0001 &&
        Math.abs(lightTarget - mouseScene.light) < .001) return;
    mouseScene.x += (mouseScene.targetX - mouseScene.x) * ease;
    mouseScene.y += (mouseScene.targetY - mouseScene.y) * ease;
    mouseScene.light += (lightTarget - mouseScene.light) * ease;
    const style = document.body.style;
    style.setProperty('--mouse-x', (50 + mouseScene.x * 100) + '%');
    style.setProperty('--mouse-y', (50 + mouseScene.y * 100) + '%');
    style.setProperty('--mouse-shift-x', (mouseScene.x * 32) + 'px');
    style.setProperty('--mouse-shift-y', (mouseScene.y * 24) + 'px');
    style.setProperty('--mouse-light', mouseScene.light);
  }

  function animate(time) {
    draw(time);
    animatePortrait(time);
    animateTravelingIcons(time);
    const step = lastFrame === undefined ? 1 : Math.min(2, (time - lastFrame) / 16.67);
    lastFrame = time;
    animateMouseScene(step);
    const tilt = 1 - clamp(scrollProgress * 2);
    portrait.style.setProperty('--portrait-tilt-x', (-mouseScene.y * 14 * tilt) + 'deg');
    portrait.style.setProperty('--portrait-tilt-y', ((3 + mouseScene.x * 18) * tilt) + 'deg');
    if (context) {
      context.save();
      context.globalCompositeOperation = 'screen';
      for (let index = ink.length - 1; index >= 0; index--) {
        const drop = ink[index];
        drop.life -= .035 * step;
        if (drop.life <= 0) {
          ink.splice(index, 1);
          continue;
        }
        const x = drop.x;
        const y = drop.y;
        const angle = drop.curl * step;
        const vx = drop.vx * Math.cos(angle) - drop.vy * Math.sin(angle);
        drop.vy = (drop.vx * Math.sin(angle) + drop.vy * Math.cos(angle)) * .985 ** step;
        drop.vx = vx * .985 ** step;
        drop.x += drop.vx * step;
        drop.y += drop.vy * step;
        const alpha = drop.life ** 2;
        context.beginPath();
        context.moveTo(x - drop.vx * 1.3, y - drop.vy * 1.3);
        context.lineTo(drop.x, drop.y);
        context.lineCap = 'round';
        context.lineWidth = drop.width * (1.7 - drop.life);
        context.strokeStyle = 'hsla(' + drop.hue + ',58%,62%,' + (.065 * alpha) + ')';
        context.stroke();
        context.lineWidth = Math.max(.55, drop.width * .15);
        context.strokeStyle = 'hsla(' + drop.hue + ',68%,78%,' + (.14 * alpha) + ')';
        context.stroke();
      }
      context.restore();
    }
    animationFrame = requestAnimationFrame(animate);
  }

  function setMotion(value) {
    paused = value; document.body.dataset.scrollMotion = value ? "off" : "on"; updateScroll();

    cancelAnimationFrame(animationFrame);
    lastFrame = undefined;
    lastPointer = undefined;
    ink.length = 0;
    clearMouseScene();
    animateMouseScene(Infinity);

    measureOrbit();
    if (value) {
      skillSlots.forEach((slot, index) => slot.append(travelingIcons[index]));
      animatePortrait(0);
      draw();
      return;
    }
    animationFrame = requestAnimationFrame(animate);

  }

  observe(() => {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    draw();
  }, canvas);
  observe(() => {
    measureOrbit();
    if (paused) animatePortrait(0);
  }, composition);

  listen(document, 'pointermove', pointMouseScene, {passive:true});
  listen(document.documentElement, 'pointerleave', clearMouseScene);
  listen(window, 'blur', clearMouseScene);

  listen(document, 'pointermove', stirInk);
  listen(document.documentElement, 'pointerleave', () => { lastPointer = undefined; });
  listen(document, 'pointerdown', event => {
    if (paused || event.button !== 0 || event.target.closest('a, button, summary')) return;
    const bounds = canvas.getBoundingClientRect();
    releaseInk(event.clientX - bounds.left, event.clientY - bounds.top, 0, 0, 9);
  });

  listen(motion, 'change', event => setMotion(event.matches));
  setMotion(motion.matches);

  return () => {
    controller.abort();
    observers.forEach(observer => observer.disconnect());
    cancelAnimationFrame(scrollFrame);
    cancelAnimationFrame(animationFrame);
    travelingIcons.forEach(icon => icon.remove());
    travelLayer.style.removeProperty('clip-path');
    for (const [slot, nodes] of savedSlots) slot.replaceChildren(...nodes);
    statement.replaceChildren(...savedStatement);
    backdropColumns.forEach(column => column.remove());
  };
}
