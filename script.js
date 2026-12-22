(function () {
  const STORAGE_KEY = "santa_princess_xmas_2026_rsvp";
  const ICON_MAP = {
    candle: "🕯️",
    star: "✨",
    tree: "🎄",
    wine: "🍷",
    music: "🎻",
    snowflake: "❄️",
  };

  let selectedVenueId = null;

  // =========================================================
  // 1. DÂY ĐÈN VÀNG LẤP LÁNH
  // =========================================================
  function renderFairyLights() {
    const container = document.getElementById("fairy-bulbs");
    if (!container) return;
    const count = window.innerWidth < 600 ? 11 : 18;
    container.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const xPct = t * 100;
      // Đường cong mềm mô phỏng dây đèn
      const yPx = 16 + Math.abs(Math.sin(t * Math.PI * 4)) * 22;
      const bulb = document.createElement("span");
      bulb.className = "bulb";
      bulb.style.left = `${xPct}%`;
      bulb.style.top = `${yPx}px`;
      bulb.style.setProperty("--dur", `${2.2 + (i % 4) * 0.65}s`);
      bulb.style.setProperty("--delay", `${(i * 0.28) % 2.4}s`);
      container.appendChild(bulb);
    }
  }

  // =========================================================
  // 2. CANVAS TUYẾT RƠI & ÁNH SAO LẤP LÁNH + PHÁO SÁNG
  // =========================================================
  const canvas = document.getElementById("winter-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = [];
  const sparkles = [];
  const bursts = [];
  const magicDust = [];
  const shootingStars = [];

  function drawFourPointStar(x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
    ctx.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
    ctx.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
    ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnMagicDust(x, y, count = 4, spread = 8) {
    for (let i = 0; i < count; i++) {
      if (magicDust.length > 480) magicDust.shift();
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.15 + 0.2;
      magicDust.push({
        x: x + (Math.random() - 0.5) * spread,
        y: y + (Math.random() - 0.5) * spread,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.45,
        size: Math.random() * 3.6 + 1.5,
        isStar: Math.random() > 0.42,
        life: 1,
        decay: Math.random() * 0.015 + 0.011,
      });
    }
  }

  function spawnShootingStar() {
    shootingStars.push({
      x: Math.random() * width * 0.75 + width * 0.1,
      y: Math.random() * height * 0.32 + 20,
      vx: 7.5 + Math.random() * 4,
      vy: 2.2 + Math.random() * 1.8,
      length: 75 + Math.random() * 55,
      life: 1,
      decay: 0.018 + Math.random() * 0.01,
    });
  }

  setInterval(() => {
    if (document.visibilityState === "visible" && Math.random() > 0.25) {
      spawnShootingStar();
    }
  }, 6500);

  function initParticles() {
    flakes.length = 0;
    sparkles.length = 0;
    const flakeCount = Math.min(95, Math.floor((width * height) / 15000));
    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.4 + 0.7,
        speedY: Math.random() * 0.75 + 0.25,
        drift: Math.random() * 0.5 - 0.25,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.65 + 0.25,
      });
    }

    const starCount = Math.min(48, Math.floor((width * height) / 28000));
    for (let i = 0; i < starCount; i++) {
      sparkles.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        r: Math.random() * 1.6 + 0.6,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.01,
      });
    }
  }

  function spawnGoldenBurst(originX, originY) {
    const cx = originX ?? width / 2;
    const cy = originY ?? height * 0.42;
    for (let i = 0; i < 65; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4.5 + 1.5;
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: Math.random() * 2.8 + 1.2,
        life: 1,
        decay: Math.random() * 0.015 + 0.01,
        gold: Math.random() > 0.25,
      });
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    // Sao vàng lấp lánh (hình ngôi sao 4 cánh xen kẽ chấm sáng)
    for (const s of sparkles) {
      s.phase += s.speed;
      const a = 0.2 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      if (s.r > 1.45) {
        drawFourPointStar(s.x, s.y, s.r * 2.2, `rgba(255, 229, 158, ${a.toFixed(3)})`);
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 229, 158, ${a.toFixed(3)})`;
        ctx.fill();
      }
    }

    // Sao băng đêm đông
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= st.decay;
      if (st.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }
      const tailX = st.x - st.vx * (st.length / 10);
      const tailY = st.y - st.vy * (st.length / 10);
      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 244, 200, ${st.life})`);
      grad.addColorStop(1, "rgba(255, 224, 130, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
      drawFourPointStar(st.x, st.y, 4.5 * st.life, `rgba(255, 248, 220, ${st.life})`);
    }

    // Bụi tiên phép thuật (từ chữ đang hiện & vệt chuột)
    for (let i = magicDust.length - 1; i >= 0; i--) {
      const d = magicDust[i];
      d.x += d.vx;
      d.y += d.vy;
      d.vy -= 0.012;
      d.life -= d.decay;
      if (d.life <= 0) {
        magicDust.splice(i, 1);
        continue;
      }
      if (d.isStar) {
        drawFourPointStar(d.x, d.y, d.size * d.life * 1.4, `rgba(255, 234, 165, ${d.life})`);
      } else {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size * 0.65 * d.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 224, 130, ${d.life})`;
        ctx.fill();
      }
    }

    // Tuyết rơi mềm mại
    for (const f of flakes) {
      f.phase += 0.012;
      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.phase) * 0.35;

      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x > width + 6) f.x = -6;
      if (f.x < -6) f.x = width + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240, 246, 255, ${f.alpha})`;
      ctx.fill();
    }

    // Hiệu ứng hạt sáng vàng kim khi mở thiệp / đồng ý
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.05;
      b.life -= b.decay;
      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
      ctx.fillStyle = b.gold
        ? `rgba(255, 224, 130, ${b.life})`
        : `rgba(255, 255, 255, ${b.life})`;
      ctx.fill();
    }

    requestAnimationFrame(animateCanvas);
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initParticles();
    renderFairyLights();
  });

  // =========================================================
  // 3. NHẠC NỀN GIÁNG SINH ẤM CÚNG, DU DƯƠNG ("SILENT NIGHT")
  //    (Hòa tấu Piano êm dịu + Pad ấm áp + Vang nhẹ, hoặc MP3 riêng)
  // =========================================================
  let audioCtx = null;
  let masterGain = null;
  let reverbInput = null;
  let musicTimer = null;
  let isMusicPlaying = false;
  let customAudio = null;

  const NOTE_FREQ = {
    F2: 87.31, G2: 98.0,
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46,
  };

  // Bản hòa tấu 24 ô nhịp "Silent Night" nhịp 6/8 dịu dàng
  // Mỗi ô nhịp gồm: chord (hợp âm đệm rải), pad (hòa âm nền ấm), melody: [[nốt, bước bắt đầu (0..5), độ dài]]
  const SILENT_NIGHT_BARS = [
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["G4", 0, 3], ["A4", 3, 1], ["G4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["E4", 0, 6]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["G4", 0, 3], ["A4", 3, 1], ["G4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["E4", 0, 6]] },

    { chord: ["G2", "D3", "G3", "B3", "F3", "G3"], pad: ["G2", "D3", "B3"], melody: [["D5", 0, 4], ["D5", 4, 2]] },
    { chord: ["G2", "D3", "G3", "B3", "F3", "G3"], pad: ["G2", "D3", "B3"], melody: [["B4", 0, 6]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["C5", 0, 4], ["C5", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["G4", 0, 6]] },

    { chord: ["F2", "C3", "F3", "A3", "C4", "A3"], pad: ["F2", "C3", "A3"], melody: [["A4", 0, 4], ["A4", 4, 2]] },
    { chord: ["F2", "C3", "F3", "A3", "C4", "A3"], pad: ["F2", "C3", "A3"], melody: [["C5", 0, 3], ["B4", 3, 1], ["A4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["G4", 0, 3], ["A4", 3, 1], ["G4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["E4", 0, 6]] },

    { chord: ["F2", "C3", "F3", "A3", "C4", "A3"], pad: ["F2", "C3", "A3"], melody: [["A4", 0, 4], ["A4", 4, 2]] },
    { chord: ["F2", "C3", "F3", "A3", "C4", "A3"], pad: ["F2", "C3", "A3"], melody: [["C5", 0, 3], ["B4", 3, 1], ["A4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["G4", 0, 3], ["A4", 3, 1], ["G4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["E4", 0, 6]] },

    { chord: ["G2", "D3", "G3", "B3", "F3", "G3"], pad: ["G2", "D3", "B3"], melody: [["D5", 0, 4], ["D5", 4, 2]] },
    { chord: ["G2", "D3", "G3", "B3", "F3", "G3"], pad: ["G2", "D3", "B3"], melody: [["F5", 0, 3], ["D5", 3, 1], ["B4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["C5", 0, 6]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [["E5", 0, 6]] },

    { chord: ["C3", "G3", "C4", "G2", "D3", "B3"], pad: ["C3", "E3", "G3"], melody: [["C5", 0, 2], ["G4", 2, 2], ["E4", 4, 2]] },
    { chord: ["G2", "D3", "F3", "B3", "D3", "G3"], pad: ["G2", "D3", "F3"], melody: [["G4", 0, 3], ["F4", 3, 1], ["D4", 4, 2]] },
    { chord: ["C3", "G3", "C4", "E4", "G4", "C4"], pad: ["C3", "E3", "G3"], melody: [["C4", 0, 6]] },
    { chord: ["C3", "G3", "C4", "E4", "G3", "C4"], pad: ["C3", "E3", "G3"], melody: [] },
  ];

  const STEP_SEC = 0.42; // Nhịp chậm ấm cúng, du dương
  let currentBar = 0;

  function initAudioEngine() {
    if (audioCtx) return true;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    audioCtx = new AudioContextClass();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // Tạo không gian vang nhẹ ấm áp (soft delay + lowpass)
    reverbInput = audioCtx.createGain();
    const dryGain = audioCtx.createGain();
    dryGain.gain.value = 0.85;
    reverbInput.connect(dryGain);
    dryGain.connect(masterGain);

    const delay = audioCtx.createDelay(1.0);
    delay.delayTime.value = 0.34;
    const feedback = audioCtx.createGain();
    feedback.gain.value = 0.32;
    const lpFilter = audioCtx.createBiquadFilter();
    lpFilter.type = "lowpass";
    lpFilter.frequency.value = 1600;
    const wetGain = audioCtx.createGain();
    wetGain.gain.value = 0.36;

    reverbInput.connect(delay);
    delay.connect(lpFilter);
    lpFilter.connect(feedback);
    feedback.connect(delay);
    lpFilter.connect(wetGain);
    wetGain.connect(masterGain);
    return true;
  }

  function playWarmBellNote(freq, startTime, duration, volume = 0.14) {
    if (!audioCtx || !reverbInput) return;
    // Giai điệu piano điện + hộp âm ấm áp (fundamental + harmonic mềm)
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const osc2Gain = audioCtx.createGain();
    osc2Gain.gain.value = 0.16;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, startTime);
    filter.frequency.exponentialRampToValueAtTime(650, startTime + duration + 0.4);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
    gain.gain.exponentialRampToValueAtTime(volume * 0.42, startTime + duration * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.65);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(reverbInput);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.7);
    osc2.stop(startTime + duration + 0.7);
  }

  function playWarmPadChord(notes, startTime, barDuration) {
    if (!audioCtx || !reverbInput) return;
    notes.forEach((n) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      filter.type = "lowpass";
      filter.frequency.value = 520;

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.032, startTime + 0.45);
      gain.gain.setValueAtTime(0.03, startTime + barDuration - 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + barDuration + 0.25);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(reverbInput);
      osc.start(startTime);
      osc.stop(startTime + barDuration + 0.3);
    });
  }

  function scheduleSilentNightBar() {
    if (!isMusicPlaying || !audioCtx) return;
    const bar = SILENT_NIGHT_BARS[currentBar % SILENT_NIGHT_BARS.length];
    const now = audioCtx.currentTime + 0.04;
    const barDuration = STEP_SEC * 6;

    // 1. Lớp pad ấm nền
    playWarmPadChord(bar.pad, now, barDuration);

    // 2. Đệm rải piano nhẹ nhàng 6 phách
    bar.chord.forEach((noteName, stepIdx) => {
      const freq = NOTE_FREQ[noteName];
      if (freq) {
        playWarmBellNote(freq, now + stepIdx * STEP_SEC, STEP_SEC * 1.8, 0.042);
      }
    });

    // 3. Giai điệu chính du dương
    bar.melody.forEach(([noteName, stepIdx, len]) => {
      const freq = NOTE_FREQ[noteName];
      if (freq) {
        playWarmBellNote(freq, now + stepIdx * STEP_SEC, STEP_SEC * len, 0.13);
      }
    });

    currentBar++;
    musicTimer = setTimeout(scheduleSilentNightBar, barDuration * 1000);
  }

  function setMusicState(play) {
    const btn = document.getElementById("music-toggle");
    const label = document.getElementById("music-label");
    const customUrl = (INVITATION_CONFIG.customMusicUrl || "").trim();

    // Nếu người dùng cấu hình file MP3 riêng trong config.js
    if (customUrl) {
      if (!customAudio) {
        customAudio = new Audio(customUrl);
        customAudio.loop = true;
        customAudio.volume = 0.55;
      }
      if (play) {
        customAudio.play().catch(() => {});
        isMusicPlaying = true;
        btn.classList.add("is-playing");
        label.textContent = "Nhạc Noel: Bật";
      } else {
        customAudio.pause();
        isMusicPlaying = false;
        btn.classList.remove("is-playing");
        label.textContent = "Nhạc: Tắt";
      }
      return;
    }

    // Bản hòa tấu Silent Night tích hợp sẵn
    if (play) {
      if (!initAudioEngine()) return;
      if (audioCtx.state === "suspended") audioCtx.resume();
      isMusicPlaying = true;
      btn.classList.add("is-playing");
      label.textContent = "Silent Night ♪";
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(0.85, now + 1.2);
      clearTimeout(musicTimer);
      scheduleSilentNightBar();
    } else {
      isMusicPlaying = false;
      clearTimeout(musicTimer);
      btn.classList.remove("is-playing");
      label.textContent = "Nhạc: Tắt";
      if (audioCtx && masterGain) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
      }
    }
  }

  // =========================================================
  // 4. ĐỔ DỮ LIỆU TỪ CONFIG.JS + HIỆU ỨNG PHÉP THUẬT TỪNG CHỮ
  // =========================================================
  let magicTimers = [];
  let hasPlayedMagicText = false;

  function buildMagicMessage(text) {
    const msgEl = document.getElementById("card-message");
    msgEl.innerHTML = "";
    const words = text.split(" ");
    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "magic-word";
      for (const ch of Array.from(word)) {
        const charSpan = document.createElement("span");
        charSpan.className = "magic-char";
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
      }
      msgEl.appendChild(wordSpan);
      if (wIdx < words.length - 1) {
        msgEl.appendChild(document.createTextNode(" "));
      }
    });
  }

  function playMagicTextReveal() {
    magicTimers.forEach((t) => clearTimeout(t));
    magicTimers = [];

    const greetingEl = document.getElementById("card-greeting");
    const chars = Array.from(document.querySelectorAll("#card-message .magic-char"));

    greetingEl.classList.remove("is-magic-revealed");
    greetingEl.classList.add("is-magic-hidden");
    chars.forEach((c) => c.classList.remove("is-revealed"));

    // 1) Hiện lời chào "Gửi Công chúa," kèm bụi sáng
    magicTimers.push(
      setTimeout(() => {
        greetingEl.classList.remove("is-magic-hidden");
        greetingEl.classList.add("is-magic-revealed");
        const rect = greetingEl.getBoundingClientRect();
        if (rect.width > 0) {
          spawnMagicDust(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 14);
        }
      }, 220)
    );

    // 2) Hiện từng chữ một như phép thuật kèm bụi tiên lấp lánh
    let delay = 760;
    chars.forEach((charEl, idx) => {
      const ch = charEl.textContent;
      magicTimers.push(
        setTimeout(() => {
          charEl.classList.add("is-revealed");
          if (idx % 2 === 0 || ch === "." || ch === "!" || ch === ",") {
            const rect = charEl.getBoundingClientRect();
            if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
              spawnMagicDust(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2,
                ch === "." || ch === "!" ? 7 : 3
              );
            }
          }
        }, delay)
      );

      // Nhịp nghỉ tự nhiên ở dấu câu cho mượt và thơ mộng
      if (ch === "." || ch === "!") {
        delay += 260;
      } else if (ch === ",") {
        delay += 150;
      } else {
        delay += 38;
      }
    });

    hasPlayedMagicText = true;
  }

  function populateContent() {
    const cfg = INVITATION_CONFIG;
    document.getElementById("env-title").textContent = cfg.envelopeTitle;
    document.getElementById("env-sub").textContent = cfg.envelopeSubtitle;
    const greetingEl = document.getElementById("card-greeting");
    greetingEl.textContent = cfg.greeting;
    greetingEl.classList.add("is-magic-hidden");
    buildMagicMessage(cfg.message);
    document.getElementById("detail-date").textContent = cfg.dateDisplay;
    document.getElementById("detail-date-sub").textContent = cfg.dateSubtext;
    document.getElementById("detail-time").textContent = cfg.timeDisplay;
    document.getElementById("detail-time-sub").textContent = cfg.timeSubtext;
    document.getElementById("card-signature").textContent = `${cfg.sender} của ${cfg.recipient}`;

    const listEl = document.getElementById("venues-list");
    listEl.innerHTML = "";

    cfg.venues.forEach((venue) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "venue-card";
      card.dataset.venueId = venue.id;
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", "false");

      const emoji = ICON_MAP[venue.icon] || "✨";
      card.innerHTML = `
        <div class="venue-icon" aria-hidden="true">${emoji}</div>
        <div class="venue-meta">
          <span class="venue-tag">${venue.tag}</span>
          <strong class="venue-name">${venue.name}</strong>
          <span class="venue-vibe">${venue.vibe}</span>
          <p class="venue-desc">${venue.description}</p>
          <span class="venue-addr">📍 ${venue.address}</span>
        </div>
        <div class="venue-radio" aria-hidden="true"></div>
      `;

      card.addEventListener("click", () => selectVenue(venue.id));
      listEl.appendChild(card);
    });
  }

  function selectVenue(id) {
    selectedVenueId = id;
    document.getElementById("form-hint").textContent = "";
    const cards = document.querySelectorAll(".venue-card");
    cards.forEach((c) => {
      const active = c.dataset.venueId === id;
      c.classList.toggle("is-selected", active);
      c.setAttribute("aria-checked", String(active));
      const radio = c.querySelector(".venue-radio");
      radio.textContent = active ? "✓" : "";
    });
  }

  // =========================================================
  // 5. ĐẾM NGƯỢC ĐẾN 24/12/2026 19:00
  // =========================================================
  function startCountdown() {
    const target = new Date(INVITATION_CONFIG.eventDateISO).getTime();
    const elDays = document.getElementById("cd-days");
    const elHours = document.getElementById("cd-hours");
    const elMins = document.getElementById("cd-mins");
    const elSecs = document.getElementById("cd-secs");

    function tick() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      elDays.textContent = String(days).padStart(2, "0");
      elHours.textContent = String(hours).padStart(2, "0");
      elMins.textContent = String(mins).padStart(2, "0");
      elSecs.textContent = String(secs).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  // =========================================================
  // 6. CHUYỂN MÀN HÌNH & XÁC NHẬN VÉ HẸN HÒ
  // =========================================================
  function showScreen(screenId) {
    ["envelope-screen", "card-screen", "ticket-screen"].forEach((id) => {
      const el = document.getElementById(id);
      const active = id === screenId;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-hidden", String(!active));
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (screenId === "card-screen" && !hasPlayedMagicText) {
      playMagicTextReveal();
    }
  }

  function renderTicket(venue, note) {
    const cfg = INVITATION_CONFIG;
    document.getElementById("t-recipient").textContent = cfg.recipient;
    document.getElementById("t-sender").textContent = cfg.sender;
    document.getElementById("t-datetime").textContent = `${cfg.timeDisplay} • ${cfg.dateDisplay}`;
    document.getElementById("t-venue-name").textContent = venue.name;
    document.getElementById("t-venue-addr").textContent = `📍 ${venue.address}`;

    const noteWrap = document.getElementById("t-note-wrap");
    const noteEl = document.getElementById("t-note");
    if (note && note.trim()) {
      noteEl.textContent = `"${note.trim()}"`;
      noteWrap.hidden = false;
    } else {
      noteWrap.hidden = true;
    }
  }

  function buildReplyMessage(venue, note) {
    const cfg = INVITATION_CONFIG;
    let msg = `🎄 ${cfg.recipient} đồng ý đi tiệc Giáng Sinh cùng ${cfg.sender} tối ${cfg.dateDisplay} lúc ${cfg.timeDisplay} nha!\n✨ Điểm hẹn ${cfg.recipient} chọn: ${venue.name}`;
    if (note && note.trim()) {
      msg += `\n💌 Lời nhắn cho ${cfg.sender}: ${note.trim()}`;
    }
    return msg;
  }

  function sendSilentTelegramNotification(venue, note) {
    const token = (INVITATION_CONFIG.telegramBotToken || "").trim();
    const chatId = (INVITATION_CONFIG.telegramChatId || "").trim();
    if (!token || !chatId) return;

    const text = buildReplyMessage(venue, note);
    fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    }).catch(() => {});
  }

  function bindEvents() {
    // Mở phong bì + tự động ngân vang nhạc nền Noel ấm cúng
    const openBtn = document.getElementById("open-envelope-btn");
    const handleOpen = () => {
      if (openBtn.classList.contains("is-opening")) return;
      openBtn.classList.add("is-opening");
      if (!isMusicPlaying) {
        setMusicState(true);
      }
      spawnGoldenBurst(width / 2, height * 0.4);
      setTimeout(() => {
        showScreen("card-screen");
      }, 900);
    };

    openBtn.addEventListener("click", handleOpen);
    openBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleOpen();
      }
    });

    // Vệt bụi tiên vàng kim dày mượt khi di chuyển chuột / chạm màn hình
    let lastTrailTime = 0;
    let lastPointer = null;
    const handlePointerTrail = (x, y) => {
      const now = performance.now();
      if (now - lastTrailTime < 14) return;
      lastTrailTime = now;

      if (lastPointer) {
        const dx = x - lastPointer.x;
        const dy = y - lastPointer.y;
        const dist = Math.hypot(dx, dy);
        // Nội suy thêm hạt dọc đường di chuyển nhanh để vệt liền mạch, không bị đứt đoạn
        const steps = Math.min(6, Math.max(1, Math.floor(dist / 12)));
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          spawnMagicDust(lastPointer.x + dx * t, lastPointer.y + dy * t, 4, 14);
        }
      } else {
        spawnMagicDust(x, y, 6, 14);
      }
      lastPointer = { x, y };
    };
    window.addEventListener("mousemove", (e) => handlePointerTrail(e.clientX, e.clientY), { passive: true });
    window.addEventListener("mouseleave", () => {
      lastPointer = null;
    });
    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches[0]) {
          handlePointerTrail(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    window.addEventListener("touchend", () => {
      lastPointer = null;
    });

    // Nút bật/tắt nhạc
    document.getElementById("music-toggle").addEventListener("click", () => {
      setMusicState(!isMusicPlaying);
    });

    // Nút xác nhận đồng ý
    document.getElementById("confirm-btn").addEventListener("click", () => {
      const hint = document.getElementById("form-hint");
      if (!selectedVenueId) {
        hint.textContent = "Công chúa hãy chọn 1 trong 3 địa điểm trước nhé ✨";
        document.getElementById("venues-list").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const venue = INVITATION_CONFIG.venues.find((v) => v.id === selectedVenueId);
      const note = document.getElementById("princess-note").value;

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ venueId: selectedVenueId, note }));
      } catch (_) {}

      renderTicket(venue, note);
      sendSilentTelegramNotification(venue, note);
      showScreen("ticket-screen");
      spawnGoldenBurst(width / 2, height * 0.35);
      setTimeout(() => spawnGoldenBurst(width * 0.3, height * 0.45), 220);
      setTimeout(() => spawnGoldenBurst(width * 0.7, height * 0.45), 420);
    });

    // Đổi lại lựa chọn
    document.getElementById("change-choice-btn").addEventListener("click", () => {
      document.getElementById("copy-toast").textContent = "";
      showScreen("card-screen");
    });

    // Mở Telegram của Santa với tin nhắn đã điền sẵn (+ sao chép dự phòng)
    const sendTelegramBtn = document.getElementById("send-telegram-btn");
    if (sendTelegramBtn) {
      sendTelegramBtn.addEventListener("click", async () => {
        const venue = INVITATION_CONFIG.venues.find((v) => v.id === selectedVenueId);
        if (!venue) return;
        const note = document.getElementById("princess-note").value;
        const text = buildReplyMessage(venue, note);
        const toast = document.getElementById("copy-toast");
        const username = (INVITATION_CONFIG.telegramUsername || "hoangpv1804").replace(/^@/, "").trim();
        const telegramUrl = `https://t.me/${encodeURIComponent(username)}?text=${encodeURIComponent(text)}`;

        try {
          await navigator.clipboard.writeText(text);
        } catch (_) {}

        window.open(telegramUrl, "_blank", "noopener,noreferrer");
        toast.textContent = "Đang mở Telegram với tin nhắn điền sẵn — Công chúa chỉ cần bấm Gửi nhé 💌";
      });
    }

    // Sao chép tin nhắn gửi Santa
    document.getElementById("copy-reply-btn").addEventListener("click", async () => {
      const venue = INVITATION_CONFIG.venues.find((v) => v.id === selectedVenueId);
      if (!venue) return;
      const note = document.getElementById("princess-note").value;
      const text = buildReplyMessage(venue, note);
      const toast = document.getElementById("copy-toast");

      try {
        await navigator.clipboard.writeText(text);
        toast.textContent = "Đã sao chép! Công chúa chỉ cần dán gửi cho Santa là xong nhé 💌";
      } catch (_) {
        // Fallback nếu trình duyệt chặn clipboard ở file://
        window.prompt("Công chúa sao chép tin nhắn bên dưới gửi cho Santa nhé:", text);
      }
    });
  }

  function restorePreviousChoice() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && saved.venueId) {
        const exists = INVITATION_CONFIG.venues.some((v) => v.id === saved.venueId);
        if (exists) {
          selectVenue(saved.venueId);
          if (saved.note) {
            document.getElementById("princess-note").value = saved.note;
          }
        }
      }
    } catch (_) {}
  }

  // Khởi chạy
  initParticles();
  renderFairyLights();
  animateCanvas();
  populateContent();
  startCountdown();
  bindEvents();
  restorePreviousChoice();
})();
