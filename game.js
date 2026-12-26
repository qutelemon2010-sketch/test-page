const SAVE_KEY = "cosmic_genesis_save_v1";

const STAGES = [
  { name: "宇宙の塵", evolveCost: 0, baseMult: 1, desc: "何もない暗闇から最初のチリを集める段階。" },
  { name: "分子雲", evolveCost: 220, baseMult: 1.8, desc: "ガスとチリが重力で集まり始めた巨大な雲。" },
  { name: "原始星", evolveCost: 1800, baseMult: 3.2, desc: "中心がギュッと圧縮され、高温で光り始めた太陽のたまご。" },
  { name: "太陽（誕生！）", evolveCost: 10000, baseMult: 6.5, desc: "核融合に点火！ついに恒星が誕生し、太陽系づくりが始まる。" }
];

const GENERATORS = [
  {
    id: "dust",
    name: "宇宙の塵",
    baseCost: 15,
    costScale: 1.17,
    baseSps: 3.5,
    unlockStage: 0,
    fact: "超新星爆発などで宇宙にまき散らされた、惑星や星の材料。"
  },
  {
    id: "mercury",
    name: "水星",
    baseCost: 4500,
    costScale: 1.18,
    baseSps: 24,
    unlockStage: 3,
    fact: "太陽に一番近い岩石惑星。昼と夜の温度差がとても激しい。"
  },
  {
    id: "venus",
    name: "金星",
    baseCost: 85000,
    costScale: 1.19,
    baseSps: 140,
    unlockStage: 3,
    fact: "分厚い二酸化炭素の雲による温室効果で、表面はとても高温。"
  },
  {
    id: "earth",
    name: "地球",
    baseCost: 1600000,
    costScale: 1.2,
    baseSps: 820,
    unlockStage: 3,
    fact: "液体の水と大気を持ち、生命が誕生した奇跡の惑星。"
  },
  {
    id: "mars",
    name: "火星",
    baseCost: 35000000,
    costScale: 1.21,
    baseSps: 4800,
    unlockStage: 3,
    fact: "酸化鉄を多く含む赤い大地と、太陽系最大の火山オリンポス山を持つ。"
  },
  {
    id: "jupiter",
    name: "木星",
    baseCost: 850000000,
    costScale: 1.22,
    baseSps: 29000,
    unlockStage: 3,
    fact: "太陽系最大のガス惑星。巨大な渦「大赤斑」が何百年も続いている。"
  },
  {
    id: "saturn",
    name: "土星",
    baseCost: 22000000000,
    costScale: 1.23,
    baseSps: 180000,
    unlockStage: 3,
    fact: "氷と岩石の無数の粒でできた、美しく大きなリングが特徴の惑星。"
  },
  {
    id: "uranus",
    name: "天王星",
    baseCost: 600000000000,
    costScale: 1.24,
    baseSps: 1150000,
    unlockStage: 3,
    fact: "自転軸がほぼ横倒しになっている、青緑色の氷巨大惑星。"
  },
  {
    id: "neptune",
    name: "海王星",
    baseCost: 18000000000000,
    costScale: 1.25,
    baseSps: 7500000,
    unlockStage: 3,
    fact: "太陽系の最も外側にある青い惑星。非常に強い嵐が吹いている。"
  }
];

const UPGRADES = [
  { id: "click1", name: "静電気の凝集", cost: 45, unlockAt: 0, desc: "クリック獲得量 ×1.8", type: "click", mult: 1.8 },
  { id: "dust1", name: "微粒子の衝突", cost: 110, unlockAt: 40, desc: "宇宙の塵の生産量 ×2.2", type: "gen", target: "dust", mult: 2.2 },
  { id: "evo_cloud", name: "分子雲の形成", cost: 260, unlockAt: 180, desc: "全体の生産量 ×1.5", type: "all", mult: 1.5 },
  { id: "dust2", name: "星間ガスの渦", cost: 750, unlockAt: 500, desc: "宇宙の塵の生産量 ×2.4", type: "gen", target: "dust", mult: 2.4 },
  { id: "click2", name: "重力アシスト", cost: 1400, unlockAt: 900, desc: "クリック獲得量 ×2.2", type: "click", mult: 2.2 },
  { id: "evo_proto", name: "原始星の点火", cost: 2400, unlockAt: 1600, desc: "全体の生産量 ×1.7", type: "all", mult: 1.7 },
  { id: "evo_sun", name: "恒星（太陽）の誕生", cost: 10000, unlockAt: 7500, desc: "全体の生産量 ×2.0", type: "all", mult: 2.0 },
  { id: "merc1", name: "灼熱のコア", cost: 22000, unlockAt: 14000, desc: "水星の生産量 ×2.2", type: "gen", target: "mercury", mult: 2.2 },
  { id: "click3", name: "プラズマ集束", cost: 65000, unlockAt: 40000, desc: "クリック獲得量 ×2.5", type: "click", mult: 2.5 },
  { id: "venus1", name: "濃密な大気", cost: 450000, unlockAt: 280000, desc: "金星の生産量 ×2.2", type: "gen", target: "venus", mult: 2.2 },
  { id: "inner1", name: "岩石惑星の集積", cost: 1200000, unlockAt: 750000, desc: "水星・金星・地球の生産量 ×1.8", type: "multiGen", targets: ["mercury", "venus", "earth"], mult: 1.8 },
  { id: "earth1", name: "生命のオアシス", cost: 8500000, unlockAt: 5000000, desc: "地球の生産量 ×2.4", type: "gen", target: "earth", mult: 2.4 },
  { id: "all1", name: "太陽風ブースト", cost: 25000000, unlockAt: 15000000, desc: "全体の生産量 ×1.7", type: "all", mult: 1.7 },
  { id: "mars1", name: "赤き大地の鉱脈", cost: 180000000, unlockAt: 110000000, desc: "火星の生産量 ×2.4", type: "gen", target: "mars", mult: 2.4 },
  { id: "click4", name: "特異点タップ", cost: 550000000, unlockAt: 350000000, desc: "クリック獲得量 ×3.0", type: "click", mult: 3.0 },
  { id: "outer1", name: "外惑星ガスの降着", cost: 4500000000, unlockAt: 2800000000, desc: "火星以降の生産量 ×2.0", type: "multiGen", targets: ["mars", "jupiter", "saturn", "uranus", "neptune"], mult: 2.0 },
  { id: "jup1", name: "大赤斑の嵐", cost: 15000000000, unlockAt: 9000000000, desc: "木星の生産量 ×2.4", type: "gen", target: "jupiter", mult: 2.4 },
  { id: "sat1", name: "氷のリング拡張", cost: 400000000000, unlockAt: 250000000000, desc: "土星の生産量 ×2.4", type: "gen", target: "saturn", mult: 2.4 },
  { id: "all2", name: "銀河磁場共鳴", cost: 1800000000000, unlockAt: 1000000000000, desc: "全体の生産量 ×1.8", type: "all", mult: 1.8 },
  { id: "ura1", name: "横倒し自転の謎", cost: 12000000000000, unlockAt: 7000000000000, desc: "天王星の生産量 ×2.4", type: "gen", target: "uranus", mult: 2.4 },
  { id: "nep1", name: "最果ての超暴風", cost: 350000000000000, unlockAt: 200000000000000, desc: "海王星の生産量 ×2.6", type: "gen", target: "neptune", mult: 2.6 }
];

let buyMode = "1"; // "1" | "10" | "max"

function defaultState() {
  return {
    stardust: 0,
    maxRunStardust: 0,
    stage: 0,
    gens: {
      dust: 0,
      mercury: 0,
      venus: 0,
      earth: 0,
      mars: 0,
      jupiter: 0,
      saturn: 0,
      uranus: 0,
      neptune: 0
    },
    upgrades: {},
    supernovaCount: 0,
    bigBangCount: 0,
    prestigeMult: 1,
    prestigeExp: 1,
    settings: {
      scientific: false,
      bgmVolume: 0.3,
      sfxVolume: 0.5
    }
  };
}

let state = loadGame();

// --- Web Audio API ---
let audioCtx = null;
let bgmGain = null;
let bgmStarted = false;

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  if (!bgmStarted && audioCtx) {
    startBgm();
  }
}

function startBgm() {
  bgmStarted = true;
  bgmGain = audioCtx.createGain();
  bgmGain.gain.value = state.settings.bgmVolume * 0.08;
  bgmGain.connect(audioCtx.destination);

  [110, 164.81, 220].forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    osc.type = i === 0 ? "sine" : "triangle";
    osc.frequency.value = freq;
    const g = audioCtx.createGain();
    g.gain.value = i === 0 ? 0.5 : 0.2;
    osc.connect(g);
    g.connect(bgmGain);
    osc.start();
  });
}

function updateBgmVolume() {
  if (bgmGain && audioCtx) {
    bgmGain.gain.setTargetAtTime(state.settings.bgmVolume * 0.08, audioCtx.currentTime, 0.05);
  }
}

function playSfx(type) {
  if (state.settings.sfxVolume <= 0) return;
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const vol = state.settings.sfxVolume * 0.2;

  if (type === "click") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.start(now);
    osc.stop(now + 0.09);
  } else if (type === "buy") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(660, now + 0.06);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.start(now);
    osc.stop(now + 0.18);
  } else if (type === "evolve") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);
    gain.gain.setValueAtTime(vol * 0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.start(now);
    osc.stop(now + 0.46);
  } else if (type === "prestige") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.6);
    gain.gain.setValueAtTime(vol * 1.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
    osc.start(now);
    osc.stop(now + 0.68);
  }
}

// --- 数値フォーマット ---
function formatNum(num) {
  if (!isFinite(num)) return "∞";
  if (num < 1000) return Math.floor(num).toLocaleString("en-US");
  if (state.settings.scientific) {
    return num.toExponential(2).replace("+", "");
  }
  const units = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc"];
  const idx = Math.floor(Math.log10(Math.abs(num)) / 3);
  if (idx >= units.length) {
    return num.toExponential(2).replace("+", "");
  }
  const scaled = num / Math.pow(1000, idx);
  return scaled.toFixed(2) + units[idx];
}

// --- 計算ロジック ---
function getGenSingleCostAtLevel(gen, level) {
  return Math.floor(gen.baseCost * Math.pow(gen.costScale, level));
}

function getGenCost(gen) {
  const level = state.gens[gen.id] || 0;
  return getGenSingleCostAtLevel(gen, level);
}

function getGenBulkPurchase(gen, mode = buyMode, budget = state.stardust) {
  const startLv = state.gens[gen.id] || 0;

  if (mode === "max") {
    let count = 0;
    let totalCost = 0;
    while (count < 5000) {
      const nextCost = getGenSingleCostAtLevel(gen, startLv + count);
      if (totalCost + nextCost > budget) break;
      totalCost += nextCost;
      count += 1;
    }
    if (count > 0) {
      return { count, totalCost, canBuy: true, isMaxEmpty: false };
    }
    const nextSingleCost = getGenSingleCostAtLevel(gen, startLv);
    return { count: 0, totalCost: nextSingleCost, canBuy: false, isMaxEmpty: true };
  }

  const targetCount = mode === "10" ? 10 : 1;
  let totalCost = 0;
  for (let i = 0; i < targetCount; i++) {
    totalCost += getGenSingleCostAtLevel(gen, startLv + i);
  }
  return {
    count: targetCount,
    totalCost,
    canBuy: budget >= totalCost,
    isMaxEmpty: false
  };
}

function getGenMult(genId) {
  let mult = STAGES[state.stage].baseMult;
  for (const upg of UPGRADES) {
    if (!state.upgrades[upg.id]) continue;
    if (upg.type === "gen" && upg.target === genId) mult *= upg.mult;
    if (upg.type === "multiGen" && upg.targets.includes(genId)) mult *= upg.mult;
    if (upg.type === "all") mult *= upg.mult;
  }
  return mult;
}

function getBaseSps() {
  let total = 0;
  for (const gen of GENERATORS) {
    const level = state.gens[gen.id] || 0;
    if (level > 0) {
      total += gen.baseSps * level * getGenMult(gen.id);
    }
  }
  return total;
}

function applyPrestigeFormula(baseVal) {
  if (baseVal <= 0) return 0;
  const multiplied = baseVal * state.prestigeMult;
  return Math.pow(multiplied, state.prestigeExp);
}

function getTotalSps() {
  return applyPrestigeFormula(getBaseSps());
}

function getClickPower() {
  let base = 1.5 + (state.stage * 1.2);
  for (const upg of UPGRADES) {
    if (state.upgrades[upg.id] && upg.type === "click") {
      base *= upg.mult;
    }
  }
  return applyPrestigeFormula(base);
}

function isUpgradeUnlocked(upg) {
  const req = upg.unlockAt || 0;
  return state.maxRunStardust >= req;
}

function getSupernovaReward() {
  const canDo = (state.gens.earth || 0) >= 1 && state.maxRunStardust >= 2000000;
  if (!canDo) return { canDo: false, newMult: state.prestigeMult, newExp: state.prestigeExp };

  const logVal = Math.log10(state.maxRunStardust);
  const addMult = Math.max(0.5, (logVal - 5) * 0.5);
  const addExp = 0.02 + Math.max(0, logVal - 6) * 0.005;

  return {
    canDo: true,
    newMult: state.prestigeMult + addMult,
    newExp: Math.min(1.5, state.prestigeExp + addExp),
    addMult,
    addExp
  };
}

function getBigBangReward() {
  const canDo = (state.gens.neptune || 0) >= 1 && state.maxRunStardust >= 1e14;
  const nextCount = (state.bigBangCount || 0) + 1;
  const nextMult = 1 + nextCount * 1.5;
  const nextExp = Math.min(2.0, 1 + nextCount * 0.05);
  return { canDo, nextCount, nextMult, nextExp };
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

// --- ホバーツールチップ ---
let tooltipEl = null;
let activeHoverGetter = null;

function ensureTooltip() {
  if (!tooltipEl) {
    tooltipEl = document.createElement("div");
    tooltipEl.id = "hover-tooltip";
    tooltipEl.className = "hover-tooltip";
    document.body.appendChild(tooltipEl);
  }
  return tooltipEl;
}

function positionTooltip(e) {
  const tip = ensureTooltip();
  if (!tip.classList.contains("show")) return;
  const pad = 14;
  const rect = tip.getBoundingClientRect();
  let left = e.clientX + pad;
  let top = e.clientY + pad;
  if (left + rect.width > window.innerWidth - 8) {
    left = Math.max(8, e.clientX - rect.width - pad);
  }
  if (top + rect.height > window.innerHeight - 8) {
    top = Math.max(8, e.clientY - rect.height - pad);
  }
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function hideTooltip() {
  activeHoverGetter = null;
  if (tooltipEl) tooltipEl.classList.remove("show");
}

function bindHoverTooltip(targetEl, getHtmlFn) {
  targetEl.addEventListener("mouseenter", (e) => {
    const tip = ensureTooltip();
    activeHoverGetter = getHtmlFn;
    tip.innerHTML = getHtmlFn();
    tip.classList.add("show");
    positionTooltip(e);
  });
  targetEl.addEventListener("mousemove", positionTooltip);
  targetEl.addEventListener("mouseleave", hideTooltip);
}

function getUpgradeTooltipHtml(upg) {
  return `
    <div class="tip-title">${upg.name}</div>
    <div class="tip-effect">${upg.desc}</div>
    <div class="tip-sub">コスト：<strong>${formatNum(upg.cost)}</strong></div>
  `;
}

function getGeneratorTooltipHtml(gen) {
  const unlocked = state.stage >= gen.unlockStage;
  const level = state.gens[gen.id] || 0;
  const bulk = getGenBulkPurchase(gen, buyMode, state.stardust);
  const mult = getGenMult(gen.id);
  const spsEach = applyPrestigeFormula(gen.baseSps * mult);
  const spsTotal = spsEach * level;
  const modeLabel = buyMode === "max" ? `MAX（${bulk.count}個）` : `${buyMode}個`;

  return `
    <div class="tip-title">${gen.name}（Lv.${level}）</div>
    <div class="tip-effect">${gen.fact}</div>
    <div class="tip-sub">
      1Lvあたり：約 +${formatNum(spsEach)} / 秒（倍率 ×${mult.toFixed(1)}）<br>
      現在合計：約 +${formatNum(spsTotal)} / 秒<br>
      ${unlocked ? `購入モード（${modeLabel}）：コスト ${formatNum(bulk.totalCost)}` : "太陽誕生で解放"}
    </div>
  `;
}

// --- 固定要素のキャッシュ ---
const genDomMap = {};
const upgDomMap = {};
const mainUpgDomMap = {};

function initLists() {
  const evoEl = document.getElementById("evolution-list");
  if (evoEl) {
    evoEl.innerHTML = "";
    for (const upg of UPGRADES) {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <div class="item-title">
          <span>${upg.name}</span>
          <span class="lv-tag main-upg-status"></span>
        </div>
        <button class="buy-btn main-upg-btn"></button>
      `;
      const btn = card.querySelector(".main-upg-btn");
      btn.addEventListener("click", () => buyUpgrade(upg.id));
      bindHoverTooltip(card, () => getUpgradeTooltipHtml(upg));
      evoEl.appendChild(card);

      mainUpgDomMap[upg.id] = {
        card,
        statusEl: card.querySelector(".main-upg-status"),
        btn
      };
    }
  }

  const planetEl = document.getElementById("planet-list");
  if (planetEl) {
    planetEl.innerHTML = "";
    for (const gen of GENERATORS) {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <div class="item-title">
          <span>${gen.name}</span>
          <span class="lv-tag gen-lv">Lv.0</span>
        </div>
        <div class="item-meta gen-sps"></div>
        <button class="buy-btn gen-btn"></button>
      `;
      const btn = card.querySelector(".gen-btn");
      btn.addEventListener("click", () => buyGenerator(gen.id));
      bindHoverTooltip(card, () => getGeneratorTooltipHtml(gen));
      planetEl.appendChild(card);

      genDomMap[gen.id] = {
        card,
        lvEl: card.querySelector(".gen-lv"),
        spsEl: card.querySelector(".gen-sps"),
        btn
      };
    }
  }

  const upgEl = document.getElementById("upgrade-list");
  if (upgEl) {
    upgEl.innerHTML = "";
    for (const upg of UPGRADES) {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <div class="item-title">
          <span>${upg.name}</span>
          <span class="lv-tag upg-status"></span>
        </div>
        <button class="buy-btn upg-btn"></button>
      `;
      const btn = card.querySelector(".upg-btn");
      btn.addEventListener("click", () => buyUpgrade(upg.id));
      bindHoverTooltip(card, () => getUpgradeTooltipHtml(upg));
      upgEl.appendChild(card);

      upgDomMap[upg.id] = {
        card,
        statusEl: card.querySelector(".upg-status"),
        btn
      };
    }
  }
}

function renderAll() {
  document.getElementById("stardust-val").textContent = formatNum(state.stardust);
  document.getElementById("sps-val").textContent = `${formatNum(getTotalSps())} / 秒`;
  document.getElementById("prestige-stat-val").textContent =
    `×${state.prestigeMult.toFixed(2)} / ^${state.prestigeExp.toFixed(3)}`;
  document.getElementById("stage-label").textContent = `現在の段階：${STAGES[state.stage].name}`;
  document.getElementById("click-power-label").textContent = `1クリック: +${formatNum(getClickPower())}`;

  document.body.dataset.stage = String(state.stage);

  document.querySelectorAll(".buy-mode-btn[data-buy-mode]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.buyMode === buyMode);
  });

  for (const gen of GENERATORS) {
    const dom = genDomMap[gen.id];
    if (!dom) continue;
    const unlocked = state.stage >= gen.unlockStage;
    const level = state.gens[gen.id] || 0;
    const bulk = getGenBulkPurchase(gen, buyMode, state.stardust);
    const canBuy = unlocked && bulk.canBuy;
    const spsEach = applyPrestigeFormula(gen.baseSps * getGenMult(gen.id));

    dom.card.classList.toggle("locked", !unlocked);
    dom.card.classList.toggle("affordable", canBuy);
    dom.lvEl.textContent = `Lv.${level}`;
    dom.spsEl.textContent = `1Lv: +${formatNum(spsEach)} / 秒`;
    dom.btn.disabled = !canBuy;

    if (!unlocked) {
      dom.btn.textContent = "太陽誕生で解放";
    } else if (buyMode === "max") {
      dom.btn.textContent = bulk.isMaxEmpty
        ? `MAX購入不可（${formatNum(bulk.totalCost)}）`
        : `MAX購入（${bulk.count}個・${formatNum(bulk.totalCost)}）`;
    } else if (buyMode === "10") {
      dom.btn.textContent = `10個購入（${formatNum(bulk.totalCost)}）`;
    } else {
      dom.btn.textContent = `購入（${formatNum(bulk.totalCost)}）`;
    }
  }

  for (const upg of UPGRADES) {
    const bought = !!state.upgrades[upg.id];
    const unlocked = isUpgradeUnlocked(upg);
    const visible = !bought && unlocked;
    const canBuy = visible && state.stardust >= upg.cost;
    const btnText = `購入（${formatNum(upg.cost)}）`;

    const mainDom = mainUpgDomMap[upg.id];
    if (mainDom) {
      mainDom.card.style.display = visible ? "" : "none";
      mainDom.card.classList.toggle("affordable", canBuy);
      mainDom.statusEl.textContent = "";
      mainDom.btn.disabled = !canBuy;
      mainDom.btn.textContent = btnText;
    }

    const tabDom = upgDomMap[upg.id];
    if (tabDom) {
      tabDom.card.style.display = visible ? "" : "none";
      tabDom.card.classList.toggle("affordable", canBuy);
      tabDom.statusEl.textContent = "";
      tabDom.btn.disabled = !canBuy;
      tabDom.btn.textContent = btnText;
    }
  }

  if (activeHoverGetter && tooltipEl && tooltipEl.classList.contains("show")) {
    tooltipEl.innerHTML = activeHoverGetter();
  }

  const sn = getSupernovaReward();
  const snBtn = document.getElementById("supernova-btn");
  const snPreview = document.getElementById("supernova-preview");
  if (snBtn && snPreview) {
    snBtn.disabled = !sn.canDo;
    if (sn.canDo) {
      snPreview.textContent =
        `今転生すると：倍率 ×${state.prestigeMult.toFixed(2)} → ×${sn.newMult.toFixed(2)} ／ 指数 ^${state.prestigeExp.toFixed(3)} → ^${sn.newExp.toFixed(3)}`;
    } else {
      snPreview.textContent =
        `地球 Lv.${state.gens.earth || 0}/1 ・ 周回最大スターダスト ${formatNum(state.maxRunStardust)} / ${formatNum(2000000)}`;
    }
  }

  const bb = getBigBangReward();
  const bbBtn = document.getElementById("bigbang-btn");
  const bbPreview = document.getElementById("bigbang-preview");
  if (bbBtn && bbPreview) {
    bbBtn.disabled = !bb.canDo;
    if (bb.canDo) {
      bbPreview.textContent =
        `ビッグバン発動可能！超新星ボーナスをリセットし、倍率 ×${state.prestigeMult.toFixed(2)} → ×${bb.nextMult.toFixed(2)} ／ 指数 ^${state.prestigeExp.toFixed(3)} → ^${bb.nextExp.toFixed(3)} へ再構築します。`;
    } else {
      bbPreview.textContent =
        `海王星 Lv.${state.gens.neptune || 0}/1 ・ 周回最大スターダスト ${formatNum(state.maxRunStardust)} / ${formatNum(1e14)}`;
    }
  }
}

// --- アクション ---
function gainClick() {
  ensureAudio();
  playSfx("click");
  const amount = getClickPower();
  state.stardust += amount;
  if (state.stardust > state.maxRunStardust) {
    state.maxRunStardust = state.stardust;
  }
  checkAutoStageProgress();
  renderAll();
}

function checkAutoStageProgress() {
  while (state.stage < STAGES.length - 1) {
    const next = STAGES[state.stage + 1];
    if (state.maxRunStardust >= next.evolveCost) {
      state.stage += 1;
      playSfx("evolve");
      showToast(`${next.name} に到達しました！`);
    } else {
      break;
    }
  }
}

function buyGenerator(id) {
  const gen = GENERATORS.find((g) => g.id === id);
  if (!gen || state.stage < gen.unlockStage) return;
  const bulk = getGenBulkPurchase(gen, buyMode, state.stardust);
  if (!bulk.canBuy || bulk.count <= 0 || state.stardust < bulk.totalCost) return;
  state.stardust -= bulk.totalCost;
  state.gens[id] = (state.gens[id] || 0) + bulk.count;
  playSfx("buy");
  if (bulk.count > 1) {
    showToast(`${gen.name} を ${bulk.count}個 購入！`);
  }
  renderAll();
}

function buyUpgrade(id) {
  const upg = UPGRADES.find((u) => u.id === id);
  if (!upg || state.upgrades[id] || state.stardust < upg.cost) return;
  state.stardust -= upg.cost;
  state.upgrades[id] = true;
  if (id === "evo_cloud" && state.stage < 1) state.stage = 1;
  if (id === "evo_proto" && state.stage < 2) state.stage = 2;
  if (id === "evo_sun" && state.stage < 3) state.stage = 3;
  hideTooltip();
  playSfx("buy");
  showToast(`アップグレード「${upg.name}」を取得！`);
  renderAll();
}

function doSupernova() {
  const reward = getSupernovaReward();
  if (!reward.canDo) return;
  state.prestigeMult = reward.newMult;
  state.prestigeExp = reward.newExp;
  state.supernovaCount += 1;
  resetRunOnly();
  playSfx("prestige");
  showToast("超新星爆発！新しい周回が始まりました。");
  saveGame();
  renderAll();
}

function doBigBang() {
  const reward = getBigBangReward();
  if (!reward.canDo) return;
  state.bigBangCount = reward.nextCount;
  state.supernovaCount = 0; // 超新星爆発回数をリセット
  state.prestigeMult = reward.nextMult; // 超新星上乗せ分をリセットしビッグバン倍率へ
  state.prestigeExp = reward.nextExp; // 超新星上乗せ分をリセットしビッグバン指数へ
  resetRunOnly();
  playSfx("prestige");
  showToast("ビッグバン！超新星ボーナスがリセットされ、新たな宇宙が誕生しました。");
  saveGame();
  renderAll();
}

function resetRunOnly() {
  state.stardust = 0;
  state.maxRunStardust = 0;
  state.stage = 0;
  for (const key of Object.keys(state.gens)) {
    state.gens[key] = 0;
  }
  state.upgrades = {};
}

// --- セーブ / ロード ---
function saveGame() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      gens: { ...base.gens, ...(parsed.gens || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) }
    };
  } catch {
    return defaultState();
  }
}

// --- イベント登録 ---
document.getElementById("core-btn").addEventListener("click", gainClick);
document.getElementById("supernova-btn").addEventListener("click", doSupernova);
document.getElementById("bigbang-btn").addEventListener("click", doBigBang);

document.querySelectorAll(".buy-mode-btn[data-buy-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    buyMode = btn.dataset.buyMode;
    renderAll();
  });
});

document.querySelectorAll(".tab-btn[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn[data-tab]").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

const sciToggle = document.getElementById("scientific-toggle");
const bgmSlider = document.getElementById("bgm-volume");
const bgmVal = document.getElementById("bgm-volume-val");
const sfxSlider = document.getElementById("sfx-volume");
const sfxVal = document.getElementById("sfx-volume-val");

sciToggle.checked = state.settings.scientific;
bgmSlider.value = Math.round(state.settings.bgmVolume * 100);
bgmVal.textContent = `${bgmSlider.value}%`;
sfxSlider.value = Math.round(state.settings.sfxVolume * 100);
sfxVal.textContent = `${sfxSlider.value}%`;

sciToggle.addEventListener("change", () => {
  state.settings.scientific = sciToggle.checked;
  saveGame();
  renderAll();
});

bgmSlider.addEventListener("input", () => {
  ensureAudio();
  state.settings.bgmVolume = Number(bgmSlider.value) / 100;
  bgmVal.textContent = `${bgmSlider.value}%`;
  updateBgmVolume();
  saveGame();
});

sfxSlider.addEventListener("input", () => {
  state.settings.sfxVolume = Number(sfxSlider.value) / 100;
  sfxVal.textContent = `${sfxSlider.value}%`;
  saveGame();
});

document.getElementById("save-btn").addEventListener("click", () => {
  saveGame();
  showToast("セーブしました！");
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("本当にすべてのデータを消去しますか？")) return;
  localStorage.removeItem(SAVE_KEY);
  state = defaultState();
  sciToggle.checked = state.settings.scientific;
  bgmSlider.value = Math.round(state.settings.bgmVolume * 100);
  bgmVal.textContent = `${bgmSlider.value}%`;
  sfxSlider.value = Math.round(state.settings.sfxVolume * 100);
  sfxVal.textContent = `${sfxSlider.value}%`;
  updateBgmVolume();
  showToast("データをリセットしました。");
  renderAll();
});

setInterval(() => {
  const sps = getTotalSps();
  if (sps > 0) {
    state.stardust += sps / 10;
    if (state.stardust > state.maxRunStardust) {
      state.maxRunStardust = state.stardust;
    }
    checkAutoStageProgress();
    renderAll();
  }
}, 100);

setInterval(saveGame, 5000);

initLists();
renderAll();
