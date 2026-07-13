(() => {
  'use strict';

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  const ui = {
    start: document.getElementById('start-screen'),
    mutation: document.getElementById('mutation-screen'),
    mutationOptions: document.getElementById('mutation-options'),
    mutationConfetti: document.getElementById('mutation-confetti'),
    treasureSparkles: document.getElementById('treasure-sparkles'),
    pause: document.getElementById('pause-screen'),
    settings: document.getElementById('settings-screen'),
    dimmer: document.getElementById('modal-dimmer'),
    end: document.getElementById('end-screen'),
    endKicker: document.getElementById('end-kicker'),
    endTitle: document.getElementById('end-title'),
    endSummary: document.getElementById('end-summary'),
    name: document.getElementById('player-name'),
    difficulty: document.getElementById('difficulty'),
    biomeSelect: document.getElementById('biome-select'),
    biomeDescription: document.getElementById('biome-description'),
    modifierSelect: document.getElementById('modifier-select'),
    modifierDescription: document.getElementById('modifier-description'),
    contractSelect: document.getElementById('contract-select'),
    contractDescription: document.getElementById('contract-description'),
    runRewardPreview: document.getElementById('run-reward-preview'),
    profilePearls: document.getElementById('profile-pearls'),
    profileBestScore: document.getElementById('profile-best-score'),
    profileWins: document.getElementById('profile-wins'),
    startButton: document.getElementById('start-button'),
    startSettingsButton: document.getElementById('start-settings-button'),
    restartButton: document.getElementById('restart-button'),
    endTitleButton: document.getElementById('end-title-button'),
    endRewards: document.getElementById('end-rewards'),
    resumeButton: document.getElementById('resume-button'),
    pauseSettingsButton: document.getElementById('pause-settings-button'),
    pauseRestartButton: document.getElementById('pause-restart-button'),
    quitButton: document.getElementById('quit-button'),
    settingsCloseButton: document.getElementById('settings-close-button'),
    hudSettingsButton: document.getElementById('hud-settings-button'),
    musicToggle: document.getElementById('music-toggle'),
    musicTrack: document.getElementById('music-track'),
    musicTrackDescription: document.getElementById('music-track-description'),
    customMusicFile: document.getElementById('custom-music-file'),
    sfxToggle: document.getElementById('sfx-toggle'),
    unfocusedToggle: document.getElementById('unfocused-toggle'),
    musicVolume: document.getElementById('music-volume'),
    sfxVolume: document.getElementById('sfx-volume'),
    musicVolumeValue: document.getElementById('music-volume-value'),
    sfxVolumeValue: document.getElementById('sfx-volume-value'),
    uiThemeSelect: document.getElementById('ui-theme-select'),
    backgroundStyleSelect: document.getElementById('background-style-select'),
    nutrientStyleSelect: document.getElementById('nutrient-style-select'),
    hazardStyleSelect: document.getElementById('hazard-style-select'),
    ambientToggle: document.getElementById('ambient-toggle'),
    compactHudToggle: document.getElementById('compact-hud-toggle'),
    unlockGrid: document.getElementById('unlock-grid'),
    unlockPearls: document.getElementById('unlock-pearls'),
    hud: document.getElementById('hud'),
    leaderboard: document.getElementById('leaderboard'),
    mass: document.getElementById('mass-value'),
    rank: document.getElementById('rank-value'),
    mutationCount: document.getElementById('mutation-value'),
    score: document.getElementById('score-value'),
    runTime: document.getElementById('time-value'),
    music: document.getElementById('music-value'),
    leaderboardList: document.getElementById('leaderboard-list'),
    objectivePanel: document.getElementById('objective-panel'),
    objectiveKicker: document.getElementById('objective-kicker'),
    objectiveTitle: document.getElementById('objective-title'),
    objectiveDetail: document.getElementById('objective-detail'),
    objectiveProgress: document.getElementById('objective-progress'),
    comboPanel: document.getElementById('combo-panel'),
    comboValue: document.getElementById('combo-value'),
    comboProgress: document.getElementById('combo-progress'),
    challengePanel: document.getElementById('challenge-panel'),
    challengeTitle: document.getElementById('challenge-title'),
    challengeDetail: document.getElementById('challenge-detail'),
    challengeProgress: document.getElementById('challenge-progress'),
    abilityPanel: document.getElementById('ability-panel'),
    surgeState: document.getElementById('surge-state'),
    surgeProgress: document.getElementById('surge-progress'),
    apexBanner: document.getElementById('apex-banner'),
    apexBannerKicker: document.getElementById('apex-banner-kicker'),
    apexBannerTitle: document.getElementById('apex-banner-title'),
    toast: document.getElementById('toast')
  };

  const TAU = Math.PI * 2;
  const WORLD = { width: 4300, height: 4300 };
  const APEX_MASS = 1500;
  const APEX_TARGETS = 3;
  const HAZARD_CRUSH_MASS = 900;
  const SURGE_COOLDOWN = 6;
  const BOT_NAMES = [
    'Mirefin', 'Glassjaw', 'Umbra', 'Needle', 'Silt', 'Bloom', 'Gnasher', 'Vanta',
    'Drift', 'Brine', 'Wisp', 'Razor', 'Kelp', 'Morrow', 'Spindle', 'Gloom',
    'Lumen', 'Crush', 'Mote', 'Abyss', 'Skitter', 'Ruin', 'Pulse', 'Thorn'
  ];

  const DIFFICULTY = {
    calm: { bots: 38, aggression: 0.68, reaction: 0.42, startMass: [18, 72] },
    normal: { bots: 48, aggression: 0.92, reaction: 0.28, startMass: [18, 110] },
    hostile: { bots: 58, aggression: 1.12, reaction: 0.18, startMass: [22, 155] }
  };

  const BIOMES = {
    trench: {
      label: 'Midnight Trench',
      description: 'Balanced food, hazards, and deep blue visibility.',
      background: ['#0b2840', '#061a2d', '#020711'],
      grid: 'rgba(95, 210, 230, 0.045)',
      bubble: '166, 236, 255',
      foodHue: [160, 310],
      foodMass: 1,
      foodCount: 1,
      hazardCount: 1,
      hazardFill: 'rgba(51, 130, 118, 0.72)',
      hazardStroke: 'rgba(121, 255, 211, 0.55)'
    },
    coral: {
      label: 'Coral Furnace',
      description: 'Dense nutrients, warmer water, and more rupture nodes.',
      background: ['#3b1930', '#1c1329', '#080814'],
      grid: 'rgba(255, 145, 128, 0.05)',
      bubble: '255, 188, 170',
      foodHue: [5, 85],
      foodMass: 1.08,
      foodCount: 1.16,
      hazardCount: 1.22,
      hazardFill: 'rgba(145, 67, 83, 0.76)',
      hazardStroke: 'rgba(255, 153, 126, 0.64)'
    },
    glacial: {
      label: 'Glacial Expanse',
      description: 'Fewer but richer nutrients in a bright frozen basin.',
      background: ['#173e55', '#0a253b', '#020913'],
      grid: 'rgba(174, 229, 255, 0.06)',
      bubble: '206, 244, 255',
      foodHue: [175, 225],
      foodMass: 1.42,
      foodCount: 0.76,
      hazardCount: 0.78,
      hazardFill: 'rgba(80, 129, 158, 0.74)',
      hazardStroke: 'rgba(190, 239, 255, 0.68)'
    }
  };

  const RUN_MODIFIERS = {
    standard: {
      label: 'Balanced Run',
      description: 'The intended baseline rules.',
      scoreMultiplier: 1,
      botCount: 1,
      botAggression: 1,
      speedMultiplier: 1,
      playerStartMass: 1,
      eatRatio: null,
      hazardMultiplier: 1,
      bountyDelay: 1
    },
    predator: {
      label: 'Predator Tide',
      description: 'More hunters and faster bounties. Score reward 1.25×.',
      scoreMultiplier: 1.25,
      botCount: 1.14,
      botAggression: 1.18,
      speedMultiplier: 1.04,
      playerStartMass: 1,
      eatRatio: null,
      hazardMultiplier: 1,
      bountyDelay: 0.7
    },
    current: {
      label: 'Swift Current',
      description: 'Everything moves faster. Score reward 1.15×.',
      scoreMultiplier: 1.15,
      botCount: 1,
      botAggression: 1,
      speedMultiplier: 1.18,
      playerStartMass: 1,
      eatRatio: null,
      hazardMultiplier: 0.9,
      bountyDelay: 0.9
    },
    glass: {
      label: 'Glass Ocean',
      description: 'Near equal organisms can consume each other. Score reward 1.40×.',
      scoreMultiplier: 1.4,
      botCount: 1.06,
      botAggression: 1.12,
      speedMultiplier: 1.05,
      playerStartMass: 0.82,
      eatRatio: 1.07,
      hazardMultiplier: 1.1,
      bountyDelay: 0.8
    }
  };

  const CONTRACTS = {
    none: {
      label: 'No Contract',
      description: 'Play without an additional challenge.',
      reward: 0,
      target: 1,
      progress: () => 0,
      detail: () => 'No additional objective'
    },
    hunter: {
      label: 'Hunter Contract',
      description: 'Consume 8 organisms. Reward 18 pearls.',
      reward: 18,
      target: 8,
      progress: game => game.player ? game.player.kills : 0,
      detail: game => `${Math.min(8, game.player ? game.player.kills : 0)} / 8 organisms`
    },
    chain: {
      label: 'Chain Contract',
      description: 'Reach a 4× hunt chain. Reward 20 pearls.',
      reward: 20,
      target: 4,
      progress: game => game.highestCombo,
      detail: game => `${Math.min(4, game.highestCombo)} / 4 chain`
    },
    rupture: {
      label: 'Rupture Contract',
      description: 'Shatter 6 rupture nodes. Reward 22 pearls.',
      reward: 22,
      target: 6,
      progress: game => game.hazardsShattered,
      detail: game => `${Math.min(6, game.hazardsShattered)} / 6 nodes`
    },
    ascent: {
      label: 'Rapid Ascent',
      description: 'Reach Apex form before 4:00. Reward 30 pearls.',
      reward: 30,
      target: 1,
      progress: game => game.apexPhase && game.time <= 240 ? 1 : 0,
      detail: game => game.apexPhase ? 'Apex form reached' : `${game.formatTime(game.time)} / 4:00`
    }
  };

  const THEME_OPTIONS = {
    abyssal: { label: 'Abyssal Cyan' },
    ember: { label: 'Ember Coral' },
    violet: { label: 'Void Violet' }
  };

  const NUTRIENT_OPTIONS = {
    glow: { label: 'Glow Motes' },
    pearl: { label: 'Pearls' },
    star: { label: 'Starlight' }
  };

  const HAZARD_OPTIONS = {
    spines: { label: 'Spined Nodes' },
    crystal: { label: 'Rupture Crystals' },
    mine: { label: 'Deep Mines' }
  };

  const UNLOCK_CATALOG = [
    { group: 'biomes', id: 'coral', label: 'Coral Furnace', description: 'New biome with dense food and more hazards.', cost: 24 },
    { group: 'biomes', id: 'glacial', label: 'Glacial Expanse', description: 'New biome with rich nutrients and fewer hazards.', cost: 42 },
    { group: 'modifiers', id: 'predator', label: 'Predator Tide', description: 'Higher pressure run with a score bonus.', cost: 26 },
    { group: 'modifiers', id: 'current', label: 'Swift Current', description: 'Faster movement for every organism.', cost: 32 },
    { group: 'modifiers', id: 'glass', label: 'Glass Ocean', description: 'Risky near equal predation rules.', cost: 48 },
    { group: 'themes', id: 'ember', label: 'Ember Coral Theme', description: 'Warm orange interface colors.', cost: 14 },
    { group: 'themes', id: 'violet', label: 'Void Violet Theme', description: 'Purple interface colors.', cost: 18 },
    { group: 'nutrients', id: 'pearl', label: 'Pearl Nutrients', description: 'Ringed pearl food particles.', cost: 12 },
    { group: 'nutrients', id: 'star', label: 'Starlight Nutrients', description: 'Sharp star shaped food particles.', cost: 18 },
    { group: 'hazards', id: 'crystal', label: 'Rupture Crystals', description: 'Angular crystal hazard rendering.', cost: 16 },
    { group: 'hazards', id: 'mine', label: 'Deep Mines', description: 'Mechanical deep sea hazard rendering.', cost: 22 }
  ];

  const DEFAULT_PROFILE = {
    pearls: 20,
    runs: 0,
    wins: 0,
    bestScore: 0,
    bestMass: 0,
    lifetimeKills: 0,
    completedContracts: [],
    unlocks: {
      biomes: ['trench'],
      modifiers: ['standard'],
      themes: ['abyssal'],
      nutrients: ['glow'],
      hazards: ['spines']
    }
  };

  const mutations = [
    {
      id: 'apex-maw',
      tag: 'Major predation',
      icon: 'assets/ui/mutation_jaw.png',
      name: 'Apex Maw',
      text: 'Eat almost equal prey.',
      apply: a => {
        a.eatRatio = 1.02;
        a.eatDepth = Math.max(a.eatDepth, 0.26);
        a.killMassMultiplier *= 1.12;
      }
    },
    {
      id: 'singularity',
      tag: 'Major control',
      icon: 'assets/ui/mutation_magnet.png',
      name: 'Singularity Organ',
      text: 'Pull food and smaller enemies.',
      apply: a => {
        a.magnetRadius = Math.max(a.magnetRadius, 560);
        a.magnetForce = Math.max(a.magnetForce, 560);
        a.preyPullRadius = Math.max(a.preyPullRadius, 430);
        a.preyPullForce = Math.max(a.preyPullForce, 115);
      }
    },
    {
      id: 'razor-split',
      tag: 'Major attack',
      icon: 'assets/ui/mutation_split.png',
      name: 'Razor Split',
      text: 'Split becomes a hunting missile.',
      apply: a => {
        a.splitPower *= 2.05;
        a.splitCooldown = Math.min(a.splitCooldown, 0.30);
        a.splitStrike = true;
      }
    },
    {
      id: 'phoenix-membrane',
      tag: 'Major defense',
      icon: 'assets/ui/mutation_shield.png',
      name: 'Phoenix Membrane',
      text: 'Survive one fatal bite.',
      apply: a => {
        a.deathSave = true;
        a.deathSaveReadyAt = 0;
      }
    },
    {
      id: 'rupture-crown',
      tag: 'Major hazard',
      icon: 'assets/ui/mutation_dense.png',
      name: 'Rupture Crown',
      text: 'Turn hazards into enemy bombs.',
      apply: a => { a.hazardMastery = true; }
    },
    {
      id: 'blood-current',
      tag: 'Major momentum',
      icon: 'assets/ui/mutation_scavenge.png',
      name: 'Blood Current',
      text: 'Kills trigger a feeding frenzy.',
      apply: a => {
        a.killMassMultiplier *= 1.42;
        a.frenzyMultiplier = Math.max(a.frenzyMultiplier, 1.58);
      }
    },
    {
      id: 'titan-metabolism',
      tag: 'Major growth',
      icon: 'assets/ui/mutation_efficiency.png',
      name: 'Titan Metabolism',
      text: 'Food doubles. Decay stops.',
      apply: a => {
        a.decayMultiplier = 0;
        a.foodMultiplier *= 2.15;
      }
    },
    {
      id: 'ghost-colony',
      tag: 'Major colony',
      icon: 'assets/ui/mutation_split.png',
      name: 'Ghost Colony',
      text: 'Split freely. Merge almost instantly.',
      apply: a => {
        a.mergeDelay = Math.min(a.mergeDelay, 2.6);
        a.maxCells = Math.max(a.maxCells, 18);
        a.splitCooldown = Math.min(a.splitCooldown, 0.28);
        a.splitMinMass = Math.min(a.splitMinMass, 24);
      }
    },
    {
      id: 'abyssal-rush',
      tag: 'Major movement',
      icon: 'assets/ui/mutation_speed.png',
      name: 'Abyssal Rush',
      text: 'Move and turn much faster.',
      apply: a => {
        a.speedMultiplier *= 1.38;
        a.steeringMultiplier *= 1.55;
      }
    }
  ];

  const MUSIC_TRACKS = {
    'drifting-ruins': {
      label: 'Drifting Ruins',
      description: 'Slower atmospheric arena music',
      src: 'assets/audio/drifting_ruins.mp3'
    },
    'predator-pulse': {
      label: 'Predator Pulse',
      description: 'Faster and more aggressive combat music',
      src: 'assets/audio/predator_pulse.mp3'
    },
    'legacy-run': {
      label: 'Legacy Run',
      description: 'The original arena track',
      src: 'assets/audio/abyssal_run.mp3'
    }
  };

  const DEFAULT_SETTINGS = {
    musicEnabled: true,
    musicTrack: 'drifting-ruins',
    sfxEnabled: true,
    muteWhenUnfocused: true,
    musicVolume: 0.45,
    sfxVolume: 0.65,
    uiTheme: 'abyssal',
    backgroundStyle: 'biome',
    nutrientStyle: 'glow',
    hazardStyle: 'spines',
    ambientDetails: true,
    compactHud: false,
    lastBiome: 'trench',
    lastModifier: 'standard',
    lastContract: 'none'
  };

  function loadSettings() {
    try {
      const loaded = { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem('abyssalBloomSettings') || '{}') };
      if (!MUSIC_TRACKS[loaded.musicTrack]) loaded.musicTrack = DEFAULT_SETTINGS.musicTrack;
      return loaded;
    } catch (error) {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function normalizeProfile(raw) {
    const loaded = raw && typeof raw === 'object' ? raw : {};
    const unlocks = loaded.unlocks && typeof loaded.unlocks === 'object' ? loaded.unlocks : {};
    return {
      ...DEFAULT_PROFILE,
      ...loaded,
      completedContracts: Array.isArray(loaded.completedContracts) ? [...new Set(loaded.completedContracts)] : [],
      unlocks: {
        biomes: [...new Set(['trench', ...(Array.isArray(unlocks.biomes) ? unlocks.biomes : [])])],
        modifiers: [...new Set(['standard', ...(Array.isArray(unlocks.modifiers) ? unlocks.modifiers : [])])],
        themes: [...new Set(['abyssal', ...(Array.isArray(unlocks.themes) ? unlocks.themes : [])])],
        nutrients: [...new Set(['glow', ...(Array.isArray(unlocks.nutrients) ? unlocks.nutrients : [])])],
        hazards: [...new Set(['spines', ...(Array.isArray(unlocks.hazards) ? unlocks.hazards : [])])]
      }
    };
  }

  function loadProfile() {
    try {
      return normalizeProfile(JSON.parse(localStorage.getItem('abyssalBloomProfile') || '{}'));
    } catch (error) {
      return normalizeProfile({});
    }
  }

  const settings = loadSettings();
  const profile = loadProfile();

  let game = null;
  let animationId = 0;
  let lastFrame = performance.now();
  let nextId = 1;
  let toastTimer = 0;
  let mutationRevealTimer = 0;
  let settingsReturn = 'start';

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (min, max) => min + Math.random() * (max - min);
  const choose = arr => arr[Math.floor(Math.random() * arr.length)];
  const distanceSq = (a, b) => {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return dx * dx + dy * dy;
  };
  const massToRadius = mass => Math.sqrt(Math.max(1, mass)) * 4.15;

  class SpatialHash {
    constructor(size = 260) {
      this.size = size;
      this.map = new Map();
    }
    clear() { this.map.clear(); }
    key(x, y) { return `${Math.floor(x / this.size)},${Math.floor(y / this.size)}`; }
    insert(entity) {
      const key = this.key(entity.x, entity.y);
      if (!this.map.has(key)) this.map.set(key, []);
      this.map.get(key).push(entity);
    }
    nearby(x, y, radius) {
      const out = [];
      const minX = Math.floor((x - radius) / this.size);
      const maxX = Math.floor((x + radius) / this.size);
      const minY = Math.floor((y - radius) / this.size);
      const maxY = Math.floor((y + radius) / this.size);
      for (let gx = minX; gx <= maxX; gx += 1) {
        for (let gy = minY; gy <= maxY; gy += 1) {
          const bucket = this.map.get(`${gx},${gy}`);
          if (bucket) out.push(...bucket);
        }
      }
      return out;
    }
  }

  class Cell {
    constructor(owner, x, y, mass, options = {}) {
      this.id = nextId++;
      this.owner = owner;
      this.x = x;
      this.y = y;
      this.mass = mass;
      this.vx = options.vx || 0;
      this.vy = options.vy || 0;
      this.mergeAt = options.mergeAt || 0;
      this.strikeUntil = options.strikeUntil || 0;
      this.dead = false;
      this.pulse = Math.random() * TAU;
    }
    get radius() { return massToRadius(this.mass); }
  }

  class Agent {
    constructor(name, x, y, mass, color, isPlayer = false) {
      this.id = nextId++;
      this.name = name;
      this.color = color;
      this.isPlayer = isPlayer;
      this.cells = [new Cell(this, x, y, mass)];
      this.target = { x, y };
      this.dead = false;
      this.score = 0;
      this.kills = 0;
      this.lastSplit = -Infinity;
      this.lastFeed = -Infinity;
      this.nextThink = 0;
      this.wanderAngle = rand(0, TAU);
      this.role = choose(['forager', 'forager', 'opportunist', 'hunter', 'scavenger', 'cautious']);
      this.intent = 'wander';
      this.lockedTargetId = null;
      this.lockUntil = 0;
      this.chaseStartedAt = 0;
      this.lastTargetDistance = Infinity;
      this.lastProgressAt = 0;
      this.avoidTargetId = null;
      this.avoidTargetUntil = 0;
      this.evadeUntil = 0;
      this.evadeSide = Math.random() < 0.5 ? -1 : 1;
      this.routeBias = rand(-1, 1);
      this.roamTarget = { x, y };
      this.roamUntil = 0;
      this.forageTarget = { x, y };
      this.forageUntil = 0;
      this.aiSplitReadyAt = rand(4.0, 8.0);
      this.personality = {
        aggression: rand(0.78, 1.22),
        caution: rand(0.82, 1.24),
        greed: rand(0.86, 1.26),
        split: rand(0.72, 1.18)
      };
      if (this.role === 'hunter') this.personality.aggression *= 1.18;
      if (this.role === 'cautious') { this.personality.aggression *= 0.78; this.personality.caution *= 1.18; }
      if (this.role === 'scavenger') this.personality.greed *= 1.16;
      this.speedMultiplier = 1;
      this.steeringMultiplier = 1;
      this.eatRatio = 1.16;
      this.eatDepth = 0;
      this.magnetRadius = 0;
      this.magnetForce = 0;
      this.preyPullRadius = 0;
      this.preyPullForce = 0;
      this.mergeDelay = 11;
      this.splitPower = 1;
      this.splitCooldown = 0.65;
      this.splitMinMass = 38;
      this.maxCells = 12;
      this.splitStrike = false;
      this.decayMultiplier = 1;
      this.foodMultiplier = 1;
      this.killMassMultiplier = 1;
      this.frenzyMultiplier = 1;
      this.frenzyUntil = 0;
      this.deathSave = false;
      this.deathSaveReadyAt = 0;
      this.invulnerableUntil = 0;
      this.hazardMastery = false;
      this.hazardShield = false;
      this.hazardShieldReadyAt = 0;
      this.surgeUntil = 0;
      this.surgeReadyAt = 0;
      this.isApex = false;
      this.apexDefeated = false;
      this.isBounty = false;
      this.mutations = [];
    }
    get totalMass() { return this.cells.reduce((sum, c) => sum + (c.dead ? 0 : c.mass), 0); }
    get center() {
      if (!this.cells.length) return { x: 0, y: 0 };
      let x = 0;
      let y = 0;
      let weight = 0;
      for (const cell of this.cells) {
        if (cell.dead) continue;
        x += cell.x * cell.mass;
        y += cell.y * cell.mass;
        weight += cell.mass;
      }
      return weight ? { x: x / weight, y: y / weight } : { x: 0, y: 0 };
    }
    largestCell() {
      return this.cells.reduce((best, c) => (!best || c.mass > best.mass ? c : best), null);
    }
  }

  class AudioEngine {
    constructor() {
      this.context = null;
      this.master = null;
      this.focusMuted = false;
      this.started = false;
      this.customMusicUrl = null;
      this.customMusicName = '';
      this.currentTrackId = settings.musicTrack;
      this.music = new Audio(MUSIC_TRACKS[this.currentTrackId].src);
      this.music.loop = true;
      this.music.preload = 'auto';
      this.sounds = {
        cache: 'assets/audio/cache_upgrade.mp3',
        reward: 'assets/audio/bonus_chime.mp3',
        click: 'assets/audio/ui_click.mp3'
      };
      this.applySettings();
    }
    currentTrackInfo() {
      if (this.currentTrackId === 'custom') {
        return {
          label: this.customMusicName || 'Custom audio',
          description: this.customMusicName ? `Local file: ${this.customMusicName}` : 'Local audio file'
        };
      }
      return MUSIC_TRACKS[this.currentTrackId] || MUSIC_TRACKS[DEFAULT_SETTINGS.musicTrack];
    }
    replaceMusicSource(src, trackId) {
      const shouldResume = this.started && Boolean(game) && settings.musicEnabled && !this.focusMuted;
      this.music.pause();
      this.music.src = src;
      this.music.currentTime = 0;
      this.music.load();
      this.currentTrackId = trackId;
      this.applySettings();
      if (shouldResume) this.music.play().catch(() => {});
    }
    setTrack(trackId) {
      const track = MUSIC_TRACKS[trackId] || MUSIC_TRACKS[DEFAULT_SETTINGS.musicTrack];
      const resolvedId = MUSIC_TRACKS[trackId] ? trackId : DEFAULT_SETTINGS.musicTrack;
      if (this.customMusicUrl) {
        URL.revokeObjectURL(this.customMusicUrl);
        this.customMusicUrl = null;
        this.customMusicName = '';
      }
      settings.musicTrack = resolvedId;
      saveSettings();
      this.replaceMusicSource(track.src, resolvedId);
      syncSettingsUi();
    }
    setCustomTrack(file) {
      if (!file || (!file.type.startsWith('audio/') && !/\.(mp3|ogg|wav|m4a|aac|flac)$/i.test(file.name))) return;
      if (this.customMusicUrl) URL.revokeObjectURL(this.customMusicUrl);
      this.customMusicUrl = URL.createObjectURL(file);
      this.customMusicName = file.name;
      settings.musicTrack = 'custom';
      this.replaceMusicSource(this.customMusicUrl, 'custom');
      syncSettingsUi();
    }
    ensureContext() {
      if (this.context) return true;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return false;
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.connect(this.context.destination);
      this.applySettings();
      return true;
    }
    start() {
      this.started = true;
      this.ensureContext();
      if (this.context && this.context.state === 'suspended' && !this.focusMuted) this.context.resume().catch(() => {});
      if (settings.musicEnabled && !this.focusMuted) this.music.play().catch(() => {});
    }
    stopMusic() {
      this.music.pause();
    }
    toggleMusic() {
      settings.musicEnabled = !settings.musicEnabled;
      saveSettings();
      this.applySettings();
      if (settings.musicEnabled && game) this.start();
      else this.stopMusic();
      syncSettingsUi();
    }
    toggleSfx() {
      settings.sfxEnabled = !settings.sfxEnabled;
      saveSettings();
      this.applySettings();
      syncSettingsUi();
    }
    applySettings() {
      this.music.volume = clamp(settings.musicVolume, 0, 1);
      this.music.muted = !settings.musicEnabled || this.focusMuted;
      if (this.master) this.master.gain.value = settings.sfxEnabled && !this.focusMuted ? clamp(settings.sfxVolume, 0, 1) : 0;
    }
    setFocusMuted(muted) {
      this.focusMuted = Boolean(muted && settings.muteWhenUnfocused);
      this.applySettings();
      if (this.focusMuted) {
        this.music.pause();
        if (this.context && this.context.state === 'running') this.context.suspend().catch(() => {});
      } else if (this.started && game) {
        this.start();
      }
    }
    play(name, volume = 1) {
      if (!settings.sfxEnabled || this.focusMuted) return;
      const src = this.sounds[name];
      if (!src) return;
      const sound = new Audio(src);
      sound.volume = clamp(settings.sfxVolume * volume, 0, 1);
      sound.play().catch(() => {});
    }
    blip(frequency = 220, duration = 0.08, volume = 0.15) {
      if (!settings.sfxEnabled || this.focusMuted || !this.ensureContext()) return;
      if (this.context.state === 'suspended') this.context.resume().catch(() => {});
      const now = this.context.currentTime;
      const osc = this.context.createOscillator();
      const gain = this.context.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, now);
      osc.frequency.exponentialRampToValueAtTime(frequency * 1.6, now + duration);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + duration);
    }
  }

  const audio = new AudioEngine();

  class Game {
    constructor(name, difficulty, setup = {}) {
      const baseDifficulty = DIFFICULTY[difficulty] || DIFFICULTY.normal;
      this.biomeId = BIOMES[setup.biomeId] ? setup.biomeId : 'trench';
      this.biome = BIOMES[this.biomeId];
      this.modifierId = RUN_MODIFIERS[setup.modifierId] ? setup.modifierId : 'standard';
      this.modifier = RUN_MODIFIERS[this.modifierId];
      this.contractId = CONTRACTS[setup.contractId] ? setup.contractId : 'none';
      this.contract = CONTRACTS[this.contractId];
      this.scoreMultiplier = this.modifier.scoreMultiplier;
      this.difficulty = {
        ...baseDifficulty,
        bots: Math.max(12, Math.round(baseDifficulty.bots * this.modifier.botCount)),
        aggression: baseDifficulty.aggression * this.modifier.botAggression,
        startMass: [...baseDifficulty.startMass]
      };
      this.difficultyName = difficulty;
      this.agents = [];
      this.food = [];
      this.ejected = [];
      this.hazards = [];
      this.bubbles = [];
      this.running = true;
      this.paused = false;
      this.pauseReason = null;
      this.time = 0;
      this.camera = { x: WORLD.width / 2, y: WORLD.height / 2, zoom: 1 };
      this.mouse = { x: canvas.width / 2, y: canvas.height / 2 };
      this.cellHash = new SpatialHash(280);
      this.foodHash = new SpatialHash(220);
      this.nextLeaderboardUpdate = 0;
      this.nextBotSpawn = 0;
      this.nextFoodBalance = 0;
      this.nextHazardSpawn = 0;
      this.runScore = 0;
      this.runSettled = false;
      this.runPearlsEarned = 0;
      this.contractComplete = this.contractId === 'none';
      this.hazardsShattered = 0;
      this.peakMass = 32;
      this.combo = 0;
      this.comboExpires = 0;
      this.highestCombo = 0;
      this.apexPhase = false;
      this.apexKills = 0;
      this.apexTarget = null;
      this.nextApexSpawnAt = Infinity;
      this.bountyTarget = null;
      this.bountyExpires = 0;
      this.nextBountyAt = 16 * this.modifier.bountyDelay;
      this.lastHazardToast = -Infinity;
      this.bannerHideTimer = 0;
      this.mutationThresholds = [82, 165, 305, 535, 880, 1370];
      this.nextMutationIndex = 0;
      this.nextMutationAllowedAt = 0;
      this.hotspots = [
        { x: WORLD.width * 0.50, y: WORLD.height * 0.50 },
        { x: WORLD.width * 0.25, y: WORLD.height * 0.30 },
        { x: WORLD.width * 0.75, y: WORLD.height * 0.31 },
        { x: WORLD.width * 0.30, y: WORLD.height * 0.73 },
        { x: WORLD.width * 0.72, y: WORLD.height * 0.72 }
      ];
      this.player = this.createPlayer(name);
      this.spawnBots(this.difficulty.bots);
      this.spawnFood(Math.round(720 * this.biome.foodCount));
      this.spawnHazards(Math.round(24 * this.biome.hazardCount * this.modifier.hazardMultiplier));
      this.spawnBubbles(settings.ambientDetails ? 150 : 52);
    }

    createPlayer(name) {
      const startMass = 32 * this.modifier.playerStartMass;
      const p = new Agent(name || 'Rin', WORLD.width / 2, WORLD.height / 2, startMass, '#63ecff', true);
      this.applyRunRules(p);
      this.agents.push(p);
      this.peakMass = startMass;
      return p;
    }

    applyRunRules(agent) {
      agent.speedMultiplier *= this.modifier.speedMultiplier;
      if (this.modifier.eatRatio) agent.eatRatio = Math.min(agent.eatRatio, this.modifier.eatRatio);
      if (!agent.isPlayer) agent.personality.aggression *= this.modifier.botAggression;
    }

    addScore(amount) {
      this.runScore += Math.max(0, amount) * this.scoreMultiplier;
    }

    spawnBots(count) {
      for (let i = 0; i < count; i += 1) {
        const [minMass, maxMass] = this.difficulty.startMass;
        const playerMass = this.player ? this.player.totalMass : 32;
        const adaptiveMax = Math.max(maxMass, Math.min(playerMass * 1.35, 260));
        const mass = rand(minMass, adaptiveMax);
        let x = 0;
        let y = 0;
        for (let attempt = 0; attempt < 12; attempt += 1) {
          const hotspot = Math.random() < 0.46 ? choose(this.hotspots) : null;
          const angle = rand(0, TAU);
          const radius = rand(140, 760);
          x = hotspot ? clamp(hotspot.x + Math.cos(angle) * radius, 170, WORLD.width - 170) : rand(170, WORLD.width - 170);
          y = hotspot ? clamp(hotspot.y + Math.sin(angle) * radius, 170, WORLD.height - 170) : rand(170, WORLD.height - 170);
          const crowded = this.agents.some(agent => !agent.dead && distanceSq({ x, y }, agent.center) < 180 ** 2);
          if (!crowded) break;
        }
        const bot = new Agent(
          `${choose(BOT_NAMES)} ${Math.floor(rand(2, 99))}`,
          x,
          y,
          mass,
          `hsl(${Math.floor(rand(0, 360))} 78% 58%)`
        );
        bot.nextThink = rand(0, this.difficulty.reaction);
        bot.roamTarget = { x: rand(120, WORLD.width - 120), y: rand(120, WORLD.height - 120) };
        this.applyRunRules(bot);
        this.agents.push(bot);
      }
    }

    spawnFood(count) {
      for (let i = 0; i < count; i += 1) {
        const hotspot = Math.random() < 0.52 ? choose(this.hotspots) : null;
        const angle = rand(0, TAU);
        const spread = Math.sqrt(Math.random()) * 720;
        this.food.push({
          id: nextId++,
          x: hotspot ? clamp(hotspot.x + Math.cos(angle) * spread, 45, WORLD.width - 45) : rand(45, WORLD.width - 45),
          y: hotspot ? clamp(hotspot.y + Math.sin(angle) * spread, 45, WORLD.height - 45) : rand(45, WORLD.height - 45),
          mass: rand(0.9, 2.8) * this.biome.foodMass,
          hue: rand(this.biome.foodHue[0], this.biome.foodHue[1]),
          phase: rand(0, TAU),
          dead: false
        });
      }
    }

    spawnHazards(count) {
      for (let i = 0; i < count; i += 1) {
        let x = rand(220, WORLD.width - 220);
        let y = rand(220, WORLD.height - 220);
        const radius = rand(44, 72);
        for (let attempt = 0; attempt < 30; attempt += 1) {
          x = rand(220, WORLD.width - 220);
          y = rand(220, WORLD.height - 220);
          const playerClearance = this.player && !this.player.dead
            ? Math.max(430, (this.player.largestCell()?.radius || 0) + radius + 260)
            : 430;
          const awayFromPlayer = !this.player || distanceSq({ x, y }, this.player.center) > playerClearance ** 2;
          const awayFromHazards = this.hazards.every(hazard => hazard.dead || distanceSq({ x, y }, hazard) > (radius + hazard.radius + 130) ** 2);
          if (awayFromPlayer && awayFromHazards) break;
        }
        this.hazards.push({
          id: nextId++,
          x,
          y,
          radius,
          rotation: rand(0, TAU),
          dead: false
        });
      }
    }

    spawnBubbles(count) {
      for (let i = 0; i < count; i += 1) {
        this.bubbles.push({
          x: rand(0, WORLD.width),
          y: rand(0, WORLD.height),
          r: rand(2, 10),
          drift: rand(3, 14),
          alpha: rand(0.04, 0.18)
        });
      }
    }

    spawnFoodBurst(x, y, count = 18, totalMass = 26, hue = 170) {
      const massPerPiece = totalMass / Math.max(1, count);
      for (let i = 0; i < count; i += 1) {
        const angle = rand(0, TAU);
        const distance = rand(18, 125);
        this.food.push({
          id: nextId++,
          x: clamp(x + Math.cos(angle) * distance, 20, WORLD.width - 20),
          y: clamp(y + Math.sin(angle) * distance, 20, WORLD.height - 20),
          mass: massPerPiece * rand(0.75, 1.25),
          hue: hue + rand(-18, 18),
          phase: rand(0, TAU),
          dead: false
        });
      }
    }

    activateSurge(agent) {
      if (!agent || agent.dead || this.paused || this.time < agent.surgeReadyAt) return false;
      const center = agent.center;
      const dx = agent.target.x - center.x;
      const dy = agent.target.y - center.y;
      const length = Math.hypot(dx, dy) || 1;
      agent.surgeUntil = this.time + (this.apexPhase && agent.isPlayer ? 1.05 : 0.82);
      agent.surgeReadyAt = this.time + SURGE_COOLDOWN;
      for (const cell of agent.cells) {
        if (cell.dead) continue;
        cell.vx += (dx / length) * 320;
        cell.vy += (dy / length) * 320;
      }
      if (agent.isPlayer) {
        audio.blip(95, 0.18, 0.18);
        showToast('Abyssal Surge');
      }
      return true;
    }

    splitAgent(agent, forced = false) {
      if (!agent || agent.dead) return false;
      const cooldown = forced ? 0.65 : agent.splitCooldown;
      if (this.time - agent.lastSplit < cooldown) return false;
      const existing = agent.cells.filter(c => !c.dead);
      if (existing.length >= agent.maxCells) return false;
      const newCells = [];
      let splitAny = false;
      const center = agent.center;
      const angle = Math.atan2(agent.target.y - center.y, agent.target.x - center.x);
      for (const cell of existing) {
        const minimumMass = forced ? 28 : agent.splitMinMass;
        if (cell.mass < minimumMass || existing.length + newCells.length >= agent.maxCells) continue;
        const half = cell.mass / 2;
        cell.mass = half;
        cell.mergeAt = this.time + agent.mergeDelay;
        const impulse = (forced ? 260 : 410) * agent.splitPower;
        const jitter = forced ? rand(-0.8, 0.8) : 0;
        const a = angle + jitter;
        newCells.push(new Cell(agent, cell.x, cell.y, half, {
          vx: Math.cos(a) * impulse,
          vy: Math.sin(a) * impulse,
          mergeAt: this.time + agent.mergeDelay,
          strikeUntil: !forced && agent.splitStrike ? this.time + 1.05 : 0
        }));
        splitAny = true;
      }
      if (splitAny) {
        agent.cells.push(...newCells);
        agent.lastSplit = this.time;
        if (agent.isPlayer) audio.blip(130, 0.13, 0.18);
      }
      return splitAny;
    }

    ejectMass(agent) {
      if (!agent || agent.dead || this.time - agent.lastFeed < 0.11) return;
      const center = agent.center;
      const angle = Math.atan2(agent.target.y - center.y, agent.target.x - center.x);
      let ejectedAny = false;
      for (const cell of agent.cells) {
        if (cell.dead || cell.mass < 28) continue;
        const amount = 1.8;
        cell.mass -= amount;
        const radius = cell.radius;
        this.ejected.push({
          id: nextId++,
          x: cell.x + Math.cos(angle) * (radius + 12),
          y: cell.y + Math.sin(angle) * (radius + 12),
          vx: Math.cos(angle) * 260,
          vy: Math.sin(angle) * 260,
          mass: amount * 0.88,
          hue: 185,
          dead: false
        });
        ejectedAny = true;
      }
      if (ejectedAny) agent.lastFeed = this.time;
    }

    update(dt) {
      if (!this.running || this.paused) return;
      this.time += dt;
      this.updateBubbles(dt);
      this.updateTargets();
      this.updateAgents(dt);
      this.updateEjected(dt);
      this.rebuildSpatialHashes();
      this.handleFoodCollisions(dt);
      this.handleCellCollisions();
      this.handleHazards();
      this.cleanup();
      this.balanceWorld();
      this.updateRunSystems();
      this.updateCamera(dt);
      this.checkMutations();
      this.checkEndState();
      this.updateUi();
    }

    updateBubbles(dt) {
      for (const bubble of this.bubbles) {
        bubble.y -= bubble.drift * dt;
        bubble.x += Math.sin(this.time * 0.25 + bubble.r) * 2.5 * dt;
        if (bubble.y < 0) {
          bubble.y = WORLD.height;
          bubble.x = rand(0, WORLD.width);
        }
      }
    }

    updateTargets() {
      const p = this.player;
      if (p && !p.dead) {
        const worldMouse = this.screenToWorld(this.mouse.x, this.mouse.y);
        p.target.x = worldMouse.x;
        p.target.y = worldMouse.y;
      }
      for (const bot of this.agents) {
        if (bot.isPlayer || bot.dead || this.time < bot.nextThink) continue;
        const roleReaction = bot.role === 'hunter' ? 0.88 : bot.role === 'cautious' ? 1.12 : 1;
        bot.nextThink = this.time + this.difficulty.reaction * roleReaction * rand(0.72, 1.28);
        this.thinkBot(bot);
      }
    }

    getCellById(id) {
      if (!id) return null;
      for (const agent of this.agents) {
        if (agent.dead) continue;
        for (const cell of agent.cells) {
          if (!cell.dead && cell.id === id) return cell;
        }
      }
      return null;
    }

    countTargetClaims(cellId, exceptBot) {
      let claims = 0;
      for (const agent of this.agents) {
        if (agent === exceptBot || agent.isPlayer || agent.dead) continue;
        if (agent.intent === 'hunt' && agent.lockedTargetId === cellId && this.time < agent.lockUntil) claims += 1;
      }
      return claims;
    }

    estimateSpeedForMass(mass) {
      return 292 / (1 + Math.pow(Math.max(1, mass), 0.38) / 8.9);
    }

    getSeparationVector(bot, center, ownLargest, ignoredCellId = null) {
      let x = 0;
      let y = 0;
      let weightTotal = 0;
      const range = 250 + ownLargest.radius * 0.55;
      for (const other of this.agents) {
        if (other === bot || other.dead) continue;
        for (const cell of other.cells) {
          if (cell.dead || cell.id === ignoredCellId) continue;
          const dx = center.x - cell.x;
          const dy = center.y - cell.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance >= range + cell.radius) continue;
          const ratio = cell.mass / ownLargest.mass;
          if (ratio < 0.48 || ratio > 1.72) continue;
          const weight = (1 - distance / (range + cell.radius)) * (0.7 + Math.min(1, ratio));
          x += (dx / distance) * weight;
          y += (dy / distance) * weight;
          weightTotal += weight;
        }
      }
      if (!weightTotal) return { x: 0, y: 0 };
      const length = Math.hypot(x, y) || 1;
      return { x: (x / length) * 180, y: (y / length) * 180 };
    }

    getImmediateHazardAvoidance(bot) {
      let x = 0;
      let y = 0;
      let danger = 0;
      for (const ownCell of bot.cells) {
        if (ownCell.dead || ownCell.mass < 72) continue;
        for (const hazard of this.hazards) {
          const dx = ownCell.x - hazard.x;
          const dy = ownCell.y - hazard.y;
          const distance = Math.hypot(dx, dy) || 1;
          const clearance = hazard.radius + ownCell.radius + 95;
          if (distance >= clearance) continue;
          const weight = clamp(1 - distance / clearance, 0, 1);
          x += (dx / distance) * weight;
          y += (dy / distance) * weight;
          danger += weight;
        }
      }
      return { x, y, danger };
    }

    routeBotTargetAroundHazards(bot, center, ownLargest, targetX, targetY) {
      if (ownLargest.mass < 72) return { x: targetX, y: targetY };
      const dx = targetX - center.x;
      const dy = targetY - center.y;
      const lengthSq = dx * dx + dy * dy;
      const length = Math.sqrt(lengthSq) || 1;
      if (length < 80) return { x: targetX, y: targetY };
      let nearestBlock = null;
      let nearestAlong = Infinity;
      for (const hazard of this.hazards) {
        const t = clamp(((hazard.x - center.x) * dx + (hazard.y - center.y) * dy) / lengthSq, 0, 1);
        if (t < 0.06 || t > 0.78) continue;
        const closestX = center.x + dx * t;
        const closestY = center.y + dy * t;
        const pathDistance = Math.hypot(hazard.x - closestX, hazard.y - closestY);
        const clearance = hazard.radius + ownLargest.radius + 72;
        const along = length * t;
        if (pathDistance < clearance && along < nearestAlong) {
          nearestBlock = { hazard, clearance };
          nearestAlong = along;
        }
      }
      if (!nearestBlock) return { x: targetX, y: targetY };
      const perpendicularX = -dy / length;
      const perpendicularY = dx / length;
      const offset = nearestBlock.clearance * 1.16 * bot.evadeSide;
      return {
        x: clamp(nearestBlock.hazard.x + perpendicularX * offset, 55, WORLD.width - 55),
        y: clamp(nearestBlock.hazard.y + perpendicularY * offset, 55, WORLD.height - 55)
      };
    }

    setBotTarget(bot, center, ownLargest, x, y, intent) {
      const routed = this.routeBotTargetAroundHazards(bot, center, ownLargest, x, y);
      bot.target.x = clamp(routed.x, 45, WORLD.width - 45);
      bot.target.y = clamp(routed.y, 45, WORLD.height - 45);
      bot.intent = intent;
    }

    findForageTarget(bot, center, awareness) {
      const sectorCount = 12;
      const sectors = Array.from({ length: sectorCount }, () => ({ score: 0, x: 0, y: 0, weight: 0 }));
      const searchRadius = Math.min(760, awareness * 0.92);
      const searchRadiusSq = searchRadius * searchRadius;
      const stride = Math.max(1, Math.floor(this.food.length / 260));
      const offset = bot.id % stride;
      for (let i = offset; i < this.food.length; i += stride) {
        const food = this.food[i];
        if (!food || food.dead) continue;
        const dx = food.x - center.x;
        const dy = food.y - center.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > searchRadiusSq || d2 < 20 ** 2) continue;
        const distance = Math.sqrt(d2);
        const angle = Math.atan2(dy, dx);
        const index = Math.floor(((angle + TAU) % TAU) / TAU * sectorCount);
        const weight = food.mass / (1 + distance / 230);
        sectors[index].score += weight;
        sectors[index].x += food.x * weight;
        sectors[index].y += food.y * weight;
        sectors[index].weight += weight;
      }

      let best = null;
      let bestScore = 0;
      for (let i = 0; i < sectors.length; i += 1) {
        const sector = sectors[i];
        if (!sector.weight) continue;
        const angle = ((i + 0.5) / sectorCount) * TAU;
        const headingDifference = Math.cos(angle - bot.wanderAngle);
        const score = sector.score * (1 + headingDifference * 0.10);
        if (score > bestScore) {
          bestScore = score;
          best = sector;
        }
      }
      if (!best || bestScore < 0.75) return null;
      const sideOffset = bot.routeBias * 55;
      const targetX = best.x / best.weight;
      const targetY = best.y / best.weight;
      const dx = targetX - center.x;
      const dy = targetY - center.y;
      const distance = Math.hypot(dx, dy) || 1;
      return {
        x: clamp(targetX + (-dy / distance) * sideOffset, 70, WORLD.width - 70),
        y: clamp(targetY + (dx / distance) * sideOffset, 70, WORLD.height - 70)
      };
    }

    chooseRoamTarget(bot, center) {
      const distance = rand(520, 1050);
      bot.wanderAngle += rand(-0.95, 0.95);
      let x = center.x + Math.cos(bot.wanderAngle) * distance;
      let y = center.y + Math.sin(bot.wanderAngle) * distance;
      if (center.x < 420) x += 520;
      if (center.x > WORLD.width - 420) x -= 520;
      if (center.y < 420) y += 520;
      if (center.y > WORLD.height - 420) y -= 520;
      bot.roamTarget.x = clamp(x, 100, WORLD.width - 100);
      bot.roamTarget.y = clamp(y, 100, WORLD.height - 100);
      bot.roamUntil = this.time + rand(2.2, 4.8);
    }

    clearBotHunt(bot, avoidFor = 0) {
      if (avoidFor > 0 && bot.lockedTargetId) {
        bot.avoidTargetId = bot.lockedTargetId;
        bot.avoidTargetUntil = this.time + avoidFor;
      }
      bot.lockedTargetId = null;
      bot.lockUntil = 0;
      bot.chaseStartedAt = 0;
      bot.lastTargetDistance = Infinity;
      bot.lastProgressAt = 0;
    }

    thinkBot(bot) {
      const center = bot.center;
      const ownLargest = bot.largestCell();
      if (!ownLargest) return;

      const awareness = clamp(690 + ownLargest.radius * 2.7, 690, 1040);
      const visibleCells = [];
      const threats = [];
      let strongestThreat = null;
      let strongestDanger = 0;
      let totalDanger = 0;

      for (const other of this.agents) {
        if (other === bot || other.dead) continue;
        for (const cell of other.cells) {
          if (cell.dead) continue;
          const d2 = distanceSq(center, cell);
          if (d2 > awareness * awareness) continue;
          const distance = Math.sqrt(d2);
          visibleCells.push({ cell, distance });

          let closestOwn = ownLargest;
          let closestDistance = distance;
          for (const ownCell of bot.cells) {
            if (ownCell.dead) continue;
            const ownDistance = Math.sqrt(distanceSq(ownCell, cell));
            if (ownDistance < closestDistance) {
              closestDistance = ownDistance;
              closestOwn = ownCell;
            }
          }
          if (cell.mass <= closestOwn.mass * bot.eatRatio) continue;
          const edgeGap = closestDistance - cell.radius - closestOwn.radius;
          const dangerRange = 235 + cell.radius * 1.35 + closestOwn.radius * 0.55;
          if (edgeGap >= dangerRange) continue;
          const dx = closestOwn.x - cell.x;
          const dy = closestOwn.y - cell.y;
          const length = Math.hypot(dx, dy) || 1;
          const closingSpeed = ((cell.vx - closestOwn.vx) * dx + (cell.vy - closestOwn.vy) * dy) / length;
          const proximity = clamp(1 - edgeGap / dangerRange, 0, 1);
          const sizePressure = clamp(Math.sqrt(cell.mass / Math.max(1, closestOwn.mass)) - 0.8, 0.2, 2.4);
          const closingPressure = closingSpeed > 12 ? 1.28 : closingSpeed < -20 ? 0.72 : 1;
          const danger = proximity * sizePressure * closingPressure * bot.personality.caution;
          threats.push({ cell, ownCell: closestOwn, danger, distance: closestDistance });
          totalDanger += danger;
          if (danger > strongestDanger) {
            strongestDanger = danger;
            strongestThreat = cell;
          }
        }
      }

      const hazardAvoidance = this.getImmediateHazardAvoidance(bot);
      if (hazardAvoidance.danger > 0.22) {
        let avoidX = hazardAvoidance.x;
        let avoidY = hazardAvoidance.y;
        const avoidLength = Math.hypot(avoidX, avoidY) || 1;
        const baseAvoidX = avoidX;
        const baseAvoidY = avoidY;
        avoidX += (-baseAvoidY / avoidLength) * bot.evadeSide * 0.42;
        avoidY += (baseAvoidX / avoidLength) * bot.evadeSide * 0.42;
        if (center.x < 330) avoidX += 0.8;
        if (center.x > WORLD.width - 330) avoidX -= 0.8;
        if (center.y < 330) avoidY += 0.8;
        if (center.y > WORLD.height - 330) avoidY -= 0.8;
        const length = Math.hypot(avoidX, avoidY) || 1;
        this.setBotTarget(
          bot,
          center,
          ownLargest,
          center.x + (avoidX / length) * 620,
          center.y + (avoidY / length) * 620,
          'avoid'
        );
        bot.evadeUntil = this.time + rand(0.65, 1.1);
        this.clearBotHunt(bot);
        return;
      }

      if (strongestThreat && (strongestDanger > 0.72 || totalDanger > 1.18)) {
        let awayX = 0;
        let awayY = 0;
        for (const threat of threats) {
          const dx = center.x - threat.cell.x;
          const dy = center.y - threat.cell.y;
          const length = Math.hypot(dx, dy) || 1;
          awayX += (dx / length) * threat.danger;
          awayY += (dy / length) * threat.danger;
        }
        const strongestDx = center.x - strongestThreat.x;
        const strongestDy = center.y - strongestThreat.y;
        const strongestLength = Math.hypot(strongestDx, strongestDy) || 1;
        awayX += (-strongestDy / strongestLength) * bot.evadeSide * 0.38;
        awayY += (strongestDx / strongestLength) * bot.evadeSide * 0.38;
        if (center.x < 360) awayX += 0.85;
        if (center.x > WORLD.width - 360) awayX -= 0.85;
        if (center.y < 360) awayY += 0.85;
        if (center.y > WORLD.height - 360) awayY -= 0.85;
        const separation = this.getSeparationVector(bot, center, ownLargest);
        awayX += separation.x / 220;
        awayY += separation.y / 220;
        const length = Math.hypot(awayX, awayY) || 1;
        const escapeDistance = 760 + strongestDanger * 180;
        this.setBotTarget(
          bot,
          center,
          ownLargest,
          center.x + (awayX / length) * escapeDistance,
          center.y + (awayY / length) * escapeDistance,
          'flee'
        );
        bot.evadeUntil = this.time + rand(0.55, 1.0);
        this.clearBotHunt(bot);
        return;
      }

      if ((bot.intent === 'flee' || bot.intent === 'avoid') && this.time < bot.evadeUntil) return;

      let currentTarget = this.getCellById(bot.lockedTargetId);
      if (currentTarget && currentTarget.owner !== bot && ownLargest.mass > currentTarget.mass * bot.eatRatio) {
        const currentDistance = Math.sqrt(distanceSq(center, currentTarget));
        if (currentDistance < bot.lastTargetDistance - 18) {
          bot.lastTargetDistance = currentDistance;
          bot.lastProgressAt = this.time;
        } else if (!bot.lastProgressAt) {
          bot.lastProgressAt = this.time;
          bot.lastTargetDistance = currentDistance;
        }
        if (this.time - bot.lastProgressAt > 1.25 && currentDistance > ownLargest.radius + currentTarget.radius + 100) {
          this.clearBotHunt(bot, rand(2.0, 4.0));
          currentTarget = null;
        }
      } else {
        this.clearBotHunt(bot);
        currentTarget = null;
      }

      let bestPrey = null;
      let bestPreyScore = -Infinity;
      let bestPreyDistance = Infinity;
      let bestSplitViable = false;

      for (const { cell, distance } of visibleCells) {
        if (cell.mass * bot.eatRatio >= ownLargest.mass) continue;
        if (cell.id === bot.avoidTargetId && this.time < bot.avoidTargetUntil) continue;
        const edgeGap = Math.max(0, distance - ownLargest.radius - cell.radius);
        const claimCount = this.countTargetClaims(cell.id, bot);
        if (claimCount >= 2 && edgeGap > 85) continue;

        const splitChildMass = ownLargest.mass * 0.5;
        const splitViable = (
          bot.cells.filter(ownCell => !ownCell.dead).length === 1 &&
          splitChildMass > cell.mass * bot.eatRatio * 1.18 &&
          this.time >= bot.aiSplitReadyAt &&
          edgeGap < ownLargest.radius * 3.3 + 300
        );

        const toBotX = center.x - cell.x;
        const toBotY = center.y - cell.y;
        const toBotLength = Math.hypot(toBotX, toBotY) || 1;
        const preyTowardBot = clamp((cell.vx * toBotX + cell.vy * toBotY) / toBotLength / Math.max(1, this.estimateSpeedForMass(cell.mass)), -1, 1);
        const towardPreyX = cell.x - center.x;
        const towardPreyY = cell.y - center.y;
        const towardPreyLength = Math.hypot(towardPreyX, towardPreyY) || 1;
        const ownClosing = clamp((ownLargest.vx * towardPreyX + ownLargest.vy * towardPreyY) / towardPreyLength / Math.max(1, this.estimateSpeedForMass(ownLargest.mass)), -1, 1);
        const nearWall = Math.min(cell.x, cell.y, WORLD.width - cell.x, WORLD.height - cell.y) < 260 ? 0.42 : 0;
        if (edgeGap > 330 && !splitViable && preyTowardBot < 0.25 && nearWall === 0) continue;

        let ambushRisk = 0;
        for (const nearby of visibleCells) {
          const rival = nearby.cell;
          if (rival === cell || rival.owner === bot || rival.owner === cell.owner) continue;
          if (rival.mass <= ownLargest.mass * 1.08) continue;
          const rivalDistance = Math.sqrt(distanceSq(rival, cell));
          if (rivalDistance < 360 + rival.radius) ambushRisk += 0.55 * (1 - rivalDistance / (360 + rival.radius));
        }

        const sizeValue = (cell.mass / ownLargest.mass) * 2.35;
        const proximityValue = edgeGap < 75 ? 1.65 : edgeGap < 180 ? 1.05 : edgeGap < 330 ? 0.48 : -0.28;
        const motionValue = Math.max(0, preyTowardBot) * 0.75 + Math.max(0, ownClosing) * 0.35;
        const splitValue = splitViable ? 0.82 : 0;
        const lockValue = cell.id === bot.lockedTargetId && this.time < bot.lockUntil ? 0.72 : 0;
        const distanceCost = edgeGap / 360;
        const claimCost = claimCount * 1.05;
        const riskCost = ambushRisk * 1.55;
        const score = sizeValue + proximityValue + motionValue + splitValue + nearWall + lockValue - distanceCost - claimCost - riskCost;

        if (score > bestPreyScore) {
          bestPrey = cell;
          bestPreyScore = score;
          bestPreyDistance = distance;
          bestSplitViable = splitViable;
        }
      }

      const roleThreshold = {
        hunter: 1.20,
        opportunist: 1.52,
        forager: 1.94,
        scavenger: 2.04,
        cautious: 2.30
      }[bot.role] || 1.85;
      const huntThreshold = roleThreshold / Math.max(0.72, this.difficulty.aggression * bot.personality.aggression);

      if (bestPrey && bestPreyScore >= huntThreshold) {
        const isNewTarget = bot.lockedTargetId !== bestPrey.id;
        const edgeGap = Math.max(0, bestPreyDistance - ownLargest.radius - bestPrey.radius);
        const claimCount = this.countTargetClaims(bestPrey.id, bot);
        const leadTime = clamp(edgeGap / 620, 0.10, 0.42);
        const dx = bestPrey.x - center.x;
        const dy = bestPrey.y - center.y;
        const length = Math.hypot(dx, dy) || 1;
        const flankAmount = edgeGap < 110 ? 0 : (42 + claimCount * 68) * (bot.evadeSide + bot.routeBias * 0.35);
        const separation = this.getSeparationVector(bot, center, ownLargest, bestPrey.id);
        this.setBotTarget(
          bot,
          center,
          ownLargest,
          bestPrey.x + bestPrey.vx * leadTime + (-dy / length) * flankAmount + separation.x * 0.28,
          bestPrey.y + bestPrey.vy * leadTime + (dx / length) * flankAmount + separation.y * 0.28,
          'hunt'
        );
        bot.lockedTargetId = bestPrey.id;
        bot.lockUntil = this.time + rand(0.85, 1.65);
        if (isNewTarget) {
          bot.chaseStartedAt = this.time;
          bot.lastTargetDistance = bestPreyDistance;
          bot.lastProgressAt = this.time;
        }

        const splitMinimumGap = ownLargest.radius * 0.45 + bestPrey.radius;
        const splitMaximumGap = ownLargest.radius * 3.1 + 265;
        const safeAfterSplit = strongestDanger < 0.28 && totalDanger < 0.42;
        const splitAimIsDirect = distanceSq(bot.target, bestPrey) < Math.max(130, bestPrey.radius + 90) ** 2;
        if (
          bestSplitViable &&
          safeAfterSplit &&
          splitAimIsDirect &&
          edgeGap > splitMinimumGap &&
          edgeGap < splitMaximumGap &&
          claimCount === 0 &&
          this.time - bot.lastSplit > 7.5 &&
          Math.random() < 0.075 * bot.personality.split * this.difficulty.aggression
        ) {
          if (this.splitAgent(bot)) {
            bot.aiSplitReadyAt = this.time + rand(10.0, 16.0);
            bot.lockUntil = this.time + 0.95;
          }
        }
        return;
      }

      const liveCells = bot.cells.filter(cell => !cell.dead);
      const mergeReady = liveCells.length > 1 && liveCells.every(cell => this.time >= cell.mergeAt);
      if (mergeReady && (liveCells.length >= 3 || !bestPrey || bestPreyScore < huntThreshold + 0.55)) {
        this.clearBotHunt(bot);
        this.setBotTarget(bot, center, ownLargest, center.x, center.y, 'recover');
        return;
      }

      this.clearBotHunt(bot);
      const separation = this.getSeparationVector(bot, center, ownLargest);
      const needsForageTarget = this.time >= bot.forageUntil || distanceSq(center, bot.forageTarget) < 120 ** 2;
      if (needsForageTarget) {
        const forageTarget = this.findForageTarget(bot, center, awareness);
        if (forageTarget) {
          bot.forageTarget = forageTarget;
          bot.forageUntil = this.time + rand(1.25, 2.6);
        } else {
          bot.forageUntil = 0;
        }
      }
      if (bot.forageUntil > this.time) {
        this.setBotTarget(
          bot,
          center,
          ownLargest,
          bot.forageTarget.x + separation.x * 0.55,
          bot.forageTarget.y + separation.y * 0.55,
          'feed'
        );
        return;
      }

      if (this.time >= bot.roamUntil || distanceSq(center, bot.roamTarget) < 150 ** 2) this.chooseRoamTarget(bot, center);
      this.setBotTarget(
        bot,
        center,
        ownLargest,
        bot.roamTarget.x + separation.x * 0.7,
        bot.roamTarget.y + separation.y * 0.7,
        'wander'
      );
    }

    updateAgents(dt) {
      for (const agent of this.agents) {
        if (agent.dead) continue;
        this.updateOwnCellInteractions(agent, dt);
        for (const cell of agent.cells) {
          if (cell.dead) continue;
          const dx = agent.target.x - cell.x;
          const dy = agent.target.y - cell.y;
          const dist = Math.hypot(dx, dy) || 1;
          const baseSpeed = 292 / (1 + Math.pow(cell.mass, 0.38) / 8.9);
          const frenzy = this.time < agent.frenzyUntil ? agent.frenzyMultiplier : 1;
          const surge = this.time < agent.surgeUntil ? 2.05 : 1;
          const apexMobility = agent.isPlayer && this.apexPhase ? 1.12 : 1;
          const speed = baseSpeed * agent.speedMultiplier * frenzy * surge * apexMobility;
          const nearFactor = clamp(dist / (cell.radius + 65), 0.12, 1);
          const desiredVx = (dx / dist) * speed * nearFactor;
          const desiredVy = (dy / dist) * speed * nearFactor;
          const steeringBoost = this.time < agent.surgeUntil ? 1.8 : 1;
          const steering = 1 - Math.exp(-dt * 5.8 * agent.steeringMultiplier * steeringBoost * (this.time < agent.frenzyUntil ? 1.25 : 1));
          cell.vx = lerp(cell.vx, desiredVx, steering);
          cell.vy = lerp(cell.vy, desiredVy, steering);
          cell.x += cell.vx * dt;
          cell.y += cell.vy * dt;
          cell.vx *= Math.pow(0.985, dt * 60);
          cell.vy *= Math.pow(0.985, dt * 60);
          const r = cell.radius;
          cell.x = clamp(cell.x, r, WORLD.width - r);
          cell.y = clamp(cell.y, r, WORLD.height - r);
          cell.pulse += dt * 1.8;
          if (cell.mass > 150) {
            const decay = cell.mass * 0.000055 * agent.decayMultiplier * dt;
            cell.mass = Math.max(10, cell.mass - decay);
          }
        }
      }
    }

    updateOwnCellInteractions(agent, dt) {
      for (let i = 0; i < agent.cells.length; i += 1) {
        const a = agent.cells[i];
        if (a.dead) continue;
        for (let j = i + 1; j < agent.cells.length; j += 1) {
          const b = agent.cells[j];
          if (b.dead) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const overlap = a.radius + b.radius - dist;
          const canMerge = this.time >= a.mergeAt && this.time >= b.mergeAt;
          const mergeDistance = agent.isPlayer ? Math.max(a.radius, b.radius) * 0.65 : (a.radius + b.radius) * 0.56;
          if (canMerge && dist < mergeDistance) {
            const total = a.mass + b.mass;
            a.x = (a.x * a.mass + b.x * b.mass) / total;
            a.y = (a.y * a.mass + b.y * b.mass) / total;
            a.mass = total;
            b.dead = true;
            continue;
          }
          if (!canMerge && overlap > 0) {
            const push = overlap * 0.58 * dt * 8;
            const nx = dx / dist;
            const ny = dy / dist;
            a.x -= nx * push;
            a.y -= ny * push;
            b.x += nx * push;
            b.y += ny * push;
          }
        }
      }
    }

    updateEjected(dt) {
      for (const mass of this.ejected) {
        if (mass.dead) continue;
        mass.x += mass.vx * dt;
        mass.y += mass.vy * dt;
        mass.vx *= Math.pow(0.94, dt * 60);
        mass.vy *= Math.pow(0.94, dt * 60);
        mass.x = clamp(mass.x, 8, WORLD.width - 8);
        mass.y = clamp(mass.y, 8, WORLD.height - 8);
      }
    }

    rebuildSpatialHashes() {
      this.cellHash.clear();
      this.foodHash.clear();
      for (const agent of this.agents) {
        if (agent.dead) continue;
        for (const cell of agent.cells) {
          if (!cell.dead) this.cellHash.insert(cell);
        }
      }
      for (const food of this.food) if (!food.dead) this.foodHash.insert(food);
      for (const mass of this.ejected) if (!mass.dead) this.foodHash.insert(mass);
    }

    handleFoodCollisions(dt) {
      for (const agent of this.agents) {
        if (agent.dead) continue;
        for (const cell of agent.cells) {
          if (cell.dead) continue;
          if (agent.magnetRadius > 0) {
            const nearby = this.foodHash.nearby(cell.x, cell.y, agent.magnetRadius);
            for (const item of nearby) {
              if (item.dead) continue;
              const dx = cell.x - item.x;
              const dy = cell.y - item.y;
              const dist = Math.hypot(dx, dy) || 1;
              if (dist < agent.magnetRadius && dist > cell.radius) {
                const falloff = 1 - dist / agent.magnetRadius;
                const pull = (90 + agent.magnetForce) * falloff * falloff;
                item.x += (dx / dist) * pull * dt;
                item.y += (dy / dist) * pull * dt;
                if ('vx' in item) {
                  item.vx += (dx / dist) * pull * dt * 2.2;
                  item.vy += (dy / dist) * pull * dt * 2.2;
                }
              }
            }
          }
          if (agent.preyPullRadius > 0 && cell === agent.largestCell()) {
            const nearbyPrey = this.cellHash.nearby(cell.x, cell.y, agent.preyPullRadius);
            for (const prey of nearbyPrey) {
              if (prey.dead || prey.owner === agent || prey.mass >= cell.mass / agent.eatRatio) continue;
              const dx = cell.x - prey.x;
              const dy = cell.y - prey.y;
              const dist = Math.hypot(dx, dy) || 1;
              if (dist <= cell.radius + prey.radius || dist >= agent.preyPullRadius) continue;
              const falloff = 1 - dist / agent.preyPullRadius;
              const pull = (80 + agent.preyPullForce) * falloff * falloff;
              prey.x += (dx / dist) * pull * dt;
              prey.y += (dy / dist) * pull * dt;
              prey.vx += (dx / dist) * pull * dt * 0.8;
              prey.vy += (dy / dist) * pull * dt * 0.8;
            }
          }
          const radius = cell.radius + 9;
          const nearby = this.foodHash.nearby(cell.x, cell.y, radius + 35);
          for (const item of nearby) {
            if (item.dead) continue;
            const r = 'vx' in item ? 8 : 5;
            if (distanceSq(cell, item) <= (radius + r) ** 2) {
              cell.mass += item.mass * agent.foodMultiplier;
              agent.score += item.mass;
              item.dead = true;
              if (agent.isPlayer && Math.random() < 0.08) audio.blip(260 + Math.random() * 120, 0.04, 0.05);
            }
          }
        }
      }
    }

    triggerDeathSave(eater, prey) {
      const owner = prey.owner;
      owner.deathSaveReadyAt = this.time + 28;
      owner.invulnerableUntil = this.time + 2.4;
      prey.mass = Math.max(12, prey.mass * 0.58);
      const dx = prey.x - eater.x;
      const dy = prey.y - eater.y;
      const distance = Math.hypot(dx, dy) || 1;
      prey.x = clamp(prey.x + (dx / distance) * 85, prey.radius, WORLD.width - prey.radius);
      prey.y = clamp(prey.y + (dy / distance) * 85, prey.radius, WORLD.height - prey.radius);
      prey.vx = (dx / distance) * 680;
      prey.vy = (dy / distance) * 680;
      if (owner.isPlayer) {
        audio.play('reward', 0.62);
        showToast('Phoenix Membrane saved you');
      }
    }

    handleCellCollisions() {
      const eaten = [];
      const visited = new Set();
      for (const agent of this.agents) {
        if (agent.dead) continue;
        for (const cell of agent.cells) {
          if (cell.dead) continue;
          const nearby = this.cellHash.nearby(cell.x, cell.y, cell.radius * 2.2 + 90);
          for (const other of nearby) {
            if (other.dead || other.owner === agent) continue;
            const pairKey = cell.id < other.id ? `${cell.id}:${other.id}` : `${other.id}:${cell.id}`;
            if (visited.has(pairKey)) continue;
            visited.add(pairKey);
            const eater = cell.mass > other.mass ? cell : other;
            const prey = eater === cell ? other : cell;
            if (this.time < prey.owner.invulnerableUntil) continue;
            const splitStrikeActive = eater.strikeUntil > this.time;
            const ratio = splitStrikeActive ? Math.max(1.01, eater.owner.eatRatio * 0.88) : eater.owner.eatRatio;
            if (eater.mass < prey.mass * ratio) continue;
            const dist = Math.sqrt(distanceSq(eater, prey));
            const strikeDepth = splitStrikeActive ? 0.20 : 0;
            const requiredDepth = eater.radius - prey.radius * (0.45 + eater.owner.eatDepth + strikeDepth);
            if (dist < requiredDepth) eaten.push({ eater, prey });
          }
        }
      }
      eaten.sort((a, b) => a.prey.mass - b.prey.mass);
      for (const { eater, prey } of eaten) {
        if (eater.dead || prey.dead || this.time < prey.owner.invulnerableUntil) continue;
        const preyOwnerCells = prey.owner.cells.filter(cell => !cell.dead);
        const fatalBite = preyOwnerCells.length === 1;
        if (fatalBite && prey.owner.deathSave && this.time >= prey.owner.deathSaveReadyAt) {
          this.triggerDeathSave(eater, prey);
          continue;
        }
        if (prey.owner.isApex && !eater.owner.isPlayer) continue;
        eater.mass += prey.mass * 0.96 * eater.owner.killMassMultiplier;
        eater.owner.score += prey.mass;
        if (fatalBite) eater.owner.kills += 1;
        if (eater.owner.frenzyMultiplier > 1) eater.owner.frenzyUntil = this.time + 5;
        prey.dead = true;
        if (fatalBite && eater.owner.isPlayer) this.handlePlayerElimination(prey.owner, prey.mass);
        else if (fatalBite && prey.owner.isApex) this.handleApexLostToWorld(prey.owner);
        else if (eater.owner.isPlayer) audio.blip(110, 0.12, 0.10);
      }
    }

    handleHazards() {
      for (const agent of this.agents) {
        if (agent.dead) continue;
        for (const cell of agent.cells) {
          if (cell.dead || cell.mass < 72) continue;
          for (const hazard of this.hazards) {
            if (hazard.dead || distanceSq(cell, hazard) > (cell.radius + hazard.radius * 0.72) ** 2) continue;
            if (cell.mass >= HAZARD_CRUSH_MASS || (agent.isPlayer && this.apexPhase)) {
              hazard.dead = true;
              cell.mass += 7;
              cell.vx *= 1.08;
              cell.vy *= 1.08;
              agent.surgeUntil = Math.max(agent.surgeUntil, this.time + 0.34);
              this.spawnFoodBurst(hazard.x, hazard.y, 16, 24, 155);
              if (agent.isPlayer) {
                this.hazardsShattered += 1;
                this.addScore(75);
                if (this.time - this.lastHazardToast > 1.2) {
                  this.lastHazardToast = this.time;
                  audio.blip(155, 0.12, 0.12);
                  showToast('Rupture node shattered');
                }
              }
              continue;
            }
            if (agent.hazardMastery && this.time >= (hazard.crownReadyAt || 0)) {
              hazard.crownReadyAt = this.time + 9;
              const blastRadius = 440;
              const largest = agent.largestCell();
              if (largest) largest.mass += 8;
              for (const enemy of this.agents) {
                if (enemy === agent || enemy.dead) continue;
                const enemyCenter = enemy.center;
                const dx = enemyCenter.x - hazard.x;
                const dy = enemyCenter.y - hazard.y;
                const distance = Math.hypot(dx, dy) || 1;
                if (distance >= blastRadius) continue;
                const oldTarget = { x: enemy.target.x, y: enemy.target.y };
                enemy.target.x = clamp(enemyCenter.x + (dx / distance) * 600, 45, WORLD.width - 45);
                enemy.target.y = clamp(enemyCenter.y + (dy / distance) * 600, 45, WORLD.height - 45);
                this.splitAgent(enemy, true);
                enemy.target.x = oldTarget.x;
                enemy.target.y = oldTarget.y;
                const force = 620 * (1 - distance / blastRadius);
                for (const enemyCell of enemy.cells) {
                  if (enemyCell.dead) continue;
                  enemyCell.vx += (dx / distance) * force;
                  enemyCell.vy += (dy / distance) * force;
                }
              }
              if (agent.isPlayer) {
                audio.play('reward', 0.72);
                showToast('Rupture Crown detonated');
              }
              continue;
            }
            if (agent.hazardShield && this.time >= agent.hazardShieldReadyAt) {
              agent.hazardShieldReadyAt = this.time + 24;
              cell.vx *= -0.6;
              cell.vy *= -0.6;
              if (agent.isPlayer) showToast('Membrane absorbed rupture');
              continue;
            }
            const before = agent.cells.length;
            const didSplit = this.splitAgent(agent, true);
            if (didSplit || agent.cells.length > before) {
              cell.mass *= 0.94;
              if (agent.isPlayer) showToast('Hazard rupture');
            }
          }
        }
      }
    }

    cleanup() {
      for (const agent of this.agents) {
        agent.cells = agent.cells.filter(c => !c.dead && c.mass >= 1);
        if (!agent.cells.length) agent.dead = true;
      }
      this.food = this.food.filter(f => !f.dead);
      this.ejected = this.ejected.filter(f => !f.dead);
      this.hazards = this.hazards.filter(hazard => !hazard.dead);
      this.agents = this.agents.filter(a => !a.dead || a.isPlayer);
    }

    balanceWorld() {
      if (this.time >= this.nextFoodBalance) {
        this.nextFoodBalance = this.time + 0.8;
        if (this.food.length < 760) this.spawnFood(Math.min(90, 840 - this.food.length));
      }
      if (this.time >= this.nextBotSpawn) {
        this.nextBotSpawn = this.time + 3.5;
        const aliveBots = this.agents.filter(a => !a.isPlayer && !a.isApex && !a.dead).length;
        if (aliveBots < this.difficulty.bots) this.spawnBots(Math.min(3, this.difficulty.bots - aliveBots));
      }
      const baseHazards = this.apexPhase ? 14 : 24;
      const targetHazards = Math.max(6, Math.round(baseHazards * this.biome.hazardCount * this.modifier.hazardMultiplier));
      if (this.hazards.length < targetHazards && this.time >= this.nextHazardSpawn) {
        this.nextHazardSpawn = this.time + 4.5;
        this.spawnHazards(1);
      }
    }

    updateCamera(dt) {
      if (!this.player || this.player.dead) return;
      const center = this.player.center;
      const targetZoom = clamp(1.34 - Math.log10(this.player.totalMass + 10) * 0.30, 0.34, 1.08);
      this.camera.x = lerp(this.camera.x, center.x, 1 - Math.exp(-dt * 5));
      this.camera.y = lerp(this.camera.y, center.y, 1 - Math.exp(-dt * 5));
      this.camera.zoom = lerp(this.camera.zoom, targetZoom, 1 - Math.exp(-dt * 2.8));
    }

    updateRunSystems() {
      if (!this.player || this.player.dead) return;
      this.peakMass = Math.max(this.peakMass, this.player.totalMass);
      if (this.combo > 0 && this.time >= this.comboExpires) this.combo = 0;
      this.updateContract();

      if (!this.apexPhase && this.player.totalMass >= APEX_MASS) this.beginApexHunt();

      if (this.apexPhase) {
        if (this.apexKills < APEX_TARGETS && (!this.apexTarget || this.apexTarget.dead) && this.time >= this.nextApexSpawnAt) {
          this.spawnApexTarget();
        }
        return;
      }

      if (this.bountyTarget && (this.bountyTarget.dead || this.time >= this.bountyExpires)) {
        this.bountyTarget.isBounty = false;
        this.bountyTarget = null;
        this.nextBountyAt = this.time + 10 * this.modifier.bountyDelay;
      }
      if (!this.bountyTarget && this.time >= this.nextBountyAt) this.assignBounty();
    }

    updateContract() {
      if (this.contractComplete || this.contractId === 'none') return;
      const progress = this.contract.progress(this);
      if (progress < this.contract.target) return;
      this.contractComplete = true;
      profile.pearls += this.contract.reward;
      this.runPearlsEarned += this.contract.reward;
      if (!profile.completedContracts.includes(this.contractId)) profile.completedContracts.push(this.contractId);
      saveProfile();
      this.addScore(600);
      audio.play('reward', 0.86);
      showToast(`${this.contract.label} complete • ${this.contract.reward} pearls`);
      refreshProgressionUi();
    }

    assignBounty() {
      const playerMass = this.player.totalMass;
      const candidates = this.agents.filter(agent => {
        if (agent.isPlayer || agent.isApex || agent.dead) return false;
        const ratio = agent.totalMass / Math.max(1, playerMass);
        return ratio >= 0.24 && ratio <= 0.82;
      });
      if (!candidates.length) {
        this.nextBountyAt = this.time + 8 * this.modifier.bountyDelay;
        return;
      }
      this.bountyTarget = choose(candidates);
      this.bountyTarget.isBounty = true;
      this.bountyExpires = this.time + 30;
      showToast(`Bounty marked: ${this.bountyTarget.name}`);
    }

    beginApexHunt() {
      this.apexPhase = true;
      this.updateContract();
      if (this.bountyTarget) this.bountyTarget.isBounty = false;
      this.bountyTarget = null;
      this.nextApexSpawnAt = this.time + 1.6;
      this.player.surgeReadyAt = Math.min(this.player.surgeReadyAt, this.time);
      this.showApexBanner('Apex hunt', 'Consume three Leviathans');
      audio.play('cache', 0.72);
    }

    spawnApexTarget() {
      const center = this.player.center;
      let x = WORLD.width / 2;
      let y = WORLD.height / 2;
      for (let attempt = 0; attempt < 30; attempt += 1) {
        const angle = rand(0, TAU);
        const distance = rand(1050, 1650);
        x = clamp(center.x + Math.cos(angle) * distance, 250, WORLD.width - 250);
        y = clamp(center.y + Math.sin(angle) * distance, 250, WORLD.height - 250);
        if (distanceSq({ x, y }, center) > 850 ** 2) break;
      }
      const stage = this.apexKills + 1;
      const massRatio = 0.62 + stage * 0.045;
      const mass = clamp(this.player.totalMass * massRatio, 920, 3200);
      const colors = ['#ff5d8d', '#ff9b4d', '#d379ff'];
      const target = new Agent(`Leviathan ${stage}`, x, y, mass, colors[(stage - 1) % colors.length]);
      target.isApex = true;
      target.role = 'cautious';
      target.speedMultiplier = 1.04 + stage * 0.02;
      target.steeringMultiplier = 1.08;
      target.personality.caution = 1.45;
      target.personality.aggression = 0.72;
      target.maxCells = 4;
      target.aiSplitReadyAt = this.time + 6;
      this.applyRunRules(target);
      this.agents.push(target);
      this.apexTarget = target;
      this.showApexBanner(`Leviathan ${stage} of ${APEX_TARGETS}`, 'The hunt begins');
    }

    handlePlayerElimination(preyOwner, preyMass) {
      this.combo = this.time < this.comboExpires ? this.combo + 1 : 1;
      this.comboExpires = this.time + 8;
      this.highestCombo = Math.max(this.highestCombo, this.combo);
      const multiplier = Math.min(2.5, 1 + Math.max(0, this.combo - 1) * 0.25);
      this.addScore(Math.round(preyMass * 12 * multiplier));
      audio.blip(105 + Math.min(180, this.combo * 24), 0.17, 0.17);

      if (preyOwner.isApex) {
        this.handleApexKill(preyOwner);
        return;
      }
      if (preyOwner === this.bountyTarget) {
        const largest = this.player.largestCell();
        if (largest) largest.mass += Math.max(18, preyMass * 0.12);
        preyOwner.isBounty = false;
        this.bountyTarget = null;
        this.nextBountyAt = this.time + 18 * this.modifier.bountyDelay;
        this.addScore(500);
        audio.play('reward', 0.58);
        showToast(`Bounty claimed: ${preyOwner.name}`);
        return;
      }
      showToast(this.combo >= 2 ? `${this.combo}× hunt chain` : `Consumed ${preyOwner.name}`);
    }

    handleApexKill(target) {
      if (target.apexDefeated) return;
      target.apexDefeated = true;
      this.apexKills += 1;
      this.apexTarget = null;
      this.addScore(2500 * this.apexKills);
      const largest = this.player.largestCell();
      if (largest) largest.mass += 140 + this.apexKills * 45;
      audio.play('reward', 0.92);
      if (this.apexKills >= APEX_TARGETS) {
        this.completeApexHunt();
      } else {
        this.nextApexSpawnAt = this.time + 4.5;
        this.showApexBanner(`Leviathan ${this.apexKills} consumed`, `${APEX_TARGETS - this.apexKills} remain`);
      }
    }

    handleApexLostToWorld(target) {
      if (!target || target.apexDefeated) return;
      target.apexDefeated = true;
      if (this.apexTarget === target) this.apexTarget = null;
      this.nextApexSpawnAt = this.time + 2.5;
      showToast('The Leviathan escaped the hunt');
    }

    settleRun(victory = false) {
      if (this.runSettled) return 0;
      this.runSettled = true;
      const scorePearls = Math.floor(this.runScore / 1100);
      const huntPearls = Math.floor((this.player ? this.player.kills : 0) / 2);
      const completionPearls = victory ? 24 : 0;
      const earned = Math.max(2, scorePearls + huntPearls + completionPearls);
      this.runPearlsEarned += earned;
      profile.pearls += earned;
      profile.runs += 1;
      if (victory) profile.wins += 1;
      profile.bestScore = Math.max(profile.bestScore, Math.round(this.runScore));
      profile.bestMass = Math.max(profile.bestMass, Math.round(this.peakMass));
      profile.lifetimeKills += this.player ? this.player.kills : 0;
      saveProfile();
      refreshProgressionUi();
      return earned;
    }

    fillEndRewards(victory, performancePearls) {
      const contractLine = this.contractId === 'none'
        ? 'No challenge contract selected'
        : this.contractComplete
          ? `${this.contract.label}: complete`
          : `${this.contract.label}: incomplete`;
      ui.endRewards.innerHTML = `
        <div><strong>+${this.runPearlsEarned} abyssal pearls</strong> saved permanently</div>
        <div>${contractLine}</div>
        <div>Performance reward: ${performancePearls} pearls • Score multiplier ${this.scoreMultiplier.toFixed(2)}×</div>
      `;
    }

    completeApexHunt() {
      this.running = false;
      this.paused = true;
      this.pauseReason = 'end';
      const performancePearls = this.settleRun(true);
      this.showApexBanner('Ascension complete', 'A new apex rules the bloom');
      ui.endKicker.textContent = 'The bloom bends around you';
      ui.endTitle.textContent = 'Apex ascended';
      ui.endSummary.textContent = `Score ${Math.round(this.runScore).toLocaleString()}. Time ${this.formatTime(this.time)}. Best chain ${this.highestCombo}×.`;
      this.fillEndRewards(true, performancePearls);
      setTimeout(() => {
        ui.end.classList.add('visible');
        syncModalDimmer();
      }, 900);
    }

    showApexBanner(kicker, title) {
      clearTimeout(this.bannerHideTimer);
      ui.apexBannerKicker.textContent = kicker;
      ui.apexBannerTitle.textContent = title;
      ui.apexBanner.classList.add('show');
      this.bannerHideTimer = setTimeout(() => ui.apexBanner.classList.remove('show'), 2100);
    }

    formatTime(seconds) {
      const total = Math.max(0, Math.floor(seconds));
      const minutes = Math.floor(total / 60);
      return `${minutes}:${String(total % 60).padStart(2, '0')}`;
    }

    checkMutations() {
      if (this.paused || !this.player || this.player.dead) return;
      if (this.time < this.nextMutationAllowedAt) return;
      if (this.nextMutationIndex >= this.mutationThresholds.length) return;
      if (this.player.totalMass >= this.mutationThresholds[this.nextMutationIndex]) {
        this.nextMutationIndex += 1;
        this.openMutationChoice();
      }
    }

    openMutationChoice() {
      this.paused = true;
      this.pauseReason = 'mutation';
      clearTimeout(mutationRevealTimer);
      ui.mutationOptions.innerHTML = '';
      ui.mutationConfetti.innerHTML = makeConfetti(58);
      ui.treasureSparkles.innerHTML = makeTreasureSparkles(78);
      ui.mutation.classList.remove('choices-ready');
      const available = mutations.filter(m => !this.player.mutations.includes(m.id));
      const shuffled = [...available].sort(() => Math.random() - 0.5).slice(0, 3);
      let chosen = false;
      for (const mutation of shuffled) {
        const button = document.createElement('button');
        button.className = 'mutation-card';
        button.innerHTML = `
          <div class="mutation-icon-frame"><img src="${mutation.icon}" alt="" /></div>
          <small>${mutation.tag}</small>
          <strong>${mutation.name}</strong>
          <span>${mutation.text}</span>
        `;
        button.addEventListener('click', () => {
          if (chosen) return;
          chosen = true;
          mutation.apply(this.player);
          this.player.mutations.push(mutation.id);
          this.nextMutationAllowedAt = this.time + 20;
          button.classList.add('selected');
          ui.mutationConfetti.innerHTML = makeConfetti(92);
          audio.play('reward', 0.88);
          setTimeout(() => {
            ui.mutation.classList.remove('visible', 'choices-ready');
            this.paused = false;
            this.pauseReason = null;
            syncModalDimmer();
            showToast(`${mutation.name} acquired`);
          }, 420);
        });
        ui.mutationOptions.appendChild(button);
      }
      ui.mutation.classList.add('visible');
      syncModalDimmer();
      audio.play('cache', 0.56);
      mutationRevealTimer = setTimeout(() => ui.mutation.classList.add('choices-ready'), 650);
    }

    checkEndState() {
      if (!this.player || !this.player.dead || !this.running) return;
      this.running = false;
      this.paused = true;
      this.pauseReason = 'end';
      const performancePearls = this.settleRun(false);
      ui.endKicker.textContent = 'The bloom consumed you';
      ui.endTitle.textContent = 'Organism lost';
      ui.endSummary.textContent = `Peak mass ${Math.round(this.peakMass).toLocaleString()}. Score ${Math.round(this.runScore).toLocaleString()}. ${this.player.kills} organisms consumed.`;
      this.fillEndRewards(false, performancePearls);
      ui.end.classList.add('visible');
      syncModalDimmer();
    }

    updateUi() {
      if (!this.player) return;
      const sorted = [...this.agents].filter(a => !a.dead).sort((a, b) => b.totalMass - a.totalMass);
      const rank = sorted.findIndex(a => a === this.player) + 1;
      ui.mass.textContent = Math.round(this.player.totalMass);
      ui.rank.textContent = `${rank || '-'} / ${sorted.length}`;
      ui.mutationCount.textContent = String(this.player.mutations.length);
      ui.score.textContent = Math.round(this.runScore).toLocaleString();
      ui.runTime.textContent = this.formatTime(this.time);

      let objectiveProgress = 0;
      if (this.apexPhase) {
        ui.objectiveKicker.textContent = 'Apex hunt';
        ui.objectiveTitle.textContent = this.apexTarget && !this.apexTarget.dead ? `Consume ${this.apexTarget.name}` : 'A Leviathan is surfacing';
        ui.objectiveDetail.textContent = `${this.apexKills} / ${APEX_TARGETS} Leviathans`;
        objectiveProgress = this.apexKills / APEX_TARGETS;
      } else if (this.bountyTarget && !this.bountyTarget.dead) {
        const seconds = Math.max(0, Math.ceil(this.bountyExpires - this.time));
        ui.objectiveKicker.textContent = 'Marked bounty';
        ui.objectiveTitle.textContent = `Consume ${this.bountyTarget.name}`;
        ui.objectiveDetail.textContent = `${seconds}s remaining • bonus biomass`;
        objectiveProgress = seconds / 30;
      } else {
        ui.objectiveKicker.textContent = 'Current objective';
        ui.objectiveTitle.textContent = 'Reach Apex form';
        ui.objectiveDetail.textContent = `${Math.round(this.player.totalMass).toLocaleString()} / ${APEX_MASS.toLocaleString()} mass`;
        objectiveProgress = this.player.totalMass / APEX_MASS;
      }
      ui.objectiveProgress.style.width = `${clamp(objectiveProgress, 0, 1) * 100}%`;

      if (this.contractId === 'none') {
        ui.challengePanel.classList.add('hidden');
      } else {
        const contractProgress = clamp(this.contract.progress(this) / this.contract.target, 0, 1);
        ui.challengePanel.classList.remove('hidden');
        ui.challengePanel.classList.toggle('complete', this.contractComplete);
        ui.challengeTitle.textContent = this.contractComplete ? `${this.contract.label} complete` : this.contract.label;
        ui.challengeDetail.textContent = this.contractComplete ? `${this.contract.reward} pearls secured` : this.contract.detail(this);
        ui.challengeProgress.style.width = `${(this.contractComplete ? 1 : contractProgress) * 100}%`;
      }

      const surgeRemaining = Math.max(0, this.player.surgeReadyAt - this.time);
      ui.surgeState.textContent = surgeRemaining <= 0 ? 'Ready' : `${surgeRemaining.toFixed(1)}s`;
      ui.surgeProgress.style.width = `${surgeRemaining <= 0 ? 100 : clamp(1 - surgeRemaining / SURGE_COOLDOWN, 0, 1) * 100}%`;
      ui.abilityPanel.classList.toggle('charged', surgeRemaining <= 0);

      const comboRemaining = Math.max(0, this.comboExpires - this.time);
      const comboVisible = this.combo >= 2 && comboRemaining > 0;
      ui.comboPanel.classList.toggle('hidden', !comboVisible);
      if (comboVisible) {
        ui.comboValue.textContent = `${this.combo}×`;
        ui.comboProgress.style.width = `${clamp(comboRemaining / 8, 0, 1) * 100}%`;
      }
      if (this.time >= this.nextLeaderboardUpdate) {
        this.nextLeaderboardUpdate = this.time + 0.45;
        ui.leaderboardList.innerHTML = '';
        for (const agent of sorted.slice(0, 8)) {
          const li = document.createElement('li');
          li.className = agent.isPlayer ? 'me' : '';
          li.textContent = `${agent.name}  ${Math.round(agent.totalMass)}`;
          ui.leaderboardList.appendChild(li);
        }
      }
    }

    screenToWorld(x, y) {
      return {
        x: (x - canvas.width / 2) / this.camera.zoom + this.camera.x,
        y: (y - canvas.height / 2) / this.camera.zoom + this.camera.y
      };
    }

    worldToScreen(x, y) {
      return {
        x: (x - this.camera.x) * this.camera.zoom + canvas.width / 2,
        y: (y - this.camera.y) * this.camera.zoom + canvas.height / 2
      };
    }

    render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.renderBackground();
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.scale(this.camera.zoom, this.camera.zoom);
      ctx.translate(-this.camera.x, -this.camera.y);
      this.renderWorldGrid();
      this.renderBubbles();
      this.renderFood();
      this.renderEjected();
      this.renderHazards();
      this.renderAgents();
      this.renderTargetGuidance();
      this.renderBorder();
      ctx.restore();
      this.renderMinimap();
    }

    renderBackground() {
      let colors = this.biome.background;
      if (settings.backgroundStyle === 'midnight') colors = ['#10233a', '#071525', '#01040b'];
      if (settings.backgroundStyle === 'aurora') colors = ['#173c4e', '#13203d', '#09051b'];
      const gradient = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.42, 80, canvas.width * 0.5, canvas.height * 0.5, Math.max(canvas.width, canvas.height));
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(0.45, colors[1]);
      gradient.addColorStop(1, colors[2]);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (settings.backgroundStyle === 'aurora' && settings.ambientDetails) {
        const sweep = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        sweep.addColorStop(0, 'rgba(83, 255, 215, 0.03)');
        sweep.addColorStop(0.48 + Math.sin(this.time * 0.08) * 0.12, 'rgba(178, 99, 255, 0.11)');
        sweep.addColorStop(1, 'rgba(70, 218, 255, 0.02)');
        ctx.fillStyle = sweep;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }

    renderWorldGrid() {
      if (!settings.ambientDetails) return;
      const spacing = 180;
      const left = this.camera.x - canvas.width / this.camera.zoom / 2;
      const right = this.camera.x + canvas.width / this.camera.zoom / 2;
      const top = this.camera.y - canvas.height / this.camera.zoom / 2;
      const bottom = this.camera.y + canvas.height / this.camera.zoom / 2;
      ctx.lineWidth = 1 / this.camera.zoom;
      ctx.strokeStyle = this.biome.grid;
      ctx.beginPath();
      for (let x = Math.floor(left / spacing) * spacing; x < right; x += spacing) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
      for (let y = Math.floor(top / spacing) * spacing; y < bottom; y += spacing) {
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
      }
      ctx.stroke();
    }

    renderBubbles() {
      if (!settings.ambientDetails) return;
      for (const bubble of this.bubbles) {
        if (!this.isVisible(bubble.x, bubble.y, bubble.r + 10)) continue;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.r, 0, TAU);
        ctx.strokeStyle = `rgba(${this.biome.bubble}, ${bubble.alpha})`;
        ctx.lineWidth = 1.2 / this.camera.zoom;
        ctx.stroke();
      }
    }

    renderFood() {
      for (const food of this.food) {
        if (!this.isVisible(food.x, food.y, 18)) continue;
        const pulse = 1 + Math.sin(this.time * 3 + food.phase) * 0.16;
        const size = 4.2 + food.mass;
        ctx.save();
        ctx.translate(food.x, food.y);
        ctx.scale(pulse, pulse);
        ctx.shadowColor = `hsl(${food.hue} 100% 68%)`;
        ctx.shadowBlur = 12;
        if (settings.nutrientStyle === 'pearl') {
          ctx.beginPath();
          ctx.arc(0, 0, size, 0, TAU);
          ctx.fillStyle = 'rgba(231, 252, 255, 0.92)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-size * 0.25, -size * 0.25, size * 0.34, 0, TAU);
          ctx.fillStyle = `hsla(${food.hue} 90% 72% / 0.9)`;
          ctx.fill();
          ctx.strokeStyle = `hsla(${food.hue} 100% 76% / 0.75)`;
          ctx.lineWidth = 1.3;
          ctx.stroke();
        } else if (settings.nutrientStyle === 'star') {
          ctx.beginPath();
          for (let i = 0; i < 8; i += 1) {
            const angle = -Math.PI / 2 + i * Math.PI / 4;
            const radius = i % 2 === 0 ? size * 1.35 : size * 0.42;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fillStyle = `hsla(${food.hue} 96% 72% / 0.94)`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, size, 0, TAU);
          ctx.fillStyle = `hsla(${food.hue} 92% 68% / 0.92)`;
          ctx.fill();
        }
        ctx.restore();
      }
    }

    renderEjected() {
      for (const mass of this.ejected) {
        if (!this.isVisible(mass.x, mass.y, 20)) continue;
        ctx.beginPath();
        ctx.arc(mass.x, mass.y, 8, 0, TAU);
        ctx.fillStyle = 'rgba(101, 236, 255, 0.88)';
        ctx.shadowColor = '#64eaff';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    renderHazards() {
      for (const hazard of this.hazards) {
        if (hazard.dead || !this.isVisible(hazard.x, hazard.y, hazard.radius + 30)) continue;
        ctx.save();
        ctx.translate(hazard.x, hazard.y);
        ctx.rotate(hazard.rotation + Math.sin(this.time * 0.35 + hazard.id) * 0.08);
        ctx.lineWidth = 3;
        if (settings.hazardStyle === 'crystal') {
          ctx.beginPath();
          for (let i = 0; i < 12; i += 1) {
            const angle = (i / 12) * TAU;
            const radius = i % 2 === 0 ? hazard.radius : hazard.radius * 0.54;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fillStyle = this.biome.hazardFill;
          ctx.strokeStyle = this.biome.hazardStroke;
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, -hazard.radius * 0.82);
          ctx.lineTo(hazard.radius * 0.22, 0);
          ctx.lineTo(0, hazard.radius * 0.72);
          ctx.lineTo(-hazard.radius * 0.18, 0);
          ctx.closePath();
          ctx.fillStyle = 'rgba(220, 250, 255, 0.22)';
          ctx.fill();
        } else if (settings.hazardStyle === 'mine') {
          ctx.beginPath();
          ctx.arc(0, 0, hazard.radius * 0.7, 0, TAU);
          ctx.fillStyle = 'rgba(9, 20, 31, 0.94)';
          ctx.strokeStyle = this.biome.hazardStroke;
          ctx.fill();
          ctx.stroke();
          for (let i = 0; i < 10; i += 1) {
            const angle = (i / 10) * TAU;
            ctx.beginPath();
            ctx.moveTo(Math.cos(angle) * hazard.radius * 0.64, Math.sin(angle) * hazard.radius * 0.64);
            ctx.lineTo(Math.cos(angle) * hazard.radius, Math.sin(angle) * hazard.radius);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(Math.cos(angle) * hazard.radius * 0.45, Math.sin(angle) * hazard.radius * 0.45, 3.5, 0, TAU);
            ctx.fillStyle = this.biome.hazardStroke;
            ctx.fill();
          }
        } else {
          ctx.beginPath();
          const spikes = 18;
          for (let i = 0; i < spikes * 2; i += 1) {
            const angle = (i / (spikes * 2)) * TAU;
            const radius = i % 2 === 0 ? hazard.radius : hazard.radius * 0.68;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fillStyle = this.biome.hazardFill;
          ctx.strokeStyle = this.biome.hazardStroke;
          ctx.fill();
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 0, hazard.radius * 0.34, 0, TAU);
        ctx.fillStyle = 'rgba(8, 25, 38, 0.86)';
        ctx.fill();
        ctx.restore();
      }
    }

    renderAgents() {
      const drawList = [];
      for (const agent of this.agents) {
        if (agent.dead) continue;
        for (const cell of agent.cells) if (!cell.dead) drawList.push(cell);
      }
      drawList.sort((a, b) => a.mass - b.mass);
      for (const cell of drawList) this.renderCell(cell);
    }

    renderCell(cell) {
      const r = cell.radius;
      if (!this.isVisible(cell.x, cell.y, r + 80)) return;
      const agent = cell.owner;
      const speed = Math.hypot(cell.vx, cell.vy);
      const angle = speed > 2 ? Math.atan2(cell.vy, cell.vx) : 0;
      const pulse = 1 + Math.sin(cell.pulse) * 0.025;
      if (agent.isApex || agent.isBounty) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cell.x, cell.y, r + 18 + Math.sin(this.time * 4 + cell.id) * 4, 0, TAU);
        ctx.strokeStyle = agent.isApex ? 'rgba(255, 207, 86, 0.9)' : 'rgba(255, 132, 92, 0.88)';
        ctx.lineWidth = Math.max(3, 5 / this.camera.zoom);
        ctx.setLineDash([12 / this.camera.zoom, 9 / this.camera.zoom]);
        ctx.stroke();
        ctx.restore();
      }
      if (agent.isPlayer && this.time < agent.surgeUntil) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cell.x, cell.y, r + 12 + Math.sin(this.time * 18) * 5, 0, TAU);
        ctx.strokeStyle = 'rgba(118, 242, 255, 0.68)';
        ctx.lineWidth = 8 / this.camera.zoom;
        ctx.stroke();
        ctx.restore();
      }
      if (agent.isPlayer && agent.magnetRadius > 0) {
        const fieldRadius = Math.min(agent.magnetRadius, 330) * (0.96 + Math.sin(this.time * 3.2) * 0.035);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cell.x, cell.y, fieldRadius, 0, TAU);
        ctx.strokeStyle = 'rgba(111, 232, 255, 0.12)';
        ctx.lineWidth = 2 / this.camera.zoom;
        ctx.setLineDash([10 / this.camera.zoom, 18 / this.camera.zoom]);
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(cell.x, cell.y);
      ctx.rotate(angle);
      ctx.scale(pulse, 1 / pulse);

      ctx.beginPath();
      ctx.moveTo(-r * 0.72, 0);
      ctx.lineTo(-r * 1.24, -r * 0.46);
      ctx.lineTo(-r * 1.07, 0);
      ctx.lineTo(-r * 1.24, r * 0.46);
      ctx.closePath();
      ctx.fillStyle = agent.color;
      ctx.globalAlpha = 0.72;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.82, 0, 0, TAU);
      const body = ctx.createRadialGradient(r * 0.28, -r * 0.24, r * 0.05, 0, 0, r);
      body.addColorStop(0, '#eaffff');
      body.addColorStop(0.12, agent.color);
      body.addColorStop(1, '#071529');
      ctx.fillStyle = body;
      ctx.shadowColor = agent.color;
      ctx.shadowBlur = agent.isPlayer ? 20 : 10;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = agent.isPlayer ? 'rgba(230, 255, 255, 0.86)' : 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = Math.max(2, r * 0.06);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-r * 0.15, -r * 0.72);
      ctx.quadraticCurveTo(r * 0.22, -r * 1.15, r * 0.46, -r * 0.58);
      ctx.quadraticCurveTo(r * 0.08, -r * 0.55, -r * 0.15, -r * 0.72);
      ctx.fillStyle = agent.color;
      ctx.globalAlpha = 0.55;
      ctx.fill();
      ctx.globalAlpha = 1;

      const eyeR = clamp(r * 0.13, 3.5, 13);
      ctx.beginPath();
      ctx.arc(r * 0.48, -r * 0.18, eyeR, 0, TAU);
      ctx.fillStyle = '#efffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(r * 0.53, -r * 0.18, eyeR * 0.46, 0, TAU);
      ctx.fillStyle = '#06101b';
      ctx.fill();

      if (r > 23) {
        ctx.rotate(-angle);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `${clamp(r * 0.34, 11, 24)}px system-ui, sans-serif`;
        ctx.fillStyle = 'rgba(238, 253, 255, 0.92)';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.lineWidth = 4;
        ctx.strokeText(agent.name, 0, r + 18);
        ctx.fillText(agent.name, 0, r + 18);
      }
      ctx.restore();
    }

    renderTargetGuidance() {
      const target = this.apexPhase ? this.apexTarget : this.bountyTarget;
      if (!target || target.dead || !this.player || this.player.dead) return;
      const center = target.center;
      if (this.isVisible(center.x, center.y, 80)) return;
      const screen = this.worldToScreen(center.x, center.y);
      const margin = 72;
      const dx = screen.x - canvas.width / 2;
      const dy = screen.y - canvas.height / 2;
      const angle = Math.atan2(dy, dx);
      const maxX = canvas.width / 2 - margin;
      const maxY = canvas.height / 2 - margin;
      const scale = Math.min(maxX / Math.max(1, Math.abs(Math.cos(angle))), maxY / Math.max(1, Math.abs(Math.sin(angle))));
      const x = canvas.width / 2 + Math.cos(angle) * scale;
      const y = canvas.height / 2 + Math.sin(angle) * scale;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-12, -12);
      ctx.lineTo(-6, 0);
      ctx.lineTo(-12, 12);
      ctx.closePath();
      ctx.fillStyle = target.isApex ? '#ffe675' : '#ff8d69';
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.restore();
    }

    renderBorder() {
      ctx.strokeStyle = 'rgba(104, 231, 255, 0.24)';
      ctx.lineWidth = 8;
      ctx.strokeRect(0, 0, WORLD.width, WORLD.height);
    }

    renderMinimap() {
      if (!this.player || this.player.dead || canvas.width < 650) return;
      const w = 150;
      const h = 150;
      const x = 18;
      const y = canvas.height - h - 18;
      ctx.save();
      ctx.fillStyle = 'rgba(2, 10, 20, 0.68)';
      ctx.strokeStyle = 'rgba(121, 226, 255, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14);
      ctx.fill();
      ctx.stroke();
      for (const agent of this.agents) {
        if (agent.dead) continue;
        const p = agent.center;
        ctx.beginPath();
        const markerRadius = agent.isPlayer ? 3.2 : agent.isApex ? 4.2 : agent.isBounty ? 3.2 : 1.8;
        ctx.arc(x + (p.x / WORLD.width) * w, y + (p.y / WORLD.height) * h, markerRadius, 0, TAU);
        ctx.fillStyle = agent.isPlayer ? '#eaffff' : agent.isApex ? '#ffe675' : agent.isBounty ? '#ff8d69' : agent.color;
        ctx.fill();
      }
      ctx.restore();
    }

    isVisible(x, y, radius) {
      const halfW = canvas.width / this.camera.zoom / 2;
      const halfH = canvas.height / this.camera.zoom / 2;
      return x + radius >= this.camera.x - halfW && x - radius <= this.camera.x + halfW && y + radius >= this.camera.y - halfH && y - radius <= this.camera.y + halfH;
    }
  }

  function saveSettings() {
    try {
      const persisted = {
        ...settings,
        musicTrack: settings.musicTrack === 'custom' ? DEFAULT_SETTINGS.musicTrack : settings.musicTrack
      };
      localStorage.setItem('abyssalBloomSettings', JSON.stringify(persisted));
    } catch (error) {
      // Settings still apply for the current session when storage is unavailable.
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem('abyssalBloomProfile', JSON.stringify(profile));
    } catch (error) {
      // Progress remains available for the current session when storage is unavailable.
    }
  }

  function isUnlocked(group, id) {
    return Boolean(profile.unlocks[group] && profile.unlocks[group].includes(id));
  }

  function purchaseUnlock(entry) {
    if (isUnlocked(entry.group, entry.id)) return;
    if (profile.pearls < entry.cost) {
      showToast(`Need ${entry.cost - profile.pearls} more pearls`);
      return;
    }
    profile.pearls -= entry.cost;
    profile.unlocks[entry.group].push(entry.id);
    saveProfile();
    audio.play('reward', 0.72);
    showToast(`${entry.label} unlocked`);
    refreshProgressionUi();
    syncSettingsUi();
  }

  function fillUnlockedSelect(select, definitions, group, preferred) {
    const current = preferred && definitions[preferred] && isUnlocked(group, preferred)
      ? preferred
      : Object.keys(definitions).find(id => isUnlocked(group, id));
    select.innerHTML = '';
    for (const [id, definition] of Object.entries(definitions)) {
      const option = document.createElement('option');
      option.value = id;
      option.textContent = isUnlocked(group, id) ? definition.label : `${definition.label} • locked`;
      option.disabled = !isUnlocked(group, id);
      select.appendChild(option);
    }
    if (current) select.value = current;
  }

  function updateRunSetupPreview() {
    const biome = BIOMES[ui.biomeSelect.value] || BIOMES.trench;
    const modifier = RUN_MODIFIERS[ui.modifierSelect.value] || RUN_MODIFIERS.standard;
    const contract = CONTRACTS[ui.contractSelect.value] || CONTRACTS.none;
    ui.biomeDescription.textContent = biome.description;
    ui.modifierDescription.textContent = modifier.description;
    ui.contractDescription.textContent = contract.description;
    ui.runRewardPreview.textContent = `Score reward ${modifier.scoreMultiplier.toFixed(2)}×${contract.reward ? ` • Contract ${contract.reward} pearls` : ''}`;
    settings.lastBiome = ui.biomeSelect.value;
    settings.lastModifier = ui.modifierSelect.value;
    settings.lastContract = ui.contractSelect.value;
    saveSettings();
  }

  function refreshUnlockGrid() {
    ui.unlockGrid.innerHTML = '';
    for (const entry of UNLOCK_CATALOG) {
      const unlocked = isUnlocked(entry.group, entry.id);
      const card = document.createElement('div');
      card.className = `unlock-card${unlocked ? ' unlocked' : ''}`;
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = unlocked || profile.pearls < entry.cost;
      button.textContent = unlocked ? 'Owned' : `${entry.cost} pearls`;
      if (!unlocked) button.addEventListener('click', () => purchaseUnlock(entry));
      card.innerHTML = `<strong>${entry.label}</strong><small>${entry.description}</small>`;
      card.appendChild(button);
      ui.unlockGrid.appendChild(card);
    }
  }

  function refreshProgressionUi() {
    ui.profilePearls.textContent = profile.pearls.toLocaleString();
    ui.profileBestScore.textContent = profile.bestScore.toLocaleString();
    ui.profileWins.textContent = profile.wins.toLocaleString();
    ui.unlockPearls.textContent = `${profile.pearls.toLocaleString()} pearls`;

    fillUnlockedSelect(ui.biomeSelect, BIOMES, 'biomes', settings.lastBiome);
    fillUnlockedSelect(ui.modifierSelect, RUN_MODIFIERS, 'modifiers', settings.lastModifier);
    fillUnlockedSelect(ui.uiThemeSelect, THEME_OPTIONS, 'themes', settings.uiTheme);
    fillUnlockedSelect(ui.nutrientStyleSelect, NUTRIENT_OPTIONS, 'nutrients', settings.nutrientStyle);
    fillUnlockedSelect(ui.hazardStyleSelect, HAZARD_OPTIONS, 'hazards', settings.hazardStyle);

    ui.contractSelect.innerHTML = '';
    for (const [id, contract] of Object.entries(CONTRACTS)) {
      const option = document.createElement('option');
      option.value = id;
      option.textContent = contract.label;
      ui.contractSelect.appendChild(option);
    }
    ui.contractSelect.value = CONTRACTS[settings.lastContract] ? settings.lastContract : 'none';

    settings.lastBiome = ui.biomeSelect.value || 'trench';
    settings.lastModifier = ui.modifierSelect.value || 'standard';
    settings.uiTheme = ui.uiThemeSelect.value || 'abyssal';
    settings.nutrientStyle = ui.nutrientStyleSelect.value || 'glow';
    settings.hazardStyle = ui.hazardStyleSelect.value || 'spines';
    refreshUnlockGrid();
    updateRunSetupPreview();
  }

  function syncSettingsUi() {
    ui.musicToggle.textContent = settings.musicEnabled ? 'On' : 'Off';
    ui.musicToggle.classList.toggle('off', !settings.musicEnabled);
    ui.musicTrack.value = settings.musicTrack;
    const trackInfo = audio.currentTrackInfo();
    ui.musicTrackDescription.textContent = trackInfo.description;
    ui.sfxToggle.textContent = settings.sfxEnabled ? 'On' : 'Off';
    ui.sfxToggle.classList.toggle('off', !settings.sfxEnabled);
    ui.unfocusedToggle.textContent = settings.muteWhenUnfocused ? 'On' : 'Off';
    ui.unfocusedToggle.classList.toggle('off', !settings.muteWhenUnfocused);
    ui.musicVolume.value = String(Math.round(settings.musicVolume * 100));
    ui.sfxVolume.value = String(Math.round(settings.sfxVolume * 100));
    ui.musicVolumeValue.textContent = `${Math.round(settings.musicVolume * 100)}%`;
    ui.sfxVolumeValue.textContent = `${Math.round(settings.sfxVolume * 100)}%`;
    ui.music.textContent = settings.musicEnabled ? trackInfo.label : 'Off';

    if (!isUnlocked('themes', settings.uiTheme)) settings.uiTheme = 'abyssal';
    if (!isUnlocked('nutrients', settings.nutrientStyle)) settings.nutrientStyle = 'glow';
    if (!isUnlocked('hazards', settings.hazardStyle)) settings.hazardStyle = 'spines';
    document.documentElement.dataset.theme = settings.uiTheme;
    document.body.classList.toggle('compact-hud', settings.compactHud);
    ui.uiThemeSelect.value = settings.uiTheme;
    ui.backgroundStyleSelect.value = settings.backgroundStyle;
    ui.nutrientStyleSelect.value = settings.nutrientStyle;
    ui.hazardStyleSelect.value = settings.hazardStyle;
    ui.ambientToggle.textContent = settings.ambientDetails ? 'On' : 'Off';
    ui.ambientToggle.classList.toggle('off', !settings.ambientDetails);
    ui.compactHudToggle.textContent = settings.compactHud ? 'On' : 'Off';
    ui.compactHudToggle.classList.toggle('off', !settings.compactHud);
    audio.applySettings();
  }

  function makeConfetti(count = 58) {
    const colors = ['#ffd35a', '#6fe8ff', '#7ef0c8', '#ff6e9c', '#b989ff', '#ffffff'];
    return Array.from({ length: count }, () => {
      const x = rand(2, 98).toFixed(1);
      const delay = rand(0, 1.25).toFixed(2);
      const duration = rand(1.65, 3.1).toFixed(2);
      const width = rand(5, 11).toFixed(0);
      const height = rand(8, 18).toFixed(0);
      const rotation = rand(-540, 540).toFixed(0);
      return `<i style="--x:${x}vw;--d:${delay}s;--t:${duration}s;--w:${width}px;--h:${height}px;--r:${rotation}deg;--c:${choose(colors)}"></i>`;
    }).join('');
  }

  function makeTreasureSparkles(count = 72) {
    const colors = ['#fff7c6', '#ffd35a', '#76edff', '#7effc7', '#ff8aca', '#ffffff'];
    return Array.from({ length: count }, () => {
      const angle = rand(-Math.PI * 0.94, -Math.PI * 0.06);
      const distance = rand(80, 270);
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      return `<i style="--tx:${x.toFixed(0)}px;--ty:${y.toFixed(0)}px;--d:${rand(0.55, 1.45).toFixed(2)}s;--t:${rand(0.9, 1.75).toFixed(2)}s;--s:${rand(3, 9).toFixed(0)}px;--c:${choose(colors)}"></i>`;
    }).join('');
  }

  function syncModalDimmer() {
    const visible = [ui.mutation, ui.pause, ui.settings, ui.end].some(element => element.classList.contains('visible'));
    ui.dimmer.classList.toggle('visible', visible);
  }

  function showToast(text) {
    ui.toast.textContent = text;
    ui.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 1400);
  }

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  }

  function drawIdleBackground() {
    const idleGradient = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.42, 20, canvas.width * 0.5, canvas.height * 0.5, Math.max(canvas.width, canvas.height));
    idleGradient.addColorStop(0, '#0c3048');
    idleGradient.addColorStop(1, '#020711');
    ctx.fillStyle = idleGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function startGame() {
    cancelAnimationFrame(animationId);
    nextId = 1;
    const setup = {
      biomeId: ui.biomeSelect.value,
      modifierId: ui.modifierSelect.value,
      contractId: ui.contractSelect.value
    };
    settings.lastBiome = setup.biomeId;
    settings.lastModifier = setup.modifierId;
    settings.lastContract = setup.contractId;
    saveSettings();
    game = new Game(ui.name.value.trim(), ui.difficulty.value, setup);
    ui.start.classList.remove('visible');
    ui.end.classList.remove('visible');
    ui.mutation.classList.remove('visible', 'choices-ready');
    ui.pause.classList.remove('visible');
    ui.settings.classList.remove('visible');
    ui.hud.classList.remove('hidden');
    ui.leaderboard.classList.remove('hidden');
    ui.objectivePanel.classList.remove('hidden');
    ui.challengePanel.classList.toggle('hidden', setup.contractId === 'none');
    ui.challengePanel.classList.remove('complete');
    ui.abilityPanel.classList.remove('hidden');
    ui.comboPanel.classList.add('hidden');
    syncModalDimmer();
    audio.start();
    lastFrame = performance.now();
    animationId = requestAnimationFrame(loop);
  }

  function openPauseMenu() {
    if (!game || !game.running || game.pauseReason === 'mutation' || ui.end.classList.contains('visible')) return;
    game.paused = true;
    game.pauseReason = 'menu';
    ui.settings.classList.remove('visible');
    ui.pause.classList.add('visible');
    syncModalDimmer();
  }

  function closePauseMenu() {
    if (!game || game.pauseReason !== 'menu') return;
    ui.pause.classList.remove('visible');
    game.paused = false;
    game.pauseReason = null;
    syncModalDimmer();
    lastFrame = performance.now();
  }

  function openSettings(returnTo = 'start') {
    settingsReturn = returnTo;
    if (game && game.running && game.pauseReason !== 'mutation') {
      game.paused = true;
      game.pauseReason = 'settings';
    }
    ui.pause.classList.remove('visible');
    ui.settings.classList.add('visible');
    syncSettingsUi();
    syncModalDimmer();
  }

  function closeSettings() {
    ui.settings.classList.remove('visible');
    if (settingsReturn === 'pause' && game && game.running) {
      game.paused = true;
      game.pauseReason = 'menu';
      ui.pause.classList.add('visible');
    } else if (game && game.pauseReason === 'settings') {
      game.paused = false;
      game.pauseReason = null;
      lastFrame = performance.now();
    }
    syncModalDimmer();
  }

  function quitToTitle() {
    if (game) game.running = false;
    game = null;
    ui.pause.classList.remove('visible');
    ui.settings.classList.remove('visible');
    ui.mutation.classList.remove('visible', 'choices-ready');
    ui.end.classList.remove('visible');
    ui.hud.classList.add('hidden');
    ui.leaderboard.classList.add('hidden');
    ui.objectivePanel.classList.add('hidden');
    ui.challengePanel.classList.add('hidden');
    ui.abilityPanel.classList.add('hidden');
    ui.comboPanel.classList.add('hidden');
    ui.apexBanner.classList.remove('show');
    ui.start.classList.add('visible');
    syncModalDimmer();
    audio.stopMusic();
    drawIdleBackground();
  }

  function loop(now) {
    const dt = Math.min(0.034, (now - lastFrame) / 1000 || 0);
    lastFrame = now;
    if (game) {
      game.update(dt);
      game.render();
    }
    animationId = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => {
    resize();
    if (!game) drawIdleBackground();
  });
  window.addEventListener('mousemove', event => {
    if (!game) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    game.mouse.x = (event.clientX - rect.left) * scaleX;
    game.mouse.y = (event.clientY - rect.top) * scaleY;
  });
  window.addEventListener('touchmove', event => {
    if (!game || !event.touches[0]) return;
    const touch = event.touches[0];
    game.mouse.x = touch.clientX;
    game.mouse.y = touch.clientY;
    event.preventDefault();
  }, { passive: false });
  window.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (event.code === 'Escape') {
      event.preventDefault();
      if (ui.settings.classList.contains('visible')) closeSettings();
      else if (ui.pause.classList.contains('visible')) closePauseMenu();
      else if (game && game.running && game.pauseReason !== 'mutation') openPauseMenu();
      return;
    }
    if (event.code === 'Space') {
      event.preventDefault();
      if (game && game.running && !game.paused) game.splitAgent(game.player);
    } else if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') {
      event.preventDefault();
      if (game && game.running && !game.paused) game.activateSurge(game.player);
    } else if (key === 'w') {
      if (game && game.running && !game.paused) game.ejectMass(game.player);
    } else if (key === 'm') {
      audio.toggleMusic();
    } else if (key === 'r' && game) {
      startGame();
    }
  });

  document.addEventListener('visibilitychange', () => audio.setFocusMuted(document.hidden));
  window.addEventListener('blur', () => audio.setFocusMuted(true));
  window.addEventListener('focus', () => audio.setFocusMuted(false));

  ui.startButton.addEventListener('click', startGame);
  ui.startSettingsButton.addEventListener('click', () => openSettings('start'));
  ui.restartButton.addEventListener('click', startGame);
  ui.endTitleButton.addEventListener('click', quitToTitle);
  ui.resumeButton.addEventListener('click', closePauseMenu);
  ui.pauseSettingsButton.addEventListener('click', () => openSettings('pause'));
  ui.pauseRestartButton.addEventListener('click', startGame);
  ui.quitButton.addEventListener('click', quitToTitle);
  ui.settingsCloseButton.addEventListener('click', closeSettings);
  ui.hudSettingsButton.addEventListener('click', () => {
    openPauseMenu();
    openSettings('pause');
  });
  ui.musicToggle.addEventListener('click', () => audio.toggleMusic());
  ui.musicTrack.addEventListener('change', () => {
    const trackId = ui.musicTrack.value;
    if (trackId === 'custom') {
      ui.customMusicFile.value = '';
      ui.customMusicFile.click();
      ui.musicTrack.value = audio.currentTrackId;
      return;
    }
    audio.setTrack(trackId);
  });
  ui.customMusicFile.addEventListener('change', () => {
    const [file] = ui.customMusicFile.files;
    if (file) audio.setCustomTrack(file);
    else syncSettingsUi();
  });
  ui.sfxToggle.addEventListener('click', () => audio.toggleSfx());
  ui.uiThemeSelect.addEventListener('change', () => {
    if (!isUnlocked('themes', ui.uiThemeSelect.value)) return;
    settings.uiTheme = ui.uiThemeSelect.value;
    saveSettings();
    syncSettingsUi();
  });
  ui.backgroundStyleSelect.addEventListener('change', () => {
    settings.backgroundStyle = ui.backgroundStyleSelect.value;
    saveSettings();
    syncSettingsUi();
    if (!game) drawIdleBackground();
  });
  ui.nutrientStyleSelect.addEventListener('change', () => {
    if (!isUnlocked('nutrients', ui.nutrientStyleSelect.value)) return;
    settings.nutrientStyle = ui.nutrientStyleSelect.value;
    saveSettings();
    syncSettingsUi();
  });
  ui.hazardStyleSelect.addEventListener('change', () => {
    if (!isUnlocked('hazards', ui.hazardStyleSelect.value)) return;
    settings.hazardStyle = ui.hazardStyleSelect.value;
    saveSettings();
    syncSettingsUi();
  });
  ui.ambientToggle.addEventListener('click', () => {
    settings.ambientDetails = !settings.ambientDetails;
    saveSettings();
    syncSettingsUi();
  });
  ui.compactHudToggle.addEventListener('click', () => {
    settings.compactHud = !settings.compactHud;
    saveSettings();
    syncSettingsUi();
  });
  ui.biomeSelect.addEventListener('change', updateRunSetupPreview);
  ui.modifierSelect.addEventListener('change', updateRunSetupPreview);
  ui.contractSelect.addEventListener('change', updateRunSetupPreview);
  ui.unfocusedToggle.addEventListener('click', () => {
    settings.muteWhenUnfocused = !settings.muteWhenUnfocused;
    saveSettings();
    audio.setFocusMuted(!document.hasFocus());
    syncSettingsUi();
  });
  ui.musicVolume.addEventListener('input', () => {
    settings.musicVolume = Number(ui.musicVolume.value) / 100;
    saveSettings();
    syncSettingsUi();
  });
  ui.sfxVolume.addEventListener('input', () => {
    settings.sfxVolume = Number(ui.sfxVolume.value) / 100;
    saveSettings();
    syncSettingsUi();
  });
  ui.name.addEventListener('keydown', event => {
    if (event.key === 'Enter') startGame();
  });

  document.addEventListener('click', event => {
    if (event.target.closest('button') && settings.sfxEnabled) audio.play('click', 0.42);
  });

  refreshProgressionUi();
  syncSettingsUi();
  resize();
  drawIdleBackground();

})();
