(() => {
  const PROGRAM_JP_MAP = {
    "TOKUTEI GINOU (SSW)": "特定技能",
    "MAGANG (JISSHUUSEI)": "技能実習生",
    "NIHONGO GAKKOU": "日本語学校",
    "KULIAH DI JEPANG": "留学・大学",
    "ENGINEER / GIJINKOKU": "技術・人文知識・国際業務",
  };

  const THEMES = {
    sakura: {
      sky: ["#fff5f7", "#ffe4ec", "#dbeafe"],
      sun: ["#fb7185", "#fda4af"],
      fujiLit: ["#6082c4", "#3b5998", "#1e3a8a"],
      fujiShade: ["#3b5998", "#1e3a8a", "#0f172a"],
      hill: "#93c5fd",
      ink: "#172033",
      muted: "#475569",
      accent: "#be123c",
      badgeBg: "rgba(255, 255, 255, 0.9)",
      badgeBorder: "rgba(190, 18, 60, 0.35)",
    },
    sunset: {
      sky: ["#fff7ed", "#fed7aa", "#fecdd3"],
      sun: ["#ea580c", "#fb923c"],
      fujiLit: ["#9333ea", "#6d28d9", "#312e81"],
      fujiShade: ["#6d28d9", "#312e81", "#1e1b4b"],
      hill: "#f9a8d4",
      ink: "#271722",
      muted: "#644555",
      accent: "#c2410c",
      badgeBg: "rgba(255, 251, 245, 0.9)",
      badgeBorder: "rgba(194, 65, 12, 0.35)",
    },
    indigo: {
      sky: ["#f0f9ff", "#e0f2fe", "#bfdbfe"],
      sun: ["#ef4444", "#fca5a5"],
      fujiLit: ["#3b82f6", "#1e40af", "#0f172a"],
      fujiShade: ["#1e40af", "#0f172a", "#020617"],
      hill: "#60a5fa",
      ink: "#0f172a",
      muted: "#334155",
      accent: "#1d4ed8",
      badgeBg: "rgba(255, 255, 255, 0.92)",
      badgeBorder: "rgba(29, 78, 216, 0.35)",
    },
  };

  // Indonesian / Latin to Japanese Katakana Transliteration
  const KATAKANA_MULTI = {
    nya: "ニャ", nyi: "ニィ", nyu: "ニュ", nye: "ニェ", nyo: "ニョ",
    sya: "シャ", syi: "シ", syu: "シュ", sye: "シェ", syo: "ショ",
    sha: "シャ", shi: "シ", shu: "シュ", she: "シェ", sho: "ショ",
    cha: "チャ", chi: "チ", chu: "チュ", che: "チェ", cho: "チョ",
    tsa: "ツァ", tsi: "ツィ", tsu: "ツ", tse: "ツェ", tso: "ツォ",
    kya: "キャ", kyu: "キュ", kyo: "キョ",
    gya: "ギャ", gyu: "ギュ", gyo: "ギョ",
    jya: "ジャ", jyu: "ジュ", jyo: "ジョ",
    bya: "ビャ", byu: "ビュ", byo: "ビョ",
    pya: "ピャ", pyu: "ピュ", pyo: "ピョ",
    rya: "リャ", ryu: "リュ", ryo: "リョ",
    mya: "ミャ", myu: "ミュ", myo: "ミョ",
    hya: "ヒャ", hyu: "ヒュ", hyo: "ヒョ",
    nga: "ンガ", ngi: "ンギ", ngu: "ング", nge: "ンゲ", ngo: "ンゴ",
    pra: "プラ", pri: "プリ", pru: "プル", pre: "プレ", pro: "プロ",
    bra: "ブラ", bri: "ブリ", bru: "ブル", bre: "ブレ", bro: "ブロ",
    kra: "クラ", kri: "クリ", kru: "クル", kre: "クレ", kro: "クロ",
    gra: "グラ", gri: "グリ", gru: "グル", gre: "グレ", gro: "グロ",
    tra: "トラ", tri: "トリ", tru: "トル", tre: "トレ", tro: "トロ",
    dra: "ドラ", dri: "ドリ", dru: "ドル", dre: "ドレ", dro: "ドロ",
    sri: "スリ",
    kha: "カ", khi: "キ", khu: "ク", khe: "ケ", kho: "コ",
    fa: "ファ", fi: "フィ", fu: "フ", fe: "フェ", fo: "フォ",
    va: "ヴァ", vi: "ヴィ", vu: "ヴ", ve: "ヴェ", vo: "ヴォ",
    ti: "ティ", di: "ディ", tu: "トゥ", du: "ドゥ",
    si: "シ", zi: "ジ",
    ka: "カ", ki: "キ", ku: "ク", ke: "ケ", ko: "コ",
    ga: "ガ", gi: "ギ", gu: "グ", ge: "ゲ", go: "ゴ",
    sa: "サ", su: "ス", se: "セ", so: "ソ",
    za: "ザ", ji: "ジ", zu: "ズ", ze: "ゼ", zo: "ゾ",
    ta: "タ", te: "テ", to: "ト",
    da: "ダ", de: "デ", do: "ド",
    na: "ナ", ni: "ニ", nu: "ヌ", ne: "ネ", no: "ノ",
    ha: "ハ", hi: "ヒ", hu: "フ", he: "ヘ", ho: "ホ",
    ba: "バ", bi: "ビ", bu: "ブ", be: "ベ", bo: "ボ",
    pa: "パ", pi: "ピ", pu: "プ", pe: "ペ", po: "ポ",
    ma: "マ", mi: "ミ", mu: "ム", me: "メ", mo: "モ",
    ya: "ヤ", yi: "イ", yu: "ユ", ye: "イェ", yo: "ヨ",
    ra: "ラ", ri: "リ", ru: "ル", re: "レ", ro: "ロ",
    la: "ラ", li: "リ", lu: "ル", le: "レ", lo: "ロ",
    wa: "ワ", wi: "ウィ", wu: "ウ", we: "ウェ", wo: "ウォ",
    ja: "ジャ", ju: "ジュ", je: "ジェ", jo: "ジョ",
    ca: "カ", ci: "チ", cu: "ク", ce: "セ", co: "コ",
    a: "ア", i: "イ", u: "ウ", e: "エ", o: "オ",
  };

  const KATAKANA_CONSONANT_FALLBACK = {
    b: "ブ", c: "ク", d: "ド", f: "フ", g: "グ", h: "ハ",
    j: "ジ", k: "ク", l: "ル", m: "ム", n: "ン", p: "プ",
    q: "ク", r: "ル", s: "ス", t: "ト", v: "ヴ", w: "ウ",
    x: "クス", y: "イ", z: "ズ",
  };

  function wordToKatakana(word) {
    const clean = word.toLowerCase().replace(/[^a-z]/g, "");
    if (!clean) return "";
    let out = "";
    let idx = 0;

    while (idx < clean.length) {
      let matched = false;
      for (const len of [3, 2, 1]) {
        const chunk = clean.slice(idx, idx + len);
        if (KATAKANA_MULTI[chunk]) {
          out += KATAKANA_MULTI[chunk];
          idx += len;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      const ch = clean[idx];
      if (ch === "n") {
        const next = clean[idx + 1] || "";
        if (next === "g") {
          out += "ン";
          idx += 2;
          continue;
        }
        out += "ン";
        idx += 1;
        continue;
      }

      if (KATAKANA_CONSONANT_FALLBACK[ch]) {
        out += KATAKANA_CONSONANT_FALLBACK[ch];
      }
      idx += 1;
    }
    return out;
  }

  function latinToKatakana(text) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "";
    return words.map(wordToKatakana).filter(Boolean).join("・");
  }

  // DOM Elements
  const nameInput = document.getElementById("nameInput");
  const nameJpInput = document.getElementById("nameJpInput");
  const autoKatakanaBtn = document.getElementById("autoKatakanaBtn");
  const ageInput = document.getElementById("ageInput");
  const programSelect = document.getElementById("programSelect");
  const customProgramGroup = document.getElementById("customProgramGroup");
  const customProgramInput = document.getElementById("customProgramInput");
  const photoInput = document.getElementById("photoInput");
  const removePhotoBtn = document.getElementById("removePhotoBtn");
  const photoAdjust = document.getElementById("photoAdjust");
  const photoZoom = document.getElementById("photoZoom");
  const photoOffsetY = document.getElementById("photoOffsetY");
  const photoThumbPreview = document.getElementById("photoThumbPreview");
  const themePills = document.querySelectorAll(".theme-pill");
  const resetBtn = document.getElementById("resetBtn");
  const downloadBtn = document.getElementById("downloadBtn");
  const printBtn = document.getElementById("printBtn");

  // Card Elements
  const idCard = document.getElementById("idCard");
  const cardName = document.getElementById("cardName");
  const cardNameJp = document.getElementById("cardNameJp");
  const cardAge = document.getElementById("cardAge");
  const cardProgram = document.getElementById("cardProgram");
  const cardPhotoImg = document.getElementById("cardPhotoImg");
  const cardPhotoPlaceholder = document.getElementById("cardPhotoPlaceholder");

  // State
  const state = {
    name: "Joko Pramono",
    nameJp: "ジョコ・プラモノ",
    manualNameJp: false,
    age: "22",
    program: "TOKUTEI GINOU (SSW)",
    customProgram: "",
    theme: "sakura",
    photoDataUrl: null,
    photoImage: null,
    zoom: 1,
    offsetY: 0,
  };

  function getActiveProgram() {
    if (state.program === "CUSTOM") {
      const custom = state.customProgram.trim();
      return {
        main: custom || "PROGRAM CUSTOM",
        jp: "日本プログラム",
      };
    }
    return {
      main: state.program,
      jp: PROGRAM_JP_MAP[state.program] || "日本プログラム",
    };
  }

  function renderCardText() {
    const cleanName = state.name.trim() || "Nama Siswa";
    cardName.textContent = cleanName;
    cardNameJp.textContent = state.nameJp.trim() || "ナマ・シスワ";

    const cleanAge = String(state.age).trim() || "20";
    cardAge.innerHTML = `${escapeHtml(cleanAge)} Tahun <span class="jp-inline">(${escapeHtml(cleanAge)}歳)</span>`;

    const prog = getActiveProgram();
    cardProgram.innerHTML = `
      <span class="program-main">${escapeHtml(prog.main)}</span>
      <span class="program-jp">${escapeHtml(prog.jp)}</span>
    `;
  }

  function renderPhotoTransform() {
    if (!state.photoDataUrl) return;
    cardPhotoImg.style.transform = `scale(${state.zoom}) translateY(${state.offsetY}%)`;
  }

  function setPhoto(dataUrl) {
    state.photoDataUrl = dataUrl;
    if (!dataUrl) {
      state.photoImage = null;
      cardPhotoImg.hidden = true;
      cardPhotoImg.removeAttribute("src");
      cardPhotoPlaceholder.hidden = false;
      removePhotoBtn.hidden = true;
      photoAdjust.hidden = true;
      photoThumbPreview.innerHTML = `
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="24" r="11" fill="#cbd5e1" />
          <path d="M14 52c0-9.941 8.059-18 18-18s18 8.059 18 18" fill="#cbd5e1" />
        </svg>`;
      return;
    }

    const img = new Image();
    img.onload = () => {
      state.photoImage = img;
      cardPhotoImg.src = dataUrl;
      cardPhotoImg.hidden = false;
      cardPhotoPlaceholder.hidden = true;
      removePhotoBtn.hidden = false;
      photoAdjust.hidden = false;
      photoThumbPreview.innerHTML = `<img src="${dataUrl}" alt="Thumbnail Foto" />`;
      renderPhotoTransform();
    };
    img.src = dataUrl;
  }

  function setTheme(themeName) {
    state.theme = themeName;
    idCard.classList.remove("theme-sakura", "theme-sunset", "theme-indigo");
    idCard.classList.add(`theme-${themeName}`);
    themePills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.theme === themeName);
    });
  }

  // Interactive 3D Card Tilt on Hover
  idCard.addEventListener("mousemove", (e) => {
    const rect = idCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (x * 8).toFixed(2);
    const rotateX = (-y * 6).toFixed(2);
    idCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  idCard.addEventListener("mouseleave", () => {
    idCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });

  // Event Listeners
  nameInput.addEventListener("input", (e) => {
    state.name = e.target.value;
    if (!state.manualNameJp) {
      state.nameJp = latinToKatakana(state.name);
      nameJpInput.value = state.nameJp;
    }
    renderCardText();
  });

  nameJpInput.addEventListener("input", (e) => {
    state.nameJp = e.target.value;
    state.manualNameJp = true;
    renderCardText();
  });

  autoKatakanaBtn.addEventListener("click", () => {
    state.manualNameJp = false;
    state.nameJp = latinToKatakana(state.name);
    nameJpInput.value = state.nameJp;
    renderCardText();
  });

  ageInput.addEventListener("input", (e) => {
    state.age = e.target.value;
    renderCardText();
  });

  programSelect.addEventListener("change", (e) => {
    state.program = e.target.value;
    customProgramGroup.hidden = state.program !== "CUSTOM";
    renderCardText();
  });

  customProgramInput.addEventListener("input", (e) => {
    state.customProgram = e.target.value;
    renderCardText();
  });

  photoInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.zoom = 1;
      state.offsetY = 0;
      photoZoom.value = "1";
      photoOffsetY.value = "0";
      setPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  });

  removePhotoBtn.addEventListener("click", () => {
    photoInput.value = "";
    setPhoto(null);
  });

  photoZoom.addEventListener("input", (e) => {
    state.zoom = parseFloat(e.target.value);
    renderPhotoTransform();
  });

  photoOffsetY.addEventListener("input", (e) => {
    state.offsetY = parseFloat(e.target.value);
    renderPhotoTransform();
  });

  themePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setTheme(pill.dataset.theme);
    });
  });

  resetBtn.addEventListener("click", () => {
    state.name = "Joko Pramono";
    state.manualNameJp = false;
    state.nameJp = latinToKatakana(state.name);
    state.age = "22";
    state.program = "TOKUTEI GINOU (SSW)";
    state.customProgram = "";
    state.zoom = 1;
    state.offsetY = 0;

    nameInput.value = state.name;
    nameJpInput.value = state.nameJp;
    ageInput.value = state.age;
    programSelect.value = state.program;
    customProgramInput.value = "";
    customProgramGroup.hidden = true;
    photoInput.value = "";
    photoZoom.value = "1";
    photoOffsetY.value = "0";

    setTheme("sakura");
    setPhoto(null);
    renderCardText();
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });

  downloadBtn.addEventListener("click", () => {
    exportCardPng();
  });

  // High-Resolution 3D Canvas Export (1712 x 1080, 2x CR80)
  function exportCardPng() {
    const W = 1712;
    const H = 1080;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const theme = THEMES[state.theme] || THEMES.sakura;

    ctx.save();
    roundRectPath(ctx, 0, 0, W, H, 44);
    ctx.clip();

    // 1. Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, W, H);
    skyGrad.addColorStop(0, theme.sky[0]);
    skyGrad.addColorStop(0.55, theme.sky[1]);
    skyGrad.addColorStop(1, theme.sky[2]);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Seigaiha Pattern
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.08;
    ctx.lineWidth = 2;
    for (let y = 30; y <= H + 60; y += 60) {
      for (let x = -60; x <= W + 60; x += 120) {
        const offsetX = (Math.floor(y / 60) % 2) * 60;
        for (const r of [60, 40, 20]) {
          ctx.beginPath();
          ctx.arc(x + offsetX, y, r, Math.PI, 0);
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    // 2. Volumetric Rising Sun
    const sunGlow = ctx.createRadialGradient(1256, 476, 20, 1256, 476, 330);
    sunGlow.addColorStop(0, theme.sun[0]);
    sunGlow.addColorStop(0.6, theme.sun[1]);
    sunGlow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(1256, 476, 330, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const sunCore = ctx.createRadialGradient(1226, 442, 10, 1256, 476, 184);
    sunCore.addColorStop(0, "rgba(255,255,255,0.65)");
    sunCore.addColorStop(0.45, theme.sun[0]);
    sunCore.addColorStop(1, theme.sun[1]);
    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = sunCore;
    ctx.beginPath();
    ctx.arc(1256, 476, 184, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Distant Hills
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = theme.hill;
    ctx.beginPath();
    ctx.moveTo(0, 890);
    ctx.quadraticCurveTo(350, 784, 710, 884);
    ctx.quadraticCurveTo(1070, 936, 1430, 852);
    ctx.lineTo(1712, 884);
    ctx.lineTo(1712, 1080);
    ctx.lineTo(0, 1080);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 4. 3D Mount Fuji (Lit Left Slope + Shaded Right Slope + Faceted Snow Cap)
    ctx.save();
    ctx.shadowColor = "rgba(30, 27, 75, 0.24)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;

    // Lit Left Slope
    const fujiLitGrad = ctx.createLinearGradient(750, 400, 1250, 1080);
    fujiLitGrad.addColorStop(0, theme.fujiLit[0]);
    fujiLitGrad.addColorStop(0.55, theme.fujiLit[1]);
    fujiLitGrad.addColorStop(1, theme.fujiLit[2]);
    ctx.fillStyle = fujiLitGrad;
    ctx.beginPath();
    ctx.moveTo(620, 1080);
    ctx.bezierCurveTo(840, 936, 1004, 664, 1132, 456);
    ctx.bezierCurveTo(1164, 408, 1188, 396, 1236, 396);
    ctx.lineTo(1232, 1080);
    ctx.closePath();
    ctx.fill();

    // Shaded Right Slope
    ctx.shadowColor = "transparent";
    const fujiShadeGrad = ctx.createLinearGradient(1232, 396, 1750, 1080);
    fujiShadeGrad.addColorStop(0, theme.fujiShade[0]);
    fujiShadeGrad.addColorStop(0.45, theme.fujiShade[1]);
    fujiShadeGrad.addColorStop(1, theme.fujiShade[2]);
    ctx.fillStyle = fujiShadeGrad;
    ctx.beginPath();
    ctx.moveTo(1236, 396);
    ctx.bezierCurveTo(1284, 396, 1308, 408, 1340, 456);
    ctx.bezierCurveTo(1468, 664, 1624, 930, 1800, 1080);
    ctx.lineTo(1232, 1080);
    ctx.closePath();
    ctx.fill();

    // Subtle Ridge Highlight
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(1236, 396);
    ctx.quadraticCurveTo(1214, 700, 1196, 1080);
    ctx.stroke();

    // 3D Snow Cap (Lit Left)
    const snowLitGrad = ctx.createLinearGradient(1080, 396, 1236, 584);
    snowLitGrad.addColorStop(0, "#ffffff");
    snowLitGrad.addColorStop(1, "#f1f5f9");
    ctx.fillStyle = snowLitGrad;
    ctx.beginPath();
    ctx.moveTo(1132, 456);
    ctx.bezierCurveTo(1164, 408, 1188, 396, 1236, 396);
    ctx.lineTo(1232, 568);
    ctx.bezierCurveTo(1196, 540, 1172, 584, 1136, 568);
    ctx.bezierCurveTo(1104, 552, 1084, 576, 1058, 584);
    ctx.bezierCurveTo(1082, 546, 1108, 500, 1132, 456);
    ctx.closePath();
    ctx.fill();

    // 3D Snow Cap (Shaded Right)
    const snowShadeGrad = ctx.createLinearGradient(1232, 396, 1418, 580);
    snowShadeGrad.addColorStop(0, "#e2e8f0");
    snowShadeGrad.addColorStop(1, "#94a3b8");
    ctx.fillStyle = snowShadeGrad;
    ctx.beginPath();
    ctx.moveTo(1236, 396);
    ctx.bezierCurveTo(1284, 396, 1308, 408, 1340, 456);
    ctx.bezierCurveTo(1368, 502, 1392, 542, 1418, 580);
    ctx.bezierCurveTo(1376, 562, 1348, 594, 1310, 568);
    ctx.bezierCurveTo(1280, 548, 1256, 588, 1232, 568);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3D Volumetric Clouds
    draw3dCloud(ctx, 810, 816, 1.0);
    draw3dCloud(ctx, 1220, 868, 1.12);

    // 5. 3D Sakura Branch & Blossoms
    ctx.save();
    ctx.shadowColor = "rgba(136, 19, 55, 0.28)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 10;

    const branchGrad = ctx.createLinearGradient(1160, 160, 1720, 410);
    branchGrad.addColorStop(0, "#8c5463");
    branchGrad.addColorStop(0.5, "#5a303c");
    branchGrad.addColorStop(1, "#3a1c24");
    ctx.strokeStyle = branchGrad;
    ctx.lineCap = "round";

    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(1724, 180);
    ctx.quadraticCurveTo(1524, 228, 1352, 304);
    ctx.quadraticCurveTo(1260, 344, 1168, 340);
    ctx.stroke();

    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(1492, 248);
    ctx.quadraticCurveTo(1432, 176, 1360, 148);
    ctx.stroke();

    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(1348, 308);
    ctx.quadraticCurveTo(1288, 380, 1224, 408);
    ctx.stroke();
    ctx.restore();

    draw3dSakuraFlower(ctx, 1532, 232, 2.36, 0.21);
    draw3dSakuraFlower(ctx, 1372, 156, 1.76, -0.31);
    draw3dSakuraFlower(ctx, 1292, 316, 2.04, 0.45);
    draw3dSakuraFlower(ctx, 1632, 336, 1.52, 0.7);

    // 3D Floating Petals
    draw3dPetal(ctx, 1036, 280, 2.0);
    draw3dPetal(ctx, 912, 452, 1.8);
    draw3dPetal(ctx, 1552, 568, 1.9);
    draw3dPetal(ctx, 276, 948, 2.1);
    draw3dPetal(ctx, 620, 988, 1.8);

    // 6. Header & Corner Flags
    const padX = 86;
    const padY = 64;

    ctx.fillStyle = theme.accent;
    ctx.font = '800 42px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("KARTU SISWA BAHASA JEPANG", padX, padY + 42);

    ctx.fillStyle = theme.ink;
    ctx.font = '700 28px "Noto Sans JP", "Plus Jakarta Sans", sans-serif';
    ctx.fillText("日本語学生証 • にほんご がくせいしょう", padX, padY + 86);

    // Divider line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(padX, 178);
    ctx.lineTo(W - padX, 178);
    ctx.stroke();

    // Corner Flags pill
    const flagBoxW = 204;
    const flagBoxH = 68;
    const flagBoxX = W - padX - flagBoxW;
    const flagBoxY = padY + 6;
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    roundRectPath(ctx, flagBoxX, flagBoxY, flagBoxW, flagBoxH, 18);
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();

    drawFlagID(ctx, flagBoxX + 16, flagBoxY + 12, 66, 44);
    ctx.fillStyle = theme.muted;
    ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("×", flagBoxX + 94, flagBoxY + 42);
    drawFlagJP(ctx, flagBoxX + 122, flagBoxY + 12, 66, 44);

    // 7. Photo 1:1 Frame
    const photoSize = 460;
    const photoX = padX;
    const photoY = 248;

    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.18)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#ffffff";
    roundRectPath(ctx, photoX - 8, photoY - 8, photoSize + 16, photoSize + 16, 36);
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRectPath(ctx, photoX, photoY, photoSize, photoSize, 28);
    ctx.clip();

    if (state.photoImage) {
      const img = state.photoImage;
      const baseScale = Math.max(photoSize / img.width, photoSize / img.height);
      const scale = baseScale * state.zoom;
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const drawX = photoX + (photoSize - drawW) / 2;
      const drawY = photoY + (photoSize - drawH) / 2 + (state.offsetY / 100) * photoSize;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(photoX, photoY, photoSize, photoSize);
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    } else {
      ctx.fillStyle = "#eef2f6";
      ctx.fillRect(photoX, photoY, photoSize, photoSize);
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath();
      ctx.arc(photoX + photoSize / 2, photoY + 175, 76, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(photoX + photoSize / 2, photoY + 420, 140, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#64748b";
      ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("FOTO 1:1", photoX + photoSize / 2, photoY + photoSize - 32);
      ctx.textAlign = "left";
    }
    ctx.restore();

    // Photo Caption Pill
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    roundRectPath(ctx, photoX + 125, photoY + photoSize + 22, 210, 42, 21);
    ctx.fill();
    ctx.fillStyle = theme.muted;
    ctx.font = '700 22px "Noto Sans JP", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("写真 • FOTO", photoX + photoSize / 2, photoY + photoSize + 51);
    ctx.textAlign = "left";

    // 8. Info Blocks
    const infoX = photoX + photoSize + 68;
    const infoW = W - padX - infoX;

    // Name Card (Latin + Japanese Katakana)
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    roundRectPath(ctx, infoX, 240, infoW, 174, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = theme.muted;
    ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("NAMA LENGKAP", infoX + 32, 282);
    ctx.fillStyle = theme.accent;
    ctx.font = '700 22px "Noto Sans JP", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText("氏名", infoX + infoW - 32, 282);
    ctx.textAlign = "left";

    ctx.fillStyle = theme.ink;
    ctx.font = '800 46px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(state.name.trim() || "Nama Siswa", infoX + 32, 344, infoW - 64);

    ctx.fillStyle = theme.accent;
    ctx.font = '700 30px "Noto Sans JP", sans-serif';
    ctx.fillText(state.nameJp.trim() || "ナマ・シスワ", infoX + 32, 390, infoW - 64);
    ctx.restore();

    // Age Card
    const cleanAge = String(state.age).trim() || "20";
    drawInfoCard(ctx, infoX, 438, infoW, 128, theme, {
      label: "USIA",
      jpLabel: "年齢",
      value: `${cleanAge} Tahun (${cleanAge}歳)`,
      valueFont: '700 36px "Plus Jakarta Sans", "Noto Sans JP", sans-serif',
    });

    // Program Card
    const prog = getActiveProgram();
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    roundRectPath(ctx, infoX, 590, infoW, 168, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = theme.muted;
    ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("PROGRAM JEPANG", infoX + 32, 632);
    ctx.fillStyle = theme.accent;
    ctx.font = '700 22px "Noto Sans JP", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText("プログラム", infoX + infoW - 32, 632);
    ctx.textAlign = "left";

    ctx.fillStyle = theme.accent;
    ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(prog.main, infoX + 32, 686, infoW - 64);

    // Japanese Program Pill
    ctx.font = '700 24px "Noto Sans JP", sans-serif';
    const jpTextW = ctx.measureText(prog.jp).width;
    const pillW = jpTextW + 34;
    ctx.fillStyle = theme.badgeBg;
    roundRectPath(ctx, infoX + 32, 704, pillW, 38, 19);
    ctx.fill();
    ctx.strokeStyle = theme.badgeBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = theme.ink;
    ctx.fillText(prog.jp, infoX + 49, 731);
    ctx.restore();

    // 9. Footer & Hanko
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    roundRectPath(ctx, padX, H - 96, 670, 44, 22);
    ctx.fill();
    ctx.fillStyle = theme.ink;
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Indonesia — Japan Language & Career Program", padX + 24, H - 66);

    ctx.save();
    ctx.translate(W - padX - 46, H - 76);
    ctx.rotate(-0.1);
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    roundRectPath(ctx, -42, -26, 84, 52, 10);
    ctx.fill();
    ctx.strokeStyle = "#be123c";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#be123c";
    ctx.font = '900 26px "Noto Sans JP", serif';
    ctx.textAlign = "center";
    ctx.fillText("合格", 0, 10);
    ctx.restore();

    ctx.restore();

    const safeName = (state.name.trim() || "kartu-siswa")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const link = document.createElement("a");
    link.download = `kartu-siswa-jepang-${safeName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function drawInfoCard(ctx, x, y, w, h, theme, { label, jpLabel, value, valueFont }) {
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    roundRectPath(ctx, x, y, w, h, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = theme.muted;
    ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label, x + 32, y + 42);

    ctx.fillStyle = theme.accent;
    ctx.font = '700 22px "Noto Sans JP", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText(jpLabel, x + w - 32, y + 42);
    ctx.textAlign = "left";

    ctx.fillStyle = theme.ink;
    ctx.font = valueFont;
    ctx.fillText(value, x + 32, y + h - 30, w - 64);
    ctx.restore();
  }

  function draw3dCloud(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.shadowColor = "rgba(30, 27, 75, 0.16)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 8;

    const grad = ctx.createLinearGradient(0, -60, 0, 0);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    grad.addColorStop(1, "rgba(226, 232, 240, 0.65)");
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(40, -52, 114, -36);
    ctx.quadraticCurveTo(180, -80, 266, -44);
    ctx.quadraticCurveTo(334, -56, 374, -4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFlagID(ctx, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 5);
    ctx.clip();
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(x, y, w, h / 2);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y + h / 2, w, h / 2);
    ctx.restore();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.16)";
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, x, y, w, h, 5);
    ctx.stroke();
  }

  function drawFlagJP(ctx, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 5);
    ctx.clip();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#bc002d";
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, h * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.16)";
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, x, y, w, h, 5);
    ctx.stroke();
  }

  function draw3dSakuraFlower(ctx, cx, cy, scale, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(scale, scale);

    ctx.shadowColor = "rgba(136, 19, 55, 0.28)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 5;

    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      const grad = ctx.createRadialGradient(0, -14, 1, 0, -8, 16);
      if (i % 2 === 0) {
        grad.addColorStop(0, "#fff5f8");
        grad.addColorStop(0.55, "#ffb7c5");
        grad.addColorStop(1, "#f43f5e");
      } else {
        grad.addColorStop(0, "#ffe4ec");
        grad.addColorStop(0.6, "#fda4af");
        grad.addColorStop(1, "#e11d48");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-10, -7, -7, -17, 0, -20);
      ctx.bezierCurveTo(7, -17, 10, -7, 0, 0);
      ctx.fill();
      ctx.restore();
    }

    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#9f1239";
    ctx.beginPath();
    ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fde047";
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 4.8, Math.sin(a) * 4.8, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function draw3dPetal(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.shadowColor = "rgba(136, 19, 55, 0.24)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 4;

    const grad = ctx.createLinearGradient(0, -6, 12, 12);
    grad.addColorStop(0, "#fff5f8");
    grad.addColorStop(0.6, "#ffb7c5");
    grad.addColorStop(1, "#f43f5e");
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(10, -8, 20, 2, 10, 14);
    ctx.bezierCurveTo(2, 11, -2, 5, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Initial render
  renderCardText();
})();
