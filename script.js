(() => {
  const svgNS = 'http://www.w3.org/2000/svg';
  const scene = document.getElementById('gardenScene');
  const plantsRoot = document.getElementById('gardenPlants');
  const starsRoot = document.getElementById('stars');
  const waterFX = document.getElementById('waterFX');
  const dayButton = document.getElementById('dayButton');
  const nightButton = document.getElementById('nightButton');
  const waterButton = document.getElementById('waterButton');
  const breezeButton = document.getElementById('breezeButton');
  const sceneStatus = document.getElementById('sceneStatus');
  const captionLeft = document.getElementById('captionLeft');
  const captionRight = document.getElementById('captionRight');
  const noteIcon = document.getElementById('noteIcon');
  const noteKicker = document.getElementById('noteKicker');
  const noteMessage = document.getElementById('noteMessage');
  const noteSide = document.getElementById('noteSide');

  const flowers = [
    {
      id: 'sunflower-luna', label: 'Luna', x: 390, y: 515, headX: -35, angleDay: 10, angleNight: 18,
      stem: 'M0 0C-13-74-98-115-35-218', shadow: 'M0 0C-13-74-98-115-35-218',
      leaves: [
        { d: 'M-10-76C-80-127-111-79-10-76Z', vein: 'M-10-76Q-58-100-91-92' },
        { d: 'M-31-142C-94-173-105-127-31-142Z', vein: 'M-31-142Q-67-158-90-151' }
      ]
    },
    {
      id: 'sunflower-sol', label: 'Sol', x: 610, y: 515, headX: 35, angleDay: 10, angleNight: -18,
      stem: 'M0 0C13-74 98-115 35-218', shadow: 'M0 0C13-74 98-115 35-218',
      leaves: [
        { d: 'M10-76C80-127 111-79 10-76Z', vein: 'M10-76Q58-100 91-92' },
        { d: 'M31-142C94-173 105-127 31-142Z', vein: 'M31-142Q67-158 90-151' }
      ]
    }
  ];

  const dayText = {
    status: 'THE GARDEN IS AWAKE',
    left: 'Every little thing is growing.',
    right: 'Take a moment to stay.',
    kicker: 'A NOTE FROM THE GARDEN',
    message: 'The sunflowers are stretching toward the sunlight. Tap either bloom to say hello.',
    icon: '🌻', side: 'GROWING WITH LOVE'
  };
  const nightText = {
    status: 'THE GARDEN IS GLOWING',
    left: 'Two blooms, one little universe.',
    right: 'Even the dark can be golden.',
    kicker: 'A LITTLE NIGHT-TIME MAGIC',
    message: 'The sun has gone to sleep, so the sunflowers have turned toward each other. Their light is enough.',
    icon: '♡', side: 'GLOWING FOR RIYA'
  };

  function svgElement(tag, attributes = {}) {
    const element = document.createElementNS(svgNS, tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  }

  function petalMarkup(count, offset, sizeClass = '') {
    let markup = `<g class="flower-petals ${sizeClass}">`;
    for (let i = 0; i < count; i += 1) {
      const angle = (360 / count) * i + offset;
      markup += `<path d="M0-27C-12-47-14-75 0-91C14-75 12-47 0-27Z" transform="rotate(${angle})"/>`;
    }
    markup += '</g>';
    return markup;
  }

  function seedMarkup() {
    let markup = '<g class="seed-dots">';
    const rings = [13, 24, 34];
    rings.forEach((radius, ringIndex) => {
      const count = [13, 21, 27][ringIndex];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + ringIndex * .31;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const r = ringIndex === 0 ? 2.4 : (ringIndex === 1 ? 2.2 : 1.9);
        markup += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
      }
    });
    markup += '</g>';
    return markup;
  }

  function createFlower(flower) {
    const plant = svgElement('g', {
      class: 'plant',
      id: flower.id,
      tabindex: '0',
      role: 'button',
      'aria-label': `Say hello to ${flower.label}, the ${flower.label === 'Luna' ? 'left' : 'right'} sunflower`,
      'data-flower': flower.label,
      transform: `translate(${flower.x} ${flower.y}) rotate(${flower.angleDay})`
    });

    const stemShadow = svgElement('path', { class: 'stem-shadow', d: flower.shadow });
    const stem = svgElement('path', { class: 'stem-main', d: flower.stem });
    const stemHighlight = svgElement('path', { class: 'stem-highlight', d: flower.stem });
    plant.append(stemShadow, stem, stemHighlight);

    flower.leaves.forEach((leaf) => {
      const leafGroup = svgElement('g', { class: 'leaf-group' });
      leafGroup.append(
        svgElement('path', { class: 'leaf', d: leaf.d }),
        svgElement('path', { class: 'leaf-vein', d: leaf.vein })
      );
      plant.append(leafGroup);
    });

    const headPosition = svgElement('g', {
      class: 'flower-head-position',
      transform: `translate(${flower.headX} -218)`
    });
    const bloom = svgElement('g', { class: 'flower-bloom' });
    const outerPetals = svgElement('g');
    outerPetals.innerHTML = petalMarkup(20, 0, 'outer');
    const innerPetals = svgElement('g');
    innerPetals.innerHTML = petalMarkup(18, 10, 'inner');
    const center = svgElement('circle', { class: 'flower-center', r: 42 });
    const seeds = svgElement('g');
    seeds.innerHTML = seedMarkup();
    const innerRim = svgElement('circle', { cx: '0', cy: '0', r: '37', fill: 'none', stroke: '#d9a34c', 'stroke-width': '1.1', opacity: '.42' });
    const ring = svgElement('circle', { class: 'focus-ring', cx: '0', cy: '0', r: '101' });
    bloom.append(outerPetals, innerPetals, center, innerRim, seeds, ring);
    headPosition.append(bloom);
    plant.append(headPosition);

    const activate = () => selectFlower(flower.label);
    plant.addEventListener('click', activate);
    plant.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
    plantsRoot.append(plant);
    return plant;
  }

  const plantElements = new Map();
  flowers.forEach((flower) => plantElements.set(flower.label, createFlower(flower)));

  function buildStars() {
    const points = [
      [177, 103, 2.4], [230, 255, 1.8], [308, 103, 1.5], [380, 178, 2.1],
      [455, 105, 1.3], [535, 164, 1.8], [603, 93, 2.2], [704, 190, 1.5],
      [760, 260, 2.1], [826, 222, 1.4], [167, 340, 1.5], [245, 390, 2],
      [298, 300, 1.3], [704, 390, 1.6], [823, 411, 2.1], [740, 465, 1.2],
      [550, 455, 1.6], [450, 420, 1.2], [350, 465, 1.5], [205, 455, 1.2],
      [640, 310, 1.2], [790, 105, 1.4], [555, 245, 1.2], [400, 70, 1.2]
    ];
    points.forEach(([cx, cy, radius], index) => {
      starsRoot.append(svgElement('circle', {
        cx, cy, r: radius, opacity: index % 4 === 0 ? '.95' : '.62',
        style: `animation-delay:${(index % 7) * -.47}s`
      }));
    });
  }
  buildStars();

  let mode = 'day';
  let breeze = false;
  let selectedFlower = '';
  let waterTimer;

  function updateSceneText(copy) {
    sceneStatus.textContent = copy.status;
    captionLeft.textContent = copy.left;
    captionRight.textContent = copy.right;
    noteKicker.textContent = copy.kicker;
    noteMessage.textContent = copy.message;
    noteIcon.textContent = copy.icon;
    noteSide.innerHTML = `${copy.side} <span>✦</span>`;
  }

  function setMode(nextMode) {
    mode = nextMode;
    const isNight = mode === 'night';
    scene.classList.toggle('is-night', isNight);
    document.body.dataset.mode = mode;
    dayButton.classList.toggle('active', !isNight);
    nightButton.classList.toggle('active', isNight);
    dayButton.setAttribute('aria-pressed', String(!isNight));
    nightButton.setAttribute('aria-pressed', String(isNight));
    flowers.forEach((flower) => {
      const angle = isNight ? flower.angleNight : flower.angleDay;
      const plant = plantElements.get(flower.label);
      plant.setAttribute('transform', `translate(${flower.x} ${flower.y}) rotate(${angle})`);
    });
    updateSceneText(isNight ? nightText : dayText);
    if (selectedFlower) showFlowerNote(selectedFlower);
  }

  function showFlowerNote(label) {
    const isLuna = label === 'Luna';
    noteKicker.textContent = `${label.toUpperCase()} SAYS HELLO`;
    noteMessage.textContent = mode === 'night'
      ? `${label} is keeping the other bloom company tonight. Together, they make their own little light.`
      : `${label} is following the sunshine. A little warmth goes a long way.`;
    noteIcon.textContent = isLuna ? '🌻' : '🌼';
    noteSide.innerHTML = 'TAP TO VISIT <span>✦</span>';
  }

  function selectFlower(label) {
    selectedFlower = label;
    plantElements.forEach((plant, key) => plant.classList.toggle('selected', key === label));
    showFlowerNote(label);
  }

  function clearWaterEffects() {
    waterFX.replaceChildren();
    scene.classList.remove('watered');
  }

  function waterGarden() {
    clearTimeout(waterTimer);
    clearWaterEffects();
    scene.classList.add('watered');
    const dropStarts = [
      [315, 115, 0], [390, 81, 120], [468, 98, 220], [540, 85, 50],
      [615, 125, 170], [685, 100, 280], [750, 145, 80], [250, 170, 320]
    ];
    dropStarts.forEach(([x, y, delay]) => {
      const drop = svgElement('path', {
        class: 'rain-drop', d: `M${x} ${y}l-3 10`, style: `animation-delay:${delay}ms`
      });
      waterFX.append(drop);
    });
    [375, 500, 625].forEach((x, index) => {
      const ripple = svgElement('ellipse', {
        class: 'water-ripple', cx: x, cy: 500, rx: 17, ry: 4,
        style: `animation-delay:${index * 130 + 180}ms`
      });
      waterFX.append(ripple);
    });
    noteKicker.textContent = 'A LITTLE DRINK OF WATER';
    noteMessage.textContent = 'A soft shower for the garden. The flowers are looking a little brighter already.';
    noteIcon.textContent = '💧';
    noteSide.innerHTML = 'FRESHLY WATERED <span>✦</span>';
    waterButton.disabled = true;
    waterButton.innerHTML = '<span aria-hidden="true">✓</span> All refreshed';
    waterTimer = window.setTimeout(() => {
      clearWaterEffects();
      waterButton.disabled = false;
      waterButton.innerHTML = '<span aria-hidden="true">♡</span> Water the garden';
      if (selectedFlower) showFlowerNote(selectedFlower);
      else updateSceneText(mode === 'night' ? nightText : dayText);
    }, 2200);
  }

  function toggleBreeze() {
    breeze = !breeze;
    scene.classList.toggle('breezy', breeze);
    breezeButton.setAttribute('aria-pressed', String(breeze));
    breezeButton.innerHTML = `<span aria-hidden="true">〰</span><span>Breeze ${breeze ? 'on' : 'off'}</span>`;
    if (breeze) {
      noteKicker.textContent = 'A GENTLE LITTLE BREEZE';
      noteMessage.textContent = 'The leaves are dancing. Stay a while and watch the garden sway.';
      noteIcon.textContent = '🍃';
      noteSide.innerHTML = 'SWAYING SOFTLY <span>✦</span>';
    } else if (selectedFlower) {
      showFlowerNote(selectedFlower);
    } else {
      updateSceneText(mode === 'night' ? nightText : dayText);
    }
  }

  dayButton.addEventListener('click', () => setMode('day'));
  nightButton.addEventListener('click', () => setMode('night'));
  waterButton.addEventListener('click', waterGarden);
  breezeButton.addEventListener('click', toggleBreeze);

  setMode('day');
})();
