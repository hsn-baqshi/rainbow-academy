(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const STORAGE_KEY = "poppy-academy-v1";
  const ROUNDS_PER_LEVEL = 6;
  const LEVELS_PER_LAND = 12;
  const STICKER_EVERY = 6;
  const PRAISE_KEYS = ["correct-1", "correct-2", "correct-3", "correct-4"];
  const PRAISE_TEXT = ["Wonderful!", "You did it!", "Sparkling!", "Beautiful learning!"];
  const SPARKLE_COLORS = ["#ffd76c", "#f7a3c2", "#bfa4e8", "#9fe0c0", "#ffb38a", "#ffffff"];
  const FAST = new URLSearchParams(location.search).has("fast");

  const LETTER_WORDS = {
    A: "Apple", B: "Butterfly", C: "Castle", D: "Dragon", E: "Elephant", F: "Flower",
    G: "Garden", H: "Horse", I: "Ice cream", J: "Jellyfish", K: "Kite", L: "Lion",
    M: "Moon", N: "Nest", O: "Owl", P: "Penguin", Q: "Queen", R: "Rainbow",
    S: "Sun", T: "Tree", U: "Umbrella", V: "Violin", W: "Whale", X: "Xylophone",
    Y: "Yarn", Z: "Zebra",
  };
  const LETTER_IMAGES = {
    A: "assets/letter-apple.png", B: "assets/letter-butterfly.png", C: "assets/letter-castle.png",
    D: "assets/letter-dragon.png", E: "assets/letter-elephant.png", F: "assets/letter-flower.png",
    G: "assets/letter-garden.png", H: "assets/letter-horse.png", I: "assets/letter-icecream.png",
    J: "assets/letter-jellyfish.png", K: "assets/letter-kite.png", L: "assets/letter-lion.png",
    M: "assets/letter-moon.png", N: "assets/letter-nest.png", O: "assets/animal-owl.png",
    P: "assets/letter-penguin.png", Q: "assets/letter-queen.png", R: "assets/letter-rainbow.png",
    S: "assets/letter-sun.png", T: "assets/letter-tree.png", U: "assets/letter-umbrella.png",
    V: "assets/letter-violin.png", W: "assets/letter-whale.png", X: "assets/letter-xylophone.png",
    Y: "assets/letter-yarn.png", Z: "assets/letter-zebra.png",
  };
  const LETTERS = Object.keys(LETTER_WORDS).map((letter) => ({
    letter,
    lower: letter.toLowerCase(),
    word: LETTER_WORDS[letter],
    image: LETTER_IMAGES[letter] || null,
  }));
  const LETTER_BY_CHAR = Object.fromEntries(LETTERS.map((item) => [item.letter, item]));

  const ANIMALS = [
    { id: "cat", name: "Cat", plural: "cats", sound: "meow", image: "assets/animal-cat.png" },
    { id: "dog", name: "Dog", plural: "dogs", sound: "woof", image: "assets/animal-dog.png" },
    { id: "duck", name: "Duck", plural: "ducks", sound: "quack", image: "assets/animal-duck.png" },
    { id: "cow", name: "Cow", plural: "cows", sound: "moo", image: "assets/animal-cow.png" },
    { id: "frog", name: "Frog", plural: "frogs", sound: "ribbit", image: "assets/animal-frog.png" },
    { id: "sheep", name: "Sheep", plural: "sheep", sound: "baa", image: "assets/animal-sheep.png" },
    { id: "bee", name: "Bee", plural: "bees", sound: "buzz", image: "assets/animal-bee.png" },
    { id: "owl", name: "Owl", plural: "owls", sound: "hoo hoo", image: "assets/animal-owl.png" },
    { id: "bird", name: "Bird", plural: "birds", sound: "tweet tweet", image: "assets/animal-bird.png" },
    { id: "horse", name: "Horse", plural: "horses", sound: "neigh", image: "assets/animal-horse.png" },
  ];
  const ANIMAL_BY_ID = Object.fromEntries(ANIMALS.map((animal) => [animal.id, animal]));

  const LANDS = [
    {
      id: "meadow", name: "Blossom Meadow", subtitle: "Letters A–F and first numbers",
      focus: "Letters & counting", icon: "i-flower", iconViewBox: "0 0 80 80", intro: "land-1-intro",
      letters: "ABCDEF", numbers: [1, 2, 3], animals: ["cat", "duck", "frog", "bird"],
      pattern: ["letters", "letters", "numbers", "letters", "animals", "numbers"],
      weights: { letters: 0.56, numbers: 0.29, animals: 0.15 },
    },
    {
      id: "forest", name: "Butterfly Forest", subtitle: "Letters G–L and animal friends",
      focus: "Letters & animals", icon: "i-butterfly", iconViewBox: "0 0 100 90", intro: "land-2-intro",
      letters: "GHIJKL", numbers: [1, 2, 3, 4, 5], animals: ["dog", "cow", "sheep", "owl", "bee", "horse"],
      pattern: ["animals", "letters", "animals", "numbers", "letters", "animals"],
      weights: { letters: 0.36, numbers: 0.19, animals: 0.45 },
    },
    {
      id: "cove", name: "Mermaid Cove", subtitle: "Numbers 1–6 and letters M–R",
      focus: "Counting & letters", icon: "i-shell", iconViewBox: "0 0 80 80", intro: "land-3-intro",
      letters: "MNOPQR", numbers: [1, 2, 3, 4, 5, 6], animals: ["duck", "frog", "bird", "bee", "owl"],
      pattern: ["numbers", "numbers", "letters", "animals", "numbers", "letters"],
      weights: { letters: 0.31, numbers: 0.44, animals: 0.25 },
    },
    {
      id: "peaks", name: "Rainbow Peaks", subtitle: "Letters S–Z and numbers 6–10",
      focus: "Letters & big numbers", icon: "i-mountain", iconViewBox: "0 0 80 80", intro: "land-4-intro",
      letters: "STUVWXYZ", numbers: [6, 7, 8, 9, 10], animals: ["owl", "horse", "cow", "sheep", "dog", "cat"],
      pattern: ["letters", "numbers", "letters", "animals", "numbers", "letters"],
      weights: { letters: 0.36, numbers: 0.34, animals: 0.3 },
    },
    {
      id: "castle", name: "Starlight Castle", subtitle: "The big review: letters, numbers, animals",
      focus: "Everything!", icon: "i-castle", iconViewBox: "0 0 80 80", intro: "land-5-intro",
      letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      animals: ANIMALS.map((animal) => animal.id),
      pattern: ["letters", "numbers", "animals", "letters", "numbers", "animals"],
      weights: { letters: 0.34, numbers: 0.33, animals: 0.33 },
    },
  ];

  // Every level gets its own six-round recipe so no two levels feel the same.
  // L = find a letter, P = picture beginning, I = big/little match,
  // N = find a number, C = count, G = star group, A = animal sound, F = animal name.
  const LEVEL_PLANS = [
    "LCLALC", "PAPCLA", "ILNCGL", "LAFGNC",
    "IPNLAG", "CLGIPA", "PNLAIC", "AICPGL",
    "NLPIAG", "GPIFCA", "LINPGA", "PGAINC",
  ];
  const CHOICE_SKINS = ["cards", "bubbles", "flowers", "balloons", "stars", "butterflies", "shells", "gems"];

  const screens = {
    home: $("#home-screen"), map: $("#map-screen"), levels: $("#levels-screen"),
    game: $("#game-screen"), stickers: $("#stickers-screen"),
  };
  const homeButton = $("#home-button");
  const miniBrand = $(".mini-brand");
  const miniBrandText = $("#mini-brand-text");
  const soundButton = $("#sound-button");
  const soundIcon = $("#sound-icon");
  const levelList = $("#level-list");
  const levelTitle = $("#level-title");
  const levelEyebrow = $("#level-eyebrow");
  const levelSubtitle = $("#level-subtitle");
  const landList = $("#land-list");
  const continueButton = $("#continue-button");
  const continueIcon = $("#continue-icon");
  const continueTitle = $("#continue-title");
  const continueSubtitle = $("#continue-subtitle");
  const homeStars = $("#home-stars");
  const homeStickers = $("#home-stickers");
  const stickerButton = $("#sticker-button");
  const stickerCount = $("#sticker-count");
  const gameScreen = screens.game;
  const gameInstructionText = $("#game-instruction-text");
  const roundProgress = $("#round-progress");
  const roundTarget = $("#round-target");
  const roundChoices = $("#round-choices");
  const roundReward = $("#round-reward");
  const rewardVisual = $("#reward-visual");
  const rewardTitle = $("#reward-title");
  const rewardSubtitle = $("#reward-subtitle");
  const gameLevelChip = $("#game-level-chip");
  const celebration = $("#celebration");
  const celebrationTitle = $("#celebration-title");
  const celebrationMessage = $("#celebration-message");
  const celebrationSticker = $("#celebration-sticker");
  const celebrationStickerVisual = $("#celebration-sticker-visual");
  const celebrationStickerTitle = $("#celebration-sticker-title");
  const celebrationStickerName = $("#celebration-sticker-name");
  const nextLevelButton = $("#next-level-button");
  const playAgainButton = $("#play-again-button");
  const celebrationHomeButton = $("#celebration-home-button");
  const sparkleLayer = $("#sparkle-layer");
  const ambientLayer = $("#ambient-layer");
  const announcer = $("#announcer");
  const stickerGrid = $("#sticker-grid");
  const badgeGrid = $("#badge-grid");
  const animalStickerCount = $("#animal-sticker-count");
  const badgeStickerCount = $("#badge-sticker-count");

  let currentScreen = "home";
  let currentLandIndex = 0;
  let currentLevelIndex = 0;
  let currentRoundIndex = 0;
  let currentRounds = [];
  let currentRound = null;
  let currentPromptKeys = [];
  let roundResolved = false;
  let rewardTimer = 0;
  let promptTimer = 0;
  let hintTimer = 0;
  let activityRun = 0;
  let celebrationContext = null;

  const progress = loadProgress();

  function loadProgress() {
    const empty = { stars: {}, stickers: [], badges: [] };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!raw || typeof raw !== "object") return empty;
      return {
        stars: raw.stars && typeof raw.stars === "object" ? raw.stars : {},
        stickers: Array.isArray(raw.stickers) ? raw.stickers.filter((id) => ANIMAL_BY_ID[id]) : [],
        badges: Array.isArray(raw.badges) ? raw.badges.filter((id) => LANDS.some((land) => land.id === id)) : [],
      };
    } catch {
      return empty;
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The game still works when storage is unavailable.
    }
  }

  function starKey(land, level) {
    return `${land}-${level}`;
  }

  function starsFor(land, level) {
    return Number(progress.stars[starKey(land, level)] || 0);
  }

  function setStars(land, level, stars) {
    progress.stars[starKey(land, level)] = Math.max(starsFor(land, level), stars);
    saveProgress();
  }

  function completedLevels(land) {
    return Array.from({ length: LEVELS_PER_LAND }, (_, level) => starsFor(land, level) > 0)
      .filter(Boolean).length;
  }

  function totalStars() {
    return Object.values(progress.stars).reduce((sum, value) => sum + (Number(value) > 0 ? 3 : 0), 0);
  }

  function totalTreasures() {
    return progress.stickers.length + progress.badges.length;
  }

  function landUnlocked(land) {
    return land === 0 || completedLevels(land - 1) >= 4;
  }

  function levelUnlocked(land, level) {
    return landUnlocked(land);
  }

  function nextTarget() {
    for (let land = 0; land < LANDS.length; land += 1) {
      for (let level = 0; level < LEVELS_PER_LAND; level += 1) {
        if (levelUnlocked(land, level) && starsFor(land, level) < 3) return { land, level };
      }
    }
    return { land: LANDS.length - 1, level: LEVELS_PER_LAND - 1 };
  }

  function nextLevelAfter(land, level) {
    if (level + 1 < LEVELS_PER_LAND) return { land, level: level + 1 };
    if (land + 1 < LANDS.length) return { land: land + 1, level: 0 };
    return null;
  }

  function announce(message) {
    announcer.textContent = "";
    window.setTimeout(() => { announcer.textContent = message; }, 30);
  }

  function narrate(keys) {
    if (!keys) return;
    if (Array.isArray(keys)) window.PoppyAudio?.narrateSequence(keys);
    else window.PoppyAudio?.narrate(keys);
  }

  function haptic(pattern = 8) {
    try {
      navigator.vibrate?.(pattern);
    } catch {
      // Haptics are a bonus, never required.
    }
  }

  function hashSeed(text) {
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let value = seed >>> 0;
    return function random() {
      value += 0x6D2B79F5;
      let result = value;
      result = Math.imul(result ^ (result >>> 15), result | 1);
      result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
      return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(list, random) {
    return list[Math.floor(random() * list.length)];
  }

  function shuffle(list, random) {
    const result = [...list];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  function uniqueSample(list, count, random) {
    return shuffle(list, random).slice(0, count);
  }

  function numberWord(number) {
    return ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][number];
  }

  function activeLetterPool(land, level) {
    const pool = LETTERS.filter((item) => land.letters.includes(item.letter));
    const size = Math.max(3, Math.min(pool.length, 3 + Math.floor(level * 0.85)));
    return pool.slice(0, size);
  }

  function activeNumberPool(land, level) {
    const pool = land.numbers;
    const size = Math.max(3, Math.min(pool.length, 3 + Math.floor(level * 0.7)));
    return pool.slice(0, size);
  }

  function activeAnimalPool(land, level) {
    const pool = land.animals.map((id) => ANIMAL_BY_ID[id]).filter(Boolean);
    const size = Math.max(4, Math.min(pool.length, 4 + Math.floor(level * 0.55)));
    return pool.slice(0, size);
  }

  function choiceCountFor(level) {
    if (level === 0) return 2;
    return level >= 4 ? 4 : 3;
  }

  function letterChoices(target, pool, count, random, mode) {
    const others = pool.filter((item) => item.letter !== target.letter);
    const picked = uniqueSample(others, count - 1, random);
    return shuffle([target, ...picked], random).map((item) => ({
      value: item.letter,
      label: mode === "little" ? item.lower : item.letter,
      letter: item,
      correct: mode === "little" ? item.letter === target.letter : item.letter === target.letter,
    }));
  }

  function pictureChoices(target, pool, count, random) {
    const withImages = pool.filter((item) => item.image);
    const others = withImages.filter((item) => item.letter !== target.letter);
    const picked = uniqueSample(others, count - 1, random);
    return shuffle([target, ...picked], random).map((item) => ({
      value: item.letter, label: item.word, letter: item, image: item.image,
      correct: item.letter === target.letter,
    }));
  }

  function numberChoices(target, pool, count, random) {
    const candidates = [...new Set([...pool, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])]
      .filter((number) => number !== target)
      .sort((a, b) => Math.abs(a - target) - Math.abs(b - target) || a - b);
    const near = candidates.slice(0, Math.max(count + 2, 5));
    const picked = uniqueSample(near, count - 1, random);
    return shuffle([target, ...picked], random).map((number) => ({
      value: number, label: String(number), number, correct: number === target,
    }));
  }

  function animalChoices(target, pool, count, random) {
    const others = pool.filter((animal) => animal.id !== target.id);
    const picked = uniqueSample(others, count - 1, random);
    return shuffle([target, ...picked], random).map((animal) => ({
      value: animal.id, label: animal.name, animal, image: animal.image,
      correct: animal.id === target.id,
    }));
  }

  function buildLetterRound(land, level, pool, count, random, forcedType) {
    const picturePool = pool.filter((item) => item.image);
    let type = forcedType || "find";
    if (type === "picture" && picturePool.length < count) type = "find";
    if (type === "picture") {
      const target = pick(picturePool, random);
      return {
        kind: "letter-picture", mode: "letters", answer: target.letter,
        promptKeys: ["picture-begin", `say-${target.letter}`],
        instruction: `Which picture begins with ${target.letter}?`,
        targetLetter: target.letter, targetCaption: "starts with",
        choices: pictureChoices(target, picturePool, count, random),
        reward: {
          keys: [`say-${target.letter}`, `word-say-${target.letter}`],
          title: `${target.letter} is for ${target.word}!`,
          subtitle: "Beautiful listening!",
          visual: target.image ? { type: "image", src: target.image } : { type: "letter", letter: target.letter, word: target.word },
        },
      };
    }
    const target = pick(pool, random);
    if (type === "little") {
      return {
        kind: "letter-little", mode: "letters", answer: target.letter,
        promptKeys: [`say-${target.letter}`, "find-little"],
        instruction: `Find the little ${target.lower}`,
        targetLetter: target.letter, targetCaption: "find its little twin",
        choices: letterChoices(target, pool, count, random, "little"),
        reward: {
          keys: [`say-${target.letter}`, `word-say-${target.letter}`],
          title: `${target.letter} and ${target.lower} — ${target.word}!`,
          subtitle: "Big and little!",
          visual: target.image ? { type: "image", src: target.image } : { type: "letter", letter: target.letter, word: target.word },
        },
      };
    }
    return {
      kind: "letter-find", mode: "letters", answer: target.letter,
      promptKeys: [`say-${target.letter}`, "tap-same"],
      instruction: `Tap the same letter — ${target.letter}`,
      targetLetter: target.letter, targetCaption: "tap the same",
      choices: letterChoices(target, pool, count, random, "find"),
      reward: {
        keys: [`say-${target.letter}`, `word-say-${target.letter}`],
        title: `${target.letter} is for ${target.word}!`,
        subtitle: "Beautiful listening!",
        visual: target.image ? { type: "image", src: target.image } : { type: "letter", letter: target.letter, word: target.word },
      },
    };
  }

  function buildNumberRound(land, level, pool, animals, count, random, forcedType) {
    const target = pick(pool, random);
    const animal = pick(animals, random);
    const type = forcedType || "count";
    if (type === "count") {
      return {
        kind: "count", mode: "numbers", answer: target,
        promptKeys: ["how-many"], instruction: `How many ${animal.plural}?`,
        count: target, animal,
        choices: numberChoices(target, pool, count, random),
        reward: {
          keys: [`count-answer-${target}`],
          title: `${target} ${animal.plural}!`,
          subtitle: numberWord(target),
          visual: { type: "number", number: target, word: numberWord(target) },
        },
      };
    }
    if (type === "group") {
      return {
        kind: "group", mode: "numbers", answer: target,
        promptKeys: ["find-this-many", `number-${target}`],
        instruction: `Find ${target} stars`,
        targetNumber: target, targetCaption: "find this many",
        choices: numberChoices(target, pool, count, random),
        reward: {
          keys: [`count-answer-${target}`],
          title: `${target} stars!`,
          subtitle: numberWord(target),
          visual: { type: "number", number: target, word: numberWord(target) },
        },
      };
    }
    return {
      kind: "find-number", mode: "numbers", answer: target,
      promptKeys: [`number-${target}`, "tap-same"], instruction: `Tap the same number — ${target}`,
      targetNumber: target, targetCaption: "tap the same",
      choices: numberChoices(target, pool, count, random),
      reward: {
        keys: [`number-${target}`],
        title: `${target} — ${numberWord(target)}!`,
        subtitle: "Number magic!",
        visual: { type: "number", number: target, word: numberWord(target) },
      },
    };
  }

  function buildAnimalRound(land, level, animals, count, random, forcedType) {
    const target = pick(animals, random);
    const type = forcedType || (random() < 0.62 ? "sound" : "find");
    if (type === "sound") {
      return {
        kind: "animal-sound", mode: "animals", answer: target.id,
        promptKeys: [`animal-q-${target.id}`],
        instruction: `Who says “${target.sound}”?`,
        choices: animalChoices(target, animals, count, random),
        reward: {
          keys: [`animal-fact-${target.id}`],
          title: `${target.name} says ${target.sound}!`,
          subtitle: "Animal friend!",
          visual: { type: "image", src: target.image },
        },
      };
    }
    return {
      kind: "animal-find", mode: "animals", answer: target.id,
      promptKeys: [`find-animal-${target.id}`],
      instruction: `Find the ${target.name.toLowerCase()}`,
      choices: animalChoices(target, animals, count, random),
      reward: {
        keys: [`animal-fact-${target.id}`],
        title: `This is a ${target.name.toLowerCase()}!`,
        subtitle: `A ${target.name.toLowerCase()} says ${target.sound}.`,
        visual: { type: "image", src: target.image },
      },
    };
  }

  function createRounds(landIndex, levelIndex) {
    const land = LANDS[landIndex];
    const random = mulberry32(hashSeed(`academy-${land.id}-${levelIndex}`));
    const letters = activeLetterPool(land, levelIndex);
    const numbers = activeNumberPool(land, levelIndex);
    const animals = activeAnimalPool(land, levelIndex);
    const count = choiceCountFor(levelIndex);
    const plan = LEVEL_PLANS[levelIndex % LEVEL_PLANS.length];
    const skin = CHOICE_SKINS[(landIndex * 3 + levelIndex) % CHOICE_SKINS.length];
    const rounds = [];
    for (let index = 0; index < ROUNDS_PER_LEVEL; index += 1) {
      const code = plan[index % plan.length];
      let round;
      if (code === "L") round = buildLetterRound(land, levelIndex, letters, count, random, "find");
      else if (code === "P") round = buildLetterRound(land, levelIndex, letters, count, random, "picture");
      else if (code === "I") round = buildLetterRound(land, levelIndex, letters, count, random, "little");
      else if (code === "N") round = buildNumberRound(land, levelIndex, numbers, animals, count, random, "find");
      else if (code === "C") round = buildNumberRound(land, levelIndex, numbers, animals, count, random, "count");
      else if (code === "G") round = buildNumberRound(land, levelIndex, numbers, animals, count, random, "group");
      else if (code === "F") round = buildAnimalRound(land, levelIndex, animals, count, random, "find");
      else round = buildAnimalRound(land, levelIndex, animals, count, random, "sound");
      round.skin = skin;
      rounds.push(round);
    }
    return rounds;
  }

  function sparkleAt(x, y, count = 7, spread = 95) {
    for (let index = 0; index < count; index += 1) {
      const angle = (Math.PI * 2 * index) / count + Math.random() * 0.45;
      const distance = spread * (0.65 + Math.random() * 0.55);
      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";
      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;
      sparkle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      sparkle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      sparkle.style.setProperty("--size", `${12 + Math.random() * 19}px`);
      sparkle.style.setProperty("--duration", `${650 + Math.random() * 450}ms`);
      sparkle.style.setProperty("--sparkle-color", SPARKLE_COLORS[index % SPARKLE_COLORS.length]);
      sparkle.innerHTML = '<svg viewBox="0 0 40 40"><use href="#i-star"></use></svg>';
      sparkleLayer.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 1200);
    }
  }

  function floatJoy(symbol, x, y, count = 3) {
    for (let index = 0; index < count; index += 1) {
      const note = document.createElement("span");
      note.className = "joy-pop";
      note.textContent = symbol;
      note.style.left = `${x}px`;
      note.style.top = `${y}px`;
      note.style.setProperty("--joy-x", `${-26 + Math.random() * 52}px`);
      note.style.setProperty("--joy-rise", `${-58 - Math.random() * 46}px`);
      note.style.setProperty("--joy-tilt", `${-24 + Math.random() * 48}deg`);
      note.style.setProperty("--joy-color", SPARKLE_COLORS[(index + count) % SPARKLE_COLORS.length]);
      note.style.animationDelay = `${index * 60}ms`;
      sparkleLayer.appendChild(note);
      window.setTimeout(() => note.remove(), 1500);
    }
  }

  function burstAround(element, count = 9) {
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    sparkleAt(bounds.left + bounds.width / 2, bounds.top + bounds.height * 0.45, count, Math.max(70, bounds.width * 0.75));
  }

  function rippleAt(x, y, color = "#fff6cf") {
    const ring = document.createElement("span");
    ring.className = "tap-ripple";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.setProperty("--ripple-color", color);
    sparkleLayer.appendChild(ring);
    window.setTimeout(() => ring.remove(), 700);
  }

  function confetti() {
    const colors = ["#f58fb6", "#ffda74", "#b99bdd", "#8fd6b0", "#ffffff", "#f5a38e"];
    for (let index = 0; index < 58; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.setProperty("--confetti-color", colors[index % colors.length]);
      piece.style.setProperty("--fall-time", `${1.8 + Math.random() * 1.8}s`);
      piece.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
      piece.style.setProperty("--spin", `${360 + Math.random() * 900}deg`);
      piece.style.animationDelay = `${Math.random() * 0.55}s`;
      sparkleLayer.appendChild(piece);
      window.setTimeout(() => piece.remove(), 4400);
    }
  }

  function showScreen(name) {
    activityRun += 1;
    closeCelebration(false);
    currentScreen = name;
    Object.entries(screens).forEach(([screenName, screen]) => { screen.hidden = screenName !== name; });
    document.body.dataset.screen = name;
    const isHome = name === "home";
    homeButton.hidden = isHome;
    miniBrand.hidden = isHome;
    if (!isHome) {
      if (name === "game") miniBrandText.textContent = `${LANDS[currentLandIndex].name} · Level ${currentLevelIndex + 1}`;
      else if (name === "levels") miniBrandText.textContent = LANDS[currentLandIndex].name;
      else miniBrandText.textContent = "Rainbow Academy";
    }
  }

  function openHome() {
    activityRun += 1;
    window.PoppyAudio?.stopNarration();
    window.clearTimeout(promptTimer);
    window.clearTimeout(rewardTimer);
    renderHome();
    showScreen("home");
    announce("Rainbow Academy home. Continue your adventure.");
  }

  function openMap() {
    window.PoppyAudio?.stopNarration();
    renderMap();
    showScreen("map");
    window.PoppyAudio?.ensureContext();
    narrate("choose-land");
    announce("Choose a land.");
  }

  function openLevels(landIndex) {
    if (!landUnlocked(landIndex)) {
      window.PoppyAudio?.ensureContext();
      narrate("locked");
      return;
    }
    currentLandIndex = landIndex;
    renderLevelList();
    showScreen("levels");
    window.PoppyAudio?.ensureContext();
    narrate("choose-level");
    announce(`Choose a ${LANDS[landIndex].name} level.`);
  }

  function renderHome() {
    const total = totalStars();
    homeStars.textContent = String(total);
    const treasures = totalTreasures();
    homeStickers.textContent = String(treasures);
    stickerCount.textContent = String(treasures);
    const target = nextTarget();
    const land = LANDS[target.land];
    continueIcon.innerHTML = `<svg viewBox="${land.iconViewBox}" aria-hidden="true"><use href="#${land.icon}"></use></svg>`;
    continueTitle.textContent = land.name;
    continueSubtitle.textContent = `Level ${target.level + 1} · ${land.focus}`;
    if (total >= 180 && progress.badges.length === LANDS.length) {
      continueTitle.textContent = "Rainbow Academy complete!";
      continueSubtitle.textContent = "Tap to play your favourite land again";
    }
  }

  function landCardMarkup(land, index) {
    const unlocked = landUnlocked(index);
    const stars = Array.from({ length: LEVELS_PER_LAND }, (_, level) => starsFor(index, level)).reduce((sum, value) => sum + value, 0);
    const maxStars = LEVELS_PER_LAND * 3;
    const percent = Math.round((stars / maxStars) * 100);
    const hasBadge = progress.badges.includes(land.id);
    return `
      <button class="land-card land-${land.id} ${unlocked ? "" : "land-locked"}" type="button" data-land="${index}" ${unlocked ? "" : 'aria-disabled="true"'}>
        <span class="land-icon" aria-hidden="true"><svg viewBox="${land.iconViewBox}"><use href="#${land.icon}"></use></svg></span>
        <span class="land-copy">
          <small>Land ${index + 1}</small>
          <strong>${land.name}</strong>
          <span>${land.subtitle}</span>
          <span class="land-progress-track" aria-hidden="true"><span style="width:${percent}%"></span></span>
        </span>
        <span class="land-side">
          <span class="land-stars"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#i-star"></use></svg>${stars}<small>/${maxStars}</small></span>
          ${hasBadge ? '<span class="land-medal" aria-label="Land medal earned"><svg viewBox="0 0 64 64"><use href="#i-medal"></use></svg></span>' : ""}
          ${unlocked ? '<svg class="land-arrow" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-arrow"></use></svg>' : '<svg class="land-lock" viewBox="0 0 48 48" aria-hidden="true"><use href="#i-lock"></use></svg>'}
        </span>
      </button>`;
  }

  function renderMap() {
    landList.innerHTML = LANDS.map(landCardMarkup).join("");
    $$(".land-card").forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.land);
        if (landUnlocked(index)) openLevels(index);
        else {
          window.PoppyAudio?.ensureContext();
          narrate("land-locked");
          button.classList.remove("nudge");
          void button.offsetWidth;
          button.classList.add("nudge");
          announce("This land is locked. Finish four levels in the land before it to open it.");
        }
      });
      button.addEventListener("pointerdown", (event) => sparkleAt(event.clientX, event.clientY, 4, 42));
    });
  }

  function renderLevelList() {
    const land = LANDS[currentLandIndex];
    levelEyebrow.textContent = `Land ${currentLandIndex + 1} · ${land.focus}`;
    levelTitle.textContent = land.name;
    levelSubtitle.textContent = land.subtitle;
    const nextLevel = Array.from({ length: LEVELS_PER_LAND }, (_, level) => level)
      .find((level) => starsFor(currentLandIndex, level) === 0);
    levelList.innerHTML = Array.from({ length: LEVELS_PER_LAND }, (_, level) => {
      const unlocked = levelUnlocked(currentLandIndex, level);
      const stars = starsFor(currentLandIndex, level);
      const earned = stars > 0;
      const isNext = level === nextLevel;
      return `
        <button class="level-button academy-level-card ${unlocked ? "" : "level-locked"} ${earned ? "level-complete" : ""} ${isNext ? "level-next" : ""}" type="button" data-level="${level}" ${unlocked ? "" : 'aria-disabled="true"'} aria-label="Level ${level + 1}. ${earned ? "Three stars earned." : "Ready to play."}">
          <span class="academy-level-number">${level + 1}</span>
          <span class="academy-level-label">Level ${level + 1}</span>
          <span class="academy-level-stars ${earned ? "earned" : ""}" aria-hidden="true"><i>★</i><i>★</i><i>★</i></span>
          ${isNext ? '<span class="academy-level-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg></span>' : ""}
          ${unlocked ? "" : '<span class="academy-level-lock" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#i-lock"></use></svg></span>'}
        </button>`;
    }).join("");
    $$(".academy-level-card").forEach((button) => {
      button.addEventListener("click", () => {
        const level = Number(button.dataset.level);
        if (levelUnlocked(currentLandIndex, level)) startLevel(currentLandIndex, level);
        else {
          window.PoppyAudio?.ensureContext();
          narrate("locked");
          announce("Finish the level before this one to open it.");
          button.classList.remove("nudge");
          void button.offsetWidth;
          button.classList.add("nudge");
        }
      });
      button.addEventListener("pointerdown", (event) => sparkleAt(event.clientX, event.clientY, 4, 40));
    });
  }

  function startLevel(landIndex, levelIndex, options = {}) {
    activityRun += 1;
    closeCelebration(false);
    currentLandIndex = landIndex;
    currentLevelIndex = levelIndex;
    currentRoundIndex = 0;
    currentRounds = createRounds(landIndex, levelIndex);
    currentRound = null;
    roundResolved = false;
    window.clearTimeout(promptTimer);
    window.clearTimeout(rewardTimer);
    window.clearTimeout(hintTimer);
    window.PoppyAudio?.stopNarration();
    gameScreen.dataset.land = LANDS[landIndex].id;
    document.body.dataset.landTheme = LANDS[landIndex].id;
    document.body.dataset.screen = "game";
    gameLevelChip.textContent = `Level ${levelIndex + 1} · ${LANDS[landIndex].name}`;
    roundProgress.innerHTML = Array.from({ length: ROUNDS_PER_LEVEL }, () => '<span class="round-dot" aria-hidden="true">★</span>').join("");
    showScreen("game");
    window.PoppyAudio?.ensureContext();
    renderRound();
    if (options.intro !== false && !FAST) window.setTimeout(() => narrate(LANDS[landIndex].intro), 350);
    announce(`${LANDS[landIndex].name}, level ${levelIndex + 1}. ${LANDS[landIndex].focus}.`);
  }

  function roundInstruction(round) {
    return round.instruction;
  }

  function renderRound() {
    roundResolved = false;
    currentRound = currentRounds[currentRoundIndex];
    window.clearTimeout(promptTimer);
    window.clearTimeout(rewardTimer);
    window.clearTimeout(hintTimer);
    roundReward.hidden = true;
    roundReward.classList.remove("show");
    roundChoices.hidden = false;
    roundChoices.className = `round-choices skin-${currentRound.skin || "cards"}`;
    roundTarget.className = "round-target";
    roundTarget.innerHTML = "";
    updateRoundProgress();
    gameInstructionText.textContent = roundInstruction(currentRound);
    currentPromptKeys = currentRound.promptKeys || [];

    renderTarget(currentRound);
    renderChoices(currentRound);
    promptTimer = window.setTimeout(playPrompt, FAST ? 40 : 380);
    scheduleHint();
  }

  function updateRoundProgress() {
    [...roundProgress.children].forEach((dot, index) => {
      dot.classList.toggle("done", index < currentRoundIndex);
      dot.classList.toggle("current", index === currentRoundIndex);
    });
    roundProgress.setAttribute("aria-label", `${currentRoundIndex} of ${ROUNDS_PER_LEVEL} rounds done`);
  }

  function renderTarget(round) {
    if (round.kind === "count") {
      roundTarget.classList.add("count-target");
      const scene = document.createElement("div");
      scene.className = "count-scene";
      for (let index = 0; index < round.count; index += 1) {
        const image = document.createElement("img");
        image.src = round.animal.image;
        image.alt = "";
        image.draggable = false;
        image.className = "count-animal";
        image.style.setProperty("--i", String(index));
        scene.appendChild(image);
      }
      roundTarget.appendChild(scene);
      const caption = document.createElement("span");
      caption.className = "count-caption";
      caption.textContent = `Count the ${round.animal.plural}!`;
      roundTarget.appendChild(caption);
      return;
    }
    if (round.targetNumber) {
      roundTarget.classList.add("numeral-target");
      roundTarget.innerHTML = `<span class="target-caption">${round.targetCaption || "find this many"}</span><strong class="big-numeral">${round.targetNumber}</strong>`;
      return;
    }
    if (round.targetLetter) {
      roundTarget.classList.add("letter-target");
      roundTarget.innerHTML = `<span class="target-caption">${round.targetCaption || "tap the same"}</span><strong class="target-letter">${round.targetLetter}</strong>`;
      return;
    }
    roundTarget.classList.add("listen-target");
    roundTarget.innerHTML = `
      <span class="listen-orb" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#i-sound"></use></svg></span>
      <span class="listen-label">Listen!</span>`;
  }

  function renderChoices(round) {
    roundChoices.innerHTML = "";
    if (round.mode === "letters") {
      roundChoices.classList.add(round.kind === "letter-picture" ? "choices-pictures" : "choices-letters");
      round.choices.forEach((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice-button choice-letter";
        button.dataset.value = String(choice.value);
        button.dataset.kind = round.kind;
        button.dataset.correct = choice.correct ? "true" : "false";
        button.setAttribute("aria-label", choice.label);
        if (round.kind === "letter-picture") {
          button.classList.add("choice-picture");
          button.innerHTML = `<img src="${choice.image}" alt="" draggable="false"><span class="visually-hidden">${choice.label}</span>`;
        } else {
          button.innerHTML = `<span class="choice-glyph">${choice.label}</span>`;
        }
        button.addEventListener("click", () => handleChoice(button, choice.value));
        button.addEventListener("pointerdown", (event) => rippleAt(event.clientX, event.clientY, "#ffe7a8"));
        roundChoices.appendChild(button);
      });
      return;
    }
    if (round.mode === "numbers") {
      roundChoices.classList.add(round.kind === "group" ? "choices-groups" : "choices-numbers");
      round.choices.forEach((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice-button choice-number";
        button.dataset.value = String(choice.value);
        button.dataset.kind = round.kind;
        button.dataset.correct = choice.correct ? "true" : "false";
        button.setAttribute("aria-label", round.kind === "group" ? `${choice.value} stars` : `Number ${choice.value}`);
        if (round.kind === "group") {
          button.classList.add("choice-group");
          button.innerHTML = `<span class="group-icons" aria-hidden="true">${"<i>★</i>".repeat(choice.value)}</span><span class="visually-hidden">${choice.value}</span>`;
        } else {
          button.innerHTML = `<span class="choice-glyph numeral-glyph">${choice.value}</span>`;
        }
        button.addEventListener("click", () => handleChoice(button, choice.value));
        button.addEventListener("pointerdown", (event) => rippleAt(event.clientX, event.clientY, "#d8c4f5"));
        roundChoices.appendChild(button);
      });
      return;
    }
    roundChoices.classList.add("choices-pictures");
    round.choices.forEach((choice) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-button choice-picture choice-animal";
      button.dataset.value = String(choice.value);
      button.dataset.kind = round.kind;
      button.dataset.correct = choice.correct ? "true" : "false";
      button.setAttribute("aria-label", choice.label);
      button.innerHTML = `<img src="${choice.image}" alt="" draggable="false"><span class="visually-hidden">${choice.label}</span>`;
      button.addEventListener("click", () => handleChoice(button, choice.value));
      button.addEventListener("pointerdown", (event) => rippleAt(event.clientX, event.clientY, "#ffd9e8"));
      roundChoices.appendChild(button);
    });
  }

  function playPrompt() {
    if (!currentRound || roundResolved || currentScreen !== "game") return;
    narrate(currentPromptKeys);
  }

  function scheduleHint() {
    window.clearTimeout(hintTimer);
    if (FAST || currentLevelIndex !== 0 || currentRoundIndex > 1) return;
    hintTimer = window.setTimeout(() => {
      if (roundResolved || currentScreen !== "game" || !currentRound) return;
      const correct = roundChoices.querySelector('.choice-button[data-correct="true"]');
      if (!correct || correct.classList.contains("hint")) return;
      correct.classList.add("hint");
      roundChoices.classList.add("has-hint");
      narrate("tap-same");
    }, 4500);
  }

  function handleChoice(button, value) {
    if (roundResolved || !currentRound) return;
    if (value === currentRound.answer) {
      roundResolved = true;
      window.clearTimeout(hintTimer);
      button.classList.add("correct");
      const check = document.createElement("span");
      check.className = "choice-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = "✓";
      button.appendChild(check);
      roundChoices.classList.add("answered");
      [...roundChoices.children].forEach((choice) => { choice.disabled = true; });
      const bounds = button.getBoundingClientRect();
      burstAround(button, 12);
      floatJoy("✦", bounds.left + bounds.width / 2, bounds.top + 20, 3);
      window.PoppyAudio?.correct(currentRoundIndex);
      haptic([12, 34, 16]);
      gameInstructionText.textContent = PRAISE_TEXT[currentRoundIndex % PRAISE_TEXT.length];
      // Say the letter, number, or animal right away, then reveal the reward.
      const confirmKeys = currentRound.reward.keys;
      if (FAST) {
        rewardTimer = window.setTimeout(() => showReward(true), 60);
      } else {
        let spoken = false;
        let minimumDone = false;
        let shown = false;
        const revealReward = () => {
          if (shown || !roundResolved || currentScreen !== "game") return;
          shown = true;
          window.clearTimeout(rewardTimer);
          showReward(true);
        };
        const maybeReveal = () => {
          if (minimumDone && spoken) revealReward();
        };
        window.PoppyAudio?.narrateSequence(confirmKeys, () => { spoken = true; maybeReveal(); });
        window.setTimeout(() => { minimumDone = true; maybeReveal(); }, 1500);
        rewardTimer = window.setTimeout(revealReward, 7000);
      }
    } else {
      button.classList.add("wrong");
      window.PoppyAudio?.miss();
      haptic(7);
      rippleAt(button.getBoundingClientRect().left + button.offsetWidth / 2, button.getBoundingClientRect().top + button.offsetHeight / 2, "#d9b8ef");
      gameInstructionText.textContent = "Good try! Let's listen again.";
      let retried = false;
      const retry = () => {
        if (retried) return;
        retried = true;
        button.classList.remove("wrong");
        if (!roundResolved) {
          gameInstructionText.textContent = roundInstruction(currentRound);
          playPrompt();
        }
      };
      window.PoppyAudio?.narrateSequence(["try-again"], retry);
      window.setTimeout(retry, 2800);
    }
  }

  function showReward(alreadySpoken = false) {
    const round = currentRound;
    if (!round || !roundResolved || currentScreen !== "game") return;
    const reward = round.reward;
    roundChoices.hidden = true;
    renderRewardVisual(reward.visual);
    rewardTitle.textContent = reward.title;
    rewardSubtitle.textContent = reward.subtitle;
    roundReward.hidden = false;
    requestAnimationFrame(() => roundReward.classList.add("show"));
    gameInstructionText.textContent = reward.title;
    window.PoppyAudio?.ensureContext();
    if (FAST) {
      rewardTimer = window.setTimeout(() => { if (roundResolved) advanceRound(); }, 60);
      return;
    }
    let finished = false;
    let audioDone = alreadySpoken;
    let minDone = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(rewardTimer);
      if (roundResolved) advanceRound();
    };
    const maybeFinish = () => {
      if (audioDone && minDone) finish();
    };
    if (!alreadySpoken) {
      window.PoppyAudio?.narrateSequence(reward.keys, () => { audioDone = true; maybeFinish(); });
    }
    // Keep the reward card up long enough to read, even when the clip is short.
    window.setTimeout(() => { minDone = true; maybeFinish(); }, 2200);
    rewardTimer = window.setTimeout(finish, 12000);
  }

  function renderRewardVisual(visual) {
    rewardVisual.innerHTML = "";
    rewardVisual.className = `reward-visual reward-${visual.type}`;
    if (visual.type === "image") {
      const image = document.createElement("img");
      image.src = visual.src;
      image.alt = "";
      image.draggable = false;
      rewardVisual.appendChild(image);
      return;
    }
    if (visual.type === "letter") {
      rewardVisual.innerHTML = `<span class="reward-letter">${visual.letter}</span><span class="reward-word">${visual.word}</span>`;
      return;
    }
    rewardVisual.innerHTML = `<span class="reward-number">${visual.number}</span><span class="reward-word">${visual.word}</span>`;
  }

  function advanceRound() {
    if (!currentRound) return;
    currentRoundIndex += 1;
    updateRoundProgress();
    if (currentRoundIndex >= currentRounds.length) {
      completeLevel();
      return;
    }
    window.setTimeout(() => {
      if (currentScreen === "game") renderRound();
    }, FAST ? 40 : 260);
  }

  function completeLevel() {
    const land = LANDS[currentLandIndex];
    const wasComplete = starsFor(currentLandIndex, currentLevelIndex) > 0;
    setStars(currentLandIndex, currentLevelIndex, 3);
    let newSticker = null;
    let newBadge = null;

    const completed = Array.from({ length: LANDS.length * LEVELS_PER_LAND }, (_, index) => {
      const landIndex = Math.floor(index / LEVELS_PER_LAND);
      const levelIndex = index % LEVELS_PER_LAND;
      return starsFor(landIndex, levelIndex) > 0;
    }).filter(Boolean).length;

    if (!wasComplete && completed % STICKER_EVERY === 0) {
      const stickerIndex = Math.min(ANIMALS.length - 1, Math.floor(completed / STICKER_EVERY) - 1);
      const animal = ANIMALS[stickerIndex];
      if (animal && !progress.stickers.includes(animal.id)) {
        progress.stickers.push(animal.id);
        newSticker = animal;
      }
    }

    if (completedLevels(currentLandIndex) === LEVELS_PER_LAND && !progress.badges.includes(land.id)) {
      progress.badges.push(land.id);
      newBadge = land;
    }
    saveProgress();

    const allDone = totalStars() >= LANDS.length * LEVELS_PER_LAND * 3 && progress.badges.length === LANDS.length;
    celebrationContext = {
      land: currentLandIndex,
      level: currentLevelIndex,
      next: nextLevelAfter(currentLandIndex, currentLevelIndex),
      newSticker,
      newBadge,
    };

    window.PoppyAudio?.stopNarration();
    confetti();
    haptic([14, 50, 18, 50, 26]);
    for (let index = 0; index < 4; index += 1) {
      window.setTimeout(() => {
        sparkleAt(window.innerWidth * (0.18 + Math.random() * 0.64), window.innerHeight * (0.18 + Math.random() * 0.5), 10, 120);
      }, 180 + index * 160);
    }
    window.PoppyAudio?.celebrate();

    let message;
    if (allDone) message = "You finished every land in Rainbow Academy! You are a learning princess!";
    else if (newBadge) message = `You finished ${land.name}! A new land medal is yours!`;
    else if (newSticker) message = `Three stars for ${land.name}! You found a new animal sticker!`;
    else message = `Three stars for ${land.name}, level ${currentLevelIndex + 1}!`;
    celebrationTitle.textContent = allDone ? "Rainbow Academy complete!" : "Hooray!";
    celebrationMessage.textContent = message;

    if (newSticker) showCelebrationReward("sticker", newSticker);
    else if (newBadge) showCelebrationReward("badge", newBadge);
    else celebrationSticker.hidden = true;

    if (allDone) {
      nextLevelButton.querySelector("span").textContent = "Back to the lands";
    } else if (celebrationContext.next) {
      nextLevelButton.querySelector("span").textContent = "Next level";
    } else {
      nextLevelButton.querySelector("span").textContent = "Back to the lands";
    }

    celebration.hidden = false;
    screens[ "home" ].inert = false;
    document.getElementById("main-content").inert = true;
    document.querySelector(".topbar").inert = true;

    const narration = ["level-complete"];
    if (newBadge) narration.push("land-complete");
    if (newSticker) narration.push("sticker-earned");
    if (allDone) narration.push("academy-complete");
    if (!FAST) window.setTimeout(() => window.PoppyAudio?.narrateSequence(narration), 500);
    announce(message);
    renderHome();
    if (currentScreen === "levels" || currentScreen === "game") renderLevelList();
    window.setTimeout(() => nextLevelButton.focus({ preventScroll: true }), 120);
  }

  function showCelebrationReward(type, data) {
    celebrationSticker.hidden = false;
    celebrationStickerVisual.innerHTML = "";
    if (type === "sticker") {
      celebrationStickerTitle.textContent = "New animal sticker!";
      celebrationStickerName.textContent = data.name;
      const image = document.createElement("img");
      image.src = data.image;
      image.alt = "";
      image.draggable = false;
      celebrationStickerVisual.appendChild(image);
    } else {
      celebrationStickerTitle.textContent = "New land medal!";
      celebrationStickerName.textContent = data.name;
      celebrationStickerVisual.innerHTML = `<span class="celebration-medal"><svg viewBox="${data.iconViewBox}"><use href="#${data.icon}"></use></svg></span>`;
    }
  }

  function closeCelebration(restoreFocus = true) {
    const wasOpen = !celebration.hidden;
    celebration.hidden = true;
    document.getElementById("main-content").inert = false;
    document.querySelector(".topbar").inert = false;
    if (wasOpen && restoreFocus) homeButton.focus({ preventScroll: true });
  }

  function renderStickerBook() {
    const collected = new Set(progress.stickers);
    stickerGrid.innerHTML = ANIMALS.map((animal, index) => {
      const has = collected.has(animal.id);
      return `
        <button class="sticker-slot ${has ? "collected" : "sticker-locked"}" type="button" data-animal="${animal.id}" ${has ? "" : 'aria-disabled="true"'} aria-label="${has ? animal.name : `Sticker ${index + 1}, still to find`}">
          <span class="sticker-image"><img src="${animal.image}" alt="" draggable="false" ${has ? "" : 'class="silhouette"'}></span>
          <span class="sticker-name">${has ? animal.name : "?"}</span>
          ${has ? "" : '<span class="sticker-lock" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#i-lock"></use></svg></span>'}
        </button>`;
    }).join("");
    const badges = new Set(progress.badges);
    badgeGrid.innerHTML = LANDS.map((land) => {
      const has = badges.has(land.id);
      return `
        <div class="badge-slot ${has ? "collected" : "sticker-locked"}" role="listitem" aria-label="${land.name} ${has ? "medal earned" : "medal not yet earned"}">
          <span class="badge-icon"><svg viewBox="${land.iconViewBox}" aria-hidden="true"><use href="#${land.icon}"></use></svg></span>
          <span class="badge-name">${land.name}</span>
          ${has ? '<svg class="badge-medal" viewBox="0 0 64 64" aria-hidden="true"><use href="#i-medal"></use></svg>' : '<svg class="badge-lock" viewBox="0 0 48 48" aria-hidden="true"><use href="#i-lock"></use></svg>'}
        </div>`;
    }).join("");
    animalStickerCount.textContent = `${progress.stickers.length} / ${ANIMALS.length}`;
    badgeStickerCount.textContent = `${progress.badges.length} / ${LANDS.length}`;
    $$(".sticker-slot.collected").forEach((button) => {
      button.addEventListener("click", () => {
        const animal = ANIMAL_BY_ID[button.dataset.animal];
        if (!animal) return;
        window.PoppyAudio?.ensureContext();
        window.PoppyAudio?.narrate(`animal-fact-${animal.id}`);
        burstAround(button, 6);
        haptic(8);
      });
    });
  }

  function openStickerBook() {
    window.PoppyAudio?.stopNarration();
    renderStickerBook();
    showScreen("stickers");
    window.PoppyAudio?.ensureContext();
    narrate("sticker-book");
    announce("Your treasure book.");
  }

  function updateSoundButton() {
    const on = window.PoppyAudio?.isEnabled() !== false;
    soundButton.setAttribute("aria-pressed", String(on));
    soundButton.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
    soundIcon.setAttribute("href", on ? "#i-sound" : "#i-muted");
  }

  function createAmbientMotes() {
    const symbols = ["✦", "✧", "•", "✦"];
    for (let index = 0; index < 18; index += 1) {
      const mote = document.createElement("span");
      mote.className = "ambient-mote";
      mote.textContent = symbols[index % symbols.length];
      mote.style.left = `${Math.random() * 100}%`;
      mote.style.bottom = `${-10 - Math.random() * 20}%`;
      mote.style.setProperty("--mote-size", `${8 + Math.random() * 14}px`);
      mote.style.setProperty("--mote-time", `${15 + Math.random() * 15}s`);
      mote.style.setProperty("--mote-drift", `${-40 + Math.random() * 80}px`);
      mote.style.animationDelay = `${-Math.random() * 18}s`;
      ambientLayer.appendChild(mote);
    }
  }

  // Wire up persistent chrome and navigation.
  $("#game-prompt-button").addEventListener("click", () => {
    window.PoppyAudio?.ensureContext();
    playPrompt();
  });
  homeButton.addEventListener("click", openHome);
  $("[data-open-map]").addEventListener("click", () => {
    window.PoppyAudio?.ensureContext();
    openMap();
  });
  continueButton.addEventListener("click", () => {
    window.PoppyAudio?.ensureContext();
    const target = nextTarget();
    startLevel(target.land, target.level, { intro: false });
  });
  stickerButton.addEventListener("click", () => {
    window.PoppyAudio?.ensureContext();
    openStickerBook();
  });
  $("#sticker-back").addEventListener("click", openHome);
  $("#back-to-map").addEventListener("click", openMap);
  nextLevelButton.addEventListener("click", () => {
    window.PoppyAudio?.ensureContext();
    const context = celebrationContext;
    closeCelebration(false);
    if (context && context.next) startLevel(context.next.land, context.next.level, { intro: false });
    else openMap();
  });
  playAgainButton.addEventListener("click", () => {
    window.PoppyAudio?.ensureContext();
    const context = celebrationContext;
    closeCelebration(false);
    if (context) startLevel(context.land, context.level, { intro: false });
  });
  celebrationHomeButton.addEventListener("click", () => {
    closeCelebration(false);
    openHome();
  });
  soundButton.addEventListener("click", () => {
    window.PoppyAudio?.toggle();
    updateSoundButton();
    if (window.PoppyAudio?.isEnabled()) {
      window.PoppyAudio?.ensureContext();
      window.PoppyAudio?.flip();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.matches(".choice-button, .sticker-slot, .prompt-replay, .round-button")) return;
    window.PoppyAudio?.tick();
  }, { passive: true });
  document.addEventListener("contextmenu", (event) => event.preventDefault());
  document.addEventListener("dragstart", (event) => event.preventDefault());

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !celebration.hidden) closeCelebration(true);
  });

  updateSoundButton();
  createAmbientMotes();
  renderHome();
  renderStickerBook();
  showScreen("home");
  announce("Princess Poppy's Rainbow Academy. Tap continue to play.");

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
