(() => {
  // src/ai.ts
  var MAT_VAL = {
    p: 100,
    n: 320,
    b: 330,
    r: 500,
    q: 900,
    k: 2e4
  };
  var PST_PAWN = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    50,
    50,
    50,
    50,
    50,
    50,
    50,
    50,
    10,
    10,
    20,
    30,
    30,
    20,
    10,
    10,
    5,
    5,
    10,
    27,
    27,
    10,
    5,
    5,
    0,
    0,
    0,
    24,
    24,
    0,
    0,
    0,
    5,
    -5,
    -10,
    0,
    0,
    -10,
    -5,
    5,
    5,
    10,
    10,
    -22,
    -22,
    10,
    10,
    5,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ];
  var PST_KNIGHT = [
    -50,
    -40,
    -30,
    -30,
    -30,
    -30,
    -40,
    -50,
    -40,
    -20,
    0,
    0,
    0,
    0,
    -20,
    -40,
    -30,
    0,
    12,
    16,
    16,
    12,
    0,
    -30,
    -30,
    5,
    16,
    22,
    22,
    16,
    5,
    -30,
    -30,
    0,
    16,
    22,
    22,
    16,
    0,
    -30,
    -30,
    5,
    12,
    16,
    16,
    12,
    5,
    -30,
    -40,
    -20,
    0,
    5,
    5,
    0,
    -20,
    -40,
    -50,
    -40,
    -30,
    -30,
    -30,
    -30,
    -40,
    -50
  ];
  var PST_BISHOP = [
    -20,
    -10,
    -10,
    -10,
    -10,
    -10,
    -10,
    -20,
    -10,
    0,
    0,
    0,
    0,
    0,
    0,
    -10,
    -10,
    0,
    6,
    12,
    12,
    6,
    0,
    -10,
    -10,
    6,
    6,
    12,
    12,
    6,
    6,
    -10,
    -10,
    0,
    12,
    12,
    12,
    12,
    0,
    -10,
    -10,
    10,
    10,
    10,
    10,
    10,
    10,
    -10,
    -10,
    6,
    0,
    0,
    0,
    0,
    6,
    -10,
    -20,
    -10,
    -10,
    -10,
    -10,
    -10,
    -10,
    -20
  ];
  var PST_ROOK = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    6,
    12,
    12,
    12,
    12,
    12,
    12,
    6,
    -5,
    0,
    0,
    0,
    0,
    0,
    0,
    -5,
    -5,
    0,
    0,
    0,
    0,
    0,
    0,
    -5,
    -5,
    0,
    0,
    0,
    0,
    0,
    0,
    -5,
    -5,
    0,
    0,
    0,
    0,
    0,
    0,
    -5,
    -5,
    0,
    0,
    0,
    0,
    0,
    0,
    -5,
    0,
    0,
    0,
    6,
    6,
    0,
    0,
    0
  ];
  var PST_QUEEN = [
    -20,
    -10,
    -10,
    -5,
    -5,
    -10,
    -10,
    -20,
    -10,
    0,
    0,
    0,
    0,
    0,
    0,
    -10,
    -10,
    0,
    5,
    5,
    5,
    5,
    0,
    -10,
    -5,
    0,
    5,
    5,
    5,
    5,
    0,
    -5,
    0,
    0,
    5,
    5,
    5,
    5,
    0,
    -5,
    -10,
    5,
    5,
    5,
    5,
    5,
    0,
    -10,
    -10,
    0,
    5,
    0,
    0,
    0,
    0,
    -10,
    -20,
    -10,
    -10,
    -5,
    -5,
    -10,
    -10,
    -20
  ];
  var PST_KING_MID = [
    -30,
    -40,
    -40,
    -50,
    -50,
    -40,
    -40,
    -30,
    -30,
    -40,
    -40,
    -50,
    -50,
    -40,
    -40,
    -30,
    -30,
    -40,
    -40,
    -50,
    -50,
    -40,
    -40,
    -30,
    -30,
    -40,
    -40,
    -50,
    -50,
    -40,
    -40,
    -30,
    -20,
    -30,
    -30,
    -40,
    -40,
    -30,
    -30,
    -20,
    -10,
    -20,
    -20,
    -20,
    -20,
    -20,
    -20,
    -10,
    20,
    20,
    0,
    0,
    0,
    0,
    20,
    20,
    20,
    32,
    10,
    0,
    0,
    10,
    32,
    20
  ];
  var PST_KING_END = [
    -50,
    -40,
    -30,
    -20,
    -20,
    -30,
    -40,
    -50,
    -30,
    -20,
    -10,
    0,
    0,
    -10,
    -20,
    -30,
    -30,
    -10,
    20,
    30,
    30,
    20,
    -10,
    -30,
    -30,
    -10,
    30,
    40,
    40,
    30,
    -10,
    -30,
    -30,
    -10,
    30,
    40,
    40,
    30,
    -10,
    -30,
    -30,
    -10,
    20,
    30,
    30,
    20,
    -10,
    -30,
    -30,
    -30,
    0,
    0,
    0,
    0,
    -30,
    -30,
    -50,
    -30,
    -30,
    -30,
    -30,
    -30,
    -30,
    -50
  ];
  function flipSq(sq) {
    const r = sq >> 3;
    const c = sq & 7;
    return 7 - r << 3 | c;
  }
  function evaluateBoard(engine) {
    let score = 0;
    let nonPawnMat = 0;
    for (let i = 0; i < 64; i++) {
      const p = engine.board[i];
      if (!p) continue;
      if (p.type !== "p" && p.type !== "k") {
        nonPawnMat += MAT_VAL[p.type];
      }
    }
    const isEndgame = nonPawnMat <= 2600;
    for (let i = 0; i < 64; i++) {
      const p = engine.board[i];
      if (!p) continue;
      const idx = p.color === "w" ? i : flipSq(i);
      let val = MAT_VAL[p.type];
      switch (p.type) {
        case "p":
          val += PST_PAWN[idx];
          break;
        case "n":
          val += PST_KNIGHT[idx];
          break;
        case "b":
          val += PST_BISHOP[idx];
          break;
        case "r":
          val += PST_ROOK[idx];
          break;
        case "q":
          val += PST_QUEEN[idx];
          break;
        case "k":
          val += isEndgame ? PST_KING_END[idx] : PST_KING_MID[idx];
          break;
      }
      score += p.color === "w" ? val : -val;
    }
    return engine.turn === "w" ? score : -score;
  }
  function scoreMoveForOrder(m) {
    let s = 0;
    if (m.captured) {
      s += 10 * MAT_VAL[m.captured] - MAT_VAL[m.piece];
    }
    if (m.promotion) {
      s += MAT_VAL[m.promotion] + 500;
    }
    if (m.isCastleKingside || m.isCastleQueenside) {
      s += 60;
    }
    return s;
  }
  function orderMoves(moves) {
    return moves.sort((a, b) => scoreMoveForOrder(b) - scoreMoveForOrder(a));
  }
  function quiescence(engine, alpha, beta, qDepth) {
    const standPat = evaluateBoard(engine);
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
    if (qDepth <= 0) return alpha;
    const captures = orderMoves(
      engine.generateLegalMoves(engine.turn).filter((m) => m.captured || m.promotion)
    );
    for (const m of captures) {
      engine.applyMoveRaw(m);
      const score = -quiescence(engine, -beta, -alpha, qDepth - 1);
      engine.unapplyMoveRaw();
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }
  function negamax(engine, depth, alpha, beta, ply, qDepth) {
    const moves = engine.generateLegalMoves(engine.turn);
    if (moves.length === 0) {
      if (engine.isInCheck(engine.turn)) {
        return -1e5 + ply;
      }
      return 0;
    }
    if (engine.halfMoveClock >= 100 || engine.isInsufficientMaterial()) {
      return 0;
    }
    if (depth <= 0) {
      return qDepth > 0 ? quiescence(engine, alpha, beta, qDepth) : evaluateBoard(engine);
    }
    orderMoves(moves);
    let best = -Infinity;
    for (const m of moves) {
      engine.applyMoveRaw(m);
      const score = -negamax(engine, depth - 1, -beta, -alpha, ply + 1, qDepth);
      engine.unapplyMoveRaw();
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }
    return best;
  }
  function getComputerStageProfile(stage) {
    const s = Math.max(1, Math.min(10, Math.floor(stage)));
    if (s === 1) {
      return { stage: 1, label: "Beginner", elo: 900, tier: 1, depth: 1, quiescence: 0, noiseRange: 150, blunderChance: 0.36 };
    }
    if (s === 2) {
      return { stage: 2, label: "Intermediate", elo: 1150, tier: 2, depth: 2, quiescence: 2, noiseRange: 48, blunderChance: 0.14 };
    }
    if (s === 3) {
      return { stage: 3, label: "Advanced", elo: 1400, tier: 3, depth: 3, quiescence: 3, noiseRange: 16, blunderChance: 0.04 };
    }
    if (s === 4) {
      return { stage: 4, label: "Tactician", elo: 1600, tier: 3, depth: 3, quiescence: 4, noiseRange: 6, blunderChance: 0 };
    }
    if (s === 5) {
      return { stage: 5, label: "Master", elo: 1800, tier: 4, depth: 3, quiescence: 5, noiseRange: 2, blunderChance: 0 };
    }
    return {
      stage: s,
      label: "Grandmaster",
      elo: 1800 + (s - 5) * 100,
      tier: 4,
      depth: 3,
      quiescence: 6,
      noiseRange: 0,
      blunderChance: 0
    };
  }
  function findBestMove(engine, difficulty, options) {
    const searchEngine = engine.clone();
    const legal = searchEngine.generateLegalMoves(searchEngine.turn);
    if (legal.length === 0) return null;
    if (legal.length === 1) return legal[0];
    const defaultStage = difficulty === "beginner" ? 1 : difficulty === "intermediate" ? 2 : 3;
    const profile = getComputerStageProfile(options?.stage ?? defaultStage);
    const depth = options?.maxDepth !== void 0 ? Math.min(profile.depth, options.maxDepth) : profile.depth;
    const qDepth = options?.maxQuiescence !== void 0 ? Math.min(profile.quiescence, options.maxQuiescence) : profile.quiescence;
    const noiseRange = profile.noiseRange;
    orderMoves(legal);
    const scored = [];
    let alpha = -Infinity;
    const beta = Infinity;
    for (const m of legal) {
      searchEngine.applyMoveRaw(m);
      const baseScore = -negamax(searchEngine, depth - 1, -beta, -alpha, 1, qDepth);
      searchEngine.unapplyMoveRaw();
      const jitter = noiseRange > 0 ? (Math.random() - 0.5) * noiseRange : 0;
      scored.push({ move: m, score: baseScore + jitter });
      if (profile.stage >= 3 && baseScore > alpha) {
        alpha = baseScore;
      }
    }
    scored.sort((a, b) => b.score - a.score);
    if (profile.blunderChance > 0 && scored.length >= 3 && Math.random() < profile.blunderChance) {
      return scored[1].move;
    }
    return scored[0].move;
  }
  function findHintMove(engine) {
    return findBestMove(engine, "advanced", { stage: 5 });
  }
  function evaluateMoveQuality(engineBefore, playedMove, fastMode = false) {
    const search = engineBefore.clone();
    const legal = search.generateLegalMoves(search.turn);
    if (legal.length <= 1) {
      return { cpLoss: 0, accuracy: 100, isBlunder: false };
    }
    const searchDepth = fastMode ? 0 : 1;
    const qDepth = fastMode ? 0 : 1;
    const clampEval = (v) => Math.max(-1200, Math.min(1200, v));
    let bestScore = -Infinity;
    let playedScore = -Infinity;
    for (const m of legal) {
      search.applyMoveRaw(m);
      const score = -negamax(search, searchDepth, -1e5, 1e5, 1, qDepth);
      search.unapplyMoveRaw();
      if (score > bestScore) bestScore = score;
      if (m.from === playedMove.from && m.to === playedMove.to && (m.promotion ?? void 0) === (playedMove.promotion ?? void 0)) {
        playedScore = score;
      }
    }
    if (playedScore === -Infinity) {
      return { cpLoss: 0, accuracy: 100, isBlunder: false };
    }
    const cpLoss = Math.max(0, clampEval(bestScore) - clampEval(playedScore));
    const rawAcc = 103.1668 * Math.exp(-4354e-6 * cpLoss) - 3.1669;
    const accuracy = Math.max(0, Math.min(100, rawAcc));
    const isBlunder = cpLoss >= 200;
    return { cpLoss, accuracy, isBlunder };
  }

  // src/audio.ts
  var AudioManager = class {
    ctx = null;
    sfxBuffers = /* @__PURE__ */ new Map();
    bgmEl = null;
    unlocked = false;
    loadingSfx = false;
    musicEnabled = true;
    sfxEnabled = true;
    voiceEnabled = true;
    voiceVolume = 0.9;
    voiceEl = null;
    voicePlaying = false;
    fanfarePlaying = false;
    fanfareDuckTimer = null;
    fanfareMasterGain = null;
    voiceStateListeners = /* @__PURE__ */ new Set();
    bgmBaseVolume = 0.28;
    onVoiceStateChange(cb) {
      this.voiceStateListeners.add(cb);
      return () => this.voiceStateListeners.delete(cb);
    }
    updateBgmVolume() {
      if (!this.bgmEl) return;
      if (this.fanfarePlaying) {
        this.bgmEl.volume = this.bgmBaseVolume * 0.22;
      } else if (this.voicePlaying) {
        this.bgmEl.volume = this.bgmBaseVolume * 0.35;
      } else {
        this.bgmEl.volume = this.bgmBaseVolume;
      }
    }
    setVoicePlaying(playing) {
      if (this.voicePlaying === playing) return;
      this.voicePlaying = playing;
      this.updateBgmVolume();
      this.voiceStateListeners.forEach((cb) => cb(playing));
    }
    setFanfarePlaying(playing) {
      if (this.fanfarePlaying === playing) return;
      this.fanfarePlaying = playing;
      this.updateBgmVolume();
    }
    isCoachSpeaking() {
      return this.voicePlaying;
    }
    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      if (!this.unlocked) {
        this.unlocked = true;
        this.preloadSfx();
        this.initBgm();
      }
      if (this.musicEnabled && this.bgmEl && this.bgmEl.paused) {
        this.bgmEl.play().catch(() => {
        });
      }
    }
    initBgm() {
      if (this.bgmEl) return;
      const audio2 = new Audio("assets/audio/classical_bgm.mp3");
      audio2.loop = true;
      this.bgmEl = audio2;
      this.updateBgmVolume();
      audio2.preload = "auto";
      if (this.musicEnabled) {
        audio2.play().catch(() => {
        });
      }
    }
    async preloadSfx() {
      if (this.loadingSfx || !this.ctx) return;
      this.loadingSfx = true;
      const names = ["move", "capture", "castle", "check", "victory", "wrong", "click"];
      await Promise.all(
        names.map(async (name) => {
          try {
            const resp = await fetch(`assets/audio/${name}.wav`);
            if (!resp.ok) return;
            const arr = await resp.arrayBuffer();
            if (this.ctx) {
              const buf = await this.ctx.decodeAudioData(arr);
              this.sfxBuffers.set(name, buf);
            }
          } catch {
          }
        })
      );
    }
    lastSfxTime = 0;
    playSfx(name, opts) {
      if (!this.sfxEnabled) return;
      if (!this.unlocked) this.unlock();
      if (!this.ctx) return;
      const buf = this.sfxBuffers.get(name);
      if (!buf) return;
      const now = performance.now();
      if (opts?.throttleMs && name !== "victory" && now - this.lastSfxTime < opts.throttleMs) {
        return;
      }
      this.lastSfxTime = now;
      try {
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const gain = this.ctx.createGain();
        const baseVol = name === "click" ? 0.55 : 0.85;
        gain.gain.value = baseVol * (opts?.volumeScale ?? 1);
        src.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(0);
      } catch {
      }
    }
    /**
     * Safe gentle haptic pulse (mobile devices that support Vibration API).
     */
    vibrate(pattern) {
      if (!this.sfxEnabled) return;
      try {
        if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          navigator.vibrate(pattern);
        }
      } catch {
      }
    }
    /**
     * Stops any currently playing Coach Quill voice-acted line or speech synthesis.
     */
    stopCoachSpeech() {
      if (this.voiceEl) {
        try {
          this.voiceEl.onended = null;
          this.voiceEl.onerror = null;
          this.voiceEl.pause();
          this.voiceEl.currentTime = 0;
        } catch {
        }
        this.voiceEl = null;
      }
      try {
        if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      } catch {
      }
      this.setVoicePlaying(false);
    }
    /**
     * Plays a voice-acted spoken dialogue line for Coach Quill (bundled MP3 clip preferred,
     * with graceful en-GB Web Speech API fallback when no clip is provided).
     */
    speakCoachLine(voiceUrl, fallbackText) {
      this.stopCoachSpeech();
      if (!this.voiceEnabled || this.voiceVolume <= 0.01) return;
      if (!this.unlocked) this.unlock();
      if (voiceUrl) {
        try {
          const el = new Audio(voiceUrl);
          el.volume = Math.max(0, Math.min(1, this.voiceVolume));
          el.preload = "auto";
          this.voiceEl = el;
          el.onended = () => {
            if (this.voiceEl === el) {
              this.voiceEl = null;
              this.setVoicePlaying(false);
            }
          };
          el.onerror = () => {
            if (this.voiceEl === el) {
              this.voiceEl = null;
              this.setVoicePlaying(false);
              if (fallbackText) {
                this.speakWithWebSpeech(fallbackText);
              }
            }
          };
          this.setVoicePlaying(true);
          const playPromise = el.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
              if (this.voiceEl === el) {
                this.voiceEl = null;
                this.setVoicePlaying(false);
              }
            });
          }
          return;
        } catch {
          this.voiceEl = null;
          this.setVoicePlaying(false);
        }
      }
      if (fallbackText) {
        this.speakWithWebSpeech(fallbackText);
      }
    }
    speakWithWebSpeech(text) {
      try {
        if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
          return;
        }
        const synth = window.speechSynthesis;
        synth.cancel();
        const cleaned = text.replace(/^Tip:\s*/i, "").trim();
        if (!cleaned) return;
        const utter = new SpeechSynthesisUtterance(cleaned);
        utter.lang = "en-GB";
        utter.rate = 0.96;
        utter.pitch = 1.02;
        utter.volume = Math.max(0, Math.min(1, this.voiceVolume));
        const voices = synth.getVoices?.() ?? [];
        const gbVoice = voices.find((v) => v.lang?.toLowerCase().startsWith("en-gb")) ?? voices.find((v) => v.lang?.toLowerCase().startsWith("en"));
        if (gbVoice) utter.voice = gbVoice;
        utter.onstart = () => this.setVoicePlaying(true);
        utter.onend = () => this.setVoicePlaying(false);
        utter.onerror = () => this.setVoicePlaying(false);
        synth.speak(utter);
      } catch {
        this.setVoicePlaying(false);
      }
    }
    /**
     * Subtle owl coach vocal chimes & crystalline haptic cues for Coach Quill
     * using Web Audio API (100% offline-reliable, respects sfxEnabled mute setting).
     */
    playCoachVoice(kind) {
      if (!this.sfxEnabled) return;
      if (!this.unlocked) this.unlock();
      if (kind === "intro") {
        this.vibrate([14, 45, 22]);
      } else if (kind === "tip") {
        this.vibrate([12, 32, 16]);
      } else if (kind === "success") {
        this.vibrate([15, 32, 18, 32, 26]);
      } else {
        this.vibrate([18]);
      }
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime + 0.01;
        const scale = this.voiceEnabled ? 0.65 : 1;
        if (kind === "intro") {
          this.synthOwlSyllable(now, 470, 560, 0.12, 0.14 * scale, 5.5);
          this.synthOwlSyllable(now + 0.16, 420, 515, 0.24, 0.17 * scale, 6.2);
          this.synthChimeNote(now + 0.06, 1046.5, 0.28, 0.07 * scale);
          this.synthChimeNote(now + 0.15, 1318.5, 0.34, 0.075 * scale);
          this.synthChimeNote(now + 0.24, 1568, 0.42, 0.065 * scale);
        } else if (kind === "tip") {
          this.synthOwlSyllable(now, 560, 740, 0.11, 0.13 * scale, 8);
          this.synthOwlSyllable(now + 0.13, 620, 790, 0.14, 0.12 * scale, 7);
          this.synthChimeNote(now + 0.03, 1174.7, 0.26, 0.08 * scale);
          this.synthChimeNote(now + 0.12, 1760, 0.38, 0.085 * scale);
        } else if (kind === "success") {
          this.synthOwlSyllable(now, 520, 680, 0.1, 0.13 * scale, 9);
          this.synthOwlSyllable(now + 0.12, 660, 880, 0.16, 0.14 * scale, 9.5);
          this.synthChimeNote(now + 0.05, 1046.5, 0.24, 0.07 * scale);
          this.synthChimeNote(now + 0.13, 1318.5, 0.28, 0.075 * scale);
          this.synthChimeNote(now + 0.21, 1568, 0.34, 0.08 * scale);
          this.synthChimeNote(now + 0.29, 2093, 0.44, 0.07 * scale);
        } else {
          this.synthOwlSyllable(now, 460, 360, 0.16, 0.12 * scale, 4.5);
          this.synthChimeNote(now + 0.08, 659.25, 0.2, 0.05 * scale);
        }
      } catch {
      }
    }
    /**
     * Subtle resonant low thump + crisp metallic shimmer when a Queen or Rook is captured.
     */
    playMajorCaptureImpact(piece, speedScale = 1) {
      if (!this.sfxEnabled) return;
      if (!this.unlocked) this.unlock();
      if (speedScale === 1) {
        this.vibrate(piece === "q" ? [24, 22, 16] : [16]);
      }
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime + 5e-3;
        const volScale = speedScale === 10 ? 0.35 : speedScale === 5 ? 0.6 : 1;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        const startFreq = piece === "q" ? 145 : 125;
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + (piece === "q" ? 0.18 : 0.13));
        gain.gain.setValueAtTime(1e-3, now);
        gain.gain.linearRampToValueAtTime((piece === "q" ? 0.24 : 0.16) * volScale, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(8e-4, now + (piece === "q" ? 0.22 : 0.16));
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
        if (piece === "q" && speedScale === 1) {
          this.synthChimeNote(now + 0.015, 880, 0.22, 0.055);
        }
      } catch {
      }
    }
    synthOwlSyllable(start, fStart, fPeak, duration, volume, vibRate) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const vib = this.ctx.createOscillator();
      const vibGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      harm.type = "triangle";
      osc.frequency.setValueAtTime(fStart, start);
      osc.frequency.exponentialRampToValueAtTime(fPeak, start + duration * 0.42);
      osc.frequency.exponentialRampToValueAtTime(fStart * 0.92, start + duration);
      harm.frequency.setValueAtTime(fStart * 2, start);
      harm.frequency.exponentialRampToValueAtTime(fPeak * 2, start + duration * 0.42);
      harm.frequency.exponentialRampToValueAtTime(fStart * 1.84, start + duration);
      vib.type = "sine";
      vib.frequency.setValueAtTime(vibRate, start);
      vibGain.gain.setValueAtTime(10, start);
      vib.connect(vibGain);
      vibGain.connect(osc.frequency);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1350, start);
      filter.Q.setValueAtTime(2.2, start);
      const harmGain = this.ctx.createGain();
      harmGain.gain.value = 0.22;
      gain.gain.setValueAtTime(8e-4, start);
      gain.gain.linearRampToValueAtTime(volume, start + Math.min(0.03, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(8e-4, start + duration);
      osc.connect(filter);
      harm.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      harm.start(start);
      vib.start(start);
      osc.stop(start + duration + 0.02);
      harm.stop(start + duration + 0.02);
      vib.stop(start + duration + 0.02);
    }
    synthChimeNote(start, freq, duration, volume) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const shimmer = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const shimGain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      shimmer.type = "sine";
      shimmer.frequency.setValueAtTime(freq * 2.005, start);
      shimGain.gain.value = 0.18;
      gain.gain.setValueAtTime(5e-4, start);
      gain.gain.linearRampToValueAtTime(volume, start + 8e-3);
      gain.gain.exponentialRampToValueAtTime(5e-4, start + duration);
      osc.connect(gain);
      shimmer.connect(shimGain);
      shimGain.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      shimmer.start(start);
      osc.stop(start + duration + 0.02);
      shimmer.stop(start + duration + 0.02);
    }
    /**
     * Stops any active celebratory orchestral fanfare & applause and restores BGM volume.
     */
    stopCelebrationFanfare() {
      if (this.fanfareDuckTimer !== null) {
        window.clearTimeout(this.fanfareDuckTimer);
        this.fanfareDuckTimer = null;
      }
      if (this.fanfareMasterGain && this.ctx) {
        try {
          const now = this.ctx.currentTime;
          this.fanfareMasterGain.gain.cancelScheduledValues(now);
          this.fanfareMasterGain.gain.setValueAtTime(
            Math.max(1e-4, this.fanfareMasterGain.gain.value),
            now
          );
          this.fanfareMasterGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.06);
        } catch {
        }
        this.fanfareMasterGain = null;
      }
      this.setFanfarePlaying(false);
    }
    /**
     * Rich celebratory orchestral fanfare (layered brass, warm string chords,
     * timpani accents, glockenspiel shimmer) blended with a warm stereo crowd
     * applause / cheering swell. Respects sfxEnabled and gently ducks BGM.
     */
    playCelebrationFanfare() {
      if (!this.sfxEnabled) return;
      if (!this.unlocked) this.unlock();
      this.stopCelebrationFanfare();
      this.vibrate([22, 42, 22, 42, 34, 52, 48]);
      if (!this.ctx) return;
      try {
        const ctx = this.ctx;
        const now = ctx.currentTime + 0.02;
        const master = ctx.createGain();
        master.gain.setValueAtTime(1e-3, now);
        master.gain.linearRampToValueAtTime(0.82, now + 0.04);
        master.gain.setValueAtTime(0.82, now + 3.1);
        master.gain.exponentialRampToValueAtTime(8e-4, now + 3.85);
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 3.5;
        comp.attack.value = 0.01;
        comp.release.value = 0.2;
        master.connect(comp);
        comp.connect(ctx.destination);
        this.fanfareMasterGain = master;
        this.setFanfarePlaying(true);
        this.fanfareDuckTimer = window.setTimeout(() => {
          this.fanfareDuckTimer = null;
          if (this.fanfareMasterGain === master) {
            this.fanfareMasterGain = null;
          }
          this.setFanfarePlaying(false);
        }, 3900);
        this.synthStringChord(master, now + 0.06, [261.63, 329.63, 392], 0.45, 0.11);
        this.synthStringChord(master, now + 0.48, [174.61, 261.63, 349.23, 440], 0.44, 0.11);
        this.synthStringChord(master, now + 0.9, [196, 293.66, 392, 493.88], 0.38, 0.12);
        this.synthStringChord(
          master,
          now + 1.24,
          [130.81, 261.63, 329.63, 392, 523.25, 659.25],
          1.95,
          0.14
        );
        const melody = [
          { t: 0, f: 392, dur: 0.13, vol: 0.15 },
          // G4
          { t: 0.14, f: 523.25, dur: 0.15, vol: 0.18 },
          // C5
          { t: 0.3, f: 659.25, dur: 0.17, vol: 0.19 },
          // E5
          { t: 0.48, f: 783.99, dur: 0.39, vol: 0.21 },
          // G5
          { t: 0.9, f: 659.25, dur: 0.15, vol: 0.18 },
          // E5
          { t: 1.06, f: 783.99, dur: 0.18, vol: 0.2 },
          // G5
          { t: 1.26, f: 1046.5, dur: 1.75, vol: 0.24, vib: true }
          // C6 triumphant climax!
        ];
        for (const note of melody) {
          this.synthBrassNote(master, now + note.t, note.f, note.dur, note.vol, note.vib);
        }
        this.synthBrassNote(master, now + 0.48, 523.25, 0.39, 0.11);
        this.synthBrassNote(master, now + 1.06, 587.33, 0.18, 0.11);
        this.synthBrassNote(master, now + 1.26, 659.25, 1.7, 0.14, true);
        this.synthBrassNote(master, now + 1.26, 783.99, 1.7, 0.13, true);
        this.synthTimpaniHit(master, now + 0.14, 130.81, 0.22);
        this.synthTimpaniHit(master, now + 0.48, 174.61, 0.22);
        this.synthTimpaniHit(master, now + 1.06, 196, 0.24);
        this.synthTimpaniHit(master, now + 1.26, 130.81, 0.32);
        const shimmerNotes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093];
        shimmerNotes.forEach((freq, i) => {
          this.synthChimeToNode(master, now + 1.28 + i * 0.065, freq, 0.65, 0.055);
        });
        this.synthCrowdApplause(master, now + 0.18, 3.55, 0.36);
      } catch {
        this.setFanfarePlaying(false);
      }
    }
    synthBrassNote(dest, start, freq, duration, volume, withVibrato = false) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc1.type = "sawtooth";
      osc2.type = "sawtooth";
      osc1.frequency.setValueAtTime(freq, start);
      osc2.frequency.setValueAtTime(freq * 1.0045, start);
      filter.type = "lowpass";
      filter.Q.value = 1.6;
      filter.frequency.setValueAtTime(Math.min(900, freq * 1.4), start);
      filter.frequency.exponentialRampToValueAtTime(Math.min(3600, freq * 4.2), start + 0.055);
      filter.frequency.exponentialRampToValueAtTime(
        Math.min(2200, freq * 2.5),
        start + Math.max(0.12, duration * 0.6)
      );
      gain.gain.setValueAtTime(8e-4, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.032);
      gain.gain.setValueAtTime(volume * 0.88, start + Math.max(0.04, duration - 0.14));
      gain.gain.exponentialRampToValueAtTime(8e-4, start + duration + 0.08);
      if (withVibrato) {
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        vib.type = "sine";
        vib.frequency.setValueAtTime(5.4, start + 0.25);
        vibGain.gain.setValueAtTime(1e-3, start);
        vibGain.gain.linearRampToValueAtTime(freq * 85e-4, start + 0.45);
        vib.connect(vibGain);
        vibGain.connect(osc1.frequency);
        vibGain.connect(osc2.frequency);
        vib.start(start);
        vib.stop(start + duration + 0.12);
      }
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + duration + 0.12);
      osc2.stop(start + duration + 0.12);
    }
    synthStringChord(dest, start, freqs, duration, volume) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1650, start);
      filter.Q.value = 0.7;
      const gain = ctx.createGain();
      const atk = Math.min(0.14, duration * 0.35);
      gain.gain.setValueAtTime(8e-4, start);
      gain.gain.linearRampToValueAtTime(volume / Math.sqrt(freqs.length), start + atk);
      gain.gain.setValueAtTime(
        volume / Math.sqrt(freqs.length) * 0.85,
        start + Math.max(atk, duration * 0.7)
      );
      gain.gain.exponentialRampToValueAtTime(8e-4, start + duration + 0.18);
      filter.connect(gain);
      gain.connect(dest);
      for (const f of freqs) {
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        o1.type = "triangle";
        o2.type = "sawtooth";
        o1.frequency.setValueAtTime(f * 0.997, start);
        o2.frequency.setValueAtTime(f * 1.003, start);
        const o2Gain = ctx.createGain();
        o2Gain.gain.value = 0.28;
        o1.connect(filter);
        o2.connect(o2Gain);
        o2Gain.connect(filter);
        o1.start(start);
        o2.start(start);
        o1.stop(start + duration + 0.22);
        o2.stop(start + duration + 0.22);
      }
    }
    synthTimpaniHit(dest, start, freq, volume) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * 1.18, start);
      osc.frequency.exponentialRampToValueAtTime(freq, start + 0.07);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.94, start + 0.42);
      gain.gain.setValueAtTime(1e-3, start);
      gain.gain.linearRampToValueAtTime(volume, start + 8e-3);
      gain.gain.exponentialRampToValueAtTime(8e-4, start + 0.46);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(start);
      osc.stop(start + 0.5);
    }
    synthChimeToNode(dest, start, freq, duration, volume) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const shimmer = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const shimGain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      shimmer.type = "sine";
      shimmer.frequency.setValueAtTime(freq * 2.004, start);
      shimGain.gain.value = 0.16;
      gain.gain.setValueAtTime(5e-4, start);
      gain.gain.linearRampToValueAtTime(volume, start + 8e-3);
      gain.gain.exponentialRampToValueAtTime(5e-4, start + duration);
      osc.connect(gain);
      shimmer.connect(shimGain);
      shimGain.connect(gain);
      gain.connect(dest);
      osc.start(start);
      shimmer.start(start);
      osc.stop(start + duration + 0.02);
      shimmer.stop(start + duration + 0.02);
    }
    synthCrowdApplause(dest, start, duration, volume) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const sampleRate = ctx.sampleRate;
      const length = Math.max(1, Math.floor(sampleRate * duration));
      const buffer = ctx.createBuffer(2, length, sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.16;
        }
        const clapCount = 340;
        for (let c = 0; c < clapCount; c++) {
          const u = Math.random();
          const posNorm = Math.pow(u, 0.85) * 0.88;
          const idx = Math.floor(posNorm * length);
          const clapLen = Math.floor(sampleRate * (0.018 + Math.random() * 0.026));
          const amp = 0.25 + Math.random() * 0.55;
          const decay = 7 + Math.random() * 9;
          for (let k = 0; k < clapLen && idx + k < length; k++) {
            const env = Math.exp(-decay * k / clapLen);
            data[idx + k] += (Math.random() * 2 - 1) * amp * env;
          }
        }
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const bodyFilter = ctx.createBiquadFilter();
      bodyFilter.type = "bandpass";
      bodyFilter.frequency.setValueAtTime(1050, start);
      bodyFilter.Q.value = 0.75;
      const clapFilter = ctx.createBiquadFilter();
      clapFilter.type = "bandpass";
      clapFilter.frequency.setValueAtTime(2450, start);
      clapFilter.Q.value = 1.05;
      const bodyGain = ctx.createGain();
      bodyGain.gain.value = 0.62;
      const clapGain = ctx.createGain();
      clapGain.gain.value = 0.42;
      const envGain = ctx.createGain();
      envGain.gain.setValueAtTime(8e-4, start);
      envGain.gain.linearRampToValueAtTime(volume * 0.52, start + 0.55);
      envGain.gain.linearRampToValueAtTime(volume, start + 1.15);
      envGain.gain.setValueAtTime(volume * 0.92, start + 2.15);
      envGain.gain.exponentialRampToValueAtTime(8e-4, start + duration);
      src.connect(bodyFilter);
      src.connect(clapFilter);
      bodyFilter.connect(bodyGain);
      clapFilter.connect(clapGain);
      bodyGain.connect(envGain);
      clapGain.connect(envGain);
      envGain.connect(dest);
      src.start(start);
      src.stop(start + duration + 0.04);
    }
    lastDragSoundTime = 0;
    lastPlaceClackTime = 0;
    /**
     * Subtle tactile wooden lift & felt-release sound when picking up a chess piece.
     */
    playPiecePickup() {
      if (!this.sfxEnabled) return;
      if (!this.unlocked) this.unlock();
      if (!this.ctx) return;
      try {
        const ctx = this.ctx;
        const now = ctx.currentTime + 4e-3;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        const base = 270 + Math.random() * 35;
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.38, now + 0.028);
        gain.gain.setValueAtTime(8e-4, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 4e-3);
        gain.gain.exponentialRampToValueAtTime(8e-4, now + 0.036);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.042);
        this.synthFilteredNoiseBurst(now, 0.032, 1250, 1.4, 0.045);
      } catch {
      }
    }
    /**
     * Throttled subtle felt-on-wood glide + occasional tiny wood grain creak while dragging a piece.
     */
    playPieceDragSlide() {
      if (!this.sfxEnabled) return;
      if (!this.unlocked) this.unlock();
      if (!this.ctx) return;
      const nowMs = performance.now();
      if (nowMs - this.lastDragSoundTime < 140) return;
      this.lastDragSoundTime = nowMs;
      try {
        const ctx = this.ctx;
        const now = ctx.currentTime + 3e-3;
        const center = 820 + Math.random() * 260;
        this.synthFilteredNoiseBurst(now, 0.042, center, 2, 0.038);
        if (Math.random() < 0.35) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          const f0 = 145 + Math.random() * 45;
          osc.frequency.setValueAtTime(f0, now);
          osc.frequency.exponentialRampToValueAtTime(f0 * 0.86, now + 0.055);
          gain.gain.setValueAtTime(5e-4, now);
          gain.gain.linearRampToValueAtTime(0.022, now + 0.012);
          gain.gain.exponentialRampToValueAtTime(5e-4, now + 0.06);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.065);
        }
      } catch {
      }
    }
    /**
     * Tactile hardwood piece clack when placing a piece on the board.
     * Respects sfxEnabled and tones down volume & frequency during 5x/10x Auto-Bot speeds.
     */
    playPiecePlace(opts) {
      if (!this.sfxEnabled) return;
      if (!this.unlocked) this.unlock();
      if (!this.ctx) return;
      const speedScale = opts?.speedScale ?? 1;
      const throttleMs = speedScale === 10 ? 185 : speedScale === 5 ? 125 : 25;
      const nowMs = performance.now();
      if (nowMs - this.lastPlaceClackTime < throttleMs) return;
      this.lastPlaceClackTime = nowMs;
      const volScale = speedScale === 10 ? 0.24 : speedScale === 5 ? 0.48 : 1;
      try {
        const ctx = this.ctx;
        const now = ctx.currentTime + 3e-3;
        const pitchJitter = 0.94 + Math.random() * 0.12;
        const bodyOsc = ctx.createOscillator();
        const bodyGain = ctx.createGain();
        bodyOsc.type = "triangle";
        bodyOsc.frequency.setValueAtTime((opts?.isCapture ? 390 : 340) * pitchJitter, now);
        bodyOsc.frequency.exponentialRampToValueAtTime(125 * pitchJitter, now + 0.048);
        bodyGain.gain.setValueAtTime(1e-3, now);
        bodyGain.gain.linearRampToValueAtTime((opts?.isCapture ? 0.19 : 0.15) * volScale, now + 3e-3);
        bodyGain.gain.exponentialRampToValueAtTime(8e-4, now + 0.058);
        bodyOsc.connect(bodyGain);
        bodyGain.connect(ctx.destination);
        bodyOsc.start(now);
        bodyOsc.stop(now + 0.065);
        this.synthFilteredNoiseBurst(
          now,
          0.022,
          (opts?.isCapture ? 1850 : 1480) * pitchJitter,
          2.2,
          (opts?.isCapture ? 0.14 : 0.11) * volScale
        );
      } catch {
      }
    }
    /**
     * Ultra-subtle ambient tabletop wood creak for cozy physical chess room atmosphere.
     * Respects sfxEnabled and stays very quiet so it never distracts from music or narration.
     */
    playAmbientWoodCreak() {
      if (!this.sfxEnabled) return;
      if (!this.unlocked || !this.ctx || this.ctx.state !== "running") return;
      if (this.voicePlaying || this.fanfarePlaying) return;
      try {
        const ctx = this.ctx;
        const now = ctx.currentTime + 0.01;
        const dur = 0.34 + Math.random() * 0.24;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        const fStart = 118 + Math.random() * 38;
        const fMid = fStart * (1.22 + Math.random() * 0.24);
        const fEnd = fStart * 0.88;
        osc.frequency.setValueAtTime(fStart, now);
        osc.frequency.exponentialRampToValueAtTime(fMid, now + dur * 0.48);
        osc.frequency.exponentialRampToValueAtTime(fEnd, now + dur);
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(420 + Math.random() * 140, now);
        filter.Q.value = 3.2;
        gain.gain.setValueAtTime(4e-4, now);
        gain.gain.linearRampToValueAtTime(0.032, now + dur * 0.28);
        gain.gain.linearRampToValueAtTime(0.018, now + dur * 0.65);
        gain.gain.exponentialRampToValueAtTime(4e-4, now + dur);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      } catch {
      }
    }
    synthFilteredNoiseBurst(start, duration, centerFreq, q, volume) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        const env = Math.exp(-6.5 * i / length);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(centerFreq, start);
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(6e-4, start + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(start);
      src.stop(start + duration + 0.01);
    }
    setMusicEnabled(enabled) {
      this.musicEnabled = enabled;
      if (!this.bgmEl && enabled && this.unlocked) {
        this.initBgm();
      }
      if (this.bgmEl) {
        if (enabled && this.unlocked) {
          this.bgmEl.play().catch(() => {
          });
        } else {
          this.bgmEl.pause();
        }
      }
    }
    setSfxEnabled(enabled) {
      this.sfxEnabled = enabled;
      if (!enabled) {
        this.stopCelebrationFanfare();
      }
    }
    setVoiceEnabled(enabled) {
      this.voiceEnabled = enabled;
      if (!enabled) {
        this.stopCoachSpeech();
      }
    }
    setVoiceVolume(volume) {
      this.voiceVolume = Math.max(0, Math.min(1, volume));
      if (this.voiceEl) {
        this.voiceEl.volume = this.voiceVolume;
      }
    }
  };
  var audio = new AudioManager();

  // src/chess.ts
  var STARTING_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  var FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
  var PIECE_VALUES = {
    p: 1,
    n: 3,
    b: 3,
    r: 5,
    q: 9,
    k: 0
  };
  function sqToCoords(sq) {
    return { r: sq >> 3, c: sq & 7 };
  }
  function coordsToSq(r, c) {
    return r << 3 | c;
  }
  function sqToAlg(sq) {
    const { r, c } = sqToCoords(sq);
    return `${FILES[c]}${8 - r}`;
  }
  function algToSq(alg) {
    const c = alg.charCodeAt(0) - 97;
    const r = 8 - parseInt(alg[1], 10);
    return coordsToSq(r, c);
  }
  function moveToUci(m) {
    return sqToAlg(m.from) + sqToAlg(m.to) + (m.promotion ?? "");
  }
  function oppColor(c) {
    return c === "w" ? "b" : "w";
  }
  var ChessEngine = class _ChessEngine {
    board = new Array(64).fill(null);
    turn = "w";
    castling = { wK: true, wQ: true, bK: true, bQ: true };
    enPassant = null;
    halfMoveClock = 0;
    fullMoveNumber = 1;
    history = [];
    positionCounts = /* @__PURE__ */ new Map();
    constructor(fen = STARTING_FEN) {
      this.loadFen(fen);
    }
    loadFen(fen) {
      this.board.fill(null);
      this.history = [];
      this.positionCounts.clear();
      const parts = fen.trim().split(/\s+/);
      const rows = parts[0].split("/");
      for (let r = 0; r < 8; r++) {
        let c = 0;
        for (const ch of rows[r]) {
          if (ch >= "1" && ch <= "8") {
            c += parseInt(ch, 10);
          } else {
            const color = ch === ch.toUpperCase() ? "w" : "b";
            const type = ch.toLowerCase();
            this.board[coordsToSq(r, c)] = { type, color };
            c++;
          }
        }
      }
      this.turn = parts[1] === "b" ? "b" : "w";
      const cast = parts[2] ?? "-";
      this.castling = {
        wK: cast.includes("K"),
        wQ: cast.includes("Q"),
        bK: cast.includes("k"),
        bQ: cast.includes("q")
      };
      this.enPassant = parts[3] && parts[3] !== "-" ? algToSq(parts[3]) : null;
      this.halfMoveClock = parts[4] ? parseInt(parts[4], 10) || 0 : 0;
      this.fullMoveNumber = parts[5] ? parseInt(parts[5], 10) || 1 : 1;
      const key = this.getPositionKey();
      this.positionCounts.set(key, 1);
    }
    toFen() {
      let rows = "";
      for (let r = 0; r < 8; r++) {
        let empty = 0;
        for (let c = 0; c < 8; c++) {
          const p = this.board[coordsToSq(r, c)];
          if (!p) {
            empty++;
          } else {
            if (empty > 0) {
              rows += empty;
              empty = 0;
            }
            rows += p.color === "w" ? p.type.toUpperCase() : p.type;
          }
        }
        if (empty > 0) rows += empty;
        if (r < 7) rows += "/";
      }
      let cast = "";
      if (this.castling.wK) cast += "K";
      if (this.castling.wQ) cast += "Q";
      if (this.castling.bK) cast += "k";
      if (this.castling.bQ) cast += "q";
      if (!cast) cast = "-";
      const ep = this.enPassant !== null ? sqToAlg(this.enPassant) : "-";
      return `${rows} ${this.turn} ${cast} ${ep} ${this.halfMoveClock} ${this.fullMoveNumber}`;
    }
    getPositionKey() {
      let s = "";
      for (let i = 0; i < 64; i++) {
        const p = this.board[i];
        s += p ? p.color === "w" ? p.type.toUpperCase() : p.type : ".";
      }
      const c = (this.castling.wK ? "K" : "") + (this.castling.wQ ? "Q" : "") + (this.castling.bK ? "k" : "") + (this.castling.bQ ? "q" : "");
      return `${s}|${this.turn}|${c}|${this.enPassant ?? "-"}`;
    }
    clone() {
      const copy = new _ChessEngine(this.toFen());
      copy.positionCounts = new Map(this.positionCounts);
      return copy;
    }
    findKing(color) {
      for (let i = 0; i < 64; i++) {
        const p = this.board[i];
        if (p && p.type === "k" && p.color === color) return i;
      }
      return -1;
    }
    isSquareAttacked(sq, byColor) {
      const { r, c } = sqToCoords(sq);
      const pawnDir = byColor === "w" ? 1 : -1;
      const pr = r + pawnDir;
      if (pr >= 0 && pr < 8) {
        if (c > 0) {
          const p = this.board[coordsToSq(pr, c - 1)];
          if (p && p.color === byColor && p.type === "p") return true;
        }
        if (c < 7) {
          const p = this.board[coordsToSq(pr, c + 1)];
          if (p && p.color === byColor && p.type === "p") return true;
        }
      }
      const knOffsets = [
        [-2, -1],
        [-2, 1],
        [-1, -2],
        [-1, 2],
        [1, -2],
        [1, 2],
        [2, -1],
        [2, 1]
      ];
      for (const [dr, dc] of knOffsets) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[coordsToSq(nr, nc)];
          if (p && p.color === byColor && p.type === "n") return true;
        }
      }
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const p = this.board[coordsToSq(nr, nc)];
            if (p && p.color === byColor && p.type === "k") return true;
          }
        }
      }
      const straightDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of straightDirs) {
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[coordsToSq(nr, nc)];
          if (p) {
            if (p.color === byColor && (p.type === "r" || p.type === "q")) return true;
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of diagDirs) {
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[coordsToSq(nr, nc)];
          if (p) {
            if (p.color === byColor && (p.type === "b" || p.type === "q")) return true;
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      return false;
    }
    isInCheck(color = this.turn) {
      const kSq = this.findKing(color);
      if (kSq < 0) return false;
      return this.isSquareAttacked(kSq, oppColor(color));
    }
    generatePseudoLegalMoves(color = this.turn) {
      const moves = [];
      const enemy = oppColor(color);
      for (let sq = 0; sq < 64; sq++) {
        const p = this.board[sq];
        if (!p || p.color !== color) continue;
        const { r, c } = sqToCoords(sq);
        if (p.type === "p") {
          const dir = color === "w" ? -1 : 1;
          const startRow = color === "w" ? 6 : 1;
          const promoRow = color === "w" ? 0 : 7;
          const nextR = r + dir;
          if (nextR >= 0 && nextR < 8) {
            const oneSq = coordsToSq(nextR, c);
            if (!this.board[oneSq]) {
              if (nextR === promoRow) {
                for (const promo of ["q", "r", "b", "n"]) {
                  moves.push({ from: sq, to: oneSq, piece: "p", color, promotion: promo });
                }
              } else {
                moves.push({ from: sq, to: oneSq, piece: "p", color });
                if (r === startRow) {
                  const twoSq = coordsToSq(r + dir * 2, c);
                  if (!this.board[twoSq]) {
                    moves.push({ from: sq, to: twoSq, piece: "p", color });
                  }
                }
              }
            }
            for (const dc of [-1, 1]) {
              const nc = c + dc;
              if (nc < 0 || nc > 7) continue;
              const capSq = coordsToSq(nextR, nc);
              const target = this.board[capSq];
              if (target && target.color === enemy) {
                if (nextR === promoRow) {
                  for (const promo of ["q", "r", "b", "n"]) {
                    moves.push({
                      from: sq,
                      to: capSq,
                      piece: "p",
                      color,
                      captured: target.type,
                      promotion: promo
                    });
                  }
                } else {
                  moves.push({
                    from: sq,
                    to: capSq,
                    piece: "p",
                    color,
                    captured: target.type
                  });
                }
              } else if (this.enPassant !== null && capSq === this.enPassant) {
                moves.push({
                  from: sq,
                  to: capSq,
                  piece: "p",
                  color,
                  captured: "p",
                  isEnPassant: true
                });
              }
            }
          }
        } else if (p.type === "n") {
          const offsets = [
            [-2, -1],
            [-2, 1],
            [-1, -2],
            [-1, 2],
            [1, -2],
            [1, 2],
            [2, -1],
            [2, 1]
          ];
          for (const [dr, dc] of offsets) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
            const tSq = coordsToSq(nr, nc);
            const target = this.board[tSq];
            if (!target) {
              moves.push({ from: sq, to: tSq, piece: "n", color });
            } else if (target.color === enemy) {
              moves.push({ from: sq, to: tSq, piece: "n", color, captured: target.type });
            }
          }
        } else if (p.type === "b" || p.type === "r" || p.type === "q") {
          const dirs = [];
          if (p.type === "b" || p.type === "q") {
            dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
          }
          if (p.type === "r" || p.type === "q") {
            dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
          }
          for (const [dr, dc] of dirs) {
            let nr = r + dr;
            let nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
              const tSq = coordsToSq(nr, nc);
              const target = this.board[tSq];
              if (!target) {
                moves.push({ from: sq, to: tSq, piece: p.type, color });
              } else {
                if (target.color === enemy) {
                  moves.push({ from: sq, to: tSq, piece: p.type, color, captured: target.type });
                }
                break;
              }
              nr += dr;
              nc += dc;
            }
          }
        } else if (p.type === "k") {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = r + dr;
              const nc = c + dc;
              if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
              const tSq = coordsToSq(nr, nc);
              const target = this.board[tSq];
              if (!target) {
                moves.push({ from: sq, to: tSq, piece: "k", color });
              } else if (target.color === enemy) {
                moves.push({ from: sq, to: tSq, piece: "k", color, captured: target.type });
              }
            }
          }
          if (color === "w" && sq === 60) {
            if (this.castling.wK && !this.board[61] && !this.board[62] && this.board[63]?.type === "r" && this.board[63]?.color === "w" && !this.isSquareAttacked(60, "b") && !this.isSquareAttacked(61, "b") && !this.isSquareAttacked(62, "b")) {
              moves.push({ from: 60, to: 62, piece: "k", color: "w", isCastleKingside: true });
            }
            if (this.castling.wQ && !this.board[59] && !this.board[58] && !this.board[57] && this.board[56]?.type === "r" && this.board[56]?.color === "w" && !this.isSquareAttacked(60, "b") && !this.isSquareAttacked(59, "b") && !this.isSquareAttacked(58, "b")) {
              moves.push({ from: 60, to: 58, piece: "k", color: "w", isCastleQueenside: true });
            }
          } else if (color === "b" && sq === 4) {
            if (this.castling.bK && !this.board[5] && !this.board[6] && this.board[7]?.type === "r" && this.board[7]?.color === "b" && !this.isSquareAttacked(4, "w") && !this.isSquareAttacked(5, "w") && !this.isSquareAttacked(6, "w")) {
              moves.push({ from: 4, to: 6, piece: "k", color: "b", isCastleKingside: true });
            }
            if (this.castling.bQ && !this.board[3] && !this.board[2] && !this.board[1] && this.board[0]?.type === "r" && this.board[0]?.color === "b" && !this.isSquareAttacked(4, "w") && !this.isSquareAttacked(3, "w") && !this.isSquareAttacked(2, "w")) {
              moves.push({ from: 4, to: 2, piece: "k", color: "b", isCastleQueenside: true });
            }
          }
        }
      }
      return moves;
    }
    generateLegalMoves(color = this.turn) {
      const pseudo = this.generatePseudoLegalMoves(color);
      const legal = [];
      for (const m of pseudo) {
        this.applyMoveRaw(m);
        const safe = !this.isInCheck(color);
        this.unapplyMoveRaw();
        if (safe) legal.push(m);
      }
      return legal;
    }
    getLegalMovesFrom(sq) {
      const p = this.board[sq];
      if (!p || p.color !== this.turn) return [];
      return this.generateLegalMoves(this.turn).filter((m) => m.from === sq);
    }
    /** Fast internal move application without SAN computation (for AI search & validation) */
    applyMoveRaw(move) {
      const prevKey = this.getPositionKey();
      this.history.push({
        move,
        castling: { ...this.castling },
        enPassant: this.enPassant,
        halfMoveClock: this.halfMoveClock,
        fullMoveNumber: this.fullMoveNumber,
        positionKey: prevKey
      });
      const movingPiece = {
        type: move.promotion ?? move.piece,
        color: move.color
      };
      this.board[move.from] = null;
      this.board[move.to] = movingPiece;
      if (move.isEnPassant) {
        const capSq = move.color === "w" ? move.to + 8 : move.to - 8;
        this.board[capSq] = null;
      }
      if (move.isCastleKingside) {
        if (move.color === "w") {
          this.board[63] = null;
          this.board[61] = { type: "r", color: "w" };
        } else {
          this.board[7] = null;
          this.board[5] = { type: "r", color: "b" };
        }
      } else if (move.isCastleQueenside) {
        if (move.color === "w") {
          this.board[56] = null;
          this.board[59] = { type: "r", color: "w" };
        } else {
          this.board[0] = null;
          this.board[3] = { type: "r", color: "b" };
        }
      }
      if (move.piece === "k") {
        if (move.color === "w") {
          this.castling.wK = false;
          this.castling.wQ = false;
        } else {
          this.castling.bK = false;
          this.castling.bQ = false;
        }
      }
      if (move.from === 63 || move.to === 63) this.castling.wK = false;
      if (move.from === 56 || move.to === 56) this.castling.wQ = false;
      if (move.from === 7 || move.to === 7) this.castling.bK = false;
      if (move.from === 0 || move.to === 0) this.castling.bQ = false;
      if (move.piece === "p" && Math.abs(move.to - move.from) === 16) {
        this.enPassant = move.from + move.to >> 1;
      } else {
        this.enPassant = null;
      }
      if (move.piece === "p" || move.captured) {
        this.halfMoveClock = 0;
      } else {
        this.halfMoveClock++;
      }
      if (move.color === "b") {
        this.fullMoveNumber++;
      }
      this.turn = oppColor(this.turn);
      const newKey = this.getPositionKey();
      this.positionCounts.set(newKey, (this.positionCounts.get(newKey) ?? 0) + 1);
    }
    unapplyMoveRaw() {
      const snap = this.history.pop();
      if (!snap) return null;
      const curKey = this.getPositionKey();
      const curCount = this.positionCounts.get(curKey) ?? 1;
      if (curCount <= 1) {
        this.positionCounts.delete(curKey);
      } else {
        this.positionCounts.set(curKey, curCount - 1);
      }
      const m = snap.move;
      this.turn = m.color;
      this.castling = snap.castling;
      this.enPassant = snap.enPassant;
      this.halfMoveClock = snap.halfMoveClock;
      this.fullMoveNumber = snap.fullMoveNumber;
      this.board[m.from] = { type: m.piece, color: m.color };
      if (m.isEnPassant) {
        this.board[m.to] = null;
        const capSq = m.color === "w" ? m.to + 8 : m.to - 8;
        this.board[capSq] = { type: "p", color: oppColor(m.color) };
      } else {
        this.board[m.to] = m.captured ? { type: m.captured, color: oppColor(m.color) } : null;
      }
      if (m.isCastleKingside) {
        if (m.color === "w") {
          this.board[61] = null;
          this.board[63] = { type: "r", color: "w" };
        } else {
          this.board[5] = null;
          this.board[7] = { type: "r", color: "b" };
        }
      } else if (m.isCastleQueenside) {
        if (m.color === "w") {
          this.board[59] = null;
          this.board[56] = { type: "r", color: "w" };
        } else {
          this.board[3] = null;
          this.board[0] = { type: "r", color: "b" };
        }
      }
      return m;
    }
    /** Makes a legal move and annotates its Standard Algebraic Notation (SAN) */
    makeMove(move) {
      const legalMoves = this.generateLegalMoves(this.turn);
      const san = this.computeSan(move, legalMoves);
      const annotated = { ...move, san };
      this.applyMoveRaw(annotated);
      const inCheck = this.isInCheck(this.turn);
      if (inCheck) {
        const replies = this.generateLegalMoves(this.turn);
        annotated.san = (annotated.san ?? "") + (replies.length === 0 ? "#" : "+");
      }
      return annotated;
    }
    makeUciMove(uci) {
      const from = algToSq(uci.slice(0, 2));
      const to = algToSq(uci.slice(2, 4));
      const promo = uci.length > 4 ? uci[4].toLowerCase() : void 0;
      const legal = this.generateLegalMoves(this.turn);
      const match = legal.find(
        (m) => m.from === from && m.to === to && (m.promotion ?? void 0) === promo
      );
      if (!match) return null;
      return this.makeMove(match);
    }
    undoMove() {
      return this.unapplyMoveRaw();
    }
    computeSan(move, legalMoves) {
      if (move.isCastleKingside) return "O-O";
      if (move.isCastleQueenside) return "O-O-O";
      const toAlg = sqToAlg(move.to);
      if (move.piece === "p") {
        let s = "";
        if (move.captured) {
          s += FILES[sqToCoords(move.from).c] + "x";
        }
        s += toAlg;
        if (move.promotion) {
          s += "=" + move.promotion.toUpperCase();
        }
        return s;
      }
      const pieceChar = move.piece.toUpperCase();
      const ambiguous = legalMoves.filter(
        (m) => m.piece === move.piece && m.to === move.to && m.from !== move.from
      );
      let disambig = "";
      if (ambiguous.length > 0) {
        const { r, c } = sqToCoords(move.from);
        const sameFile = ambiguous.some((m) => sqToCoords(m.from).c === c);
        const sameRank = ambiguous.some((m) => sqToCoords(m.from).r === r);
        if (!sameFile) {
          disambig = FILES[c];
        } else if (!sameRank) {
          disambig = String(8 - r);
        } else {
          disambig = sqToAlg(move.from);
        }
      }
      return `${pieceChar}${disambig}${move.captured ? "x" : ""}${toAlg}`;
    }
    getGameResult() {
      const legal = this.generateLegalMoves(this.turn);
      if (legal.length === 0) {
        if (this.isInCheck(this.turn)) {
          return { status: "checkmate", winner: oppColor(this.turn) };
        }
        return { status: "stalemate" };
      }
      if (this.halfMoveClock >= 100) {
        return { status: "draw", reason: "fifty-move" };
      }
      if (this.isInsufficientMaterial()) {
        return { status: "draw", reason: "insufficient" };
      }
      const key = this.getPositionKey();
      if ((this.positionCounts.get(key) ?? 0) >= 3) {
        return { status: "draw", reason: "repetition" };
      }
      return { status: "playing" };
    }
    isInsufficientMaterial() {
      const pieces = [];
      for (let i = 0; i < 64; i++) {
        const p = this.board[i];
        if (p && p.type !== "k") {
          pieces.push({ type: p.type, color: p.color, sq: i });
        }
      }
      if (pieces.length === 0) return true;
      if (pieces.length === 1) {
        return pieces[0].type === "b" || pieces[0].type === "n";
      }
      if (pieces.length === 2 && pieces[0].type === "b" && pieces[1].type === "b") {
        if (pieces[0].color !== pieces[1].color) {
          const c0 = sqToCoords(pieces[0].sq).r + sqToCoords(pieces[0].sq).c & 1;
          const c1 = sqToCoords(pieces[1].sq).r + sqToCoords(pieces[1].sq).c & 1;
          if (c0 === c1) return true;
        }
      }
      return false;
    }
    /** Returns captured pieces and material advantage for each side */
    getMaterialInfo() {
      const startCounts = { p: 8, n: 2, b: 2, r: 2, q: 1, k: 1 };
      const wCur = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
      const bCur = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
      let wMat = 0;
      let bMat = 0;
      for (let i = 0; i < 64; i++) {
        const p = this.board[i];
        if (!p) continue;
        if (p.color === "w") {
          wCur[p.type]++;
          wMat += PIECE_VALUES[p.type];
        } else {
          bCur[p.type]++;
          bMat += PIECE_VALUES[p.type];
        }
      }
      const order = ["q", "r", "b", "n", "p"];
      const capturedByWhite = [];
      const capturedByBlack = [];
      for (const t of order) {
        const missingB = Math.max(0, startCounts[t] - bCur[t]);
        for (let i = 0; i < missingB; i++) capturedByWhite.push(t);
        const missingW = Math.max(0, startCounts[t] - wCur[t]);
        for (let i = 0; i < missingW; i++) capturedByBlack.push(t);
      }
      return {
        capturedByWhite,
        capturedByBlack,
        whiteAdv: Math.max(0, wMat - bMat),
        blackAdv: Math.max(0, bMat - wMat)
      };
    }
    getLastMove() {
      if (this.history.length === 0) return null;
      return this.history[this.history.length - 1].move;
    }
  };

  // src/platform.ts
  var BOARD_THEMES = {
    wood: {
      id: "wood",
      name: "Classic Wood",
      light: "#edd6b0",
      dark: "#b88762",
      lastMoveFrom: "rgba(246, 206, 70, 0.28)",
      lastMoveTo: "rgba(246, 206, 70, 0.42)",
      lastMoveBorder: "rgba(180, 130, 20, 0.42)",
      selected: "rgba(56, 189, 248, 0.34)",
      selectedBorder: "rgba(14, 165, 233, 0.65)",
      legalDotLight: "rgba(42, 30, 18, 0.24)",
      legalDotDark: "rgba(255, 248, 232, 0.34)",
      captureRingLight: "rgba(42, 30, 18, 0.32)",
      captureRingDark: "rgba(255, 248, 232, 0.44)",
      coordLight: "#8f5f3b",
      coordDark: "#f5e4c8"
    },
    green: {
      id: "green",
      name: "Tournament Green",
      light: "#eeeed2",
      dark: "#769656",
      lastMoveFrom: "rgba(246, 224, 72, 0.30)",
      lastMoveTo: "rgba(246, 224, 72, 0.45)",
      lastMoveBorder: "rgba(154, 152, 24, 0.42)",
      selected: "rgba(56, 189, 248, 0.34)",
      selectedBorder: "rgba(14, 165, 233, 0.65)",
      legalDotLight: "rgba(24, 42, 18, 0.22)",
      legalDotDark: "rgba(248, 252, 238, 0.34)",
      captureRingLight: "rgba(24, 42, 18, 0.30)",
      captureRingDark: "rgba(248, 252, 238, 0.44)",
      coordLight: "#5a7a3e",
      coordDark: "#eeeed2"
    },
    slate: {
      id: "slate",
      name: "Slate",
      light: "#dee3e6",
      dark: "#8ca2ad",
      lastMoveFrom: "rgba(250, 204, 21, 0.22)",
      lastMoveTo: "rgba(250, 204, 21, 0.36)",
      lastMoveBorder: "rgba(180, 142, 24, 0.40)",
      selected: "rgba(56, 189, 248, 0.32)",
      selectedBorder: "rgba(2, 132, 199, 0.65)",
      legalDotLight: "rgba(15, 23, 42, 0.22)",
      legalDotDark: "rgba(241, 245, 249, 0.38)",
      captureRingLight: "rgba(15, 23, 42, 0.30)",
      captureRingDark: "rgba(241, 245, 249, 0.46)",
      coordLight: "#5e7480",
      coordDark: "#f0f4f7"
    },
    ocean: {
      id: "ocean",
      name: "Ocean Blue",
      light: "#e2edf7",
      dark: "#2f72b8",
      lastMoveFrom: "rgba(251, 211, 77, 0.26)",
      lastMoveTo: "rgba(251, 211, 77, 0.40)",
      lastMoveBorder: "rgba(217, 158, 24, 0.48)",
      selected: "rgba(56, 224, 198, 0.32)",
      selectedBorder: "rgba(20, 184, 166, 0.72)",
      legalDotLight: "rgba(15, 35, 66, 0.24)",
      legalDotDark: "rgba(232, 244, 255, 0.40)",
      captureRingLight: "rgba(15, 35, 66, 0.32)",
      captureRingDark: "rgba(232, 244, 255, 0.48)",
      coordLight: "#24588f",
      coordDark: "#e2edf7"
    },
    royal_amethyst: {
      id: "royal_amethyst",
      name: "Royal Amethyst",
      unlockDailyStreak: 3,
      light: "#efe6fb",
      dark: "#6d489c",
      lastMoveFrom: "rgba(245, 196, 81, 0.28)",
      lastMoveTo: "rgba(245, 196, 81, 0.44)",
      lastMoveBorder: "rgba(217, 158, 24, 0.52)",
      selected: "rgba(56, 189, 248, 0.34)",
      selectedBorder: "rgba(56, 189, 248, 0.72)",
      legalDotLight: "rgba(46, 16, 101, 0.24)",
      legalDotDark: "rgba(245, 238, 255, 0.42)",
      captureRingLight: "rgba(46, 16, 101, 0.32)",
      captureRingDark: "rgba(245, 238, 255, 0.50)",
      coordLight: "#583385",
      coordDark: "#efe6fb"
    },
    gilded_marble: {
      id: "gilded_marble",
      name: "Gilded Marble",
      unlockDailyStreak: 7,
      light: "#f7f1e3",
      dark: "#8d6c3d",
      lastMoveFrom: "rgba(56, 189, 248, 0.24)",
      lastMoveTo: "rgba(56, 189, 248, 0.38)",
      lastMoveBorder: "rgba(14, 165, 233, 0.52)",
      selected: "rgba(250, 204, 21, 0.34)",
      selectedBorder: "rgba(234, 179, 8, 0.74)",
      legalDotLight: "rgba(66, 32, 6, 0.24)",
      legalDotDark: "rgba(255, 248, 230, 0.42)",
      captureRingLight: "rgba(66, 32, 6, 0.32)",
      captureRingDark: "rgba(255, 248, 230, 0.50)",
      coordLight: "#6e5128",
      coordDark: "#f7f1e3"
    }
  };
  function isBoardThemeUnlocked(id, dailyBestStreak = 0, claimedMilestones = []) {
    const theme = BOARD_THEMES[id];
    if (!theme || !theme.unlockDailyStreak) return true;
    return dailyBestStreak >= theme.unlockDailyStreak || claimedMilestones.includes(theme.unlockDailyStreak);
  }
  var DEFAULT_PREFS = {
    theme: "dark",
    boardTheme: "wood",
    pieceSet: "classic",
    musicEnabled: true,
    sfxEnabled: true,
    voiceEnabled: true,
    voiceVolume: 0.9,
    autoFlip: false,
    difficulty: "intermediate",
    computerStage: 2,
    sideChoice: "w",
    puzzlePoints: 0,
    solvedPuzzles: [],
    currentPuzzleIndex: 0,
    completedLessons: [],
    currentLessonIndex: 0,
    dailySolvedDates: [],
    dailyStreak: 0,
    dailyBestStreak: 0,
    dailyClaimedMilestones: []
  };
  var VALID_PIECE_SETS = /* @__PURE__ */ new Set([
    "classic",
    "arcane",
    "obsidian",
    "sylvan",
    "celestial",
    "crimson",
    "ethereal",
    "solstice"
  ]);
  var STORAGE_KEY = "rtc_prefs_v1";
  var memFallback = /* @__PURE__ */ new Map();
  async function loadPrefs() {
    try {
      let raw = null;
      if (window.pillowfort?.storage) {
        raw = await Promise.race([
          window.pillowfort.storage.get(STORAGE_KEY, null),
          new Promise((resolve) => setTimeout(() => resolve(null), 350))
        ]);
      } else {
        try {
          const str = window.localStorage.getItem(STORAGE_KEY);
          if (str) raw = JSON.parse(str);
        } catch {
          raw = memFallback.get(STORAGE_KEY) ?? null;
        }
      }
      if (!raw || typeof raw !== "object") {
        return {
          ...DEFAULT_PREFS,
          solvedPuzzles: [],
          completedLessons: [],
          dailySolvedDates: [],
          dailyClaimedMilestones: []
        };
      }
      const r = raw;
      const diff = r.difficulty === "beginner" || r.difficulty === "intermediate" || r.difficulty === "advanced" ? r.difficulty : "intermediate";
      const defaultStage = diff === "beginner" ? 1 : diff === "intermediate" ? 2 : 3;
      const loadedStage = Number.isFinite(r.computerStage) && r.computerStage >= 1 ? Math.min(10, Math.floor(r.computerStage)) : defaultStage;
      const loadedVoiceVol = Number.isFinite(r.voiceVolume) && r.voiceVolume >= 0 && r.voiceVolume <= 1 ? r.voiceVolume : 0.9;
      const dailySolvedDates = Array.isArray(r.dailySolvedDates) ? Array.from(
        new Set(
          r.dailySolvedDates.filter((s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s))
        )
      ).sort() : [];
      const dailyClaimedMilestones = Array.isArray(r.dailyClaimedMilestones) ? Array.from(new Set(r.dailyClaimedMilestones.filter((n) => Number.isFinite(n)))) : [];
      const dailyStreak = Number.isFinite(r.dailyStreak) && r.dailyStreak >= 0 ? Math.floor(r.dailyStreak) : 0;
      const dailyBestStreak = Number.isFinite(r.dailyBestStreak) && r.dailyBestStreak >= 0 ? Math.max(dailyStreak, Math.floor(r.dailyBestStreak)) : dailyStreak;
      return {
        theme: r.theme === "light" ? "light" : "dark",
        boardTheme: r.boardTheme && r.boardTheme in BOARD_THEMES ? r.boardTheme : "wood",
        pieceSet: r.pieceSet && VALID_PIECE_SETS.has(r.pieceSet) ? r.pieceSet : "classic",
        musicEnabled: typeof r.musicEnabled === "boolean" ? r.musicEnabled : true,
        sfxEnabled: typeof r.sfxEnabled === "boolean" ? r.sfxEnabled : true,
        voiceEnabled: typeof r.voiceEnabled === "boolean" ? r.voiceEnabled : true,
        voiceVolume: loadedVoiceVol,
        autoFlip: typeof r.autoFlip === "boolean" ? r.autoFlip : false,
        difficulty: diff,
        computerStage: loadedStage,
        sideChoice: r.sideChoice === "w" || r.sideChoice === "b" || r.sideChoice === "random" ? r.sideChoice : "w",
        puzzlePoints: Number.isFinite(r.puzzlePoints) ? r.puzzlePoints : 0,
        solvedPuzzles: Array.isArray(r.solvedPuzzles) ? r.solvedPuzzles.filter((n) => Number.isFinite(n)) : [],
        currentPuzzleIndex: Number.isFinite(r.currentPuzzleIndex) ? r.currentPuzzleIndex : 0,
        completedLessons: Array.isArray(r.completedLessons) ? r.completedLessons.filter((n) => Number.isFinite(n)) : [],
        currentLessonIndex: Number.isFinite(r.currentLessonIndex) ? r.currentLessonIndex : 0,
        dailySolvedDates,
        dailyStreak,
        dailyBestStreak,
        dailyClaimedMilestones
      };
    } catch {
      return {
        ...DEFAULT_PREFS,
        solvedPuzzles: [],
        completedLessons: [],
        dailySolvedDates: [],
        dailyClaimedMilestones: []
      };
    }
  }
  function savePrefs(prefs) {
    memFallback.set(STORAGE_KEY, prefs);
    if (window.pillowfort?.storage) {
      window.pillowfort.storage.set(STORAGE_KEY, prefs).catch(() => {
      });
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch {
      }
    }
  }

  // src/board.ts
  var BoardRenderer = class {
    canvas;
    frameEl;
    ctx;
    sprites;
    callbacks;
    size = 400;
    dpr = 1;
    flipped = false;
    themeId = "wood";
    selectedSq = null;
    legalTargets = [];
    lastMove = null;
    hintMove = null;
    guideSquares = [];
    wrongFlashSq = null;
    wrongFlashTimer = 0;
    // Hover & drag state
    hoverSq = null;
    draggingSq = null;
    lastDragHoverSq = null;
    dragStartX = 0;
    dragStartY = 0;
    dragX = 0;
    dragY = 0;
    isDragging = false;
    pointerId = null;
    // Animations, capture effects & major-piece impact shake
    slideAnims = [];
    captureEffects = [];
    boardShake = null;
    screenImpact = null;
    animClock = 0;
    constructor(canvas, sprites, callbacks) {
      this.canvas = canvas;
      this.frameEl = canvas.parentElement;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not acquire 2D canvas context");
      this.ctx = ctx;
      this.sprites = sprites;
      this.callbacks = callbacks;
      this.bindPointerEvents();
    }
    resize(cssSize) {
      const clamped = Math.max(200, Math.floor(cssSize));
      this.size = clamped;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(clamped * this.dpr);
      this.canvas.height = Math.round(clamped * this.dpr);
      this.canvas.style.width = `${clamped}px`;
      this.canvas.style.height = `${clamped}px`;
    }
    getSize() {
      return this.size;
    }
    clearSelection() {
      this.selectedSq = null;
      this.legalTargets = [];
    }
    clearHint() {
      this.hintMove = null;
    }
    clearEffects() {
      this.slideAnims = [];
      this.captureEffects = [];
      this.boardShake = null;
      this.screenImpact = null;
      if (this.frameEl) {
        this.frameEl.style.transform = "";
      }
      this.wrongFlashSq = null;
      this.wrongFlashTimer = 0;
    }
    setGuideSquares(squares) {
      this.guideSquares = squares;
    }
    clearGuideSquares() {
      this.guideSquares = [];
    }
    setHint(from, to) {
      this.hintMove = { from, to };
    }
    flashWrong(sq) {
      this.wrongFlashSq = sq;
      this.wrongFlashTimer = 0.5;
    }
    triggerMoveAnim(move, opts = {}) {
      const speedScale = opts.speedScale ?? 1;
      const duration = Math.max(0.03, opts.duration ?? (speedScale === 10 ? 0.05 : speedScale === 5 ? 0.095 : 0.17));
      const liftScale = speedScale === 10 ? 0.02 : speedScale === 5 ? 0.05 : 0.09;
      this.slideAnims = [];
      if (!opts.skipSlide) {
        this.slideAnims.push({
          piece: { type: move.promotion ?? move.piece, color: move.color },
          fromSq: move.from,
          toSq: move.to,
          progress: 0,
          duration,
          liftScale
        });
        if (move.isCastleKingside) {
          this.slideAnims.push({
            piece: { type: "r", color: move.color },
            fromSq: move.color === "w" ? 63 : 7,
            toSq: move.color === "w" ? 61 : 5,
            progress: 0,
            duration: duration * 1.05,
            liftScale: liftScale * 0.7
          });
        } else if (move.isCastleQueenside) {
          this.slideAnims.push({
            piece: { type: "r", color: move.color },
            fromSq: move.color === "w" ? 56 : 0,
            toSq: move.color === "w" ? 59 : 3,
            progress: 0,
            duration: duration * 1.05,
            liftScale: liftScale * 0.7
          });
        }
      }
      if (move.captured || move.isEnPassant) {
        const capSq = move.isEnPassant ? move.color === "w" ? move.to + 8 : move.to - 8 : move.to;
        const capColor = oppColor(move.color);
        const impactDelay = opts.skipSlide ? 0 : duration * 0.68;
        this.spawnCaptureEffect(
          capSq,
          { type: move.captured ?? "p", color: capColor },
          impactDelay,
          speedScale
        );
      }
    }
    spawnCaptureEffect(sq, capturedPiece, delay, speedScale) {
      const isQueen = capturedPiece.type === "q";
      const isMajor = isQueen || capturedPiece.type === "r";
      const baseCount = speedScale === 10 ? 4 : speedScale === 5 ? 6 : 10;
      const count = isMajor && speedScale === 1 ? baseCount + (isQueen ? 6 : 4) : baseCount;
      const duration = speedScale === 10 ? 0.14 : speedScale === 5 ? 0.22 : isMajor ? isQueen ? 0.44 : 0.39 : 0.34;
      const baseSpeed = speedScale === 10 ? 1.55 : speedScale === 5 ? 1.4 : isMajor ? 1.45 : 1.25;
      const palette = isQueen ? ["#fffbeb", "#fde047", "#f59e0b", "#ffffff"] : capturedPiece.color === "w" ? ["#fffbeb", "#fde68a", "#f5c451", "#ffffff"] : ["#f5c451", "#cbd5e1", "#94a3b8", "#fde68a"];
      const particles = [];
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 2 * i / count + (Math.random() - 0.5) * 0.45;
        const spd = (0.55 + Math.random() * 0.65) * baseSpeed;
        particles.push({
          x: 0,
          y: 0,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          size: speedScale === 10 ? 0.055 : (isMajor ? 0.062 : 0.05) + Math.random() * 0.045,
          color: palette[i % palette.length],
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 7,
          shape: i % 2 === 0 ? "diamond" : "circle"
        });
      }
      this.captureEffects.push({
        sq,
        capturedPiece,
        delay,
        elapsed: 0,
        duration,
        ringColor: isQueen ? "rgba(253, 224, 71, 0.92)" : capturedPiece.color === "w" ? "rgba(254, 243, 199, 0.85)" : "rgba(245, 196, 81, 0.82)",
        flashColor: "rgba(255, 248, 220, 0.52)",
        isMajor,
        isQueen,
        particles
      });
      if (isMajor) {
        const shakeIntensity = speedScale === 10 ? isQueen ? 1.1 : 0.75 : speedScale === 5 ? isQueen ? 2.4 : 1.6 : isQueen ? 5.2 : 3.4;
        const shakeDuration = speedScale === 10 ? 0.075 : speedScale === 5 ? 0.13 : isQueen ? 0.27 : 0.21;
        this.boardShake = {
          delay,
          elapsed: 0,
          duration: shakeDuration,
          intensity: shakeIntensity,
          phaseX: Math.random() * Math.PI * 2,
          phaseY: Math.random() * Math.PI * 2
        };
        this.screenImpact = {
          delay,
          elapsed: 0,
          duration: speedScale === 10 ? 0.1 : speedScale === 5 ? 0.16 : isQueen ? 0.34 : 0.26,
          sq,
          isQueen,
          strength: speedScale === 10 ? 0.35 : speedScale === 5 ? 0.6 : 1
        };
      }
      if (this.captureEffects.length > 4) {
        this.captureEffects.shift();
      }
    }
    tick(dt) {
      this.animClock += dt;
      if (this.slideAnims.length > 0) {
        for (let i = this.slideAnims.length - 1; i >= 0; i--) {
          const anim = this.slideAnims[i];
          anim.progress += dt / anim.duration;
          if (anim.progress >= 1) {
            this.slideAnims.splice(i, 1);
          }
        }
      }
      if (this.captureEffects.length > 0) {
        for (let i = this.captureEffects.length - 1; i >= 0; i--) {
          const fx = this.captureEffects[i];
          if (fx.delay > 0) {
            fx.delay -= dt;
            continue;
          }
          fx.elapsed += dt;
          const damping = Math.pow(0.08, dt);
          for (const p of fx.particles) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= damping;
            p.vy *= damping;
            p.rotation += p.vRot * dt;
          }
          if (fx.elapsed >= fx.duration) {
            this.captureEffects.splice(i, 1);
          }
        }
      }
      if (this.boardShake) {
        if (this.boardShake.delay > 0) {
          this.boardShake.delay -= dt;
        } else {
          this.boardShake.elapsed += dt;
          const t = this.boardShake.elapsed / this.boardShake.duration;
          if (t >= 1) {
            this.boardShake = null;
            if (this.frameEl) this.frameEl.style.transform = "";
          } else if (this.frameEl) {
            const decay = Math.pow(1 - t, 1.85);
            const amp = this.boardShake.intensity * decay;
            const dx = Math.sin(this.boardShake.elapsed * 78 + this.boardShake.phaseX) * amp;
            const dy = Math.cos(this.boardShake.elapsed * 64 + this.boardShake.phaseY) * amp * 0.78;
            this.frameEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
          }
        }
      }
      if (this.screenImpact) {
        if (this.screenImpact.delay > 0) {
          this.screenImpact.delay -= dt;
        } else {
          this.screenImpact.elapsed += dt;
          if (this.screenImpact.elapsed >= this.screenImpact.duration) {
            this.screenImpact = null;
          }
        }
      }
      if (this.wrongFlashTimer > 0) {
        this.wrongFlashTimer -= dt;
        if (this.wrongFlashTimer <= 0) {
          this.wrongFlashSq = null;
        }
      }
    }
    sqToPixel(sq) {
      const { r, c } = sqToCoords(sq);
      const cell = this.size / 8;
      const dispR = this.flipped ? 7 - r : r;
      const dispC = this.flipped ? 7 - c : c;
      return { x: dispC * cell, y: dispR * cell };
    }
    pixelToSq(x, y) {
      const cell = this.size / 8;
      const dispC = Math.floor(x / cell);
      const dispR = Math.floor(y / cell);
      if (dispC < 0 || dispC > 7 || dispR < 0 || dispR > 7) return null;
      const r = this.flipped ? 7 - dispR : dispR;
      const c = this.flipped ? 7 - dispC : dispC;
      return coordsToSq(r, c);
    }
    getLocalPoint(e) {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) / rect.width * this.size,
        y: (e.clientY - rect.top) / rect.height * this.size
      };
    }
    bindPointerEvents() {
      this.canvas.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        const pt = this.getLocalPoint(e);
        const sq = this.pixelToSq(pt.x, pt.y);
        if (sq === null) return;
        if (this.selectedSq !== null && this.legalTargets.some((m) => m.to === sq)) {
          const from = this.selectedSq;
          this.clearSelection();
          this.callbacks.onSelectMove(from, sq, false);
          return;
        }
        if (this.callbacks.canInteractWithSquare(sq)) {
          const targets = this.callbacks.getLegalTargets(sq);
          const isNewSelect = this.selectedSq !== sq;
          this.selectedSq = sq;
          this.legalTargets = targets;
          this.draggingSq = sq;
          this.lastDragHoverSq = sq;
          this.dragStartX = pt.x;
          this.dragStartY = pt.y;
          this.dragX = pt.x;
          this.dragY = pt.y;
          this.isDragging = false;
          this.pointerId = e.pointerId;
          if (isNewSelect) {
            this.callbacks.onPiecePickup?.();
          }
          try {
            this.canvas.setPointerCapture(e.pointerId);
          } catch {
          }
        } else {
          this.clearSelection();
        }
      });
      this.canvas.addEventListener("pointermove", (e) => {
        const pt = this.getLocalPoint(e);
        this.hoverSq = this.pixelToSq(pt.x, pt.y);
        if (this.draggingSq === null || this.pointerId !== e.pointerId) return;
        const dx = pt.x - this.dragStartX;
        const dy = pt.y - this.dragStartY;
        if (!this.isDragging && Math.hypot(dx, dy) > 6) {
          this.isDragging = true;
        }
        this.dragX = pt.x;
        this.dragY = pt.y;
        if (this.isDragging && this.hoverSq !== null && this.hoverSq !== this.lastDragHoverSq) {
          this.lastDragHoverSq = this.hoverSq;
          this.callbacks.onPieceDragSquare?.();
        }
      });
      this.canvas.addEventListener("pointerleave", () => {
        this.hoverSq = null;
      });
      const endDrag = (e) => {
        if (this.draggingSq === null || this.pointerId !== e.pointerId) return;
        const fromSq = this.draggingSq;
        const wasDragging = this.isDragging;
        this.draggingSq = null;
        this.isDragging = false;
        this.pointerId = null;
        if (wasDragging) {
          const pt = this.getLocalPoint(e);
          const dropSq = this.pixelToSq(pt.x, pt.y);
          if (dropSq !== null && dropSq !== fromSq && this.legalTargets.some((m) => m.to === dropSq)) {
            this.clearSelection();
            this.callbacks.onSelectMove(fromSq, dropSq, true);
          }
        }
      };
      this.canvas.addEventListener("pointerup", endDrag);
      this.canvas.addEventListener("pointercancel", () => {
        this.draggingSq = null;
        this.isDragging = false;
        this.pointerId = null;
      });
    }
    render(engine) {
      const ctx = this.ctx;
      const theme = BOARD_THEMES[this.themeId];
      const cell = this.size / 8;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);
      const guideSet = this.guideSquares.length > 0 ? new Set(this.guideSquares) : null;
      for (let dispR = 0; dispR < 8; dispR++) {
        for (let dispC = 0; dispC < 8; dispC++) {
          const r = this.flipped ? 7 - dispR : dispR;
          const c = this.flipped ? 7 - dispC : dispC;
          const sq = coordsToSq(r, c);
          const isLight = (r + c & 1) === 0;
          const x = dispC * cell;
          const y = dispR * cell;
          ctx.fillStyle = isLight ? theme.light : theme.dark;
          ctx.fillRect(x, y, cell, cell);
          if (this.lastMove) {
            if (sq === this.lastMove.from) {
              ctx.fillStyle = theme.lastMoveFrom;
              ctx.fillRect(x, y, cell, cell);
            } else if (sq === this.lastMove.to) {
              ctx.fillStyle = theme.lastMoveTo;
              ctx.fillRect(x, y, cell, cell);
              ctx.strokeStyle = theme.lastMoveBorder;
              ctx.lineWidth = Math.max(1.5, cell * 0.032);
              const inset = ctx.lineWidth / 2;
              ctx.strokeRect(x + inset, y + inset, cell - inset * 2, cell - inset * 2);
            }
          }
          if (guideSet?.has(sq)) {
            ctx.fillStyle = "rgba(16, 185, 129, 0.20)";
            ctx.fillRect(x, y, cell, cell);
            ctx.strokeStyle = "rgba(16, 185, 129, 0.55)";
            ctx.lineWidth = Math.max(1.5, cell * 0.035);
            const inset = ctx.lineWidth / 2 + 1;
            ctx.strokeRect(x + inset, y + inset, cell - inset * 2, cell - inset * 2);
          }
          if (this.selectedSq === sq) {
            ctx.fillStyle = theme.selected;
            ctx.fillRect(x, y, cell, cell);
            ctx.strokeStyle = theme.selectedBorder;
            ctx.lineWidth = Math.max(2, cell * 0.042);
            const inset = ctx.lineWidth / 2;
            ctx.strokeRect(x + inset, y + inset, cell - inset * 2, cell - inset * 2);
          }
          if (this.wrongFlashSq === sq && this.wrongFlashTimer > 0) {
            ctx.fillStyle = `rgba(239, 68, 68, ${Math.min(0.55, this.wrongFlashTimer * 1.1)})`;
            ctx.fillRect(x, y, cell, cell);
          }
          const coordFont = Math.max(10, Math.round(cell * 0.19));
          ctx.font = `700 ${coordFont}px 'VarelaRound', sans-serif`;
          ctx.fillStyle = isLight ? theme.coordLight : theme.coordDark;
          if (dispC === 0) {
            ctx.textAlign = "left";
            ctx.textBaseline = "top";
            ctx.fillText(String(8 - r), x + 3, y + 3);
          }
          if (dispR === 7) {
            ctx.textAlign = "right";
            ctx.textBaseline = "bottom";
            ctx.fillText(FILES[c], x + cell - 3, y + cell - 2);
          }
        }
      }
      if (engine.isInCheck(engine.turn)) {
        const kSq = engine.findKing(engine.turn);
        if (kSq >= 0) {
          const isMate = engine.generateLegalMoves(engine.turn).length === 0;
          const { x, y } = this.sqToPixel(kSq);
          const cx = x + cell / 2;
          const cy = y + cell / 2;
          const grad = ctx.createRadialGradient(cx, cy, cell * 0.08, cx, cy, cell * 0.64);
          if (isMate) {
            const pulse = 0.85 + Math.sin(this.animClock * 4.5) * 0.1;
            grad.addColorStop(0, `rgba(220, 38, 38, ${pulse})`);
            grad.addColorStop(0.58, "rgba(185, 28, 28, 0.72)");
            grad.addColorStop(1, "rgba(153, 27, 27, 0.15)");
            ctx.fillStyle = grad;
            ctx.fillRect(x, y, cell, cell);
            ctx.strokeStyle = "rgba(254, 202, 202, 0.8)";
            ctx.lineWidth = Math.max(2, cell * 0.05);
            const inset = ctx.lineWidth / 2;
            ctx.strokeRect(x + inset, y + inset, cell - inset * 2, cell - inset * 2);
          } else {
            grad.addColorStop(0, "rgba(239, 68, 68, 0.88)");
            grad.addColorStop(0.55, "rgba(220, 38, 38, 0.56)");
            grad.addColorStop(1, "rgba(220, 38, 38, 0)");
            ctx.fillStyle = grad;
            ctx.fillRect(x, y, cell, cell);
          }
        }
      }
      if (this.hintMove) {
        for (const hsq of [this.hintMove.from, this.hintMove.to]) {
          const { x, y } = this.sqToPixel(hsq);
          ctx.fillStyle = "rgba(34, 197, 94, 0.30)";
          ctx.fillRect(x, y, cell, cell);
        }
      }
      const uniqueTargets = /* @__PURE__ */ new Map();
      for (const m of this.legalTargets) {
        uniqueTargets.set(m.to, m);
      }
      const activeHoverSq = this.isDragging ? this.pixelToSq(this.dragX, this.dragY) : this.hoverSq;
      for (const [toSq, move] of uniqueTargets) {
        const { r, c } = sqToCoords(toSq);
        const isLight = (r + c & 1) === 0;
        const { x, y } = this.sqToPixel(toSq);
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        const isCapture = Boolean(move.captured || move.isEnPassant);
        const isHovered = activeHoverSq === toSq;
        if (isHovered) {
          ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.14)";
          ctx.fillRect(x, y, cell, cell);
        }
        if (isCapture) {
          const cornerLen = cell * 0.21;
          ctx.fillStyle = isLight ? theme.captureRingLight : theme.captureRingDark;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + cornerLen, y);
          ctx.lineTo(x, y + cornerLen);
          ctx.closePath();
          ctx.moveTo(x + cell, y);
          ctx.lineTo(x + cell - cornerLen, y);
          ctx.lineTo(x + cell, y + cornerLen);
          ctx.closePath();
          ctx.moveTo(x, y + cell);
          ctx.lineTo(x + cornerLen, y + cell);
          ctx.lineTo(x, y + cell - cornerLen);
          ctx.closePath();
          ctx.moveTo(x + cell, y + cell);
          ctx.lineTo(x + cell - cornerLen, y + cell);
          ctx.lineTo(x + cell, y + cell - cornerLen);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx, cy, cell * 0.43, 0, Math.PI * 2);
          ctx.strokeStyle = isLight ? theme.captureRingLight : theme.captureRingDark;
          ctx.lineWidth = Math.max(3, cell * 0.075);
          ctx.stroke();
        } else {
          const dotR = isHovered ? cell * 0.175 : cell * 0.145;
          ctx.beginPath();
          ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
          ctx.fillStyle = isLight ? theme.legalDotLight : theme.legalDotDark;
          ctx.fill();
        }
      }
      if (this.isDragging && activeHoverSq !== null && uniqueTargets.has(activeHoverSq)) {
        const { x, y } = this.sqToPixel(activeHoverSq);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
        ctx.lineWidth = Math.max(2, cell * 0.055);
        ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
      }
      const pad = cell * 0.06;
      const drawSize = cell - pad * 2;
      const animatingDest = new Set(this.slideAnims.map((a) => a.toSq));
      for (let sq = 0; sq < 64; sq++) {
        const p = engine.board[sq];
        if (!p) continue;
        if (this.isDragging && this.draggingSq === sq) continue;
        if (animatingDest.has(sq)) continue;
        const img = this.sprites.get(p.type, p.color);
        if (!img) continue;
        const { x, y } = this.sqToPixel(sq);
        ctx.drawImage(img, x + pad, y + pad, drawSize, drawSize);
      }
      for (const fx of this.captureEffects) {
        if (!fx.capturedPiece) continue;
        const img = this.sprites.get(fx.capturedPiece.type, fx.capturedPiece.color);
        if (!img) continue;
        const { x, y } = this.sqToPixel(fx.sq);
        if (fx.delay > 0) {
          ctx.drawImage(img, x + pad, y + pad, drawSize, drawSize);
        } else {
          const t = Math.min(1, fx.elapsed / (fx.duration * 0.7));
          if (t < 1) {
            const ease = 1 - Math.pow(1 - t, 2);
            const scale = 1 - ease * 0.45;
            const sz = drawSize * scale;
            const cx = x + cell / 2;
            const cy = y + cell / 2;
            ctx.save();
            ctx.globalAlpha = (1 - ease) * 0.78;
            ctx.drawImage(img, cx - sz / 2, cy - sz / 2, sz, sz);
            ctx.restore();
          }
        }
      }
      for (const anim of this.slideAnims) {
        const clamped = Math.min(1, anim.progress);
        const t = 1 - Math.pow(1 - clamped, 3);
        const p0 = this.sqToPixel(anim.fromSq);
        const p1 = this.sqToPixel(anim.toSq);
        const x = p0.x + (p1.x - p0.x) * t;
        const y = p0.y + (p1.y - p0.y) * t;
        const lift = Math.sin(clamped * Math.PI);
        const scale = 1 + lift * anim.liftScale;
        const sz = drawSize * scale;
        const cx = x + cell / 2;
        const cy = y + cell / 2 - lift * cell * 0.05;
        const img = this.sprites.get(anim.piece.type, anim.piece.color);
        if (img) {
          ctx.save();
          if (anim.liftScale > 0.03) {
            ctx.shadowColor = `rgba(0, 0, 0, ${0.26 * lift})`;
            ctx.shadowBlur = 8 * lift;
            ctx.shadowOffsetY = 4 * lift;
          }
          ctx.drawImage(img, cx - sz / 2, cy - sz / 2, sz, sz);
          ctx.restore();
        }
      }
      for (const fx of this.captureEffects) {
        if (fx.delay > 0) continue;
        const t = Math.min(1, fx.elapsed / fx.duration);
        const easeOut = 1 - Math.pow(1 - t, 3);
        const { x, y } = this.sqToPixel(fx.sq);
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        ctx.save();
        if (t < 0.45) {
          const flashAlpha = (1 - t / 0.45) * 0.55;
          const grad = ctx.createRadialGradient(cx, cy, cell * 0.04, cx, cy, cell * 0.52);
          grad.addColorStop(0, `rgba(255, 250, 230, ${flashAlpha})`);
          grad.addColorStop(0.6, `rgba(245, 196, 81, ${flashAlpha * 0.55})`);
          grad.addColorStop(1, "rgba(245, 196, 81, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, cell, cell);
        }
        const ringR = cell * (0.16 + easeOut * 0.38);
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.globalAlpha = (1 - t) * 0.72;
        ctx.strokeStyle = fx.ringColor;
        ctx.lineWidth = Math.max(1.5, cell * 0.055 * (1 - t * 0.65));
        ctx.stroke();
        for (const p of fx.particles) {
          const px = cx + p.x * cell;
          const py = cy + p.y * cell;
          const pr = Math.max(1.5, p.size * cell * (1 - t * 0.55));
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, 1 - t * 1.05);
          ctx.fillStyle = p.color;
          if (p.shape === "diamond") {
            ctx.beginPath();
            ctx.moveTo(0, -pr * 1.25);
            ctx.lineTo(pr * 0.85, 0);
            ctx.lineTo(0, pr * 1.25);
            ctx.lineTo(-pr * 0.85, 0);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, pr, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        ctx.restore();
      }
      if (this.hintMove) {
        this.drawArrow(ctx, this.hintMove.from, this.hintMove.to, cell, "rgba(34, 197, 94, 0.88)");
      }
      if (this.isDragging && this.draggingSq !== null) {
        const p = engine.board[this.draggingSq];
        if (p) {
          const img = this.sprites.get(p.type, p.color);
          if (img) {
            const dragSize = cell * 1.08;
            ctx.save();
            ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
            ctx.shadowBlur = 12;
            ctx.shadowOffsetY = 6;
            ctx.drawImage(img, this.dragX - dragSize / 2, this.dragY - dragSize / 2, dragSize, dragSize);
            ctx.restore();
          }
        }
      }
      ctx.restore();
    }
    drawArrow(ctx, fromSq, toSq, cell, color) {
      const p0 = this.sqToPixel(fromSq);
      const p1 = this.sqToPixel(toSq);
      const x0 = p0.x + cell / 2;
      const y0 = p0.y + cell / 2;
      const x1 = p1.x + cell / 2;
      const y1 = p1.y + cell / 2;
      const angle = Math.atan2(y1 - y0, x1 - x0);
      const headLen = cell * 0.34;
      const shaftEndX = x1 - Math.cos(angle) * (headLen * 0.72);
      const shaftEndY = y1 - Math.sin(angle) * (headLen * 0.72);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = Math.max(5, cell * 0.14);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(shaftEndX, shaftEndY);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - headLen * Math.cos(angle - Math.PI / 6), y1 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x1 - headLen * Math.cos(angle + Math.PI / 6), y1 - headLen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  };

  // src/puzzles.ts
  var PUZZLES = [
    // ==================== TIER 1: EASY (STAGES 1–4) ====================
    {
      id: 1,
      title: "Back Rank Strike",
      category: "Mate in 1",
      difficulty: 1,
      rating: 800,
      points: 50,
      fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
      solution: ["d1d8"],
      hintText: "The Black king is trapped behind its own pawns on the back rank."
    },
    {
      id: 2,
      title: "Scholar\u2019s Finale",
      category: "Mate in 1",
      difficulty: 1,
      rating: 850,
      points: 55,
      fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
      solution: ["h5f7"],
      lastMove: "b8c6",
      hintText: "Attack the vulnerable f7 square supported by your bishop."
    },
    {
      id: 3,
      title: "Battery Assault",
      category: "Mate in 1",
      difficulty: 1,
      rating: 900,
      points: 60,
      fen: "5rk1/5ppp/8/8/3Q4/2B5/5PPP/6K1 w - - 0 1",
      solution: ["d4g7"],
      hintText: "Unleash your queen and bishop battery directly on g7."
    },
    {
      id: 4,
      title: "Promotion Checkmate",
      category: "Mate in 1",
      difficulty: 1,
      rating: 950,
      points: 65,
      fen: "6k1/4Pppp/8/8/8/8/5PPP/6K1 w - - 0 1",
      solution: ["e7e8q"],
      hintText: "Promote your pawn to a queen on the back rank for instant checkmate."
    },
    // ==================== TIER 2: MEDIUM (STAGES 5–8) ====================
    {
      id: 5,
      title: "Arabian Corner",
      category: "Mate in 1",
      difficulty: 2,
      rating: 1050,
      points: 75,
      fen: "7k/8/5N2/8/8/8/PP6/6KR w - - 0 1",
      solution: ["h1h7"],
      hintText: "Your knight covers g8 and defends h7 \u2014 swing the rook up!"
    },
    {
      id: 6,
      title: "Smothered Crown",
      category: "Mate in 1",
      difficulty: 2,
      rating: 1100,
      points: 80,
      fen: "6rk/6pp/7N/8/8/8/6PP/6K1 w - - 0 1",
      solution: ["h6f7"],
      hintText: "The Black king is hemmed in by its own pieces \u2014 leap with the knight!"
    },
    {
      id: 7,
      title: "Absolute File Pin",
      category: "Pin",
      difficulty: 2,
      rating: 1180,
      points: 85,
      fen: "4k3/4q3/8/8/8/8/4R3/4K3 w - - 0 1",
      solution: ["e2e7"],
      hintText: "The Black queen is pinned to the king along the e-file."
    },
    {
      id: 8,
      title: "Diagonal Pin Win",
      category: "Pin",
      difficulty: 2,
      rating: 1240,
      points: 90,
      fen: "6k1/5p2/4q3/8/8/1B6/5PPP/6K1 w - - 0 1",
      solution: ["b3e6"],
      hintText: "Capture the pinned queen along the a2\u2013g8 diagonal."
    },
    // ==================== TIER 3: HARD (STAGES 9–13) ====================
    {
      id: 9,
      title: "Black Back-Rank Ambush",
      category: "Back Rank",
      difficulty: 3,
      rating: 1320,
      points: 100,
      fen: "3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1",
      solution: ["d8d1"],
      hintText: "Playing as Black: strike the undefended first rank!"
    },
    {
      id: 10,
      title: "Royal Knight Fork",
      category: "Fork",
      difficulty: 3,
      rating: 1380,
      points: 110,
      fen: "4k1q1/pp6/8/8/4N3/8/PP6/4K3 w - - 0 1",
      solution: ["e4f6", "e8f7", "f6g8"],
      hintText: "Leap your knight to f6 to check the king and attack the queen at once!"
    },
    {
      id: 11,
      title: "Royal File Skewer",
      category: "Skewer",
      difficulty: 3,
      rating: 1440,
      points: 115,
      fen: "4q3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1",
      solution: ["a1e1", "e5f5", "e1e8"],
      hintText: "Check the Black king along the e-file to skewer the queen behind it."
    },
    {
      id: 12,
      title: "Discovered Rook Strike",
      category: "Discovered Attack",
      difficulty: 3,
      rating: 1500,
      points: 120,
      fen: "4k2r/5ppp/8/4B3/8/8/5PPP/4R1K1 w - - 0 1",
      solution: ["e5g7", "e8d7", "g7h8"],
      hintText: "Move your bishop to capture g7, unveiling a discovered check from your rook!"
    },
    {
      id: 13,
      title: "Double Rook Roller",
      category: "Mate in 2",
      difficulty: 3,
      rating: 1550,
      points: 125,
      fen: "7k/8/5K2/8/8/8/R7/1R6 w - - 0 1",
      solution: ["b1h1", "h8g8", "a2a8"],
      hintText: "Force the king to g8 with Rh1+, then deliver checkmate on a8!"
    },
    // ==================== TIER 4: MASTER (STAGES 14–18) ====================
    {
      id: 14,
      title: "Queen Deflection",
      category: "Mate in 2",
      difficulty: 4,
      rating: 1620,
      points: 140,
      fen: "2r3k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
      solution: ["d2d8", "c8d8", "d1d8"],
      hintText: "Sacrifice your queen on d8 to deflect the defending rook!"
    },
    {
      id: 15,
      title: "Back-Rank Sacrifice",
      category: "Mate in 2",
      difficulty: 4,
      rating: 1680,
      points: 150,
      fen: "2r3k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1",
      solution: ["e2e8", "c8e8", "e1e8"],
      hintText: "Deflect the Black rook from the back rank with a rook sacrifice!"
    },
    {
      id: 16,
      title: "Anastasia\u2019s Sacrifice",
      category: "Mate in 2",
      difficulty: 4,
      rating: 1750,
      points: 165,
      fen: "5r1k/4Nppp/8/8/8/3QR3/5PPP/6K1 w - - 0 1",
      solution: ["d3h7", "h8h7", "e3h3"],
      hintText: "Sacrifice your queen on h7 to drag the king into a knight-and-rook mating net!"
    },
    {
      id: 17,
      title: "Opera Box Mate",
      category: "Mate in 2",
      difficulty: 4,
      rating: 1820,
      points: 175,
      fen: "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16",
      solution: ["b3b8", "d7b8", "d1d8"],
      hintText: "Sacrifice the queen on b8 to clear the d-file for your rook!"
    },
    {
      id: 18,
      title: "Grand Battery Finale",
      category: "Mate in 3",
      difficulty: 4,
      rating: 1900,
      points: 200,
      fen: "q1r1r1k1/5ppp/8/8/8/4Q3/4RPPP/4R1K1 w - - 0 1",
      solution: ["e3e8", "c8e8", "e2e8", "a8e8", "e1e8"],
      hintText: "Overload the back rank with two consecutive sacrifices on e8!"
    },
    // ==================== TIER 5: GRANDMASTER (STAGES 19–24) ====================
    {
      id: 19,
      title: "Lucena\u2019s Bridge",
      category: "Endgame Study",
      difficulty: 5,
      rating: 2e3,
      points: 220,
      fen: "8/4P1k1/3K4/8/5R2/8/3r4/8 w - - 0 1",
      solution: ["d6e5", "d2e2", "f4e4", "e2e4", "e5e4"],
      hintText: "Step your king to e5 so your rook can build the winning 4th-rank Lucena bridge on e4!"
    },
    {
      id: 20,
      title: "Philidor\u2019s Legacy",
      category: "Combination",
      difficulty: 5,
      rating: 2080,
      points: 235,
      fen: "5r1k/6pp/8/4N3/8/1Q6/5PPP/6K1 w - - 0 1",
      solution: ["e5f7", "h8g8", "f7h6", "g8h8", "b3g8", "f8g8", "h6f7"],
      hintText: "Unleash the immortal 4-move smothered mate: Nf7+, double check Nh6++, then sacrifice the queen on g8!"
    },
    {
      id: 21,
      title: "Three-Pawn Breakthrough",
      category: "Endgame Study",
      difficulty: 5,
      rating: 2160,
      points: 250,
      fen: "8/5ppp/8/5PPP/8/8/1k6/4K3 w - - 0 1",
      solution: ["g5g6", "h7g6", "f5f6", "g7f6", "h5h6"],
      hintText: "Sacrifice the centre pawn first (g6!), then f6!, to unleash an unstoppable passed pawn!"
    },
    {
      id: 22,
      title: "Anastasia\u2019s Extended Net",
      category: "Mate in 3",
      difficulty: 5,
      rating: 2240,
      points: 265,
      fen: "5rk1/4Np1p/5P2/3r4/8/3QR3/4BPPP/6K1 w - - 0 1",
      solution: ["d3h7", "g8h7", "e3h3", "d5h5", "h3h5"],
      hintText: "Sacrifice your queen on h7 to drag the king onto the h-file, then crash through the defending rook with your bishop\u2019s support!"
    },
    {
      id: 23,
      title: "Underpromotion Fork",
      category: "Endgame Study",
      difficulty: 5,
      rating: 2340,
      points: 280,
      fen: "8/5P2/4k1q1/8/8/8/5PPP/6K1 w - - 0 1",
      solution: ["f7f8n", "e6f5", "f8g6"],
      hintText: "Promoting to a queen allows Qb1#! Underpromote to a knight on f8 to check the king and fork the queen!"
    },
    {
      id: 24,
      title: "Grandmaster Back-Rank Cascade",
      category: "Mate in 4",
      difficulty: 5,
      rating: 2450,
      points: 300,
      fen: "2r2rk1/3N1ppp/8/8/2B5/8/4QPPP/4R1K1 w - - 0 1",
      solution: ["c4f7", "f8f7", "e2e8", "c8e8", "e1e8", "f7f8", "e8f8"],
      hintText: "Begin with a bishop sacrifice on f7 to lure Black\u2019s rook away from the back rank, then strike on e8 with your knight guarding f8!"
    },
    {
      id: 25,
      title: "Saavedra\u2019s Underpromotion",
      category: "Endgame Study",
      difficulty: 5,
      rating: 2520,
      points: 320,
      fen: "8/2P5/8/8/8/1K1r4/8/k7 w - - 0 1",
      solution: ["b3c2", "d3d4", "c7c8r", "d4a4", "c2b3"],
      hintText: "Coach Quill says: Step out of check to c2, then underpromote to a rook on c8! Promoting to a queen allows the stalemate trap Rc4+!"
    },
    {
      id: 26,
      title: "Damiano\u2019s Rook Sacrifice",
      category: "Mate in 3",
      difficulty: 5,
      rating: 2580,
      points: 335,
      fen: "4rrk1/5p2/6P1/8/8/8/5PP1/3Q2KR w - - 0 1",
      solution: ["h1h8", "g8h8", "d1h5", "h8g8", "h5h7"],
      hintText: "Coach Quill says: Sacrifice your rook on h8 to lure the king into the corner, then swing your queen to h5 and mate on h7 with your g6 pawn\u2019s support!"
    },
    {
      id: 27,
      title: "R\xE9ti\u2019s Diagonal Chase",
      category: "Endgame Study",
      difficulty: 5,
      rating: 2640,
      points: 350,
      fen: "7K/8/k1P5/7p/8/8/8/8 w - - 0 1",
      solution: ["h8g7", "h5h4", "g7f6", "a6b6", "f6e5", "b6c6", "e5f4"],
      hintText: "Coach Quill says: March your king diagonally \u2014 Kg7, Kf6, Ke5! You threaten both to escort your c-pawn and to catch Black\u2019s h-pawn in time."
    },
    {
      id: 28,
      title: "Lasker\u2019s Windmill",
      category: "Combination",
      difficulty: 5,
      rating: 2700,
      points: 365,
      fen: "5nk1/1p3pp1/p4B2/6Rq/8/8/5PPP/6K1 w - - 0 1",
      solution: ["g5g7", "g8h8", "g7f7", "h8g8", "f7g7", "g8h8", "g7g5", "h8h7", "g5h5"],
      hintText: "Coach Quill says: Unleash the Windmill! Alternate rook checks on g7 with discovered checks from your f6 bishop to harvest the seventh rank and capture the Black queen on h5!"
    },
    {
      id: 29,
      title: "Boden\u2019s Criss-Cross Finale",
      category: "Mate in 2",
      difficulty: 5,
      rating: 2770,
      points: 380,
      fen: "2kr3r/pp1n1ppp/2p5/8/5B2/2QB4/PPP2PPP/2KR4 w - - 0 1",
      solution: ["c3c6", "b7c6", "d3a6"],
      hintText: "Coach Quill says: Sacrifice your queen on c6 to rip open the a6\u2013c8 diagonal so your twin bishops can deliver Boden\u2019s criss-cross checkmate!"
    },
    {
      id: 30,
      title: "Royal Seventh-Rank Skewer",
      category: "Endgame Study",
      difficulty: 5,
      rating: 2850,
      points: 400,
      fen: "8/P4k2/8/8/8/8/5K2/r6R w - - 0 1",
      solution: ["h1h8", "a1a7", "h8h7", "f7g6", "h7a7"],
      hintText: "Coach Quill says: Clear the promotion square with Rh8! Once Black\u2019s rook captures on a7, check along the seventh rank with Rh7+ to skewer and win the rook."
    }
  ];

  // src/daily.ts
  var DAILY_BONUS_PUZZLES = [
    {
      id: 101,
      title: "Arabian Rook Finale",
      category: "Mate in 2",
      difficulty: 3,
      rating: 1460,
      points: 130,
      fen: "6k1/5p1p/5Np1/8/8/8/5PPP/4R1K1 w - - 0 1",
      solution: ["e1e8", "g8g7", "e8g8"],
      hintText: "Coach Quill says: Check on e8 first to drive the king to g7, then deliver checkmate on g8 with your knight guarding f7 and h7!"
    },
    {
      id: 102,
      title: "Royal Queen Fork",
      category: "Fork",
      difficulty: 2,
      rating: 1220,
      points: 95,
      fen: "r3k3/p1p2ppp/8/8/3Q4/8/PPP2PPP/4K3 w q - 0 1",
      solution: ["d4e4", "e8d7", "e4a8"],
      hintText: "Coach Quill says: Slide your queen to e4 with check, simultaneously targeting the undefended rook on a8!"
    },
    {
      id: 103,
      title: "Seventh-Rank Swarm",
      category: "Mate in 1",
      difficulty: 2,
      rating: 1120,
      points: 85,
      fen: "5k2/R7/5K2/8/8/8/8/1R6 w - - 0 1",
      solution: ["b1b8"],
      hintText: "Coach Quill says: Your rook on a7 cuts off the seventh rank \u2014 swing the b1 rook straight to the back rank!"
    },
    {
      id: 104,
      title: "Long-Diagonal Skewer",
      category: "Skewer",
      difficulty: 3,
      rating: 1390,
      points: 115,
      fen: "7r/8/5k2/8/8/B7/5PPP/6K1 w - - 0 1",
      solution: ["a3b2", "f6f5", "b2h8"],
      hintText: "Coach Quill says: Drop your bishop back to b2 with check to skewer the Black king and the rook on h8!"
    },
    {
      id: 105,
      title: "Back-Rank Rook Overload",
      category: "Mate in 2",
      difficulty: 4,
      rating: 1720,
      points: 165,
      fen: "2rr2k1/5ppp/8/8/8/3Q4/5PPP/3R2K1 w - - 0 1",
      solution: ["d3d8", "c8d8", "d1d8"],
      hintText: "Coach Quill says: Sacrifice your queen on d8 to deflect the defending rook, then follow up with Rxd8#!"
    },
    {
      id: 106,
      title: "Knight & Rook Corner Net",
      category: "Mate in 1",
      difficulty: 3,
      rating: 1480,
      points: 135,
      fen: "7k/5Npp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
      solution: ["e1e8"],
      hintText: "Coach Quill says: Your knight already seals off g8 and h6 \u2014 deliver a crisp back-rank checkmate with Re8#!"
    },
    {
      id: 107,
      title: "King & Pawn Opposition",
      category: "Endgame Study",
      difficulty: 3,
      rating: 1580,
      points: 145,
      fen: "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
      solution: ["e6d6", "e8d8", "e5e6"],
      hintText: "Coach Quill says: Step aside to d6 so your e-pawn can advance to e6 with tempo!"
    },
    {
      id: 108,
      title: "Black Back-Rank Deflection",
      category: "Mate in 2",
      difficulty: 4,
      rating: 1760,
      points: 170,
      fen: "6k1/5ppp/8/8/8/4r3/4qPPP/3R2K1 b - - 0 1",
      solution: ["e2e1", "d1e1", "e3e1"],
      hintText: "Coach Quill says: Playing as Black, sacrifice your queen on e1 to deflect White\u2019s rook, then mate with Rxe1#!"
    }
  ];
  var VERIFIED_DAILY_POOL = [
    ...PUZZLES,
    ...DAILY_BONUS_PUZZLES
  ];
  var DAILY_REWARDS = [
    {
      days: 3,
      title: "Royal Amethyst",
      subtitle: "Exclusive velvet-violet Daily Challenge board theme",
      kind: "board",
      targetId: "royal_amethyst",
      icon: "\u{1F48E}"
    },
    {
      days: 7,
      title: "Gilded Marble",
      subtitle: "Exclusive alabaster & burnished gold board theme",
      kind: "board",
      targetId: "gilded_marble",
      icon: "\u{1F3DB}"
    },
    {
      days: 14,
      title: "Solar Monarch",
      subtitle: "Exclusive sun-forged royal fantasy piece set",
      kind: "pieceset",
      targetId: "solstice",
      icon: "\u{1F451}"
    }
  ];
  var MONTHS_GB = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function getLocalDateKey(date = /* @__PURE__ */ new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  function getPreviousDateKey(dateKey) {
    const [y, m, d] = dateKey.split("-").map((n) => parseInt(n, 10));
    const dt = new Date(y, (m || 1) - 1, (d || 1) - 1);
    return getLocalDateKey(dt);
  }
  function formatDisplayDate(dateKey) {
    const [y, m, d] = dateKey.split("-").map((n) => parseInt(n, 10));
    const mon = MONTHS_GB[((m || 1) - 1 + 12) % 12] ?? "Jan";
    return `${d || 1} ${mon} ${y || 2026}`;
  }
  function getDailyPuzzle(dateKey) {
    const [y, m, d] = dateKey.split("-").map((n2) => parseInt(n2, 10));
    const daysSinceEpoch = Math.floor(Date.UTC(y || 2026, (m || 1) - 1, d || 1) / 864e5);
    const pool = VERIFIED_DAILY_POOL;
    const n = pool.length;
    const idx = ((daysSinceEpoch * 17 + 9) % n + n) % n;
    return pool[idx];
  }
  function computeDailyStreak(solvedDates, todayKey, storedBest = 0) {
    const validSet = new Set(solvedDates.filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s)));
    const solvedToday = validSet.has(todayKey);
    let current = 0;
    let cursor = solvedToday ? todayKey : getPreviousDateKey(todayKey);
    while (validSet.has(cursor)) {
      current++;
      cursor = getPreviousDateKey(cursor);
    }
    const sorted = Array.from(validSet).sort();
    let maxRun = 0;
    let run = 0;
    let prev = null;
    for (const dk of sorted) {
      if (prev && getPreviousDateKey(dk) === prev) {
        run++;
      } else {
        run = 1;
      }
      if (run > maxRun) maxRun = run;
      prev = dk;
    }
    const best = Math.max(storedBest, maxRun, current);
    return { current, best, solvedToday };
  }
  function recordDailySolve(prefs, todayKey) {
    const beforeBest = prefs.dailyBestStreak;
    const alreadySolved = prefs.dailySolvedDates.includes(todayKey);
    if (!alreadySolved) {
      prefs.dailySolvedDates.push(todayKey);
      prefs.dailySolvedDates = Array.from(new Set(prefs.dailySolvedDates)).sort();
    }
    const stats = computeDailyStreak(prefs.dailySolvedDates, todayKey, beforeBest);
    prefs.dailyStreak = stats.current;
    prefs.dailyBestStreak = stats.best;
    const newlyUnlockedRewards = [];
    for (const reward of DAILY_REWARDS) {
      if (stats.best >= reward.days && !prefs.dailyClaimedMilestones.includes(reward.days)) {
        prefs.dailyClaimedMilestones.push(reward.days);
        newlyUnlockedRewards.push(reward);
      }
    }
    return {
      alreadySolved,
      newStreak: stats.current,
      newBest: stats.best,
      newlyUnlockedRewards
    };
  }
  function isDailyRewardUnlocked(reward, dailyBestStreak, claimedMilestones) {
    return dailyBestStreak >= reward.days || claimedMilestones.includes(reward.days);
  }

  // src/lessons.ts
  var LESSONS = [
    // ==================== TIER 1: EASY (STAGES 1–4) ====================
    {
      id: 1,
      title: "Piece Movement & Basics",
      category: "Basics",
      difficulty: 1,
      summary: "Master the Rook\u2019s straight lines and the Knight\u2019s clever L-shaped leap.",
      steps: [
        {
          fen: "4k3/8/8/3p4/8/8/8/3R2K1 w - - 0 1",
          highlightSquares: ["d1", "d5"],
          voiceLine: "assets/audio/voice/lesson_01_intro.mp3",
          coachText: "Hoo-hoo! Welcome to Chess Academy \u2014 I\u2019m Coach Quill. Let\u2019s begin with the Rook: it glides along open files and ranks. Capture the undefended Black pawn on d5!",
          tipText: "Select your White Rook on d1 and follow the highlighted squares up the d-file to d5.",
          acceptedMoves: ["d1d5"],
          successText: "Splendid! Your Rook swept cleanly up the open file to claim the pawn.",
          wrongText: "Not quite \u2014 tap your Rook on d1 and slide it straight up to capture on d5."
        },
        {
          fen: "4k3/8/8/8/3b4/3PPP2/4N3/4K3 w - - 0 1",
          highlightSquares: ["e2", "d4"],
          coachText: "Unlike any other piece, the Knight leaps in an L-shape and hops right over pawns! Jump your Knight from e2 to capture the Black Bishop on d4.",
          tipText: "Move two squares up and one square left \u2014 from e2 straight onto d4.",
          acceptedMoves: ["e2d4"],
          successText: "Brilliant leap! Knights thrive when the board is crowded with pawns.",
          wrongText: "Have another go! Select your Knight on e2 and leap over your pawns onto d4."
        }
      ]
    },
    {
      id: 2,
      title: "Controlling the Centre",
      category: "Opening",
      difficulty: 1,
      summary: "Claim the four central squares early and develop your pieces rapidly.",
      steps: [
        {
          fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          highlightSquares: ["d4", "d5", "e4", "e5"],
          voiceLine: "assets/audio/voice/lesson_02_centre.mp3",
          coachText: "The four central squares \u2014 d4, d5, e4, and e5 \u2014 are the heart of the chessboard. Push a central pawn two squares (e4 or d4) to stake your claim and free your Bishop!",
          tipText: "Advance either your e-pawn to e4 or your d-pawn to d4.",
          acceptedMoves: ["e2e4", "d2d4"],
          successText: "Textbook opening! Controlling the centre gives your pieces maximum reach.",
          wrongText: "Aim for the highlighted centre \u2014 push your pawn from e2 to e4 (or d2 to d4)."
        },
        {
          fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          lastMove: "e7e5",
          highlightSquares: ["f3", "e5"],
          coachText: "Black answered with e5. Now practise rapid development: bring your Kingside Knight out to f3 so it controls the centre and attacks Black\u2019s pawn on e5!",
          tipText: "Move your Knight from g1 to its ideal developing square on f3.",
          acceptedMoves: ["g1f3"],
          successText: "Spot on! Developing with a threat keeps the initiative in your hands.",
          wrongText: "Look at your Kingside Knight on g1 \u2014 bring it to f3 to attack the e5 pawn."
        }
      ]
    },
    {
      id: 3,
      title: "King Safety & Castling",
      category: "Opening",
      difficulty: 1,
      summary: "Tuck your King into a safe shelter whilst activating your Rook.",
      steps: [
        {
          fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          lastMove: "f8c5",
          highlightSquares: ["e1", "g1", "h1"],
          voiceLine: "assets/audio/voice/lesson_03_castle.mp3",
          coachText: "With your Knight and Bishop developed, the path between King and Rook is clear! Castle kingside by moving your King two squares to g1 \u2014 your Rook will automatically leap over.",
          tipText: "Select your White King on e1 and move it two squares right to g1.",
          acceptedMoves: ["e1g1"],
          successText: "Superb! Castling protects your King behind pawns and brings your Rook into play.",
          wrongText: "Select your King on e1 and tap the highlighted g1 square to castle."
        }
      ]
    },
    {
      id: 4,
      title: "En Passant Capture",
      category: "Basics",
      difficulty: 1,
      summary: "Use the special \u201Cin passing\u201D pawn capture when a rival pawn leaps past yours.",
      steps: [
        {
          fen: "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
          lastMove: "d7d5",
          highlightSquares: ["e5", "d6"],
          voiceLine: "assets/audio/voice/lesson_04_enpassant.mp3",
          coachText: "Black just dashed two squares from d7 to d5, trying to slip past your e5 pawn! On the very next turn, you may capture \u201Cen passant\u201D by moving diagonally to d6 \u2014 removing the d5 pawn as you pass.",
          tipText: "Select your White pawn on e5 and move it diagonally onto the highlighted d6 square.",
          acceptedMoves: ["e5d6"],
          successText: "Hoo-hoo! You\u2019ve mastered en passant \u2014 a rare and clever rule to keep up your sleeve!",
          wrongText: "Select your pawn on e5 and tap the diagonal capture square on d6."
        }
      ]
    },
    // ==================== TIER 2: MEDIUM (STAGES 5–9) ====================
    {
      id: 5,
      title: "Pawn Promotion",
      category: "Endgame",
      difficulty: 2,
      summary: "March a passed pawn to the final rank to crown a brand-new Queen.",
      steps: [
        {
          fen: "6k1/4Pppp/8/8/8/8/5PPP/6K1 w - - 0 1",
          highlightSquares: ["e7", "e8"],
          voiceLine: "assets/audio/voice/lesson_05_promotion.mp3",
          coachText: "When a pawn reaches the far edge of the board, it promotes into a stronger piece! Push your pawn from e7 to e8 and choose a Queen (or Rook) for immediate checkmate.",
          tipText: "Advance your pawn on e7 to e8, then pick the Queen in the promotion menu.",
          acceptedMoves: ["e7e8q", "e7e8r"],
          successText: "Huzzah! A humble pawn just crowned itself and won the game.",
          wrongText: "Push your pawn from e7 to e8 and promote it to a Queen or Rook."
        }
      ]
    },
    {
      id: 6,
      title: "The Knight Fork",
      category: "Tactics",
      difficulty: 2,
      summary: "Attack two valuable enemy pieces at once with a single Knight leap.",
      steps: [
        {
          fen: "4k1q1/pp6/8/8/4N3/8/PP6/4K3 w - - 0 1",
          highlightSquares: ["f6", "e8", "g8"],
          voiceLine: "assets/audio/voice/lesson_06_fork.mp3",
          coachText: "A fork attacks two targets at the same time so your opponent cannot save both! Leap your Knight to f6 to check the Black King and attack the Queen simultaneously.",
          tipText: "Move your Knight from e4 to f6 \u2014 a classic royal fork!",
          acceptedMoves: ["e4f6"],
          opponentReply: "e8f7",
          successText: "Magnificent fork! Black\u2019s King had to flee, leaving the Queen defenceless.",
          wrongText: "Find the square where your Knight attacks both e8 and g8 at once \u2014 try f6!"
        },
        {
          highlightSquares: ["g8"],
          coachText: "The Black King stepped aside to f7. Now finish the tactic and capture the Queen!",
          tipText: "Capture the Black Queen on g8 with your Knight on f6.",
          acceptedMoves: ["f6g8"],
          successText: "Well done! That is the devastating power of a Knight fork.",
          wrongText: "Don\u2019t let the Queen escape \u2014 capture her on g8 with your Knight!"
        }
      ]
    },
    {
      id: 7,
      title: "The Absolute Pin",
      category: "Tactics",
      difficulty: 2,
      summary: "Immobilise an enemy piece by pinning it against the King behind it.",
      steps: [
        {
          fen: "4k3/3q1ppp/8/8/P1B5/8/5PPP/6K1 w - - 0 1",
          highlightSquares: ["b5", "d7", "e8"],
          voiceLine: "assets/audio/voice/lesson_07_pin.mp3",
          coachText: "When a piece shields its own King, it is in an absolute pin and cannot legally move off the line. Slide your Bishop to b5 (protected by your a4 pawn) to pin Black\u2019s Queen!",
          tipText: "Move your Bishop from c4 to b5 along the diagonal pointing at d7 and e8.",
          acceptedMoves: ["c4b5"],
          opponentReply: "d7b5",
          successText: "Cleverly spotted! Black\u2019s Queen could not flee and had to take your Bishop.",
          wrongText: "Pin the Queen on d7 against the King on e8 by sliding your Bishop to b5."
        },
        {
          highlightSquares: ["b5"],
          coachText: "Because your a4 pawn backed up the Bishop, you can now recapture the Black Queen!",
          tipText: "Capture on b5 with your pawn from a4.",
          acceptedMoves: ["a4b5"],
          successText: "Capital play! You traded a Bishop for a Queen thanks to the absolute pin.",
          wrongText: "Recapture the Queen on b5 using your pawn on a4."
        }
      ]
    },
    {
      id: 8,
      title: "The Royal Skewer",
      category: "Tactics",
      difficulty: 2,
      summary: "Force a high-value piece to step aside and win the piece lurking behind it.",
      steps: [
        {
          fen: "4r3/8/8/4k3/8/8/8/R5K1 w - - 0 1",
          highlightSquares: ["e1", "e5", "e8"],
          voiceLine: "assets/audio/voice/lesson_08_skewer.mp3",
          coachText: "A skewer is the reverse of a pin: attack the more valuable piece in front so it must move out of the way! Swing your Rook to e1 to check the King and skewer the Rook behind it.",
          tipText: "Move your Rook from a1 to e1 to deliver check along the e-file.",
          acceptedMoves: ["a1e1"],
          opponentReply: "e5f5",
          successText: "Sharp eye! The Black King was forced off the e-file, exposing the Rook.",
          wrongText: "Slide your Rook from a1 to e1 to line up the King and Rook on the e-file."
        },
        {
          highlightSquares: ["e8"],
          coachText: "The King stepped aside to f5. Now sweep up the e-file and claim the Black Rook!",
          tipText: "Capture the undefended Rook on e8 with your Rook on e1.",
          acceptedMoves: ["e1e8"],
          successText: "Marvellous! Skewers are especially deadly in Rook and Bishop endgames.",
          wrongText: "Claim your prize \u2014 slide your Rook straight up to capture on e8!"
        }
      ]
    },
    {
      id: 9,
      title: "Discovered Attack",
      category: "Tactics",
      difficulty: 2,
      summary: "Move one piece out of the way to unleash a hidden threat from behind.",
      steps: [
        {
          fen: "4k2r/5ppp/8/4B3/8/8/5PPP/4R1K1 w - - 0 1",
          highlightSquares: ["e1", "e5", "g7", "h8"],
          voiceLine: "assets/audio/voice/lesson_09_discovered.mp3",
          coachText: "Your Rook on e1 is peering right through your Bishop at the Black King! Capture the g7 pawn with your Bishop \u2014 this unleashes a discovered check from your Rook whilst attacking Black\u2019s Rook on h8!",
          tipText: "Move your Bishop from e5 to capture on g7.",
          acceptedMoves: ["e5g7"],
          opponentReply: "e8d7",
          successText: "Dazzling! Black had to rescue the King from check, leaving the h8 Rook stranded.",
          wrongText: "Capture the pawn on g7 with your Bishop on e5 to reveal check from your Rook."
        },
        {
          highlightSquares: ["h8"],
          coachText: "Now snap up the trapped Black Rook in the corner!",
          tipText: "Capture the Rook on h8 with your Bishop on g7.",
          acceptedMoves: ["g7h8"],
          successText: "First-rate tactics! Always watch for hidden batteries along files and diagonals.",
          wrongText: "Finish the combination by capturing the Rook on h8 with your Bishop."
        }
      ]
    },
    // ==================== TIER 3: HARD (STAGES 10–12) ====================
    {
      id: 10,
      title: "Back-Rank Checkmate",
      category: "Checkmate",
      difficulty: 3,
      summary: "Punish a King trapped behind its own wall of castled pawns.",
      steps: [
        {
          fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
          highlightSquares: ["d8", "f7", "g7", "h7"],
          voiceLine: "assets/audio/voice/lesson_10_backrank.mp3",
          coachText: "Black\u2019s own pawns on f7, g7, and h7 act like prison bars! Send your Rook to the 8th rank on d8 to deliver an instant back-rank checkmate.",
          tipText: "Slide your Rook from d1 all the way up to d8.",
          acceptedMoves: ["d1d8"],
          successText: "Checkmate! Always remember to make a tiny escape square (\u201Cluft\u201D) for your own King.",
          wrongText: "Strike the undefended 8th rank by moving your Rook from d1 to d8."
        },
        {
          fen: "2r3k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
          highlightSquares: ["d8", "c8"],
          coachText: "This time a Black Rook guards d8, but your Queen and Rook form a battery! Sacrifice your Queen on d8 to deflect the defender away from the back rank.",
          tipText: "Move your Queen from d2 to d8 with check!",
          acceptedMoves: ["d2d8"],
          opponentReply: "c8d8",
          successText: "Fearless sacrifice! Now Black\u2019s Rook has been lured off guard.",
          wrongText: "Lead with your Queen \u2014 play Qd8+ to force Black\u2019s Rook to recapture."
        },
        {
          highlightSquares: ["d8"],
          coachText: "Now bring your Rook up to d8 to seal the back-rank checkmate!",
          tipText: "Capture on d8 with your Rook from d1.",
          acceptedMoves: ["d1d8"],
          successText: "Bravo! A textbook deflection sacrifice into back-rank checkmate.",
          wrongText: "Recapture on d8 with your Rook on d1 for checkmate!"
        }
      ]
    },
    {
      id: 11,
      title: "Advanced Fork: Decoy & Strike",
      category: "Advanced Tactics",
      difficulty: 3,
      summary: "Lure the enemy King onto a forkable square before springing a royal Knight fork.",
      steps: [
        {
          fen: "3rk3/p3pppp/7q/4N3/8/8/P4PPP/3R2K1 w - - 0 1",
          highlightSquares: ["d1", "d8", "e8"],
          voiceLine: "assets/audio/voice/lesson_11_adv_fork.mp3",
          coachText: "Welcome to Advanced Tactics! Often a fork isn\u2019t ready yet \u2014 you must create it. Trade Rooks on d8 to force the Black King onto d8, right into your Knight\u2019s fork range!",
          tipText: "Capture the Black Rook on d8 with your Rook from d1 \u2014 Black\u2019s King has no other legal reply!",
          acceptedMoves: ["d1d8"],
          opponentReply: "e8d8",
          successText: "Masterful decoy! Notice how your Knight on e5 covered d7, forcing the King onto d8.",
          wrongText: "Start by capturing the Rook on d8 with your Rook on d1 to lure the King forward."
        },
        {
          highlightSquares: ["f7", "d8", "h6"],
          coachText: "Now the Black King on d8 and Queen on h6 lie in Knight-fork geometry! Leap onto f7 to check the King and fork the Queen!",
          tipText: "Capture the f7 pawn with your Knight from e5 (Nxf7+).",
          acceptedMoves: ["e5f7"],
          opponentReply: "d8e8",
          successText: "Hoo-hoo! A textbook decoy-into-royal-fork combination!",
          wrongText: "Jump your Knight from e5 onto f7 to fork both the King on d8 and the Queen on h6."
        },
        {
          highlightSquares: ["h6"],
          coachText: "Black\u2019s King retreated to e8. Sweep in and claim the Queen on h6!",
          tipText: "Capture the Black Queen on h6 with your Knight on f7.",
          acceptedMoves: ["f7h6"],
          successText: "Outstanding! Combining a decoy with a fork is a hallmark of strong club players.",
          wrongText: "Finish the combination by capturing the Queen on h6 with your Knight."
        }
      ]
    },
    {
      id: 12,
      title: "Advanced Pin: Pile Up & Win",
      category: "Advanced Tactics",
      difficulty: 3,
      summary: "Immobilise a defender with a pin, then add a second attacker to win material.",
      steps: [
        {
          fen: "6k1/5n1p/6p1/8/8/8/4BPPP/R5K1 w - - 0 1",
          highlightSquares: ["c4", "f7", "g8"],
          voiceLine: "assets/audio/voice/lesson_12_adv_pin.mp3",
          coachText: "A golden tactical rule: put pressure on a pinned piece! First, slide your Bishop to c4 to pin Black\u2019s Knight on f7 directly to the King on g8.",
          tipText: "Move your Bishop from e2 to c4 along the a2\u2013g8 diagonal.",
          acceptedMoves: ["e2c4"],
          opponentReply: "h7h5",
          successText: "Spot on! Black\u2019s Knight on f7 is now completely frozen in place.",
          wrongText: "Pin the Knight on f7 against the King on g8 by sliding your Bishop to c4."
        },
        {
          highlightSquares: ["a7", "f7"],
          coachText: "Black\u2019s King defends f7 once, so taking immediately only trades pieces. Instead, pile up a second attacker! Swing your Rook to a7 to attack the pinned Knight along the 7th rank.",
          tipText: "Move your Rook from a1 to a7 \u2014 now both your Bishop and Rook target f7!",
          acceptedMoves: ["a1a7"],
          opponentReply: "h5h4",
          successText: "Brilliant! With two attackers against one defender, the pinned Knight cannot be saved.",
          wrongText: "Add a second attacker to f7 by lifting your Rook from a1 to a7."
        },
        {
          highlightSquares: ["f7"],
          coachText: "Black has no defence left. Capture the pinned Knight on f7 to win a clean piece!",
          tipText: "Capture on f7 with your Bishop from c4 (or your Rook from a7).",
          acceptedMoves: ["c4f7", "a7f7"],
          successText: "Superb technique! Never rush to cash in a pin when you can pile up more attackers.",
          wrongText: "Capture the pinned Knight on f7 with your Bishop on c4 or Rook on a7."
        }
      ]
    },
    // ==================== TIER 4: MASTER (STAGES 13–14) ====================
    {
      id: 13,
      title: "Advanced Skewer: Cross-Board Trap",
      category: "Advanced Tactics",
      difficulty: 4,
      summary: "Drive the enemy King onto a long diagonal to skewer the Queen across the board.",
      steps: [
        {
          fen: "q7/8/8/4k3/8/6P1/4BP1P/6K1 w - - 0 1",
          highlightSquares: ["f4", "e5", "d5"],
          voiceLine: "assets/audio/voice/lesson_13_adv_skewer.mp3",
          coachText: "Master-level skewers often require a forcing move first! Push your f2 pawn to f4+ (backed by your g3 pawn) to nudge Black\u2019s King onto the long a8\u2013h1 diagonal.",
          tipText: "Advance your pawn from f2 to f4 to deliver check.",
          acceptedMoves: ["f2f4"],
          opponentReply: "e5d5",
          successText: "Crafty check! Black\u2019s King stepped onto d5 \u2014 straight in line with the Queen on a8!",
          wrongText: "Deliver check with your f-pawn by pushing it from f2 to f4."
        },
        {
          highlightSquares: ["f3", "d5", "a8"],
          coachText: "Look at the long dark-squared diagonal from f3 through d5 to a8! Slide your Bishop to f3+ to skewer Black\u2019s King and Queen across the entire chessboard!",
          tipText: "Move your Bishop from e2 to f3 with check.",
          acceptedMoves: ["e2f3"],
          opponentReply: "d5c4",
          successText: "Hoo-hoo! What an astonishing cross-board royal skewer!",
          wrongText: "Line up your Bishop on the a8\u2013h1 diagonal by playing Bf3+."
        },
        {
          highlightSquares: ["a8"],
          coachText: "The King had to step away. Glide all the way to a8 and capture Black\u2019s Queen!",
          tipText: "Capture the Queen on a8 with your Bishop from f3.",
          acceptedMoves: ["f3a8"],
          successText: "Magnificent! Long-range Bishops can turn the whole board into a tactical trap.",
          wrongText: "Sweep up the diagonal from f3 to capture the Queen on a8!"
        }
      ]
    },
    {
      id: 14,
      title: "Advanced Discovered Attack: Double Check",
      category: "Advanced Tactics",
      difficulty: 4,
      summary: "Unleash an unstoppable double check where both pieces strike the King at once.",
      steps: [
        {
          fen: "4k3/3p1ppp/q3N3/8/8/8/5PPP/4R1K1 w - - 0 1",
          highlightSquares: ["e6", "c7", "e1", "e8"],
          voiceLine: "assets/audio/voice/lesson_14_doublecheck.mp3",
          coachText: "The deadliest form of discovered attack is a Double Check \u2014 when both the moving piece and the hidden piece check the King at once! Leap your Knight to c7 to unleash a devastating double check!",
          tipText: "Move your Knight from e6 to c7 \u2014 checking the King with both Knight and Rook!",
          acceptedMoves: ["e6c7"],
          opponentReply: "e8f8",
          successText: "Electrifying! In a double check, Black cannot capture or block \u2014 the King must flee to f8!",
          wrongText: "Leap your Knight from e6 to c7 to deliver a double check alongside your Rook on e1."
        },
        {
          highlightSquares: ["e8", "c7"],
          coachText: "Because your Knight on c7 also guards e8, the back rank is completely yours! Send your Rook to e8 for an unforgettable checkmate!",
          tipText: "Slide your Rook from e1 straight up to e8 for checkmate.",
          acceptedMoves: ["e1e8"],
          successText: "Hoo-hoo! Checkmate! You have conquered every tactical pattern in Coach Quill\u2019s Academy!",
          wrongText: "Seal the checkmate by sliding your Rook from e1 all the way to e8!"
        }
      ]
    }
  ];

  // src/pieces.ts
  var PIECE_SETS = [
    {
      id: "classic",
      name: "Classic Staunton",
      tagline: "Balanced ivory & charcoal tournament set",
      unlockPuzzles: 0,
      accent: "#f5c451"
    },
    {
      id: "arcane",
      name: "Arcane Crystal",
      tagline: "Frost-sapphire shards & amethyst rune-stone",
      unlockPuzzles: 3,
      accent: "#38bdf8"
    },
    {
      id: "obsidian",
      name: "Obsidian Dragon",
      tagline: "Gilded dragonbone & molten volcanic obsidian",
      unlockPuzzles: 6,
      accent: "#f97316"
    },
    {
      id: "sylvan",
      name: "Sylvan Elven",
      tagline: "Moonlit silver-birch & ancient emerald grove",
      unlockPuzzles: 10,
      accent: "#34d399"
    },
    {
      id: "celestial",
      name: "Celestial Gold",
      tagline: "Radiant solar gold & astral midnight sapphire",
      unlockPuzzles: 15,
      accent: "#fde047"
    },
    {
      id: "crimson",
      name: "Crimson Phoenix",
      tagline: "Rose-ivory marble & gilded phoenix-ember",
      unlockPuzzles: 20,
      accent: "#fb7185"
    },
    {
      id: "ethereal",
      name: "Astral Sovereign",
      tagline: "Iridescent starlight opal & royal void-amethyst",
      unlockPuzzles: 25,
      accent: "#a78bfa"
    },
    {
      id: "solstice",
      name: "Solar Monarch",
      tagline: "Daily Streak Exclusive \xB7 Sun-forged gold & midnight crimson",
      unlockPuzzles: 0,
      unlockDailyStreak: 14,
      accent: "#fbbf24"
    }
  ];
  function isPieceSetUnlocked(id, solvedPuzzleCount, dailyBestStreak = 0, claimedMilestones = []) {
    const meta = PIECE_SETS.find((s) => s.id === id);
    if (!meta) return true;
    if (meta.unlockDailyStreak) {
      return dailyBestStreak >= meta.unlockDailyStreak || claimedMilestones.includes(meta.unlockDailyStreak);
    }
    return solvedPuzzleCount >= meta.unlockPuzzles;
  }
  function getPiecePalette(setId, color) {
    const isW = color === "w";
    switch (setId) {
      case "arcane":
        return isW ? {
          gradTop: "#f0f9ff",
          gradBot: "#93c5fd",
          fillAlt: "#38bdf8",
          stroke: "#0c4a6e",
          detail: "#0369a1",
          gem: "#38bdf8",
          glow: "rgba(56,189,248,0.45)"
        } : {
          gradTop: "#5b21b6",
          gradBot: "#1e1b4b",
          fillAlt: "#312e81",
          stroke: "#0f0a24",
          detail: "#c4b5fd",
          gem: "#e879f9",
          glow: "rgba(192,132,252,0.4)"
        };
      case "obsidian":
        return isW ? {
          gradTop: "#fff7ed",
          gradBot: "#fdba74",
          fillAlt: "#ea580c",
          stroke: "#431407",
          detail: "#9a3412",
          gem: "#f97316",
          glow: "rgba(251,146,60,0.4)"
        } : {
          gradTop: "#292524",
          gradBot: "#0c0a09",
          fillAlt: "#7f1d1d",
          stroke: "#000000",
          detail: "#fb923c",
          gem: "#ef4444",
          glow: "rgba(239,68,68,0.45)"
        };
      case "sylvan":
        return isW ? {
          gradTop: "#f0fdf4",
          gradBot: "#bbf7d0",
          fillAlt: "#4ade80",
          stroke: "#14532d",
          detail: "#166534",
          gem: "#fbbf24",
          glow: "rgba(74,222,128,0.38)"
        } : {
          gradTop: "#065f46",
          gradBot: "#022c22",
          fillAlt: "#047857",
          stroke: "#021a14",
          detail: "#fde68a",
          gem: "#34d399",
          glow: "rgba(52,211,153,0.38)"
        };
      case "celestial":
        return isW ? {
          gradTop: "#fef9c3",
          gradBot: "#eab308",
          fillAlt: "#ca8a04",
          stroke: "#422006",
          detail: "#713f12",
          gem: "#ffffff",
          glow: "rgba(253,224,71,0.5)"
        } : {
          gradTop: "#1e3a8a",
          gradBot: "#0f172a",
          fillAlt: "#312e81",
          stroke: "#020617",
          detail: "#fde047",
          gem: "#fef08a",
          glow: "rgba(250,204,21,0.45)"
        };
      case "crimson":
        return isW ? {
          gradTop: "#fff1f2",
          gradBot: "#fda4af",
          fillAlt: "#e11d48",
          stroke: "#4c0519",
          detail: "#9f1239",
          gem: "#fbbf24",
          glow: "rgba(251,113,133,0.45)"
        } : {
          gradTop: "#881337",
          gradBot: "#2d0613",
          fillAlt: "#be123c",
          stroke: "#1c030c",
          detail: "#fde047",
          gem: "#fb7185",
          glow: "rgba(225,29,72,0.48)"
        };
      case "ethereal":
        return isW ? {
          gradTop: "#faf5ff",
          gradBot: "#ddd6fe",
          fillAlt: "#8b5cf6",
          stroke: "#2e1065",
          detail: "#5b21b6",
          gem: "#22d3ee",
          glow: "rgba(167,139,250,0.48)"
        } : {
          gradTop: "#312e81",
          gradBot: "#09061a",
          fillAlt: "#4c1d95",
          stroke: "#03010a",
          detail: "#67e8f9",
          gem: "#c084fc",
          glow: "rgba(192,132,252,0.5)"
        };
      case "solstice":
        return isW ? {
          gradTop: "#fffbeb",
          gradBot: "#f59e0b",
          fillAlt: "#d97706",
          stroke: "#451a03",
          detail: "#78350f",
          gem: "#fef08a",
          glow: "rgba(251,191,36,0.55)"
        } : {
          gradTop: "#7f1d1d",
          gradBot: "#1c0508",
          fillAlt: "#991b1b",
          stroke: "#0c0204",
          detail: "#fcd34d",
          gem: "#f59e0b",
          glow: "rgba(245,158,11,0.5)"
        };
      case "classic":
      default:
        return isW ? {
          gradTop: "#ffffff",
          gradBot: "#eef2f7",
          fillAlt: "#dce3ec",
          stroke: "#1a202c",
          detail: "#1a202c",
          gem: "#ffffff"
        } : {
          gradTop: "#333a45",
          gradBot: "#181c22",
          fillAlt: "#111419",
          stroke: "#0d1015",
          detail: "#e2e8f0",
          gem: "#e2e8f0"
        };
    }
  }
  function buildPieceSvg(type, color, setId = "classic") {
    const isW = color === "w";
    const pal = getPiecePalette(setId, color);
    const gradId = `g_${setId}_${color}_${type}`;
    const fill = `url(#${gradId})`;
    const sw = "1.6";
    const isFantasy = setId !== "classic";
    const crestMark = (cx, cy, r = 2.1) => {
      if (!isFantasy) return "";
      if (setId === "arcane") {
        return `<polygon points="${cx},${cy - r * 1.35} ${cx + r},${cy} ${cx},${cy + r * 1.35} ${cx - r},${cy}" fill="${pal.gem}" stroke="${pal.stroke}" stroke-width="0.7" opacity="0.95"/>`;
      }
      if (setId === "obsidian") {
        return `<path d="M ${cx - r * 1.2},${cy + r * 0.6} L ${cx},${cy - r * 1.2} L ${cx + r * 1.2},${cy + r * 0.6} L ${cx},${cy + r * 0.1} Z" fill="${pal.gem}" stroke="${pal.stroke}" stroke-width="0.65" opacity="0.95"/>`;
      }
      if (setId === "sylvan") {
        return `<path d="M ${cx},${cy - r * 1.3} Q ${cx + r * 1.4},${cy} ${cx},${cy + r * 1.3} Q ${cx - r * 1.4},${cy} ${cx},${cy - r * 1.3} Z" fill="${pal.gem}" stroke="${pal.stroke}" stroke-width="0.65" opacity="0.95"/>`;
      }
      if (setId === "crimson") {
        return `<path d="M ${cx},${cy - r * 1.5} C ${cx + r * 1.1},${cy - r * 0.35} ${cx + r * 1.15},${cy + r * 0.85} ${cx},${cy + r * 1.2} C ${cx - r * 1.15},${cy + r * 0.85} ${cx - r * 1.1},${cy - r * 0.35} ${cx},${cy - r * 1.5} Z" fill="${pal.gem}" stroke="${pal.stroke}" stroke-width="0.6" opacity="0.96"/>`;
      }
      if (setId === "ethereal") {
        return `<circle cx="${cx}" cy="${cy}" r="${r * 1.05}" fill="none" stroke="${pal.detail}" stroke-width="0.75" opacity="0.9"/><polygon points="${cx},${cy - r * 1.45} ${cx + r * 0.42},${cy - r * 0.42} ${cx + r * 1.45},${cy} ${cx + r * 0.42},${cy + r * 0.42} ${cx},${cy + r * 1.45} ${cx - r * 0.42},${cy + r * 0.42} ${cx - r * 1.45},${cy} ${cx - r * 0.42},${cy - r * 0.42}" fill="${pal.gem}" stroke="${pal.stroke}" stroke-width="0.5" opacity="0.98"/>`;
      }
      if (setId === "solstice") {
        return `<circle cx="${cx}" cy="${cy}" r="${r * 0.88}" fill="${pal.gem}" stroke="${pal.stroke}" stroke-width="0.65" opacity="0.98"/><path d="M ${cx},${cy - r * 1.55} L ${cx},${cy - r * 1.05} M ${cx},${cy + r * 1.05} L ${cx},${cy + r * 1.55} M ${cx - r * 1.55},${cy} L ${cx - r * 1.05},${cy} M ${cx + r * 1.05},${cy} L ${cx + r * 1.55},${cy}" stroke="${pal.detail}" stroke-width="0.8" stroke-linecap="round"/>`;
      }
      return `<polygon points="${cx},${cy - r * 1.45} ${cx + r * 0.45},${cy - r * 0.45} ${cx + r * 1.45},${cy} ${cx + r * 0.45},${cy + r * 0.45} ${cx},${cy + r * 1.45} ${cx - r * 0.45},${cy + r * 0.45} ${cx - r * 1.45},${cy} ${cx - r * 0.45},${cy - r * 0.45}" fill="${pal.gem}" stroke="${pal.stroke}" stroke-width="0.55" opacity="0.95"/>`;
    };
    let body = "";
    switch (type) {
      case "p":
        body = `
        <path d="M 22.5,9 C 20.29,9 18.5,10.79 18.5,13 C 18.5,14.5 19.34,15.81 20.56,16.47 C 18.1,17.7 16.5,20.2 16.5,23 C 16.5,25.03 17.44,26.84 18.91,28.03 C 15.91,29.09 11.5,33.58 11.5,40.5 L 33.5,40.5 C 33.5,33.58 29.09,29.09 26.09,28.03 C 27.56,26.84 28.5,25.03 28.5,23 C 28.5,20.2 26.9,17.7 24.44,16.47 C 25.66,15.81 26.5,14.5 26.5,13 C 26.5,10.79 24.71,9 22.5,9 z"
          fill="${fill}" stroke="${pal.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 14.5,38 L 30.5,38" stroke="${pal.detail}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
        ${crestMark(22.5, 23.2, 2)}
      `;
        break;
      case "r":
        body = `
        <g fill="${fill}" stroke="${pal.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z"/>
          <path d="M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z"/>
          <path d="M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14"/>
          <path d="M 34,14 L 31,17 L 14,17 L 11,14"/>
          <path d="M 31,17 L 31,29.5 L 14,29.5 L 14,17"/>
          <path d="M 31,29.5 L 32.5,32 L 12.5,32 L 14,29.5"/>
        </g>
        <path d="M 14,17 L 31,17 M 14,29.5 L 31,29.5 M 12.5,32 L 32.5,32"
          fill="none" stroke="${pal.detail}" stroke-width="1.2" opacity="0.75"/>
        ${crestMark(22.5, 23.2, 2.3)}
      `;
        break;
      case "n":
        body = `
        <g stroke="${pal.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18" fill="${fill}"/>
          <path d="M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10" fill="${fill}"/>
          <path d="M 9.5,25.5 A 0.5,0.5 0 1 1 8.5,25.5 A 0.5,0.5 0 1 1 9.5,25.5 z" fill="${pal.detail}" stroke="${pal.detail}"/>
          <path d="M 15,15.5 A 0.5,1.5 0 1 1 14,15.5 A 0.5,1.5 0 1 1 15,15.5 z" transform="matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)" fill="${isFantasy ? pal.gem : pal.detail}" stroke="${pal.detail}"/>
          <path d="M 24.55,10.4 L 24.1,11.85 L 24.6,12 C 27.75,13 30.25,14.49 32.5,18.75 C 34.75,23.01 35.75,29.06 35.25,39 L 35.2,39.5 L 37.45,39.5 L 37.5,39 C 38,28.94 36.62,22.15 34.25,17.66 C 31.88,13.17 28.46,11.02 25.06,10.5 L 24.55,10.4 z"
            fill="${pal.fillAlt}" stroke="none" opacity="${isW ? "0.42" : "0.6"}"/>
          <path d="M 11,39 L 38,39" stroke="${pal.stroke}" stroke-width="2"/>
        </g>
        ${crestMark(28.5, 32, 2)}
      `;
        break;
      case "b":
        body = `
        <g fill="${fill}" stroke="${pal.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.646,38.99 6.677,38.97 6,38 C 7.354,36.06 9,36 9,36 z"/>
          <path d="M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z"/>
          <circle cx="22.5" cy="8" r="2.5" fill="${isFantasy ? pal.gem : fill}"/>
        </g>
        <path d="M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18"
          fill="none" stroke="${pal.detail}" stroke-width="1.5" stroke-linecap="round"/>
      `;
        break;
      case "q":
        body = `
        <g fill="${fill}" stroke="${pal.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="6" cy="12" r="2.4" fill="${isFantasy ? pal.gem : fill}"/>
          <circle cx="14" cy="9" r="2.4" fill="${isFantasy ? pal.gem : fill}"/>
          <circle cx="22.5" cy="8" r="2.4" fill="${isFantasy ? pal.gem : fill}"/>
          <circle cx="31" cy="9" r="2.4" fill="${isFantasy ? pal.gem : fill}"/>
          <circle cx="39" cy="12" r="2.4" fill="${isFantasy ? pal.gem : fill}"/>
          <path d="M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z"/>
          <path d="M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 10.5,36 10.5,36 C 9,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 36,37.5 34.5,36 C 34.5,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 z"/>
        </g>
        <path d="M 11.5,30 C 15,29 30,29 33.5,30 M 12,33.5 C 18,32.5 27,32.5 33,33.5 M 11,36.5 C 17.5,35.5 27.5,35.5 34,36.5"
          fill="none" stroke="${pal.detail}" stroke-width="1.2" opacity="0.82"/>
        ${crestMark(22.5, 31.8, 2.2)}
      `;
        break;
      case "k":
        body = `
        <g fill="${fill}" stroke="${pal.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 22.5,11.63 L 22.5,6" fill="none" stroke="${isFantasy ? pal.gem : pal.stroke}" stroke-width="${isFantasy ? "2.1" : sw}"/>
          <path d="M 20,8 L 25,8" fill="none" stroke="${isFantasy ? pal.gem : pal.stroke}" stroke-width="${isFantasy ? "2.1" : sw}"/>
          <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25"/>
          <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 19,16 9.5,13 6.5,19.5 C 3.5,25.5 11.5,29.5 11.5,29.5 L 11.5,37 z"/>
        </g>
        <path d="M 11.5,30 C 17,27 27,27 32.5,30 M 11.5,33.5 C 17,30.5 27,30.5 32.5,33.5 M 11.5,37 C 17,34 27,34 32.5,37"
          fill="none" stroke="${pal.detail}" stroke-width="1.3" opacity="0.82"/>
        ${crestMark(22.5, 19.5, 2.2)}
      `;
        break;
    }
    const defs = `<defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${pal.gradTop}"/><stop offset="100%" stop-color="${pal.gradBot}"/></linearGradient></defs>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" width="90" height="90">${defs}${body}</svg>`;
  }
  function getPieceDataUrl(type, color, setId = "classic") {
    const svg = buildPieceSvg(type, color, setId);
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  var PieceSpriteBank = class {
    images = /* @__PURE__ */ new Map();
    loadedSets = /* @__PURE__ */ new Set();
    activeSet = "classic";
    async loadSet(setId) {
      if (this.loadedSets.has(setId)) return;
      const types = ["p", "n", "b", "r", "q", "k"];
      const colors = ["w", "b"];
      const promises = [];
      for (const c of colors) {
        for (const t of types) {
          const key = `${setId}_${c}${t}`;
          const img = new Image();
          const url = getPieceDataUrl(t, c, setId);
          const p = new Promise((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          });
          img.src = url;
          this.images.set(key, img);
          promises.push(p);
        }
      }
      await Promise.all(promises);
      this.loadedSets.add(setId);
    }
    async loadAll() {
      await Promise.all(PIECE_SETS.map((s) => this.loadSet(s.id)));
    }
    setActiveSet(setId) {
      this.activeSet = setId;
      if (!this.loadedSets.has(setId)) {
        this.loadSet(setId).catch(() => {
        });
      }
    }
    get(type, color) {
      return this.images.get(`${this.activeSet}_${color}${type}`) ?? this.images.get(`classic_${color}${type}`);
    }
  };

  // src/main.ts
  var UNICODE_CAPTURED = {
    q: "\u265B",
    r: "\u265C",
    b: "\u265D",
    n: "\u265E",
    p: "\u265F",
    k: "\u265A"
  };
  var TIER_LABEL = {
    1: "Easy",
    2: "Medium",
    3: "Hard",
    4: "Master",
    5: "Grandmaster"
  };
  var TIER_CLASS = {
    1: "easy",
    2: "medium",
    3: "hard",
    4: "master",
    5: "grandmaster"
  };
  var RoyalTacticsApp = class {
    engine = new ChessEngine();
    sprites = new PieceSpriteBank();
    board;
    prefs = {
      ...DEFAULT_PREFS,
      solvedPuzzles: [],
      completedLessons: [],
      dailySolvedDates: [],
      dailyClaimedMilestones: []
    };
    screen = "title";
    mode = "computer";
    humanSide = "w";
    paused = false;
    // AI turn scheduling (driven by accumulator so window.game.sim() works deterministically)
    aiPendingTimer = null;
    pendingPromotion = null;
    // Auto-Bot state (plays both White & Black to finish the match)
    autoBotEnabled = false;
    autoBotSpeed = 5;
    autoBotTimer = null;
    autoBotNextMatchTimer = null;
    autoBotNextAdvanceStage = false;
    // Puzzle state
    currentPuzzle = PUZZLES[0];
    puzzleStep = 0;
    puzzleSolved = false;
    puzzleMistakeMade = false;
    puzzleElapsed = 0;
    puzzleReplyTimer = null;
    // Daily Puzzle state
    dailyDateOverride = null;
    currentDailyPuzzle = getDailyPuzzle(getLocalDateKey());
    dailyStep = 0;
    dailySolvedSession = false;
    dailyMistakeMade = false;
    dailyReplyTimer = null;
    pendingRewardModal = null;
    // Post-match statistics log (for Play vs Computer & Pass & Play)
    matchMoveLog = [];
    lastMatchStats = null;
    // Ambient tabletop wood creak scheduler (in seconds)
    ambientCreakTimer = 14 + Math.random() * 10;
    // Guided Lessons state (narrated by Coach Quill)
    currentLesson = LESSONS[0];
    lessonStepIndex = 0;
    lessonStepDone = false;
    lessonReplyTimer = null;
    pendingLessonReply = null;
    coachSpeakResetTimer = null;
    lastCoachVoiceUrl = void 0;
    lastCoachSpeechText = "";
    // Frame loop
    lastRaf = 0;
    // DOM references
    elTitleScreen = document.getElementById("title-screen");
    elGameScreen = document.getElementById("game-screen");
    elCanvas = document.getElementById("board-canvas");
    elSettingsModal = document.getElementById("settings-modal");
    elLessonsModal = document.getElementById("lessons-modal");
    elDailyRewardsModal = document.getElementById("daily-rewards-modal");
    elRewardModal = document.getElementById("reward-modal");
    elPromoOverlay = document.getElementById("promo-overlay");
    elPromoChoices = document.getElementById("promo-choices");
    elGameoverOverlay = document.getElementById("gameover-overlay");
    getTodayDateKey() {
      return this.dailyDateOverride ?? getLocalDateKey();
    }
    refreshDailyStreakFromCalendar() {
      const todayKey = this.getTodayDateKey();
      const stats = computeDailyStreak(
        this.prefs.dailySolvedDates,
        todayKey,
        this.prefs.dailyBestStreak
      );
      this.prefs.dailyStreak = stats.current;
      this.prefs.dailyBestStreak = stats.best;
      return stats;
    }
    async init() {
      await Promise.all([
        this.sprites.loadAll(),
        document.fonts?.ready?.catch(() => {
        }) ?? Promise.resolve()
      ]);
      this.prefs = await loadPrefs();
      this.refreshDailyStreakFromCalendar();
      if (!isPieceSetUnlocked(
        this.prefs.pieceSet,
        this.prefs.solvedPuzzles.length,
        this.prefs.dailyBestStreak,
        this.prefs.dailyClaimedMilestones
      )) {
        this.prefs.pieceSet = "classic";
      }
      if (!isBoardThemeUnlocked(
        this.prefs.boardTheme,
        this.prefs.dailyBestStreak,
        this.prefs.dailyClaimedMilestones
      )) {
        this.prefs.boardTheme = "wood";
      }
      this.sprites.setActiveSet(this.prefs.pieceSet);
      this.applyTheme(this.prefs.theme);
      audio.setMusicEnabled(this.prefs.musicEnabled);
      audio.setSfxEnabled(this.prefs.sfxEnabled);
      audio.setVoiceEnabled(this.prefs.voiceEnabled);
      audio.setVoiceVolume(this.prefs.voiceVolume);
      audio.onVoiceStateChange((speaking) => this.syncCoachVoiceUI(speaking));
      this.board = new BoardRenderer(this.elCanvas, this.sprites, {
        onSelectMove: (from, to, viaDrag) => this.handleBoardMoveAttempt(from, to, viaDrag),
        getLegalTargets: (sq) => this.engine.getLegalMovesFrom(sq),
        canInteractWithSquare: (sq) => this.canHumanSelect(sq),
        onPiecePickup: () => audio.playPiecePickup(),
        onPieceDragSquare: () => audio.playPieceDragSlide()
      });
      this.board.themeId = this.prefs.boardTheme;
      this.bindUI();
      this.renderBoardSwatches();
      this.syncSettingsUI();
      this.syncTitleUI();
      this.exposeWindowHandle();
      window.addEventListener("resize", () => this.layoutBoard());
      window.addEventListener("pointerdown", () => audio.unlock(), { once: true });
      window.addEventListener("keydown", () => audio.unlock(), { once: true });
      window.pillowfort?.storage?.onAutoSave?.(() => ({ rtc_prefs_v1: this.prefs }), {
        intervalMs: 15e3
      });
      this.layoutBoard();
      this.lastRaf = performance.now();
      requestAnimationFrame((t) => this.loop(t));
    }
    loop(now) {
      const rawDt = (now - this.lastRaf) / 1e3;
      this.lastRaf = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.1);
      if (!this.paused) {
        this.step(dt);
      }
      if (this.screen !== "title") {
        this.board.render(this.engine);
      }
      requestAnimationFrame((t) => this.loop(t));
    }
    step(dt) {
      this.board.tick(dt);
      if (this.screen === "playing" && !(this.autoBotEnabled && this.autoBotSpeed >= 5)) {
        this.ambientCreakTimer -= dt;
        if (this.ambientCreakTimer <= 0) {
          audio.playAmbientWoodCreak();
          this.ambientCreakTimer = 15 + Math.random() * 13;
        }
      }
      if (this.screen === "playing" && this.mode === "puzzle" && !this.puzzleSolved) {
        const prevSec = Math.floor(this.puzzleElapsed);
        this.puzzleElapsed += dt;
        if (Math.floor(this.puzzleElapsed) !== prevSec) {
          this.updatePuzzleTimerUI();
        }
      }
      if (this.autoBotEnabled && this.autoBotNextMatchTimer !== null && this.screen === "gameover") {
        this.autoBotNextMatchTimer -= dt;
        if (this.autoBotNextMatchTimer <= 0) {
          this.autoBotNextMatchTimer = null;
          this.continueAutoBotNextMatch();
        }
        return;
      }
      if (this.autoBotEnabled && this.autoBotTimer !== null && this.screen === "playing") {
        this.autoBotTimer -= dt;
        if (this.autoBotTimer <= 0) {
          this.autoBotTimer = null;
          this.executeAutoBotMove();
        }
      } else if (this.aiPendingTimer !== null && this.screen === "playing") {
        this.aiPendingTimer -= dt;
        if (this.aiPendingTimer <= 0) {
          this.aiPendingTimer = null;
          this.executeAiMove();
        }
      }
      if (this.puzzleReplyTimer !== null && this.screen === "playing") {
        this.puzzleReplyTimer -= dt;
        if (this.puzzleReplyTimer <= 0) {
          this.puzzleReplyTimer = null;
          this.executePuzzleOpponentReply();
        }
      }
      if (this.dailyReplyTimer !== null && this.screen === "playing") {
        this.dailyReplyTimer -= dt;
        if (this.dailyReplyTimer <= 0) {
          this.dailyReplyTimer = null;
          this.executeDailyOpponentReply();
        }
      }
      if (this.lessonReplyTimer !== null && this.screen === "playing") {
        this.lessonReplyTimer -= dt;
        if (this.lessonReplyTimer <= 0) {
          this.lessonReplyTimer = null;
          this.executeLessonOpponentReply();
        }
      }
    }
    getCurrentStageInfo() {
      if (this.mode === "puzzle") {
        return {
          stage: this.prefs.currentPuzzleIndex + 1,
          tier: this.currentPuzzle.difficulty
        };
      }
      if (this.mode === "daily") {
        return {
          stage: this.currentDailyPuzzle.id,
          tier: this.currentDailyPuzzle.difficulty
        };
      }
      if (this.mode === "lesson") {
        return {
          stage: this.prefs.currentLessonIndex + 1,
          tier: this.currentLesson.difficulty
        };
      }
      const profile = getComputerStageProfile(this.prefs.computerStage);
      return { stage: profile.stage, tier: profile.tier };
    }
    exposeWindowHandle() {
      const info = this.getCurrentStageInfo();
      const dailyStats = this.refreshDailyStreakFromCalendar();
      window.game = {
        state: {
          screen: this.screen,
          mode: this.mode,
          score: this.prefs.puzzlePoints,
          lives: 1,
          turn: this.engine.turn,
          moveCount: this.engine.history.length,
          stage: info.stage,
          stageDifficulty: info.tier,
          computerStage: this.prefs.computerStage,
          puzzleIndex: this.prefs.currentPuzzleIndex,
          puzzlePoints: this.prefs.puzzlePoints,
          solvedPuzzlesCount: this.prefs.solvedPuzzles.length,
          pieceSet: this.prefs.pieceSet,
          boardTheme: this.prefs.boardTheme,
          lessonIndex: this.prefs.currentLessonIndex,
          completedLessons: this.prefs.completedLessons.length,
          dailyDate: this.getTodayDateKey(),
          dailySolvedToday: dailyStats.solvedToday,
          dailyStreak: dailyStats.current,
          dailyBestStreak: dailyStats.best,
          dailyPuzzleId: this.currentDailyPuzzle.id,
          matchStats: this.lastMatchStats,
          status: "playing",
          autoBotEnabled: this.autoBotEnabled,
          autoBotSpeed: this.autoBotSpeed,
          player: { x: 0, y: 0, side: this.humanSide }
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.ceil(seconds / 0.016));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.step(dt);
          }
          if (this.screen !== "title") {
            this.board.render(this.engine);
          }
        },
        pause: () => {
          this.paused = true;
        },
        resume: () => {
          this.paused = false;
        },
        startMode: (m) => this.startMode(m),
        setTheme: (t) => this.setTheme(t),
        setBoardTheme: (bt) => this.setBoardTheme(bt),
        setPieceSet: (ps) => this.setPieceSet(ps),
        setAutoBot: (enabled, speed) => this.setAutoBot(enabled, speed),
        loadPuzzle: (index) => {
          if (this.mode !== "puzzle" || this.screen !== "playing") {
            this.prefs.currentPuzzleIndex = index;
            this.startMode("puzzle");
          } else {
            this.loadPuzzle(index);
          }
        },
        loadLesson: (index) => {
          if (this.mode !== "lesson" || this.screen !== "playing") {
            this.prefs.currentLessonIndex = index;
            this.startMode("lesson");
          } else {
            this.loadLesson(index);
          }
        },
        setDailyDateOverride: (dateKey) => {
          this.dailyDateOverride = dateKey;
          this.refreshDailyStreakFromCalendar();
          this.syncTitleUI();
          if (this.mode === "daily" && this.screen === "playing") {
            this.loadDailyPuzzle();
          } else {
            this.currentDailyPuzzle = getDailyPuzzle(this.getTodayDateKey());
            this.syncWindowState();
          }
        },
        playUciMove: (uci) => {
          if (this.screen !== "playing" || uci.length < 4) return false;
          const from = algToSq(uci.slice(0, 2));
          const to = algToSq(uci.slice(2, 4));
          const promo = uci.length > 4 ? uci[4].toLowerCase() : void 0;
          const legal = this.engine.getLegalMovesFrom(from).find(
            (m) => m.to === to && (m.promotion ?? void 0) === promo
          );
          if (!legal) return false;
          this.commitHumanMove(legal, false);
          return true;
        }
      };
      this.syncWindowState();
    }
    syncWindowState() {
      if (!window.game) return;
      const res = this.engine.getGameResult();
      const info = this.getCurrentStageInfo();
      const dailyStats = this.refreshDailyStreakFromCalendar();
      window.game.state.screen = this.screen;
      window.game.state.mode = this.mode;
      window.game.state.score = this.prefs.puzzlePoints;
      window.game.state.turn = this.engine.turn;
      window.game.state.moveCount = this.engine.history.length;
      window.game.state.stage = info.stage;
      window.game.state.stageDifficulty = info.tier;
      window.game.state.computerStage = this.prefs.computerStage;
      window.game.state.puzzleIndex = this.prefs.currentPuzzleIndex;
      window.game.state.puzzlePoints = this.prefs.puzzlePoints;
      window.game.state.solvedPuzzlesCount = this.prefs.solvedPuzzles.length;
      window.game.state.pieceSet = this.prefs.pieceSet;
      window.game.state.boardTheme = this.prefs.boardTheme;
      window.game.state.lessonIndex = this.prefs.currentLessonIndex;
      window.game.state.completedLessons = this.prefs.completedLessons.length;
      window.game.state.dailyDate = this.getTodayDateKey();
      window.game.state.dailySolvedToday = dailyStats.solvedToday;
      window.game.state.dailyStreak = dailyStats.current;
      window.game.state.dailyBestStreak = dailyStats.best;
      window.game.state.dailyPuzzleId = this.currentDailyPuzzle.id;
      window.game.state.matchStats = this.lastMatchStats;
      window.game.state.status = res.status;
      window.game.state.autoBotEnabled = this.autoBotEnabled;
      window.game.state.autoBotSpeed = this.autoBotSpeed;
      window.game.state.player = { x: 0, y: 0, side: this.humanSide };
    }
    layoutBoard() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isWide = vw > 840 && vw / vh > 1.11;
      let maxW;
      let maxH;
      if (isWide) {
        maxW = vw - 310 - 64;
        maxH = vh - 195;
        if (this.mode === "puzzle") maxH -= 48;
      } else {
        maxW = Math.min(vw - 24, 520);
        const chromeH = this.mode === "lesson" ? 286 : this.mode === "daily" ? 274 : this.mode === "puzzle" ? 258 : 292;
        maxH = vh - chromeH;
      }
      const size = Math.max(220, Math.min(maxW, maxH, 600));
      this.board.resize(size);
      const col = document.querySelector(".board-column");
      if (col) {
        col.style.width = `${size + 4}px`;
      }
      if (this.screen !== "title") {
        this.board.render(this.engine);
      }
    }
    bindUI() {
      document.querySelectorAll("#seg-difficulty .seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          audio.playSfx("click");
          const val = btn.dataset.val;
          this.prefs.difficulty = val;
          this.prefs.computerStage = val === "beginner" ? 1 : val === "intermediate" ? 2 : 3;
          savePrefs(this.prefs);
          this.syncTitleUI();
        });
      });
      document.querySelectorAll("#seg-side .seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          audio.playSfx("click");
          const val = btn.dataset.val;
          this.prefs.sideChoice = val;
          savePrefs(this.prefs);
          this.syncTitleUI();
        });
      });
      document.getElementById("btn-play-computer").addEventListener("click", () => {
        audio.playSfx("click");
        this.startMode("computer");
      });
      document.getElementById("btn-daily-puzzle").addEventListener("click", () => {
        audio.playSfx("click");
        this.startMode("daily");
      });
      document.getElementById("btn-lessons").addEventListener("click", () => {
        audio.playSfx("click");
        this.startMode("lesson");
      });
      document.getElementById("btn-pass-play").addEventListener("click", () => {
        audio.playSfx("click");
        this.startMode("passplay");
      });
      document.getElementById("btn-puzzles").addEventListener("click", () => {
        audio.playSfx("click");
        this.startMode("puzzle");
      });
      document.getElementById("btn-open-settings").addEventListener("click", () => {
        audio.playSfx("click");
        this.openSettings();
      });
      const toggleTheme = () => {
        audio.playSfx("click");
        this.setTheme(this.prefs.theme === "dark" ? "light" : "dark");
      };
      const toggleMusic = () => {
        this.prefs.musicEnabled = !this.prefs.musicEnabled;
        audio.setMusicEnabled(this.prefs.musicEnabled);
        audio.playSfx("click");
        savePrefs(this.prefs);
        this.syncSettingsUI();
      };
      document.getElementById("btn-title-theme").addEventListener("click", toggleTheme);
      document.getElementById("btn-game-theme").addEventListener("click", toggleTheme);
      document.getElementById("btn-title-music").addEventListener("click", toggleMusic);
      document.getElementById("btn-game-music").addEventListener("click", toggleMusic);
      document.getElementById("btn-game-settings").addEventListener("click", () => {
        audio.playSfx("click");
        this.openSettings();
      });
      document.getElementById("btn-back-menu").addEventListener("click", () => {
        audio.playSfx("click");
        this.showTitle();
      });
      document.getElementById("btn-gameover-menu").addEventListener("click", () => {
        audio.playSfx("click");
        this.showTitle();
      });
      document.getElementById("btn-next-stage").addEventListener("click", () => {
        audio.playSfx("click");
        this.prefs.computerStage = Math.min(10, this.prefs.computerStage + 1);
        savePrefs(this.prefs);
        this.startMode("computer");
      });
      document.getElementById("btn-play-again").addEventListener("click", () => {
        audio.playSfx("click");
        this.startMode(this.mode);
      });
      const doHint = () => {
        audio.playSfx("click");
        this.triggerHint();
      };
      const doUndo = () => {
        audio.playSfx("click");
        this.handleUndo();
      };
      document.getElementById("btn-hint").addEventListener("click", doHint);
      document.getElementById("btn-side-hint").addEventListener("click", doHint);
      document.getElementById("btn-undo").addEventListener("click", doUndo);
      document.getElementById("btn-side-undo").addEventListener("click", doUndo);
      document.getElementById("btn-side-flip").addEventListener("click", () => {
        audio.playSfx("click");
        this.board.flipped = !this.board.flipped;
        this.updatePlayerBars();
      });
      document.getElementById("btn-side-restart").addEventListener("click", () => {
        audio.playSfx("click");
        this.startMode(this.mode);
      });
      const toggleAutoBot = () => {
        audio.playSfx("click");
        this.setAutoBot(!this.autoBotEnabled);
      };
      document.getElementById("btn-side-autobot").addEventListener("click", toggleAutoBot);
      document.getElementById("btn-mobile-autobot").addEventListener("click", toggleAutoBot);
      document.querySelectorAll(".autobot-speeds .speed-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          audio.playSfx("click");
          const speed = Number(btn.dataset.speed);
          if (speed === 1 || speed === 5 || speed === 10) {
            this.setAutoBot(true, speed);
          }
        });
      });
      document.getElementById("btn-puzzle-hint").addEventListener("click", doHint);
      document.getElementById("btn-puzzle-next").addEventListener("click", () => {
        audio.playSfx("click");
        this.advancePuzzle();
      });
      document.getElementById("btn-puzzle-retry").addEventListener("click", () => {
        audio.playSfx("click");
        this.loadPuzzle(this.prefs.currentPuzzleIndex);
      });
      document.getElementById("btn-puzzle-skip").addEventListener("click", () => {
        audio.playSfx("click");
        this.advancePuzzle();
      });
      document.getElementById("btn-puzzle-skins")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.openSettings();
      });
      document.getElementById("btn-daily-hint")?.addEventListener("click", doHint);
      document.getElementById("btn-daily-side-hint")?.addEventListener("click", doHint);
      document.getElementById("btn-daily-retry")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.loadDailyPuzzle();
      });
      document.getElementById("btn-daily-retry-bar")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.loadDailyPuzzle();
      });
      document.getElementById("btn-daily-customise")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.openSettings();
      });
      document.getElementById("btn-daily-rewards-mobile")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.openDailyRewardsModal();
      });
      document.getElementById("btn-close-daily-rewards")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.closeDailyRewardsModal();
      });
      document.getElementById("btn-daily-rewards-done")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.closeDailyRewardsModal();
      });
      document.getElementById("btn-daily-rewards-customise")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.closeDailyRewardsModal();
        this.openSettings();
      });
      this.elDailyRewardsModal.addEventListener("click", (e) => {
        if (e.target === this.elDailyRewardsModal) this.closeDailyRewardsModal();
      });
      document.getElementById("btn-reward-equip")?.addEventListener("click", () => {
        audio.playSfx("click");
        if (this.pendingRewardModal) {
          if (this.pendingRewardModal.kind === "board") {
            this.setBoardTheme(this.pendingRewardModal.targetId);
          } else {
            this.setPieceSet(this.pendingRewardModal.targetId);
          }
        }
        this.closeRewardModal();
      });
      document.getElementById("btn-reward-close")?.addEventListener("click", () => {
        audio.playSfx("click");
        this.closeRewardModal();
      });
      this.elRewardModal.addEventListener("click", (e) => {
        if (e.target === this.elRewardModal) this.closeRewardModal();
      });
      const doLessonTip = () => {
        audio.playSfx("click");
        this.triggerLessonTip();
      };
      const doVoiceToggle = () => {
        this.toggleCoachVoiceReplay();
      };
      document.getElementById("btn-lesson-tip").addEventListener("click", doLessonTip);
      document.getElementById("btn-side-lesson-tip").addEventListener("click", doLessonTip);
      document.getElementById("btn-side-lesson-voice")?.addEventListener("click", doVoiceToggle);
      document.getElementById("btn-lesson-voice-mobile")?.addEventListener("click", doVoiceToggle);
      document.getElementById("btn-side-lesson-retry").addEventListener("click", () => {
        audio.playSfx("click");
        this.loadLessonStep(this.lessonStepIndex);
      });
      document.getElementById("btn-lesson-next").addEventListener("click", () => {
        audio.playSfx("click");
        this.advanceLessonStep();
      });
      document.getElementById("btn-lesson-list").addEventListener("click", () => {
        audio.playSfx("click");
        this.openLessonsModal();
      });
      document.getElementById("btn-close-lessons").addEventListener("click", () => {
        audio.playSfx("click");
        this.closeLessonsModal();
      });
      this.elLessonsModal.addEventListener("click", (e) => {
        if (e.target === this.elLessonsModal) this.closeLessonsModal();
      });
      document.querySelectorAll("#modal-theme-seg .seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          audio.playSfx("click");
          const t = btn.dataset.theme;
          this.setTheme(t);
        });
      });
      const chkVoice = document.getElementById("chk-voice");
      const rngVoiceVol = document.getElementById("rng-voice-vol");
      const chkMusic = document.getElementById("chk-music");
      const chkSfx = document.getElementById("chk-sfx");
      const chkAutoFlip = document.getElementById("chk-autoflip");
      const chkAutoFlipSide = document.getElementById("chk-autoflip-side");
      chkVoice.addEventListener("change", () => {
        this.prefs.voiceEnabled = chkVoice.checked;
        audio.setVoiceEnabled(this.prefs.voiceEnabled);
        savePrefs(this.prefs);
        this.syncSettingsUI();
      });
      rngVoiceVol.addEventListener("input", () => {
        const vol = Math.max(0, Math.min(1, Number(rngVoiceVol.value) / 100));
        this.prefs.voiceVolume = vol;
        audio.setVoiceVolume(vol);
        savePrefs(this.prefs);
      });
      chkMusic.addEventListener("change", () => {
        this.prefs.musicEnabled = chkMusic.checked;
        audio.setMusicEnabled(this.prefs.musicEnabled);
        savePrefs(this.prefs);
        this.syncSettingsUI();
      });
      chkSfx.addEventListener("change", () => {
        this.prefs.sfxEnabled = chkSfx.checked;
        audio.setSfxEnabled(this.prefs.sfxEnabled);
        savePrefs(this.prefs);
      });
      const syncAutoFlip = (val) => {
        this.prefs.autoFlip = val;
        savePrefs(this.prefs);
        this.syncSettingsUI();
        if (this.mode === "passplay" && this.screen === "playing") {
          this.board.flipped = val && this.engine.turn === "b";
          this.updatePlayerBars();
        }
      };
      chkAutoFlip.addEventListener("change", () => syncAutoFlip(chkAutoFlip.checked));
      chkAutoFlipSide.addEventListener("change", () => syncAutoFlip(chkAutoFlipSide.checked));
      document.getElementById("btn-close-settings").addEventListener("click", () => {
        audio.playSfx("click");
        this.closeSettings();
      });
      document.getElementById("btn-settings-done").addEventListener("click", () => {
        audio.playSfx("click");
        this.closeSettings();
      });
      this.elSettingsModal.addEventListener("click", (e) => {
        if (e.target === this.elSettingsModal) this.closeSettings();
      });
    }
    setTheme(theme) {
      this.prefs.theme = theme;
      this.applyTheme(theme);
      savePrefs(this.prefs);
      this.syncSettingsUI();
    }
    applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
    }
    setBoardTheme(id) {
      if (!isBoardThemeUnlocked(id, this.prefs.dailyBestStreak, this.prefs.dailyClaimedMilestones)) {
        return;
      }
      this.prefs.boardTheme = id;
      this.board.themeId = id;
      savePrefs(this.prefs);
      this.renderBoardSwatches();
      this.syncSettingsUI();
      if (this.screen !== "title") {
        this.board.render(this.engine);
      }
      this.syncWindowState();
    }
    renderBoardSwatches() {
      const containers = [
        { el: document.getElementById("side-board-swatches"), compact: true },
        { el: document.getElementById("modal-board-swatches"), compact: false }
      ];
      const themes = Object.values(BOARD_THEMES);
      for (const { el, compact } of containers) {
        if (!el) continue;
        el.innerHTML = "";
        for (const theme of themes) {
          const unlocked = isBoardThemeUnlocked(
            theme.id,
            this.prefs.dailyBestStreak,
            this.prefs.dailyClaimedMilestones
          );
          const active = this.prefs.boardTheme === theme.id;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `swatch-btn${active ? " active" : ""}${unlocked ? "" : " locked"}`;
          btn.dataset.board = theme.id;
          btn.disabled = !unlocked;
          btn.title = unlocked ? theme.name : `${theme.name} \u2014 Unlock with a ${theme.unlockDailyStreak}-Day Daily Streak`;
          const preview = document.createElement("span");
          preview.className = `swatch-preview ${theme.id}`;
          const labelWrap = document.createElement("span");
          labelWrap.className = "swatch-label-wrap";
          const nameSpan = document.createElement("span");
          const shortName = theme.id === "wood" ? "Wood" : theme.id === "green" ? "Green" : theme.id === "ocean" ? "Ocean" : theme.id === "royal_amethyst" ? "Amethyst" : theme.id === "gilded_marble" ? "Marble" : theme.name;
          nameSpan.textContent = compact ? shortName : theme.name;
          labelWrap.appendChild(nameSpan);
          if (!unlocked && theme.unlockDailyStreak) {
            const lockHint = document.createElement("span");
            lockHint.className = "swatch-lock-hint";
            lockHint.textContent = `\u{1F512} ${theme.unlockDailyStreak}d Streak`;
            labelWrap.appendChild(lockHint);
          }
          btn.append(preview, labelWrap);
          if (unlocked) {
            btn.addEventListener("click", () => {
              audio.playSfx("click");
              this.setBoardTheme(theme.id);
            });
          }
          el.appendChild(btn);
        }
      }
    }
    setPieceSet(id) {
      if (!isPieceSetUnlocked(
        id,
        this.prefs.solvedPuzzles.length,
        this.prefs.dailyBestStreak,
        this.prefs.dailyClaimedMilestones
      )) {
        return;
      }
      this.prefs.pieceSet = id;
      this.sprites.setActiveSet(id);
      savePrefs(this.prefs);
      this.renderPieceSetCustomiser();
      if (this.screen !== "title") {
        this.board.render(this.engine);
      }
      this.syncWindowState();
    }
    renderPieceSetCustomiser() {
      const grid = document.getElementById("modal-pieceset-grid");
      if (!grid) return;
      const solvedCount = this.prefs.solvedPuzzles.length;
      const progEl = document.getElementById("modal-pieceset-progress");
      if (progEl) {
        progEl.textContent = `${solvedCount} / ${PUZZLES.length} Puzzles \xB7 \u{1F525} ${this.prefs.dailyBestStreak}d Best`;
      }
      grid.innerHTML = "";
      for (const set of PIECE_SETS) {
        const unlocked = isPieceSetUnlocked(
          set.id,
          solvedCount,
          this.prefs.dailyBestStreak,
          this.prefs.dailyClaimedMilestones
        );
        const equipped = this.prefs.pieceSet === set.id;
        const btn = document.createElement("button");
        btn.className = `pieceset-card${equipped ? " active" : ""}${unlocked ? "" : " locked"}`;
        btn.type = "button";
        btn.disabled = !unlocked;
        const preview = document.createElement("span");
        preview.className = "pieceset-preview";
        for (const [pt, col] of [
          ["k", "w"],
          ["n", "w"],
          ["q", "b"]
        ]) {
          const img = document.createElement("img");
          img.src = getPieceDataUrl(pt, col, set.id);
          img.alt = `${set.name} preview`;
          preview.appendChild(img);
        }
        const info = document.createElement("span");
        info.className = "pieceset-info";
        const nameEl = document.createElement("span");
        nameEl.className = "pieceset-name";
        nameEl.textContent = set.name;
        const tagEl = document.createElement("span");
        tagEl.className = "pieceset-tag";
        tagEl.textContent = set.tagline;
        info.append(nameEl, tagEl);
        const status = document.createElement("span");
        if (equipped) {
          status.className = "pieceset-status equipped";
          status.textContent = "\u2713 Equipped";
        } else if (unlocked) {
          status.className = "pieceset-status equip";
          status.textContent = "Equip";
        } else if (set.unlockDailyStreak) {
          status.className = "pieceset-status locked";
          status.textContent = `\u{1F512} ${set.unlockDailyStreak}-Day Streak`;
        } else {
          status.className = "pieceset-status locked";
          status.textContent = `\u{1F512} ${solvedCount}/${set.unlockPuzzles} Puzzles`;
        }
        btn.append(preview, info, status);
        if (unlocked) {
          btn.addEventListener("click", () => {
            audio.playSfx("click");
            this.setPieceSet(set.id);
          });
        }
        grid.appendChild(btn);
      }
    }
    openSettings() {
      this.renderBoardSwatches();
      this.syncSettingsUI();
      this.renderPieceSetCustomiser();
      this.elSettingsModal.classList.remove("hidden");
    }
    closeSettings() {
      this.elSettingsModal.classList.add("hidden");
    }
    openLessonsModal() {
      this.renderLessonLists();
      this.elLessonsModal.classList.remove("hidden");
    }
    closeLessonsModal() {
      this.elLessonsModal.classList.add("hidden");
    }
    openDailyRewardsModal() {
      this.renderDailyRewardsUI();
      this.elDailyRewardsModal.classList.remove("hidden");
    }
    closeDailyRewardsModal() {
      this.elDailyRewardsModal.classList.add("hidden");
    }
    showRewardModal(reward) {
      this.pendingRewardModal = reward;
      const iconEl = document.getElementById("reward-modal-icon");
      const badgeEl = document.getElementById("reward-modal-badge");
      const titleEl = document.getElementById("reward-modal-title");
      const descEl = document.getElementById("reward-modal-desc");
      const previewEl = document.getElementById("reward-modal-preview");
      if (iconEl) iconEl.textContent = reward.icon;
      if (badgeEl) badgeEl.textContent = `\u{1F525} ${reward.days}-Day Streak Milestone!`;
      if (titleEl) titleEl.textContent = `${reward.title} Unlocked!`;
      if (descEl) {
        descEl.textContent = reward.kind === "board" ? `Coach Quill congratulates you! You\u2019ve unlocked the exclusive ${reward.title} board theme in Customise.` : `Coach Quill congratulates you! You\u2019ve unlocked the exclusive ${reward.title} fantasy piece set in Customise.`;
      }
      if (previewEl) {
        previewEl.innerHTML = "";
        if (reward.kind === "board") {
          const sw = document.createElement("span");
          sw.className = `swatch-preview reward-board-preview ${reward.targetId}`;
          previewEl.appendChild(sw);
        } else {
          for (const [pt, col] of [
            ["k", "w"],
            ["q", "w"],
            ["n", "b"]
          ]) {
            const img = document.createElement("img");
            img.src = getPieceDataUrl(pt, col, reward.targetId);
            img.alt = `${reward.title} preview`;
            previewEl.appendChild(img);
          }
        }
      }
      this.elRewardModal.classList.remove("hidden");
    }
    closeRewardModal() {
      this.pendingRewardModal = null;
      this.elRewardModal.classList.add("hidden");
    }
    syncTitleUI() {
      document.querySelectorAll("#seg-difficulty .seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.val === this.prefs.difficulty);
      });
      document.querySelectorAll("#seg-side .seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.val === this.prefs.sideChoice);
      });
      document.getElementById("title-puzzles-badge").textContent = `${this.prefs.solvedPuzzles.length} / ${PUZZLES.length} Puzzles \xB7 ${this.prefs.completedLessons.length} / ${LESSONS.length} Lessons`;
      const compProfile = getComputerStageProfile(this.prefs.computerStage);
      const compSub = document.getElementById("title-computer-sub");
      if (compSub) {
        compSub.textContent = `Stage ${compProfile.stage} \xB7 ${compProfile.label} (${compProfile.elo})`;
      }
      const todayKey = this.getTodayDateKey();
      const dailyStats = this.refreshDailyStreakFromCalendar();
      const statusEl = document.getElementById("title-daily-status");
      const subEl = document.getElementById("title-daily-sub");
      if (statusEl) {
        statusEl.textContent = dailyStats.solvedToday ? "\u2713 Solved" : "New!";
        statusEl.classList.toggle("solved", dailyStats.solvedToday);
      }
      if (subEl) {
        const dayWord = dailyStats.current === 1 ? "Day" : "Days";
        subEl.textContent = `${formatDisplayDate(todayKey)} \xB7 \u{1F525} ${dailyStats.current} ${dayWord} Streak \xB7 Best ${dailyStats.best}`;
      }
    }
    syncSettingsUI() {
      const isDark = this.prefs.theme === "dark";
      const themeIcon = isDark ? "\u2600" : "\u{1F319}";
      document.getElementById("title-theme-icon").textContent = themeIcon;
      document.getElementById("btn-game-theme").textContent = themeIcon;
      const btnTitleMusic = document.getElementById("btn-title-music");
      const btnGameMusic = document.getElementById("btn-game-music");
      btnTitleMusic.classList.toggle("muted", !this.prefs.musicEnabled);
      btnGameMusic.classList.toggle("muted", !this.prefs.musicEnabled);
      document.querySelectorAll("#modal-theme-seg .seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.theme === this.prefs.theme);
      });
      document.querySelectorAll(".swatch-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.board === this.prefs.boardTheme);
      });
      document.getElementById("chk-voice").checked = this.prefs.voiceEnabled;
      document.getElementById("rng-voice-vol").value = String(
        Math.round(this.prefs.voiceVolume * 100)
      );
      document.getElementById("chk-music").checked = this.prefs.musicEnabled;
      document.getElementById("chk-sfx").checked = this.prefs.sfxEnabled;
      document.getElementById("chk-autoflip").checked = this.prefs.autoFlip;
      document.getElementById("chk-autoflip-side").checked = this.prefs.autoFlip;
    }
    showTitle() {
      this.screen = "title";
      this.stopAutoBot();
      audio.stopCoachSpeech();
      audio.stopCelebrationFanfare();
      this.aiPendingTimer = null;
      this.puzzleReplyTimer = null;
      this.dailyReplyTimer = null;
      this.lessonReplyTimer = null;
      this.pendingLessonReply = null;
      this.pendingPromotion = null;
      this.board.clearEffects();
      this.board.clearGuideSquares();
      this.elPromoOverlay.classList.add("hidden");
      this.elGameoverOverlay.classList.add("hidden");
      this.elLessonsModal.classList.add("hidden");
      this.elDailyRewardsModal.classList.add("hidden");
      this.elRewardModal.classList.add("hidden");
      this.elGameScreen.classList.remove("active");
      this.elTitleScreen.classList.add("active");
      this.syncTitleUI();
      this.syncWindowState();
    }
    startMode(mode, opts) {
      this.mode = mode;
      this.screen = "playing";
      const keepAutoBot = Boolean(opts?.preserveAutoBot && this.autoBotEnabled && (mode === "computer" || mode === "passplay"));
      if (keepAutoBot) {
        this.autoBotNextMatchTimer = null;
        this.autoBotNextAdvanceStage = false;
        this.autoBotTimer = Math.min(0.18, this.getAutoBotInterval());
      } else {
        this.stopAutoBot();
        audio.stopCelebrationFanfare();
      }
      audio.stopCoachSpeech();
      this.aiPendingTimer = null;
      this.puzzleReplyTimer = null;
      this.dailyReplyTimer = null;
      this.lessonReplyTimer = null;
      this.pendingLessonReply = null;
      this.pendingPromotion = null;
      this.matchMoveLog = [];
      this.lastMatchStats = null;
      this.board.clearEffects();
      this.board.clearGuideSquares();
      this.elPromoOverlay.classList.add("hidden");
      this.elGameoverOverlay.classList.add("hidden");
      this.elLessonsModal.classList.add("hidden");
      this.elDailyRewardsModal.classList.add("hidden");
      this.elRewardModal.classList.add("hidden");
      this.elTitleScreen.classList.remove("active");
      this.elGameScreen.classList.add("active");
      const isPuzzle = mode === "puzzle";
      const isDaily = mode === "daily";
      const isLesson = mode === "lesson";
      const isStandard = !isPuzzle && !isDaily && !isLesson;
      document.getElementById("puzzle-banner").classList.toggle("hidden", !isPuzzle);
      document.getElementById("daily-banner").classList.toggle("hidden", !isDaily);
      document.getElementById("lesson-banner").classList.toggle("hidden", !isLesson);
      document.getElementById("move-strip-wrap").classList.toggle("hidden", !isStandard);
      document.getElementById("quick-actions-standard").classList.toggle("hidden", !isStandard);
      document.getElementById("quick-actions-puzzle").classList.toggle("hidden", !isPuzzle);
      document.getElementById("quick-actions-daily").classList.toggle("hidden", !isDaily);
      document.getElementById("quick-actions-lesson").classList.toggle("hidden", !isLesson);
      document.getElementById("mobile-autobot-bar").classList.toggle("hidden", !isStandard);
      document.getElementById("side-standard-box").classList.toggle("hidden", !isStandard);
      document.getElementById("side-puzzle-box").classList.toggle("hidden", !isPuzzle);
      document.getElementById("side-daily-box").classList.toggle("hidden", !isDaily);
      document.getElementById("side-lesson-box").classList.toggle("hidden", !isLesson);
      document.getElementById("passplay-flip-row").classList.toggle("hidden", mode !== "passplay");
      if (mode === "computer") {
        const compProfile = getComputerStageProfile(this.prefs.computerStage);
        document.getElementById("game-mode-sub").textContent = `Stage ${compProfile.stage} \xB7 ${compProfile.label} (${compProfile.elo})`;
        this.humanSide = this.prefs.sideChoice === "random" ? Math.random() < 0.5 ? "w" : "b" : this.prefs.sideChoice;
        this.engine.loadFen("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
        this.board.flipped = this.humanSide === "b";
        this.board.clearSelection();
        this.board.clearHint();
        this.board.lastMove = null;
        this.updateAllGameUI();
        if (!keepAutoBot && this.engine.turn !== this.humanSide) {
          this.aiPendingTimer = 0.45;
        }
      } else if (mode === "passplay") {
        document.getElementById("game-mode-sub").textContent = "Pass & Play (2 Players)";
        this.humanSide = "w";
        this.engine.loadFen("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
        this.board.flipped = false;
        this.board.clearSelection();
        this.board.clearHint();
        this.board.lastMove = null;
        this.updateAllGameUI();
      } else if (mode === "puzzle") {
        document.getElementById("game-mode-sub").textContent = "Chess Puzzles \xB7 Progressive Stages";
        this.loadPuzzle(this.prefs.currentPuzzleIndex);
      } else if (mode === "daily") {
        document.getElementById("game-mode-sub").textContent = `Daily Puzzle \xB7 ${formatDisplayDate(this.getTodayDateKey())}`;
        this.loadDailyPuzzle();
      } else {
        document.getElementById("game-mode-sub").textContent = "Guided Lessons \xB7 Coach Quill";
        this.loadLesson(this.prefs.currentLessonIndex);
      }
      this.syncAutoBotUI();
      this.layoutBoard();
      this.syncWindowState();
    }
    canHumanSelect(sq) {
      if (this.screen !== "playing" || this.pendingPromotion || this.autoBotEnabled) return false;
      const p = this.engine.board[sq];
      if (!p || p.color !== this.engine.turn) return false;
      if (this.mode === "computer") {
        return this.engine.turn === this.humanSide && this.aiPendingTimer === null;
      }
      if (this.mode === "puzzle") {
        return !this.puzzleSolved && this.puzzleReplyTimer === null;
      }
      if (this.mode === "daily") {
        return !this.dailySolvedSession && this.dailyReplyTimer === null;
      }
      if (this.mode === "lesson") {
        return !this.lessonStepDone && this.lessonReplyTimer === null;
      }
      return true;
    }
    handleBoardMoveAttempt(from, to, viaDrag) {
      const legal = this.engine.getLegalMovesFrom(from).filter((m) => m.to === to);
      if (legal.length === 0) return;
      if (legal.length > 1 && legal[0].promotion) {
        this.showPromotionOverlay(from, to, legal, viaDrag);
        return;
      }
      this.commitHumanMove(legal[0], viaDrag);
    }
    showPromotionOverlay(from, to, moves, viaDrag) {
      this.pendingPromotion = { from, to, moves, viaDrag };
      this.elPromoChoices.innerHTML = "";
      const color = moves[0].color;
      const order = ["q", "r", "b", "n"];
      for (const pt of order) {
        const m = moves.find((mv) => mv.promotion === pt);
        if (!m) continue;
        const btn = document.createElement("button");
        btn.className = "promo-piece-btn";
        btn.title = pt === "q" ? "Queen" : pt === "r" ? "Rook" : pt === "b" ? "Bishop" : "Knight";
        const img = document.createElement("img");
        img.src = getPieceDataUrl(pt, color, this.prefs.pieceSet);
        img.alt = btn.title;
        btn.appendChild(img);
        btn.addEventListener("click", () => {
          this.elPromoOverlay.classList.add("hidden");
          this.pendingPromotion = null;
          this.commitHumanMove(m, viaDrag);
        });
        this.elPromoChoices.appendChild(btn);
      }
      this.elPromoOverlay.classList.remove("hidden");
    }
    recordMatchMoveQuality(move, fastMode = false) {
      if (this.mode !== "computer" && this.mode !== "passplay") return;
      const quality = evaluateMoveQuality(this.engine, move, fastMode);
      this.matchMoveLog.push({
        color: move.color,
        accuracy: quality.accuracy,
        isBlunder: quality.isBlunder
      });
    }
    computeMatchStats() {
      const mat = this.engine.getMaterialInfo();
      const sumPts = (pieces) => pieces.reduce((acc, pt) => acc + (PIECE_VALUES[pt] ?? 0), 0);
      const buildSide = (color) => {
        const entries = this.matchMoveLog.filter((e) => e.color === color);
        const moves = entries.length;
        const accuracy = moves > 0 ? Math.round(entries.reduce((acc, e) => acc + e.accuracy, 0) / moves) : 100;
        const blunders = entries.filter((e) => e.isBlunder).length;
        const capturedPieces = color === "w" ? mat.capturedByWhite : mat.capturedByBlack;
        return {
          accuracy,
          blunders,
          moves,
          capturedPieces,
          capturedPoints: sumPts(capturedPieces)
        };
      };
      return {
        white: buildSide("w"),
        black: buildSide("b"),
        totalPlies: this.engine.history.length
      };
    }
    renderPostMatchStats(stats) {
      const el = document.getElementById("postmatch-stats");
      if (!el) return;
      const wLabel = this.mode === "computer" ? this.humanSide === "w" ? "\u2654 You" : "\u2654 Computer" : "\u2654 Player 1";
      const bLabel = this.mode === "computer" ? this.humanSide === "b" ? "\u265A You" : "\u265A Computer" : "\u265A Player 2";
      const accClass = (acc) => acc >= 80 ? "" : acc >= 55 ? " mid" : " low";
      const capGlyphs = (pieces) => pieces.length > 0 ? pieces.slice(0, 10).map((t) => UNICODE_CAPTURED[t]).join("") : "\u2014";
      el.innerHTML = `
      <div class="pm-col-headers">
        <span>${wLabel}</span>
        <span>Match Stats</span>
        <span>${bLabel}</span>
      </div>
      <div class="pm-row">
        <div class="pm-acc-cell">
          <span class="pm-val left">${stats.white.accuracy}%</span>
          <div class="pm-acc-bar"><div class="pm-acc-fill${accClass(stats.white.accuracy)}" style="width:${stats.white.accuracy}%"></div></div>
        </div>
        <span class="pm-metric-label">Accuracy</span>
        <div class="pm-acc-cell right">
          <span class="pm-val right">${stats.black.accuracy}%</span>
          <div class="pm-acc-bar"><div class="pm-acc-fill${accClass(stats.black.accuracy)}" style="width:${stats.black.accuracy}%"></div></div>
        </div>
      </div>
      <div class="pm-row">
        <div class="pm-val left">
          +${stats.white.capturedPoints} pts
          <span class="pm-captured-glyphs">${capGlyphs(stats.white.capturedPieces)}</span>
        </div>
        <span class="pm-metric-label">Captured</span>
        <div class="pm-val right">
          +${stats.black.capturedPoints} pts
          <span class="pm-captured-glyphs">${capGlyphs(stats.black.capturedPieces)}</span>
        </div>
      </div>
      <div class="pm-row">
        <div class="pm-val left">
          <span class="pm-blunder-chip ${stats.white.blunders === 0 ? "clean" : "warn"}">${stats.white.blunders}</span>
        </div>
        <span class="pm-metric-label">Blunders</span>
        <div class="pm-val right">
          <span class="pm-blunder-chip ${stats.black.blunders === 0 ? "clean" : "warn"}">${stats.black.blunders}</span>
        </div>
      </div>
    `;
      el.classList.remove("hidden");
    }
    commitHumanMove(move, viaDrag) {
      if (this.mode === "puzzle") {
        this.handlePuzzleMove(move, viaDrag);
        return;
      }
      if (this.mode === "daily") {
        this.handleDailyMove(move, viaDrag);
        return;
      }
      if (this.mode === "lesson") {
        this.handleLessonMove(move, viaDrag);
        return;
      }
      this.recordMatchMoveQuality(move, false);
      const played = this.engine.makeMove(move);
      this.board.clearHint();
      this.board.lastMove = { from: played.from, to: played.to };
      this.board.triggerMoveAnim(played, { skipSlide: viaDrag, speedScale: 1 });
      this.playMoveSound(played);
      if (this.mode === "passplay" && this.prefs.autoFlip) {
        this.board.flipped = this.engine.turn === "b";
      }
      this.updateAllGameUI();
      const ended = this.checkGameOver();
      if (!ended && this.mode === "computer" && this.engine.turn !== this.humanSide) {
        this.aiPendingTimer = 0.36;
      }
      this.syncWindowState();
    }
    executeAiMove() {
      if (this.screen !== "playing" || this.mode !== "computer" || this.autoBotEnabled) return;
      if (this.engine.turn === this.humanSide) return;
      const best = findBestMove(this.engine, this.prefs.difficulty, {
        stage: this.prefs.computerStage
      });
      if (!best) {
        this.checkGameOver();
        return;
      }
      this.recordMatchMoveQuality(best, false);
      const played = this.engine.makeMove(best);
      this.board.clearHint();
      this.board.lastMove = { from: played.from, to: played.to };
      this.board.triggerMoveAnim(played, { speedScale: 1 });
      this.playMoveSound(played);
      this.updateAllGameUI();
      this.checkGameOver();
      this.syncWindowState();
    }
    // ==================== AUTO-BOT ====================
    getAutoBotInterval() {
      if (this.autoBotSpeed === 10) return 0.075;
      if (this.autoBotSpeed === 5) return 0.17;
      return 0.65;
    }
    getAutoBotAnimDuration() {
      if (this.autoBotSpeed === 10) return 0.048;
      if (this.autoBotSpeed === 5) return 0.095;
      return 0.17;
    }
    getAutoBotNextMatchDelay() {
      if (this.autoBotSpeed === 10) return 0.55;
      if (this.autoBotSpeed === 5) return 0.95;
      return 1.8;
    }
    continueAutoBotNextMatch() {
      if (!this.autoBotEnabled || this.mode !== "computer" && this.mode !== "passplay") return;
      if (this.mode === "computer" && this.autoBotNextAdvanceStage) {
        this.prefs.computerStage = Math.min(10, this.prefs.computerStage + 1);
        savePrefs(this.prefs);
      }
      this.autoBotNextAdvanceStage = false;
      this.startMode(this.mode, { preserveAutoBot: true });
    }
    setAutoBot(enabled, speed) {
      if (speed !== void 0) {
        this.autoBotSpeed = speed;
      }
      if (this.mode === "puzzle" || this.mode === "daily" || this.mode === "lesson" || this.screen !== "playing" && !(this.screen === "gameover" && !enabled)) {
        this.stopAutoBot();
        this.syncWindowState();
        return;
      }
      this.autoBotEnabled = enabled;
      if (enabled) {
        this.pendingPromotion = null;
        this.elPromoOverlay.classList.add("hidden");
        this.board.clearSelection();
        this.board.clearHint();
        this.aiPendingTimer = null;
        this.autoBotNextMatchTimer = null;
        const interval = this.getAutoBotInterval();
        if (this.autoBotTimer === null) {
          this.autoBotTimer = Math.min(0.05, interval);
        } else {
          this.autoBotTimer = Math.min(this.autoBotTimer, interval);
        }
      } else {
        this.autoBotTimer = null;
        this.autoBotNextMatchTimer = null;
        this.autoBotNextAdvanceStage = false;
        if (this.screen === "playing" && this.mode === "computer" && this.engine.turn !== this.humanSide) {
          this.aiPendingTimer = 0.36;
        }
      }
      this.syncAutoBotUI();
      this.updatePlayerBars();
      this.syncWindowState();
    }
    stopAutoBot() {
      this.autoBotEnabled = false;
      this.autoBotTimer = null;
      this.autoBotNextMatchTimer = null;
      this.autoBotNextAdvanceStage = false;
      this.syncAutoBotUI();
    }
    syncAutoBotUI() {
      const running = this.autoBotEnabled;
      const labelText = running ? "Stop Bot" : "Auto-Bot";
      for (const id of ["btn-side-autobot", "btn-mobile-autobot"]) {
        const btn = document.getElementById(id);
        if (!btn) continue;
        btn.classList.toggle("active", running);
        btn.setAttribute("aria-pressed", String(running));
        const label = btn.querySelector(".autobot-label");
        if (label) label.textContent = labelText;
      }
      document.getElementById("side-autobot-box")?.classList.toggle("running", running);
      document.getElementById("mobile-autobot-bar")?.classList.toggle("running", running);
      document.querySelectorAll(".autobot-speeds .speed-btn").forEach((btn) => {
        const sp = Number(btn.dataset.speed);
        btn.classList.toggle("active", sp === this.autoBotSpeed);
      });
    }
    executeAutoBotMove() {
      if (!this.autoBotEnabled || this.screen !== "playing" || this.mode === "puzzle" || this.mode === "daily" || this.mode === "lesson") {
        return;
      }
      const baseDiff = this.mode === "computer" ? this.prefs.difficulty : "intermediate";
      const stageOpt = this.mode === "computer" ? this.prefs.computerStage : 2;
      const searchOpts = this.autoBotSpeed === 10 ? { maxDepth: 2, maxQuiescence: 1, stage: stageOpt } : this.autoBotSpeed === 5 ? { maxDepth: 2, maxQuiescence: 2, stage: stageOpt } : { stage: stageOpt };
      const best = findBestMove(this.engine, baseDiff, searchOpts);
      if (!best) {
        this.checkGameOver();
        this.syncWindowState();
        return;
      }
      this.recordMatchMoveQuality(best, this.autoBotSpeed >= 5);
      const played = this.engine.makeMove(best);
      this.board.clearHint();
      this.board.lastMove = { from: played.from, to: played.to };
      this.board.triggerMoveAnim(played, {
        duration: this.getAutoBotAnimDuration(),
        speedScale: this.autoBotSpeed
      });
      this.playMoveSound(played);
      this.updateAllGameUI();
      const ended = this.checkGameOver();
      if (!ended && this.autoBotEnabled) {
        this.autoBotTimer = this.getAutoBotInterval();
      }
      this.syncWindowState();
    }
    playMoveSound(move) {
      const res = this.engine.getGameResult();
      const speedScale = this.autoBotEnabled ? this.autoBotSpeed : 1;
      audio.playPiecePlace({
        speedScale,
        isCapture: Boolean(move.captured || move.isEnPassant)
      });
      if (move.captured === "q" || move.captured === "r") {
        audio.playMajorCaptureImpact(move.captured, speedScale);
      }
      if (res.status === "checkmate") {
        const isHighRankComputerWin = this.mode === "computer" && res.winner === this.humanSide && this.prefs.computerStage >= 3;
        if (isHighRankComputerWin) {
          audio.playCelebrationFanfare();
        } else {
          audio.playSfx("victory");
        }
        return;
      }
      const sfxOpts = this.autoBotEnabled ? this.autoBotSpeed === 10 ? { throttleMs: 180, volumeScale: 0.45 } : this.autoBotSpeed === 5 ? { throttleMs: 140, volumeScale: 0.65 } : void 0 : void 0;
      if (this.engine.isInCheck(this.engine.turn)) {
        audio.playSfx("check", sfxOpts);
        return;
      }
      if (move.isCastleKingside || move.isCastleQueenside) {
        audio.playSfx("castle", sfxOpts);
        return;
      }
      if (move.captured || move.isEnPassant) {
        audio.playSfx("capture", sfxOpts);
        return;
      }
      audio.playSfx("move", sfxOpts);
    }
    checkGameOver() {
      const res = this.engine.getGameResult();
      if (res.status === "playing") return false;
      const keepContinuousAutoBot = this.autoBotEnabled && (this.mode === "computer" || this.mode === "passplay");
      if (keepContinuousAutoBot) {
        this.autoBotTimer = null;
      } else {
        this.stopAutoBot();
      }
      this.aiPendingTimer = null;
      this.screen = "gameover";
      const titleEl = document.getElementById("gameover-title");
      const descEl = document.getElementById("gameover-desc");
      const iconEl = document.getElementById("gameover-icon");
      const nextStageBtn = document.getElementById("btn-next-stage");
      const playAgainBtn = document.getElementById("btn-play-again");
      let showNextStage = false;
      if (res.status === "checkmate") {
        const winnerName = res.winner === "w" ? "White" : "Black";
        iconEl.textContent = res.winner === "w" ? "\u2654" : "\u265A";
        titleEl.textContent = "Checkmate!";
        if (this.mode === "computer") {
          const curProfile = getComputerStageProfile(this.prefs.computerStage);
          if (res.winner === this.humanSide) {
            const nextProfile = getComputerStageProfile(Math.min(10, this.prefs.computerStage + 1));
            if (this.prefs.computerStage < 10) {
              showNextStage = true;
              descEl.textContent = `Brilliant play! Stage ${curProfile.stage} cleared \u2014 Stage ${nextProfile.stage} (${nextProfile.label}, ${nextProfile.elo}) awaits!`;
            } else {
              descEl.textContent = `Grandmaster victory! You conquered Stage ${curProfile.stage} as ${winnerName}.`;
            }
          } else {
            descEl.textContent = `Stage ${curProfile.stage} Computer wins as ${winnerName}. Fancy a rematch?`;
          }
        } else {
          descEl.textContent = `${winnerName} wins by checkmate!`;
        }
      } else if (res.status === "stalemate") {
        iconEl.textContent = "\xBD";
        titleEl.textContent = "Stalemate";
        descEl.textContent = "The match ends in a draw \u2014 no legal moves remain.";
      } else {
        iconEl.textContent = "\xBD";
        titleEl.textContent = "Draw";
        const reasonMap = {
          insufficient: "Draw by insufficient mating material.",
          "fifty-move": "Draw by the 50-move rule.",
          repetition: "Draw by threefold repetition."
        };
        descEl.textContent = reasonMap[res.reason];
      }
      if (keepContinuousAutoBot) {
        const shouldAdvance = this.mode === "computer" && res.status === "checkmate" && res.winner === this.humanSide && this.prefs.computerStage < 10;
        this.autoBotNextAdvanceStage = shouldAdvance;
        this.autoBotNextMatchTimer = this.getAutoBotNextMatchDelay();
        descEl.textContent += shouldAdvance ? ` Auto-Bot advancing to Stage ${this.prefs.computerStage + 1}\u2026` : " Auto-Bot starting next match\u2026";
      }
      if (this.mode === "computer" || this.mode === "passplay") {
        this.lastMatchStats = this.computeMatchStats();
        this.renderPostMatchStats(this.lastMatchStats);
      } else {
        this.lastMatchStats = null;
        document.getElementById("postmatch-stats")?.classList.add("hidden");
      }
      nextStageBtn.classList.toggle("hidden", !showNextStage);
      playAgainBtn.classList.toggle("primary", !showNextStage);
      this.elGameoverOverlay.classList.remove("hidden");
      this.updatePlayerBars();
      this.syncWindowState();
      return true;
    }
    handleUndo() {
      if (this.mode === "puzzle" || this.mode === "daily" || this.mode === "lesson" || this.engine.history.length === 0) {
        return;
      }
      this.stopAutoBot();
      this.aiPendingTimer = null;
      if (this.screen === "gameover") {
        this.screen = "playing";
        this.lastMatchStats = null;
        this.elGameoverOverlay.classList.add("hidden");
      }
      if (this.mode === "computer") {
        if (this.engine.undoMove()) this.matchMoveLog.pop();
        if (this.engine.turn !== this.humanSide && this.engine.history.length > 0) {
          if (this.engine.undoMove()) this.matchMoveLog.pop();
        }
      } else {
        if (this.engine.undoMove()) this.matchMoveLog.pop();
        if (this.prefs.autoFlip) {
          this.board.flipped = this.engine.turn === "b";
        }
      }
      this.board.clearSelection();
      this.board.clearHint();
      this.board.clearEffects();
      const last = this.engine.getLastMove();
      this.board.lastMove = last ? { from: last.from, to: last.to } : null;
      this.updateAllGameUI();
      this.syncWindowState();
    }
    triggerHint() {
      if (this.screen !== "playing" || this.autoBotEnabled) return;
      if (this.mode === "lesson") {
        this.triggerLessonTip();
        return;
      }
      if (this.mode === "puzzle") {
        if (this.puzzleSolved) return;
        const expectedUci = this.currentPuzzle.solution[this.puzzleStep];
        if (!expectedUci) return;
        const from = algToSq(expectedUci.slice(0, 2));
        const to = algToSq(expectedUci.slice(2, 4));
        this.board.setHint(from, to);
        document.getElementById("side-puzzle-hint").textContent = this.currentPuzzle.hintText;
        return;
      }
      if (this.mode === "daily") {
        if (this.dailySolvedSession) return;
        const expectedUci = this.currentDailyPuzzle.solution[this.dailyStep];
        if (!expectedUci) return;
        const from = algToSq(expectedUci.slice(0, 2));
        const to = algToSq(expectedUci.slice(2, 4));
        this.board.setHint(from, to);
        const hintEl = document.getElementById("side-daily-hint");
        if (hintEl) hintEl.textContent = this.currentDailyPuzzle.hintText;
        return;
      }
      if (this.mode === "computer" && this.engine.turn !== this.humanSide) return;
      const hint = findHintMove(this.engine);
      if (hint) {
        this.board.setHint(hint.from, hint.to);
      }
    }
    // ==================== DAILY PUZZLE MODE ====================
    loadDailyPuzzle() {
      const todayKey = this.getTodayDateKey();
      const dailyStats = this.refreshDailyStreakFromCalendar();
      this.currentDailyPuzzle = getDailyPuzzle(todayKey);
      this.dailyStep = 0;
      this.dailySolvedSession = false;
      this.dailyMistakeMade = false;
      this.dailyReplyTimer = null;
      this.engine.loadFen(this.currentDailyPuzzle.fen);
      this.humanSide = this.engine.turn;
      this.board.flipped = this.humanSide === "b";
      this.board.clearSelection();
      this.board.clearHint();
      this.board.clearEffects();
      this.board.clearGuideSquares();
      if (this.currentDailyPuzzle.lastMove) {
        const lm = this.currentDailyPuzzle.lastMove;
        this.board.lastMove = {
          from: algToSq(lm.slice(0, 2)),
          to: algToSq(lm.slice(2, 4))
        };
      } else {
        this.board.lastMove = null;
      }
      const displayDate = formatDisplayDate(todayKey);
      const tierLabel = TIER_LABEL[this.currentDailyPuzzle.difficulty];
      const tierClass = TIER_CLASS[this.currentDailyPuzzle.difficulty];
      const ratingText = `${tierLabel} \xB7 ${this.currentDailyPuzzle.rating}`;
      document.getElementById("game-mode-sub").textContent = `Daily Puzzle \xB7 ${displayDate}`;
      document.getElementById("daily-date-pill").textContent = `\u{1F4C5} ${displayDate}`;
      const diffBadge = document.getElementById("daily-diff-badge");
      diffBadge.textContent = ratingText;
      diffBadge.className = `diff-badge ${tierClass} compact`;
      const solvedBadge = document.getElementById("daily-solved-badge");
      solvedBadge.textContent = dailyStats.solvedToday ? "\u2713 Solved" : "Unsolved";
      solvedBadge.classList.toggle("solved", dailyStats.solvedToday);
      document.getElementById("side-daily-title").textContent = this.currentDailyPuzzle.title;
      document.getElementById("side-daily-cat").textContent = this.currentDailyPuzzle.category;
      document.getElementById("side-daily-date").textContent = `\u{1F4C5} ${displayDate}`;
      const sideRating = document.getElementById("side-daily-rating");
      sideRating.textContent = ratingText;
      sideRating.className = `diff-badge ${tierClass} compact`;
      const hintBox = document.getElementById("side-daily-hint");
      hintBox.textContent = dailyStats.solvedToday ? `Today\u2019s Daily Puzzle is already solved! Replay it anytime for practice (${this.humanSide === "w" ? "White" : "Black"} to move).` : `${this.humanSide === "w" ? "White" : "Black"} to move. Solve today\u2019s tactical challenge to grow your Daily Streak!`;
      const pill = document.getElementById("daily-feedback-pill");
      pill.textContent = dailyStats.solvedToday ? "Replay Mode" : "Your move!";
      pill.className = dailyStats.solvedToday ? "feedback-pill solved" : "feedback-pill ready";
      this.renderDailyRewardsUI();
      this.updatePlayerBars();
      this.syncTitleUI();
      this.syncWindowState();
    }
    renderDailyRewardsUI() {
      const stats = this.refreshDailyStreakFromCalendar();
      const curLabel = `\u{1F525} ${stats.current} ${stats.current === 1 ? "Day" : "Days"} Streak`;
      const bestLabel = `Best: ${stats.best} ${stats.best === 1 ? "Day" : "Days"}`;
      const bannerStreak = document.getElementById("daily-streak-banner");
      const bannerBest = document.getElementById("daily-best-banner");
      const sideStreak = document.getElementById("side-daily-streak");
      const sideBest = document.getElementById("side-daily-best");
      const modalStreak = document.getElementById("modal-daily-streak");
      const modalBest = document.getElementById("modal-daily-best");
      if (bannerStreak) bannerStreak.textContent = curLabel;
      if (bannerBest) bannerBest.textContent = bestLabel;
      if (sideStreak) sideStreak.textContent = `\u{1F525} ${stats.current} ${stats.current === 1 ? "Day" : "Days"}`;
      if (sideBest) sideBest.textContent = `\u{1F3C6} ${stats.best} ${stats.best === 1 ? "Day" : "Days"}`;
      if (modalStreak) modalStreak.textContent = `\u{1F525} ${stats.current} ${stats.current === 1 ? "Day" : "Days"}`;
      if (modalBest) modalBest.textContent = `\u{1F3C6} ${stats.best} ${stats.best === 1 ? "Day" : "Days"}`;
      const nextLocked = DAILY_REWARDS.find(
        (r) => !isDailyRewardUnlocked(r, stats.best, this.prefs.dailyClaimedMilestones)
      );
      const nextLabelEl = document.getElementById("daily-reward-next-label");
      const nextCountEl = document.getElementById("daily-reward-next-count");
      const fillEl = document.getElementById("daily-reward-fill");
      const miniEl = document.getElementById("daily-next-reward-mini");
      if (nextLocked) {
        const progress = Math.min(nextLocked.days, Math.max(stats.current, stats.best));
        const pct = Math.min(100, Math.round(progress / nextLocked.days * 100));
        if (nextLabelEl) nextLabelEl.textContent = `Next: ${nextLocked.title}`;
        if (nextCountEl) nextCountEl.textContent = `${progress} / ${nextLocked.days}d`;
        if (fillEl) fillEl.style.width = `${pct}%`;
        if (miniEl) miniEl.textContent = `Next: ${nextLocked.days}d ${nextLocked.title}`;
      } else {
        if (nextLabelEl) nextLabelEl.textContent = "All Streak Rewards Unlocked!";
        if (nextCountEl) nextCountEl.textContent = `${DAILY_REWARDS.length} / ${DAILY_REWARDS.length}`;
        if (fillEl) fillEl.style.width = "100%";
        if (miniEl) miniEl.textContent = "All Rewards Unlocked \u2605";
      }
      const listEls = [
        document.getElementById("side-daily-rewards-list"),
        document.getElementById("modal-daily-rewards-list")
      ];
      for (const container of listEls) {
        if (!container) continue;
        container.innerHTML = "";
        for (const reward of DAILY_REWARDS) {
          const unlocked = isDailyRewardUnlocked(
            reward,
            stats.best,
            this.prefs.dailyClaimedMilestones
          );
          const equipped = reward.kind === "board" ? this.prefs.boardTheme === reward.targetId : this.prefs.pieceSet === reward.targetId;
          const row = document.createElement("div");
          row.className = `daily-reward-row${unlocked ? " unlocked" : ""}`;
          const info = document.createElement("div");
          info.className = "daily-reward-info";
          const icon = document.createElement("span");
          icon.className = "daily-reward-icon";
          icon.textContent = reward.icon;
          const texts = document.createElement("div");
          texts.className = "daily-reward-texts";
          const name = document.createElement("span");
          name.className = "daily-reward-name";
          name.textContent = `${reward.days}-Day \xB7 ${reward.title}`;
          const sub = document.createElement("span");
          sub.className = "daily-reward-sub";
          sub.textContent = reward.kind === "board" ? "Board Theme" : "Fantasy Piece Set";
          texts.append(name, sub);
          info.append(icon, texts);
          row.appendChild(info);
          if (unlocked) {
            if (equipped) {
              const tag = document.createElement("span");
              tag.className = "daily-reward-tag unlocked";
              tag.textContent = "\u2713 Equipped";
              row.appendChild(tag);
            } else {
              const equipBtn = document.createElement("button");
              equipBtn.type = "button";
              equipBtn.className = "daily-reward-equip-btn";
              equipBtn.textContent = "Equip";
              equipBtn.addEventListener("click", () => {
                audio.playSfx("click");
                if (reward.kind === "board") {
                  this.setBoardTheme(reward.targetId);
                } else {
                  this.setPieceSet(reward.targetId);
                }
                this.renderDailyRewardsUI();
              });
              row.appendChild(equipBtn);
            }
          } else {
            const tag = document.createElement("span");
            tag.className = "daily-reward-tag";
            tag.textContent = `\u{1F512} ${Math.min(stats.best, reward.days)}/${reward.days}d`;
            row.appendChild(tag);
          }
          container.appendChild(row);
        }
      }
    }
    handleDailyMove(move, viaDrag) {
      const expectedUci = this.currentDailyPuzzle.solution[this.dailyStep];
      const playedUci = moveToUci(move);
      const testClone = this.engine.clone();
      testClone.makeMove(move);
      const isDirectMate = this.dailyStep === this.currentDailyPuzzle.solution.length - 1 && testClone.getGameResult().status === "checkmate";
      if (playedUci === expectedUci || isDirectMate) {
        const played = this.engine.makeMove(move);
        this.board.clearHint();
        this.board.lastMove = { from: played.from, to: played.to };
        this.board.triggerMoveAnim(played, { skipSlide: viaDrag, speedScale: 1 });
        this.dailyStep++;
        if (this.dailyStep >= this.currentDailyPuzzle.solution.length) {
          this.dailySolvedSession = true;
          const todayKey = this.getTodayDateKey();
          const result = recordDailySolve(this.prefs, todayKey);
          if (!result.alreadySolved) {
            const earned = this.dailyMistakeMade ? Math.round(this.currentDailyPuzzle.points * 0.7) : this.currentDailyPuzzle.points;
            this.prefs.puzzlePoints += earned;
          }
          savePrefs(this.prefs);
          if (result.newlyUnlockedRewards.length > 0 || !result.alreadySolved) {
            audio.playCelebrationFanfare();
          } else {
            audio.playSfx("victory");
          }
          const pill = document.getElementById("daily-feedback-pill");
          pill.textContent = result.newlyUnlockedRewards.length > 0 ? "Reward Unlocked! \u2605" : `Solved! \u{1F525} ${result.newStreak}d`;
          pill.className = "feedback-pill solved";
          const solvedBadge = document.getElementById("daily-solved-badge");
          solvedBadge.textContent = "\u2713 Solved";
          solvedBadge.classList.add("solved");
          const hintEl = document.getElementById("side-daily-hint");
          hintEl.textContent = result.newlyUnlockedRewards.length > 0 ? `\u2605 Milestone reached! ${result.newlyUnlockedRewards[0].title} is now unlocked in Customise!` : `Splendid! Today\u2019s Daily Puzzle solved \u2014 \u{1F525} ${result.newStreak} ${result.newStreak === 1 ? "Day" : "Days"} Streak!`;
          this.renderBoardSwatches();
          this.renderDailyRewardsUI();
          this.syncTitleUI();
          if (result.newlyUnlockedRewards.length > 0) {
            this.showRewardModal(result.newlyUnlockedRewards[0]);
          }
        } else {
          this.playMoveSound(played);
          const pill = document.getElementById("daily-feedback-pill");
          pill.textContent = "Good move!";
          pill.className = "feedback-pill ready";
          this.dailyReplyTimer = 0.4;
        }
        this.updatePlayerBars();
        this.syncWindowState();
      } else {
        this.dailyMistakeMade = true;
        audio.playSfx("wrong");
        this.board.flashWrong(move.to);
        const pill = document.getElementById("daily-feedback-pill");
        pill.textContent = "Try again!";
        pill.className = "feedback-pill wrong";
      }
    }
    executeDailyOpponentReply() {
      if (this.mode !== "daily" || this.dailySolvedSession) return;
      const replyUci = this.currentDailyPuzzle.solution[this.dailyStep];
      if (!replyUci) return;
      const played = this.engine.makeUciMove(replyUci);
      if (played) {
        this.dailyStep++;
        this.board.lastMove = { from: played.from, to: played.to };
        this.board.triggerMoveAnim(played, { speedScale: 1 });
        this.playMoveSound(played);
        const pill = document.getElementById("daily-feedback-pill");
        pill.textContent = "Your move!";
        pill.className = "feedback-pill ready";
        this.updatePlayerBars();
        this.syncWindowState();
      }
    }
    // ==================== PUZZLE MODE ====================
    loadPuzzle(index) {
      const idx = (index % PUZZLES.length + PUZZLES.length) % PUZZLES.length;
      this.prefs.currentPuzzleIndex = idx;
      savePrefs(this.prefs);
      this.currentPuzzle = PUZZLES[idx];
      this.puzzleStep = 0;
      this.puzzleSolved = false;
      this.puzzleMistakeMade = false;
      this.puzzleElapsed = 0;
      this.puzzleReplyTimer = null;
      this.engine.loadFen(this.currentPuzzle.fen);
      this.humanSide = this.engine.turn;
      this.board.flipped = this.humanSide === "b";
      this.board.clearSelection();
      this.board.clearHint();
      this.board.clearEffects();
      this.board.clearGuideSquares();
      if (this.currentPuzzle.lastMove) {
        const lm = this.currentPuzzle.lastMove;
        this.board.lastMove = {
          from: algToSq(lm.slice(0, 2)),
          to: algToSq(lm.slice(2, 4))
        };
      } else {
        this.board.lastMove = null;
      }
      const tierLabel = TIER_LABEL[this.currentPuzzle.difficulty];
      const tierClass = TIER_CLASS[this.currentPuzzle.difficulty];
      const ratingText = `${tierLabel} \xB7 ${this.currentPuzzle.rating}`;
      document.getElementById("puzzle-points-val").textContent = String(this.prefs.puzzlePoints);
      document.getElementById("puzzle-num-val").textContent = `${idx + 1} / ${PUZZLES.length}`;
      const diffBadge = document.getElementById("puzzle-diff-badge");
      diffBadge.textContent = ratingText;
      diffBadge.className = `diff-badge ${tierClass}`;
      document.getElementById("side-puzzle-title").textContent = this.currentPuzzle.title;
      document.getElementById("side-puzzle-cat").textContent = this.currentPuzzle.category;
      const sideStage = document.getElementById("side-puzzle-stage");
      if (sideStage) sideStage.textContent = `Stage ${idx + 1} / ${PUZZLES.length}`;
      const sideRating = document.getElementById("side-puzzle-rating");
      if (sideRating) {
        sideRating.textContent = ratingText;
        sideRating.className = `diff-badge ${tierClass} compact`;
      }
      document.getElementById("side-puzzle-hint").textContent = `${this.humanSide === "w" ? "White" : "Black"} to move. Find the best tactical continuation!`;
      const pill = document.getElementById("puzzle-feedback-pill");
      pill.textContent = "Your move!";
      pill.className = "feedback-pill ready";
      document.getElementById("btn-puzzle-next").classList.add("hidden");
      this.updatePuzzleTimerUI();
      this.updatePuzzleUnlockUI();
      this.updatePlayerBars();
      this.syncWindowState();
    }
    updatePuzzleUnlockUI() {
      const labelEl = document.getElementById("puzzle-unlock-label");
      const countEl = document.getElementById("puzzle-unlock-count");
      const fillEl = document.getElementById("puzzle-unlock-fill");
      if (!labelEl || !countEl || !fillEl) return;
      const solved = this.prefs.solvedPuzzles.length;
      const nextLocked = PIECE_SETS.find((s) => solved < s.unlockPuzzles);
      if (nextLocked) {
        const pct = Math.min(100, Math.round(solved / nextLocked.unlockPuzzles * 100));
        labelEl.textContent = `Next Skin: ${nextLocked.name}`;
        countEl.textContent = `${solved} / ${nextLocked.unlockPuzzles}`;
        fillEl.style.width = `${pct}%`;
      } else {
        labelEl.textContent = "All Fantasy Piece Sets Unlocked!";
        countEl.textContent = `${PIECE_SETS.length} / ${PIECE_SETS.length}`;
        fillEl.style.width = "100%";
      }
    }
    handlePuzzleMove(move, viaDrag) {
      const expectedUci = this.currentPuzzle.solution[this.puzzleStep];
      const playedUci = moveToUci(move);
      const testClone = this.engine.clone();
      testClone.makeMove(move);
      const isDirectMate = this.puzzleStep === this.currentPuzzle.solution.length - 1 && testClone.getGameResult().status === "checkmate";
      if (playedUci === expectedUci || isDirectMate) {
        const played = this.engine.makeMove(move);
        this.board.clearHint();
        this.board.lastMove = { from: played.from, to: played.to };
        this.board.triggerMoveAnim(played, { skipSlide: viaDrag, speedScale: 1 });
        this.puzzleStep++;
        if (this.puzzleStep >= this.currentPuzzle.solution.length) {
          this.puzzleSolved = true; try { setTimeout(function () { if (window.Android && Android.showInterstitial) Android.showInterstitial("stage_cleared", ""); }, 1800); } catch (e) {}
          if (this.currentPuzzle.difficulty >= 4 || this.currentPuzzle.rating >= 1600) {
            audio.playCelebrationFanfare();
          } else {
            audio.playSfx("victory");
          }
          let newlyUnlockedName = null;
          if (!this.prefs.solvedPuzzles.includes(this.currentPuzzle.id)) {
            const prevCount = this.prefs.solvedPuzzles.length;
            this.prefs.solvedPuzzles.push(this.currentPuzzle.id);
            const newCount = this.prefs.solvedPuzzles.length;
            const unlockedSet = PIECE_SETS.find(
              (s) => s.unlockPuzzles > prevCount && s.unlockPuzzles <= newCount
            );
            if (unlockedSet) {
              newlyUnlockedName = unlockedSet.name;
            }
            const earned = this.puzzleMistakeMade ? Math.round(this.currentPuzzle.points * 0.6) : this.currentPuzzle.points;
            this.prefs.puzzlePoints += earned;
            savePrefs(this.prefs);
          }
          document.getElementById("puzzle-points-val").textContent = String(this.prefs.puzzlePoints);
          const pill = document.getElementById("puzzle-feedback-pill");
          pill.textContent = newlyUnlockedName ? "Skin Unlocked! \u2605" : "Solved! \u2605";
          pill.className = "feedback-pill solved";
          document.getElementById("btn-puzzle-next").classList.remove("hidden");
          document.getElementById("side-puzzle-hint").textContent = newlyUnlockedName ? `\u2605 New Fantasy Piece Set unlocked: ${newlyUnlockedName}! Open the Piece Set Customiser to equip it.` : `Splendid! "${this.currentPuzzle.title}" solved cleanly.`;
          this.updatePuzzleUnlockUI();
        } else {
          this.playMoveSound(played);
          const pill = document.getElementById("puzzle-feedback-pill");
          pill.textContent = "Good move!";
          pill.className = "feedback-pill ready";
          this.puzzleReplyTimer = 0.4;
        }
        this.updatePlayerBars();
        this.syncWindowState();
      } else {
        this.puzzleMistakeMade = true;
        audio.playSfx("wrong");
        this.board.flashWrong(move.to);
        const pill = document.getElementById("puzzle-feedback-pill");
        pill.textContent = "Try again!";
        pill.className = "feedback-pill wrong";
      }
    }
    executePuzzleOpponentReply() {
      if (this.mode !== "puzzle" || this.puzzleSolved) return;
      const replyUci = this.currentPuzzle.solution[this.puzzleStep];
      if (!replyUci) return;
      const played = this.engine.makeUciMove(replyUci);
      if (played) {
        this.puzzleStep++;
        this.board.lastMove = { from: played.from, to: played.to };
        this.board.triggerMoveAnim(played, { speedScale: 1 });
        this.playMoveSound(played);
        const pill = document.getElementById("puzzle-feedback-pill");
        pill.textContent = "Your move!";
        pill.className = "feedback-pill ready";
        this.updatePlayerBars();
        this.syncWindowState();
      }
    }
    advancePuzzle() {
      this.loadPuzzle((this.prefs.currentPuzzleIndex + 1) % PUZZLES.length);
    }
    updatePuzzleTimerUI() {
      const total = Math.floor(this.puzzleElapsed);
      const mins = String(Math.floor(total / 60)).padStart(2, "0");
      const secs = String(total % 60).padStart(2, "0");
      document.getElementById("puzzle-timer-val").textContent = `${mins}:${secs}`;
    }
    // ==================== GUIDED LESSONS MODE (COACH QUILL) ====================
    loadLesson(index) {
      const idx = (index % LESSONS.length + LESSONS.length) % LESSONS.length;
      this.prefs.currentLessonIndex = idx;
      savePrefs(this.prefs);
      this.currentLesson = LESSONS[idx];
      this.lessonStepIndex = 0;
      this.loadLessonStep(0, true);
      this.renderLessonLists();
    }
    loadLessonStep(stepIdx, isLessonIntro = false) {
      const step = this.currentLesson.steps[stepIdx];
      if (!step) return;
      audio.stopCoachSpeech();
      this.lessonStepIndex = stepIdx;
      this.lessonStepDone = false;
      this.lessonReplyTimer = null;
      this.pendingLessonReply = null;
      this.board.clearSelection();
      this.board.clearHint();
      this.board.clearEffects();
      if (step.fen) {
        this.engine.loadFen(step.fen);
        if (step.lastMove) {
          this.board.lastMove = {
            from: algToSq(step.lastMove.slice(0, 2)),
            to: algToSq(step.lastMove.slice(2, 4))
          };
        } else {
          this.board.lastMove = null;
        }
      } else if (stepIdx > 0) {
        let baseIdx = stepIdx - 1;
        while (baseIdx > 0 && !this.currentLesson.steps[baseIdx].fen) {
          baseIdx--;
        }
        const baseStep = this.currentLesson.steps[baseIdx];
        if (baseStep.fen) {
          this.engine.loadFen(baseStep.fen);
          let lastPlayed = null;
          for (let i = baseIdx; i < stepIdx; i++) {
            const prevStep = this.currentLesson.steps[i];
            if (prevStep.acceptedMoves?.[0]) {
              lastPlayed = this.engine.makeUciMove(prevStep.acceptedMoves[0]) ?? lastPlayed;
            }
            if (prevStep.opponentReply) {
              lastPlayed = this.engine.makeUciMove(prevStep.opponentReply) ?? lastPlayed;
            }
          }
          this.board.lastMove = lastPlayed ? { from: lastPlayed.from, to: lastPlayed.to } : null;
        }
      }
      this.humanSide = this.engine.turn;
      this.board.flipped = this.humanSide === "b";
      this.board.setGuideSquares((step.highlightSquares ?? []).map((alg) => algToSq(alg)));
      const lessonNum = this.prefs.currentLessonIndex + 1;
      const totalSteps = this.currentLesson.steps.length;
      const tierLabel = TIER_LABEL[this.currentLesson.difficulty];
      const tierClass = TIER_CLASS[this.currentLesson.difficulty];
      document.getElementById("lesson-banner-step").textContent = `Stage ${lessonNum}/${LESSONS.length} \xB7 ${stepIdx + 1}/${totalSteps}`;
      const mobileDiff = document.getElementById("lesson-banner-diff");
      if (mobileDiff) {
        mobileDiff.textContent = tierLabel;
        mobileDiff.className = `diff-badge ${tierClass} compact`;
      }
      const sideDiff = document.getElementById("side-lesson-diff");
      if (sideDiff) {
        sideDiff.textContent = tierLabel;
        sideDiff.className = `diff-badge ${tierClass} compact`;
      }
      document.getElementById("side-lesson-title").textContent = this.currentLesson.title;
      document.getElementById("side-lesson-cat").textContent = this.currentLesson.category;
      document.getElementById("side-lesson-progress").textContent = `${this.prefs.completedLessons.length} / ${LESSONS.length} Done`;
      this.setCoachSpeech(
        step.coachText,
        "neutral",
        isLessonIntro ? "intro" : "tip",
        step.voiceLine
      );
      this.renderLessonStepDots();
      const pill = document.getElementById("lesson-feedback-pill");
      pill.textContent = "Your move!";
      pill.className = "feedback-pill ready";
      const nextBtn = document.getElementById("btn-lesson-next");
      nextBtn.classList.add("hidden");
      nextBtn.textContent = stepIdx < totalSteps - 1 ? "Next Step \u2192" : "Next Stage \u2192";
      this.updatePlayerBars();
      this.syncWindowState();
    }
    handleLessonMove(move, viaDrag) {
      const step = this.currentLesson.steps[this.lessonStepIndex];
      if (!step || this.lessonStepDone) return;
      const playedUci = moveToUci(move);
      const accepted = step.acceptedMoves ?? [];
      const testClone = this.engine.clone();
      testClone.makeMove(move);
      const isDirectMate = (this.currentLesson.category === "Checkmate" || this.currentLesson.category === "Advanced Tactics") && this.lessonStepIndex === this.currentLesson.steps.length - 1 && testClone.getGameResult().status === "checkmate";
      if (accepted.includes(playedUci) || isDirectMate) {
        const played = this.engine.makeMove(move);
        this.board.clearHint();
        this.board.clearGuideSquares();
        this.board.lastMove = { from: played.from, to: played.to };
        this.board.triggerMoveAnim(played, { skipSlide: viaDrag, speedScale: 1 });
        const hasMoreSteps = this.lessonStepIndex < this.currentLesson.steps.length - 1;
        if (step.opponentReply && hasMoreSteps) {
          this.playMoveSound(played);
          this.lessonStepDone = true;
          this.pendingLessonReply = step.opponentReply;
          this.lessonReplyTimer = 0.45;
          this.setCoachSpeech(step.successText, "success", "success", void 0, false);
          const pill = document.getElementById("lesson-feedback-pill");
          pill.textContent = "Splendid!";
          pill.className = "feedback-pill solved";
        } else {
          this.lessonStepDone = true;
          if (!hasMoreSteps) {
            audio.playSfx("victory");
            if (!this.prefs.completedLessons.includes(this.currentLesson.id)) {
              this.prefs.completedLessons.push(this.currentLesson.id);
              savePrefs(this.prefs);
              this.renderLessonLists();
            }
            document.getElementById("side-lesson-progress").textContent = `${this.prefs.completedLessons.length} / ${LESSONS.length} Done`;
          } else {
            this.playMoveSound(played);
          }
          this.setCoachSpeech(
            step.successText,
            "success",
            "success",
            !hasMoreSteps ? "assets/audio/voice/coach_praise.mp3" : void 0
          );
          this.renderLessonStepDots();
          const pill = document.getElementById("lesson-feedback-pill");
          pill.textContent = hasMoreSteps ? "Well done!" : "Stage Complete! \u2605";
          pill.className = "feedback-pill solved";
          const nextBtn = document.getElementById("btn-lesson-next");
          nextBtn.textContent = hasMoreSteps ? "Next Step \u2192" : "Next Stage \u2192";
          nextBtn.classList.remove("hidden");
        }
        this.updatePlayerBars();
        this.syncWindowState();
      } else {
        audio.playSfx("wrong");
        this.board.flashWrong(move.to);
        this.setCoachSpeech(
          step.wrongText ?? "Have another go! Tap \u201CTip\u201D if you\u2019d like a clue.",
          "wrong",
          "nudge",
          "assets/audio/voice/coach_nudge.mp3"
        );
        const pill = document.getElementById("lesson-feedback-pill");
        pill.textContent = "Try again!";
        pill.className = "feedback-pill wrong";
      }
    }
    executeLessonOpponentReply() {
      if (this.mode !== "lesson" || !this.pendingLessonReply) return;
      const replyUci = this.pendingLessonReply;
      this.pendingLessonReply = null;
      const played = this.engine.makeUciMove(replyUci);
      if (played) {
        this.board.lastMove = { from: played.from, to: played.to };
        this.board.triggerMoveAnim(played, { speedScale: 1 });
        this.playMoveSound(played);
      }
      const nextIdx = this.lessonStepIndex + 1;
      const nextStep = this.currentLesson.steps[nextIdx];
      if (nextStep) {
        this.lessonStepIndex = nextIdx;
        this.lessonStepDone = false;
        this.board.setGuideSquares((nextStep.highlightSquares ?? []).map((alg) => algToSq(alg)));
        const lessonNum = this.prefs.currentLessonIndex + 1;
        const totalSteps = this.currentLesson.steps.length;
        document.getElementById("lesson-banner-step").textContent = `Stage ${lessonNum}/${LESSONS.length} \xB7 ${nextIdx + 1}/${totalSteps}`;
        this.setCoachSpeech(nextStep.coachText, "neutral", "tip", nextStep.voiceLine);
        this.renderLessonStepDots();
        const pill = document.getElementById("lesson-feedback-pill");
        pill.textContent = "Your move!";
        pill.className = "feedback-pill ready";
      }
      this.updatePlayerBars();
      this.syncWindowState();
    }
    advanceLessonStep() {
      audio.stopCoachSpeech();
      if (this.lessonStepIndex < this.currentLesson.steps.length - 1) {
        this.loadLessonStep(this.lessonStepIndex + 1, false);
      } else {
        this.loadLesson((this.prefs.currentLessonIndex + 1) % LESSONS.length);
      }
    }
    triggerLessonTip() {
      if (this.mode !== "lesson" || this.lessonStepDone) return;
      const step = this.currentLesson.steps[this.lessonStepIndex];
      if (!step) return;
      this.setCoachSpeech(`Tip: ${step.tipText}`, "neutral", "tip");
      const firstAccepted = step.acceptedMoves?.[0];
      if (firstAccepted) {
        this.board.setHint(algToSq(firstAccepted.slice(0, 2)), algToSq(firstAccepted.slice(2, 4)));
      }
    }
    toggleCoachVoiceReplay() {
      if (audio.isCoachSpeaking()) {
        audio.stopCoachSpeech();
        return;
      }
      if (!this.prefs.voiceEnabled) {
        this.prefs.voiceEnabled = true;
        audio.setVoiceEnabled(true);
        savePrefs(this.prefs);
        this.syncSettingsUI();
      }
      audio.speakCoachLine(this.lastCoachVoiceUrl, this.lastCoachSpeechText);
      this.pulseCoachAvatar();
    }
    syncCoachVoiceUI(speaking) {
      const sideBtn = document.getElementById("btn-side-lesson-voice");
      const mobBtn = document.getElementById("btn-lesson-voice-mobile");
      if (sideBtn) {
        sideBtn.textContent = speaking ? "\u23F9 Stop Voice" : "\u{1F50A} Replay Voice";
        sideBtn.classList.toggle("speaking", speaking);
      }
      if (mobBtn) {
        mobBtn.textContent = speaking ? "\u23F9" : "\u{1F50A}";
        mobBtn.classList.toggle("speaking", speaking);
      }
      document.getElementById("mobile-coach-avatar")?.classList.toggle("voice-active", speaking);
      document.getElementById("side-coach-avatar")?.classList.toggle("voice-active", speaking);
    }
    pulseCoachAvatar() {
      const avatars = [
        document.getElementById("mobile-coach-avatar"),
        document.getElementById("side-coach-avatar")
      ];
      for (const el of avatars) {
        if (!el) continue;
        el.classList.remove("speaking");
        void el.offsetWidth;
        el.classList.add("speaking");
      }
      if (this.coachSpeakResetTimer !== null) {
        window.clearTimeout(this.coachSpeakResetTimer);
      }
      this.coachSpeakResetTimer = window.setTimeout(() => {
        for (const el of avatars) {
          el?.classList.remove("speaking");
        }
        this.coachSpeakResetTimer = null;
      }, 620);
    }
    setCoachSpeech(text, tone, voiceKind, voiceUrl, speak = true) {
      const mobileSpeech = document.getElementById("lesson-banner-speech");
      const sideSpeech = document.getElementById("side-coach-speech");
      mobileSpeech.textContent = text;
      sideSpeech.textContent = text;
      sideSpeech.classList.remove("success", "wrong");
      if (tone !== "neutral") {
        sideSpeech.classList.add(tone);
      }
      this.lastCoachVoiceUrl = voiceUrl;
      this.lastCoachSpeechText = text;
      if (voiceKind) {
        audio.playCoachVoice(voiceKind);
        this.pulseCoachAvatar();
      }
      if (speak) {
        audio.speakCoachLine(voiceUrl, text);
      }
    }
    renderLessonStepDots() {
      const wrap = document.getElementById("side-lesson-dots");
      wrap.innerHTML = "";
      const total = this.currentLesson.steps.length;
      for (let i = 0; i < total; i++) {
        const dot = document.createElement("span");
        const isDone = i < this.lessonStepIndex || i === this.lessonStepIndex && this.lessonStepDone;
        const isCurrent = i === this.lessonStepIndex && !this.lessonStepDone;
        dot.className = `step-dot${isDone ? " done" : isCurrent ? " current" : ""}`;
        wrap.appendChild(dot);
      }
    }
    renderLessonLists() {
      const containers = [
        document.getElementById("side-lesson-list"),
        document.getElementById("modal-lesson-list")
      ];
      for (const container of containers) {
        container.innerHTML = "";
        LESSONS.forEach((lesson, idx) => {
          const done = this.prefs.completedLessons.includes(lesson.id);
          const active = idx === this.prefs.currentLessonIndex;
          const tierLabel = TIER_LABEL[lesson.difficulty];
          const btn = document.createElement("button");
          btn.className = `lesson-list-item${done ? " completed" : ""}${active ? " active" : ""}`;
          btn.innerHTML = `
          <span class="lesson-item-status">${done ? "\u2713" : idx + 1}</span>
          <span class="lesson-item-info">
            <span class="lesson-item-title">${lesson.title}</span>
            <span class="lesson-item-cat">Stage ${idx + 1} \xB7 ${tierLabel} \xB7 ${lesson.category}</span>
          </span>
        `;
          btn.addEventListener("click", () => {
            audio.playSfx("click");
            this.closeLessonsModal();
            this.loadLesson(idx);
          });
          container.appendChild(btn);
        });
      }
    }
    // ==================== HUD RENDERING ====================
    updateAllGameUI() {
      this.updatePlayerBars();
      this.updateMoveHistoryUI();
    }
    updatePlayerBars() {
      const topColor = this.board.flipped ? "w" : "b";
      const bottomColor = this.board.flipped ? "b" : "w";
      const mat = this.engine.getMaterialInfo();
      const getName = (c) => {
        if (this.mode === "computer") {
          const profile = getComputerStageProfile(this.prefs.computerStage);
          return c === this.humanSide ? `You (${c === "w" ? "White" : "Black"})` : `Computer \xB7 Stage ${profile.stage} (${profile.label})`;
        }
        if (this.mode === "puzzle") {
          return c === this.humanSide ? `You (${c === "w" ? "White" : "Black"})` : `Stage ${this.prefs.currentPuzzleIndex + 1} Opponent`;
        }
        if (this.mode === "daily") {
          return c === this.humanSide ? `You (${c === "w" ? "White" : "Black"})` : `Daily Challenge Opponent`;
        }
        if (this.mode === "lesson") {
          return c === this.humanSide ? `You (${c === "w" ? "White" : "Black"})` : `Coach Quill`;
        }
        return c === "w" ? "Player 1 (White)" : "Player 2 (Black)";
      };
      const topCap = topColor === "w" ? mat.capturedByWhite : mat.capturedByBlack;
      const botCap = bottomColor === "w" ? mat.capturedByWhite : mat.capturedByBlack;
      const topAdv = topColor === "w" ? mat.whiteAdv : mat.blackAdv;
      const botAdv = bottomColor === "w" ? mat.whiteAdv : mat.blackAdv;
      document.getElementById("top-avatar").textContent = this.mode === "lesson" && topColor !== this.humanSide ? "\u{1F989}" : topColor === "w" ? "\u2654" : "\u265A";
      document.getElementById("bottom-avatar").textContent = bottomColor === "w" ? "\u2654" : "\u265A";
      document.getElementById("top-name").textContent = getName(topColor);
      document.getElementById("bottom-name").textContent = getName(bottomColor);
      if (this.mode === "puzzle" || this.mode === "daily" || this.mode === "lesson") {
        document.getElementById("top-captured").textContent = "";
        document.getElementById("bottom-captured").textContent = "";
        document.getElementById("top-material").textContent = "";
        document.getElementById("bottom-material").textContent = "";
      } else {
        document.getElementById("top-captured").textContent = topCap.map((t) => UNICODE_CAPTURED[t]).join("");
        document.getElementById("bottom-captured").textContent = botCap.map((t) => UNICODE_CAPTURED[t]).join("");
        document.getElementById("top-material").textContent = topAdv > 0 ? `+${topAdv}` : "";
        document.getElementById("bottom-material").textContent = botAdv > 0 ? `+${botAdv}` : "";
      }
      document.getElementById("top-turn-dot").classList.toggle("active", this.engine.turn === topColor);
      document.getElementById("bottom-turn-dot").classList.toggle("active", this.engine.turn === bottomColor);
      const statusPill = document.getElementById("top-status-pill");
      if (this.engine.isInCheck(this.engine.turn)) {
        statusPill.textContent = "Check!";
      } else if (this.autoBotEnabled) {
        statusPill.textContent = `Auto-Bot ${this.autoBotSpeed}x`;
      } else if (this.aiPendingTimer !== null) {
        statusPill.textContent = "Thinking\u2026";
      } else if (this.mode === "lesson") {
        statusPill.textContent = this.currentLesson.category;
      } else if (this.mode === "daily") {
        statusPill.textContent = this.currentDailyPuzzle.category;
      } else {
        statusPill.textContent = "";
      }
      const sideTurnLabel = document.getElementById("side-turn-label");
      sideTurnLabel.textContent = this.engine.turn === "w" ? "White to move" : "Black to move";
    }
    updateMoveHistoryUI() {
      const moves = this.engine.history.map((h) => h.move);
      const strip = document.getElementById("move-strip");
      strip.innerHTML = "";
      if (moves.length === 0) {
        const span = document.createElement("span");
        span.className = "move-num";
        span.textContent = "Make your opening move\u2026";
        strip.appendChild(span);
      } else {
        for (let i = 0; i < moves.length; i++) {
          if (i % 2 === 0) {
            const num = document.createElement("span");
            num.className = "move-num";
            num.textContent = `${Math.floor(i / 2) + 1}.`;
            strip.appendChild(num);
          }
          const chip = document.createElement("span");
          chip.className = `move-chip${i === moves.length - 1 ? " latest" : ""}`;
          chip.textContent = moves[i].san ?? moveToUci(moves[i]);
          strip.appendChild(chip);
        }
        strip.scrollLeft = strip.scrollWidth;
      }
      const table = document.getElementById("move-list-table");
      table.innerHTML = "";
      if (moves.length === 0) {
        const hint = document.createElement("div");
        hint.className = "empty-moves-hint";
        hint.textContent = "Moves will appear here in algebraic notation.";
        table.appendChild(hint);
      } else {
        for (let i = 0; i < moves.length; i += 2) {
          const row = document.createElement("div");
          row.className = "move-pair-row";
          const num = document.createElement("span");
          num.className = "move-pair-num";
          num.textContent = `${Math.floor(i / 2) + 1}.`;
          const wCell = document.createElement("span");
          wCell.className = `move-cell${i === moves.length - 1 ? " latest" : ""}`;
          wCell.textContent = moves[i].san ?? moveToUci(moves[i]);
          const bCell = document.createElement("span");
          bCell.className = `move-cell${i + 1 === moves.length - 1 ? " latest" : ""}`;
          bCell.textContent = moves[i + 1] ? moves[i + 1].san ?? moveToUci(moves[i + 1]) : "";
          row.append(num, wCell, bCell);
          table.appendChild(row);
        }
        table.scrollTop = table.scrollHeight;
      }
    }
  };
  var app = new RoyalTacticsApp();
  app.init();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL2FpLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvY2hlc3MudHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9ib2FyZC50cyIsICIuLi9zcmMvcHV6emxlcy50cyIsICIuLi9zcmMvZGFpbHkudHMiLCAiLi4vc3JjL2xlc3NvbnMudHMiLCAiLi4vc3JjL3BpZWNlcy50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgQ2hlc3NFbmdpbmUgfSBmcm9tICcuL2NoZXNzJztcbmltcG9ydCB0eXBlIHsgRGlmZmljdWx0eSwgTW92ZSwgUGllY2VUeXBlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IE1BVF9WQUw6IFJlY29yZDxQaWVjZVR5cGUsIG51bWJlcj4gPSB7XG4gIHA6IDEwMCxcbiAgbjogMzIwLFxuICBiOiAzMzAsXG4gIHI6IDUwMCxcbiAgcTogOTAwLFxuICBrOiAyMDAwMCxcbn07XG5cbi8vIFBpZWNlLXNxdWFyZSB0YWJsZXMgZnJvbSBXaGl0ZSdzIHBlcnNwZWN0aXZlIChpbmRleCAwID0gYTgsIDYzID0gaDEpXG5jb25zdCBQU1RfUEFXTiA9IFtcbiAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsXG4gIDUwLCA1MCwgNTAsIDUwLCA1MCwgNTAsIDUwLCA1MCxcbiAgMTAsIDEwLCAyMCwgMzAsIDMwLCAyMCwgMTAsIDEwLFxuICA1LCAgNSwgMTAsIDI3LCAyNywgMTAsICA1LCAgNSxcbiAgMCwgIDAsICAwLCAyNCwgMjQsICAwLCAgMCwgIDAsXG4gIDUsIC01LC0xMCwgIDAsICAwLC0xMCwgLTUsICA1LFxuICA1LCAxMCwgMTAsLTIyLC0yMiwgMTAsIDEwLCAgNSxcbiAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsXG5dO1xuXG5jb25zdCBQU1RfS05JR0hUID0gW1xuICAtNTAsLTQwLC0zMCwtMzAsLTMwLC0zMCwtNDAsLTUwLFxuICAtNDAsLTIwLCAgMCwgIDAsICAwLCAgMCwtMjAsLTQwLFxuICAtMzAsICAwLCAxMiwgMTYsIDE2LCAxMiwgIDAsLTMwLFxuICAtMzAsICA1LCAxNiwgMjIsIDIyLCAxNiwgIDUsLTMwLFxuICAtMzAsICAwLCAxNiwgMjIsIDIyLCAxNiwgIDAsLTMwLFxuICAtMzAsICA1LCAxMiwgMTYsIDE2LCAxMiwgIDUsLTMwLFxuICAtNDAsLTIwLCAgMCwgIDUsICA1LCAgMCwtMjAsLTQwLFxuICAtNTAsLTQwLC0zMCwtMzAsLTMwLC0zMCwtNDAsLTUwLFxuXTtcblxuY29uc3QgUFNUX0JJU0hPUCA9IFtcbiAgLTIwLC0xMCwtMTAsLTEwLC0xMCwtMTAsLTEwLC0yMCxcbiAgLTEwLCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLC0xMCxcbiAgLTEwLCAgMCwgIDYsIDEyLCAxMiwgIDYsICAwLC0xMCxcbiAgLTEwLCAgNiwgIDYsIDEyLCAxMiwgIDYsICA2LC0xMCxcbiAgLTEwLCAgMCwgMTIsIDEyLCAxMiwgMTIsICAwLC0xMCxcbiAgLTEwLCAxMCwgMTAsIDEwLCAxMCwgMTAsIDEwLC0xMCxcbiAgLTEwLCAgNiwgIDAsICAwLCAgMCwgIDAsICA2LC0xMCxcbiAgLTIwLC0xMCwtMTAsLTEwLC0xMCwtMTAsLTEwLC0yMCxcbl07XG5cbmNvbnN0IFBTVF9ST09LID0gW1xuICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCxcbiAgNiwgMTIsIDEyLCAxMiwgMTIsIDEyLCAxMiwgIDYsXG4gLTUsICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsIC01LFxuIC01LCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAtNSxcbiAtNSwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwgLTUsXG4gLTUsICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsIC01LFxuIC01LCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAtNSxcbiAgMCwgIDAsICAwLCAgNiwgIDYsICAwLCAgMCwgIDAsXG5dO1xuXG5jb25zdCBQU1RfUVVFRU4gPSBbXG4gIC0yMCwtMTAsLTEwLCAtNSwgLTUsLTEwLC0xMCwtMjAsXG4gIC0xMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwtMTAsXG4gIC0xMCwgIDAsICA1LCAgNSwgIDUsICA1LCAgMCwtMTAsXG4gICAtNSwgIDAsICA1LCAgNSwgIDUsICA1LCAgMCwgLTUsXG4gICAgMCwgIDAsICA1LCAgNSwgIDUsICA1LCAgMCwgLTUsXG4gIC0xMCwgIDUsICA1LCAgNSwgIDUsICA1LCAgMCwtMTAsXG4gIC0xMCwgIDAsICA1LCAgMCwgIDAsICAwLCAgMCwtMTAsXG4gIC0yMCwtMTAsLTEwLCAtNSwgLTUsLTEwLC0xMCwtMjAsXG5dO1xuXG5jb25zdCBQU1RfS0lOR19NSUQgPSBbXG4gIC0zMCwtNDAsLTQwLC01MCwtNTAsLTQwLC00MCwtMzAsXG4gIC0zMCwtNDAsLTQwLC01MCwtNTAsLTQwLC00MCwtMzAsXG4gIC0zMCwtNDAsLTQwLC01MCwtNTAsLTQwLC00MCwtMzAsXG4gIC0zMCwtNDAsLTQwLC01MCwtNTAsLTQwLC00MCwtMzAsXG4gIC0yMCwtMzAsLTMwLC00MCwtNDAsLTMwLC0zMCwtMjAsXG4gIC0xMCwtMjAsLTIwLC0yMCwtMjAsLTIwLC0yMCwtMTAsXG4gICAyMCwgMjAsICAwLCAgMCwgIDAsICAwLCAyMCwgMjAsXG4gICAyMCwgMzIsIDEwLCAgMCwgIDAsIDEwLCAzMiwgMjAsXG5dO1xuXG5jb25zdCBQU1RfS0lOR19FTkQgPSBbXG4gIC01MCwtNDAsLTMwLC0yMCwtMjAsLTMwLC00MCwtNTAsXG4gIC0zMCwtMjAsLTEwLCAgMCwgIDAsLTEwLC0yMCwtMzAsXG4gIC0zMCwtMTAsIDIwLCAzMCwgMzAsIDIwLC0xMCwtMzAsXG4gIC0zMCwtMTAsIDMwLCA0MCwgNDAsIDMwLC0xMCwtMzAsXG4gIC0zMCwtMTAsIDMwLCA0MCwgNDAsIDMwLC0xMCwtMzAsXG4gIC0zMCwtMTAsIDIwLCAzMCwgMzAsIDIwLC0xMCwtMzAsXG4gIC0zMCwtMzAsICAwLCAgMCwgIDAsICAwLC0zMCwtMzAsXG4gIC01MCwtMzAsLTMwLC0zMCwtMzAsLTMwLC0zMCwtNTAsXG5dO1xuXG5mdW5jdGlvbiBmbGlwU3Eoc3E6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IHIgPSBzcSA+PiAzO1xuICBjb25zdCBjID0gc3EgJiA3O1xuICByZXR1cm4gKCg3IC0gcikgPDwgMykgfCBjO1xufVxuXG5mdW5jdGlvbiBldmFsdWF0ZUJvYXJkKGVuZ2luZTogQ2hlc3NFbmdpbmUpOiBudW1iZXIge1xuICBsZXQgc2NvcmUgPSAwO1xuICBsZXQgbm9uUGF3bk1hdCA9IDA7XG5cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCA2NDsgaSsrKSB7XG4gICAgY29uc3QgcCA9IGVuZ2luZS5ib2FyZFtpXTtcbiAgICBpZiAoIXApIGNvbnRpbnVlO1xuICAgIGlmIChwLnR5cGUgIT09ICdwJyAmJiBwLnR5cGUgIT09ICdrJykge1xuICAgICAgbm9uUGF3bk1hdCArPSBNQVRfVkFMW3AudHlwZV07XG4gICAgfVxuICB9XG4gIGNvbnN0IGlzRW5kZ2FtZSA9IG5vblBhd25NYXQgPD0gMjYwMDtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICBjb25zdCBwID0gZW5naW5lLmJvYXJkW2ldO1xuICAgIGlmICghcCkgY29udGludWU7XG4gICAgY29uc3QgaWR4ID0gcC5jb2xvciA9PT0gJ3cnID8gaSA6IGZsaXBTcShpKTtcbiAgICBsZXQgdmFsID0gTUFUX1ZBTFtwLnR5cGVdO1xuXG4gICAgc3dpdGNoIChwLnR5cGUpIHtcbiAgICAgIGNhc2UgJ3AnOlxuICAgICAgICB2YWwgKz0gUFNUX1BBV05baWR4XTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICduJzpcbiAgICAgICAgdmFsICs9IFBTVF9LTklHSFRbaWR4XTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdiJzpcbiAgICAgICAgdmFsICs9IFBTVF9CSVNIT1BbaWR4XTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdyJzpcbiAgICAgICAgdmFsICs9IFBTVF9ST09LW2lkeF07XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncSc6XG4gICAgICAgIHZhbCArPSBQU1RfUVVFRU5baWR4XTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdrJzpcbiAgICAgICAgdmFsICs9IGlzRW5kZ2FtZSA/IFBTVF9LSU5HX0VORFtpZHhdIDogUFNUX0tJTkdfTUlEW2lkeF07XG4gICAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIHNjb3JlICs9IHAuY29sb3IgPT09ICd3JyA/IHZhbCA6IC12YWw7XG4gIH1cblxuICByZXR1cm4gZW5naW5lLnR1cm4gPT09ICd3JyA/IHNjb3JlIDogLXNjb3JlO1xufVxuXG5mdW5jdGlvbiBzY29yZU1vdmVGb3JPcmRlcihtOiBNb3ZlKTogbnVtYmVyIHtcbiAgbGV0IHMgPSAwO1xuICBpZiAobS5jYXB0dXJlZCkge1xuICAgIHMgKz0gMTAgKiBNQVRfVkFMW20uY2FwdHVyZWRdIC0gTUFUX1ZBTFttLnBpZWNlXTtcbiAgfVxuICBpZiAobS5wcm9tb3Rpb24pIHtcbiAgICBzICs9IE1BVF9WQUxbbS5wcm9tb3Rpb25dICsgNTAwO1xuICB9XG4gIGlmIChtLmlzQ2FzdGxlS2luZ3NpZGUgfHwgbS5pc0Nhc3RsZVF1ZWVuc2lkZSkge1xuICAgIHMgKz0gNjA7XG4gIH1cbiAgcmV0dXJuIHM7XG59XG5cbmZ1bmN0aW9uIG9yZGVyTW92ZXMobW92ZXM6IE1vdmVbXSk6IE1vdmVbXSB7XG4gIHJldHVybiBtb3Zlcy5zb3J0KChhLCBiKSA9PiBzY29yZU1vdmVGb3JPcmRlcihiKSAtIHNjb3JlTW92ZUZvck9yZGVyKGEpKTtcbn1cblxuZnVuY3Rpb24gcXVpZXNjZW5jZShlbmdpbmU6IENoZXNzRW5naW5lLCBhbHBoYTogbnVtYmVyLCBiZXRhOiBudW1iZXIsIHFEZXB0aDogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3Qgc3RhbmRQYXQgPSBldmFsdWF0ZUJvYXJkKGVuZ2luZSk7XG4gIGlmIChzdGFuZFBhdCA+PSBiZXRhKSByZXR1cm4gYmV0YTtcbiAgaWYgKHN0YW5kUGF0ID4gYWxwaGEpIGFscGhhID0gc3RhbmRQYXQ7XG4gIGlmIChxRGVwdGggPD0gMCkgcmV0dXJuIGFscGhhO1xuXG4gIGNvbnN0IGNhcHR1cmVzID0gb3JkZXJNb3ZlcyhcbiAgICBlbmdpbmUuZ2VuZXJhdGVMZWdhbE1vdmVzKGVuZ2luZS50dXJuKS5maWx0ZXIoKG0pID0+IG0uY2FwdHVyZWQgfHwgbS5wcm9tb3Rpb24pXG4gICk7XG5cbiAgZm9yIChjb25zdCBtIG9mIGNhcHR1cmVzKSB7XG4gICAgZW5naW5lLmFwcGx5TW92ZVJhdyhtKTtcbiAgICBjb25zdCBzY29yZSA9IC1xdWllc2NlbmNlKGVuZ2luZSwgLWJldGEsIC1hbHBoYSwgcURlcHRoIC0gMSk7XG4gICAgZW5naW5lLnVuYXBwbHlNb3ZlUmF3KCk7XG5cbiAgICBpZiAoc2NvcmUgPj0gYmV0YSkgcmV0dXJuIGJldGE7XG4gICAgaWYgKHNjb3JlID4gYWxwaGEpIGFscGhhID0gc2NvcmU7XG4gIH1cbiAgcmV0dXJuIGFscGhhO1xufVxuXG5mdW5jdGlvbiBuZWdhbWF4KFxuICBlbmdpbmU6IENoZXNzRW5naW5lLFxuICBkZXB0aDogbnVtYmVyLFxuICBhbHBoYTogbnVtYmVyLFxuICBiZXRhOiBudW1iZXIsXG4gIHBseTogbnVtYmVyLFxuICBxRGVwdGg6IG51bWJlclxuKTogbnVtYmVyIHtcbiAgY29uc3QgbW92ZXMgPSBlbmdpbmUuZ2VuZXJhdGVMZWdhbE1vdmVzKGVuZ2luZS50dXJuKTtcbiAgaWYgKG1vdmVzLmxlbmd0aCA9PT0gMCkge1xuICAgIGlmIChlbmdpbmUuaXNJbkNoZWNrKGVuZ2luZS50dXJuKSkge1xuICAgICAgcmV0dXJuIC0xMDAwMDAgKyBwbHk7XG4gICAgfVxuICAgIHJldHVybiAwOyAvLyBTdGFsZW1hdGVcbiAgfVxuXG4gIGlmIChlbmdpbmUuaGFsZk1vdmVDbG9jayA+PSAxMDAgfHwgZW5naW5lLmlzSW5zdWZmaWNpZW50TWF0ZXJpYWwoKSkge1xuICAgIHJldHVybiAwO1xuICB9XG5cbiAgaWYgKGRlcHRoIDw9IDApIHtcbiAgICByZXR1cm4gcURlcHRoID4gMCA/IHF1aWVzY2VuY2UoZW5naW5lLCBhbHBoYSwgYmV0YSwgcURlcHRoKSA6IGV2YWx1YXRlQm9hcmQoZW5naW5lKTtcbiAgfVxuXG4gIG9yZGVyTW92ZXMobW92ZXMpO1xuXG4gIGxldCBiZXN0ID0gLUluZmluaXR5O1xuICBmb3IgKGNvbnN0IG0gb2YgbW92ZXMpIHtcbiAgICBlbmdpbmUuYXBwbHlNb3ZlUmF3KG0pO1xuICAgIGNvbnN0IHNjb3JlID0gLW5lZ2FtYXgoZW5naW5lLCBkZXB0aCAtIDEsIC1iZXRhLCAtYWxwaGEsIHBseSArIDEsIHFEZXB0aCk7XG4gICAgZW5naW5lLnVuYXBwbHlNb3ZlUmF3KCk7XG5cbiAgICBpZiAoc2NvcmUgPiBiZXN0KSBiZXN0ID0gc2NvcmU7XG4gICAgaWYgKHNjb3JlID4gYWxwaGEpIGFscGhhID0gc2NvcmU7XG4gICAgaWYgKGFscGhhID49IGJldGEpIGJyZWFrO1xuICB9XG5cbiAgcmV0dXJuIGJlc3Q7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ29tcHV0ZXJTdGFnZVByb2ZpbGUge1xuICBzdGFnZTogbnVtYmVyO1xuICBsYWJlbDogc3RyaW5nO1xuICBlbG86IG51bWJlcjtcbiAgdGllcjogMSB8IDIgfCAzIHwgNDtcbiAgZGVwdGg6IG51bWJlcjtcbiAgcXVpZXNjZW5jZTogbnVtYmVyO1xuICBub2lzZVJhbmdlOiBudW1iZXI7XG4gIGJsdW5kZXJDaGFuY2U6IG51bWJlcjtcbn1cblxuLyoqXG4gKiBQcm9ncmVzc2l2ZSBjb21wdXRlciBvcHBvbmVudCBsYWRkZXI6IGVhY2ggc3RhZ2UgaW5jcmVhc2VzIHNlYXJjaCBkZXB0aCxcbiAqIHF1aWVzY2VuY2UgcHJlY2lzaW9uLCBhbmQgbG93ZXJzIG1vdmUgaml0dGVyL2JsdW5kZXIgZnJlcXVlbmN5LlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29tcHV0ZXJTdGFnZVByb2ZpbGUoc3RhZ2U6IG51bWJlcik6IENvbXB1dGVyU3RhZ2VQcm9maWxlIHtcbiAgY29uc3QgcyA9IE1hdGgubWF4KDEsIE1hdGgubWluKDEwLCBNYXRoLmZsb29yKHN0YWdlKSkpO1xuICBpZiAocyA9PT0gMSkge1xuICAgIHJldHVybiB7IHN0YWdlOiAxLCBsYWJlbDogJ0JlZ2lubmVyJywgZWxvOiA5MDAsIHRpZXI6IDEsIGRlcHRoOiAxLCBxdWllc2NlbmNlOiAwLCBub2lzZVJhbmdlOiAxNTAsIGJsdW5kZXJDaGFuY2U6IDAuMzYgfTtcbiAgfVxuICBpZiAocyA9PT0gMikge1xuICAgIHJldHVybiB7IHN0YWdlOiAyLCBsYWJlbDogJ0ludGVybWVkaWF0ZScsIGVsbzogMTE1MCwgdGllcjogMiwgZGVwdGg6IDIsIHF1aWVzY2VuY2U6IDIsIG5vaXNlUmFuZ2U6IDQ4LCBibHVuZGVyQ2hhbmNlOiAwLjE0IH07XG4gIH1cbiAgaWYgKHMgPT09IDMpIHtcbiAgICByZXR1cm4geyBzdGFnZTogMywgbGFiZWw6ICdBZHZhbmNlZCcsIGVsbzogMTQwMCwgdGllcjogMywgZGVwdGg6IDMsIHF1aWVzY2VuY2U6IDMsIG5vaXNlUmFuZ2U6IDE2LCBibHVuZGVyQ2hhbmNlOiAwLjA0IH07XG4gIH1cbiAgaWYgKHMgPT09IDQpIHtcbiAgICByZXR1cm4geyBzdGFnZTogNCwgbGFiZWw6ICdUYWN0aWNpYW4nLCBlbG86IDE2MDAsIHRpZXI6IDMsIGRlcHRoOiAzLCBxdWllc2NlbmNlOiA0LCBub2lzZVJhbmdlOiA2LCBibHVuZGVyQ2hhbmNlOiAwIH07XG4gIH1cbiAgaWYgKHMgPT09IDUpIHtcbiAgICByZXR1cm4geyBzdGFnZTogNSwgbGFiZWw6ICdNYXN0ZXInLCBlbG86IDE4MDAsIHRpZXI6IDQsIGRlcHRoOiAzLCBxdWllc2NlbmNlOiA1LCBub2lzZVJhbmdlOiAyLCBibHVuZGVyQ2hhbmNlOiAwIH07XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBzdGFnZTogcyxcbiAgICBsYWJlbDogJ0dyYW5kbWFzdGVyJyxcbiAgICBlbG86IDE4MDAgKyAocyAtIDUpICogMTAwLFxuICAgIHRpZXI6IDQsXG4gICAgZGVwdGg6IDMsXG4gICAgcXVpZXNjZW5jZTogNixcbiAgICBub2lzZVJhbmdlOiAwLFxuICAgIGJsdW5kZXJDaGFuY2U6IDAsXG4gIH07XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2VhcmNoT3B0aW9ucyB7XG4gIG1heERlcHRoPzogbnVtYmVyO1xuICBtYXhRdWllc2NlbmNlPzogbnVtYmVyO1xuICBzdGFnZT86IG51bWJlcjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZpbmRCZXN0TW92ZShcbiAgZW5naW5lOiBDaGVzc0VuZ2luZSxcbiAgZGlmZmljdWx0eTogRGlmZmljdWx0eSxcbiAgb3B0aW9ucz86IFNlYXJjaE9wdGlvbnNcbik6IE1vdmUgfCBudWxsIHtcbiAgY29uc3Qgc2VhcmNoRW5naW5lID0gZW5naW5lLmNsb25lKCk7XG4gIGNvbnN0IGxlZ2FsID0gc2VhcmNoRW5naW5lLmdlbmVyYXRlTGVnYWxNb3ZlcyhzZWFyY2hFbmdpbmUudHVybik7XG4gIGlmIChsZWdhbC5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuICBpZiAobGVnYWwubGVuZ3RoID09PSAxKSByZXR1cm4gbGVnYWxbMF07XG5cbiAgY29uc3QgZGVmYXVsdFN0YWdlID0gZGlmZmljdWx0eSA9PT0gJ2JlZ2lubmVyJyA/IDEgOiBkaWZmaWN1bHR5ID09PSAnaW50ZXJtZWRpYXRlJyA/IDIgOiAzO1xuICBjb25zdCBwcm9maWxlID0gZ2V0Q29tcHV0ZXJTdGFnZVByb2ZpbGUob3B0aW9ucz8uc3RhZ2UgPz8gZGVmYXVsdFN0YWdlKTtcblxuICBjb25zdCBkZXB0aCA9IG9wdGlvbnM/Lm1heERlcHRoICE9PSB1bmRlZmluZWQgPyBNYXRoLm1pbihwcm9maWxlLmRlcHRoLCBvcHRpb25zLm1heERlcHRoKSA6IHByb2ZpbGUuZGVwdGg7XG4gIGNvbnN0IHFEZXB0aCA9XG4gICAgb3B0aW9ucz8ubWF4UXVpZXNjZW5jZSAhPT0gdW5kZWZpbmVkXG4gICAgICA/IE1hdGgubWluKHByb2ZpbGUucXVpZXNjZW5jZSwgb3B0aW9ucy5tYXhRdWllc2NlbmNlKVxuICAgICAgOiBwcm9maWxlLnF1aWVzY2VuY2U7XG4gIGNvbnN0IG5vaXNlUmFuZ2UgPSBwcm9maWxlLm5vaXNlUmFuZ2U7XG5cbiAgb3JkZXJNb3ZlcyhsZWdhbCk7XG5cbiAgY29uc3Qgc2NvcmVkOiB7IG1vdmU6IE1vdmU7IHNjb3JlOiBudW1iZXIgfVtdID0gW107XG4gIGxldCBhbHBoYSA9IC1JbmZpbml0eTtcbiAgY29uc3QgYmV0YSA9IEluZmluaXR5O1xuXG4gIGZvciAoY29uc3QgbSBvZiBsZWdhbCkge1xuICAgIHNlYXJjaEVuZ2luZS5hcHBseU1vdmVSYXcobSk7XG4gICAgY29uc3QgYmFzZVNjb3JlID0gLW5lZ2FtYXgoc2VhcmNoRW5naW5lLCBkZXB0aCAtIDEsIC1iZXRhLCAtYWxwaGEsIDEsIHFEZXB0aCk7XG4gICAgc2VhcmNoRW5naW5lLnVuYXBwbHlNb3ZlUmF3KCk7XG5cbiAgICBjb25zdCBqaXR0ZXIgPSBub2lzZVJhbmdlID4gMCA/IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIG5vaXNlUmFuZ2UgOiAwO1xuICAgIHNjb3JlZC5wdXNoKHsgbW92ZTogbSwgc2NvcmU6IGJhc2VTY29yZSArIGppdHRlciB9KTtcblxuICAgIGlmIChwcm9maWxlLnN0YWdlID49IDMgJiYgYmFzZVNjb3JlID4gYWxwaGEpIHtcbiAgICAgIGFscGhhID0gYmFzZVNjb3JlO1xuICAgIH1cbiAgfVxuXG4gIHNjb3JlZC5zb3J0KChhLCBiKSA9PiBiLnNjb3JlIC0gYS5zY29yZSk7XG5cbiAgLy8gRWFybHkgc3RhZ2VzIG9jY2FzaW9uYWxseSBwbGF5IGEgc2xpZ2h0bHkgc3Vib3B0aW1hbCAybmQtYmVzdCBtb3ZlXG4gIGlmIChwcm9maWxlLmJsdW5kZXJDaGFuY2UgPiAwICYmIHNjb3JlZC5sZW5ndGggPj0gMyAmJiBNYXRoLnJhbmRvbSgpIDwgcHJvZmlsZS5ibHVuZGVyQ2hhbmNlKSB7XG4gICAgcmV0dXJuIHNjb3JlZFsxXS5tb3ZlO1xuICB9XG5cbiAgcmV0dXJuIHNjb3JlZFswXS5tb3ZlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmluZEhpbnRNb3ZlKGVuZ2luZTogQ2hlc3NFbmdpbmUpOiBNb3ZlIHwgbnVsbCB7XG4gIHJldHVybiBmaW5kQmVzdE1vdmUoZW5naW5lLCAnYWR2YW5jZWQnLCB7IHN0YWdlOiA1IH0pO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE1vdmVRdWFsaXR5UmVzdWx0IHtcbiAgY3BMb3NzOiBudW1iZXI7XG4gIGFjY3VyYWN5OiBudW1iZXI7XG4gIGlzQmx1bmRlcjogYm9vbGVhbjtcbn1cblxuLyoqXG4gKiBFdmFsdWF0ZXMgYSBwbGF5ZWQgbW92ZSBhZ2FpbnN0IHRoZSBiZXN0IGF2YWlsYWJsZSBjb250aW51YXRpb24gaW4gdGhlIHBvc2l0aW9uXG4gKiBiZWZvcmUgdGhlIG1vdmUgd2FzIHBsYXllZCwgcmV0dXJuaW5nIGNlbnRpcGF3biBsb3NzLCBtb3ZlIGFjY3VyYWN5ICgwLi4xMDApLFxuICogYW5kIHdoZXRoZXIgdGhlIG1vdmUgY291bnRzIGFzIGEgYmx1bmRlciAoPj0gMjAwIGNwIGxvc3MpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZXZhbHVhdGVNb3ZlUXVhbGl0eShcbiAgZW5naW5lQmVmb3JlOiBDaGVzc0VuZ2luZSxcbiAgcGxheWVkTW92ZTogTW92ZSxcbiAgZmFzdE1vZGUgPSBmYWxzZVxuKTogTW92ZVF1YWxpdHlSZXN1bHQge1xuICBjb25zdCBzZWFyY2ggPSBlbmdpbmVCZWZvcmUuY2xvbmUoKTtcbiAgY29uc3QgbGVnYWwgPSBzZWFyY2guZ2VuZXJhdGVMZWdhbE1vdmVzKHNlYXJjaC50dXJuKTtcbiAgaWYgKGxlZ2FsLmxlbmd0aCA8PSAxKSB7XG4gICAgcmV0dXJuIHsgY3BMb3NzOiAwLCBhY2N1cmFjeTogMTAwLCBpc0JsdW5kZXI6IGZhbHNlIH07XG4gIH1cblxuICAvLyBEZXB0aCAxICgxIG9wcG9uZW50IHJlcGx5IHBseSkgY2F0Y2hlcyBoYW5naW5nIHBpZWNlcyAmIG1hdGUtaW4tMSBibHVuZGVycyB3aGlsZSBzdGF5aW5nIGZhc3QgKDwgNW1zKVxuICBjb25zdCBzZWFyY2hEZXB0aCA9IGZhc3RNb2RlID8gMCA6IDE7XG4gIGNvbnN0IHFEZXB0aCA9IGZhc3RNb2RlID8gMCA6IDE7XG4gIGNvbnN0IGNsYW1wRXZhbCA9ICh2OiBudW1iZXIpOiBudW1iZXIgPT4gTWF0aC5tYXgoLTEyMDAsIE1hdGgubWluKDEyMDAsIHYpKTtcblxuICBsZXQgYmVzdFNjb3JlID0gLUluZmluaXR5O1xuICBsZXQgcGxheWVkU2NvcmUgPSAtSW5maW5pdHk7XG5cbiAgZm9yIChjb25zdCBtIG9mIGxlZ2FsKSB7XG4gICAgc2VhcmNoLmFwcGx5TW92ZVJhdyhtKTtcbiAgICBjb25zdCBzY29yZSA9IC1uZWdhbWF4KHNlYXJjaCwgc2VhcmNoRGVwdGgsIC0xMDAwMDAsIDEwMDAwMCwgMSwgcURlcHRoKTtcbiAgICBzZWFyY2gudW5hcHBseU1vdmVSYXcoKTtcblxuICAgIGlmIChzY29yZSA+IGJlc3RTY29yZSkgYmVzdFNjb3JlID0gc2NvcmU7XG4gICAgaWYgKFxuICAgICAgbS5mcm9tID09PSBwbGF5ZWRNb3ZlLmZyb20gJiZcbiAgICAgIG0udG8gPT09IHBsYXllZE1vdmUudG8gJiZcbiAgICAgIChtLnByb21vdGlvbiA/PyB1bmRlZmluZWQpID09PSAocGxheWVkTW92ZS5wcm9tb3Rpb24gPz8gdW5kZWZpbmVkKVxuICAgICkge1xuICAgICAgcGxheWVkU2NvcmUgPSBzY29yZTtcbiAgICB9XG4gIH1cblxuICBpZiAocGxheWVkU2NvcmUgPT09IC1JbmZpbml0eSkge1xuICAgIHJldHVybiB7IGNwTG9zczogMCwgYWNjdXJhY3k6IDEwMCwgaXNCbHVuZGVyOiBmYWxzZSB9O1xuICB9XG5cbiAgY29uc3QgY3BMb3NzID0gTWF0aC5tYXgoMCwgY2xhbXBFdmFsKGJlc3RTY29yZSkgLSBjbGFtcEV2YWwocGxheWVkU2NvcmUpKTtcbiAgY29uc3QgcmF3QWNjID0gMTAzLjE2NjggKiBNYXRoLmV4cCgtMC4wMDQzNTQgKiBjcExvc3MpIC0gMy4xNjY5O1xuICBjb25zdCBhY2N1cmFjeSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgcmF3QWNjKSk7XG4gIGNvbnN0IGlzQmx1bmRlciA9IGNwTG9zcyA+PSAyMDA7XG5cbiAgcmV0dXJuIHsgY3BMb3NzLCBhY2N1cmFjeSwgaXNCbHVuZGVyIH07XG59XG4iLCAiZXhwb3J0IHR5cGUgU2Z4TmFtZSA9ICdtb3ZlJyB8ICdjYXB0dXJlJyB8ICdjYXN0bGUnIHwgJ2NoZWNrJyB8ICd2aWN0b3J5JyB8ICd3cm9uZycgfCAnY2xpY2snO1xuZXhwb3J0IHR5cGUgQ29hY2hWb2ljZUtpbmQgPSAnaW50cm8nIHwgJ3RpcCcgfCAnc3VjY2VzcycgfCAnbnVkZ2UnO1xuXG5jbGFzcyBBdWRpb01hbmFnZXIge1xuICBwcml2YXRlIGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2Z4QnVmZmVyczogTWFwPFNmeE5hbWUsIEF1ZGlvQnVmZmVyPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBiZ21FbDogSFRNTEF1ZGlvRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbG9hZGluZ1NmeCA9IGZhbHNlO1xuXG4gIG11c2ljRW5hYmxlZCA9IHRydWU7XG4gIHNmeEVuYWJsZWQgPSB0cnVlO1xuICB2b2ljZUVuYWJsZWQgPSB0cnVlO1xuICB2b2ljZVZvbHVtZSA9IDAuOTtcblxuICBwcml2YXRlIHZvaWNlRWw6IEhUTUxBdWRpb0VsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB2b2ljZVBsYXlpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBmYW5mYXJlUGxheWluZyA9IGZhbHNlO1xuICBwcml2YXRlIGZhbmZhcmVEdWNrVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGZhbmZhcmVNYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHZvaWNlU3RhdGVMaXN0ZW5lcnM6IFNldDwoc3BlYWtpbmc6IGJvb2xlYW4pID0+IHZvaWQ+ID0gbmV3IFNldCgpO1xuICBwcml2YXRlIHJlYWRvbmx5IGJnbUJhc2VWb2x1bWUgPSAwLjI4O1xuXG4gIG9uVm9pY2VTdGF0ZUNoYW5nZShjYjogKHNwZWFraW5nOiBib29sZWFuKSA9PiB2b2lkKTogKCkgPT4gdm9pZCB7XG4gICAgdGhpcy52b2ljZVN0YXRlTGlzdGVuZXJzLmFkZChjYik7XG4gICAgcmV0dXJuICgpID0+IHRoaXMudm9pY2VTdGF0ZUxpc3RlbmVycy5kZWxldGUoY2IpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVCZ21Wb2x1bWUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJnbUVsKSByZXR1cm47XG4gICAgaWYgKHRoaXMuZmFuZmFyZVBsYXlpbmcpIHtcbiAgICAgIHRoaXMuYmdtRWwudm9sdW1lID0gdGhpcy5iZ21CYXNlVm9sdW1lICogMC4yMjtcbiAgICB9IGVsc2UgaWYgKHRoaXMudm9pY2VQbGF5aW5nKSB7XG4gICAgICB0aGlzLmJnbUVsLnZvbHVtZSA9IHRoaXMuYmdtQmFzZVZvbHVtZSAqIDAuMzU7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYmdtRWwudm9sdW1lID0gdGhpcy5iZ21CYXNlVm9sdW1lO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0Vm9pY2VQbGF5aW5nKHBsYXlpbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy52b2ljZVBsYXlpbmcgPT09IHBsYXlpbmcpIHJldHVybjtcbiAgICB0aGlzLnZvaWNlUGxheWluZyA9IHBsYXlpbmc7XG4gICAgdGhpcy51cGRhdGVCZ21Wb2x1bWUoKTtcbiAgICB0aGlzLnZvaWNlU3RhdGVMaXN0ZW5lcnMuZm9yRWFjaCgoY2IpID0+IGNiKHBsYXlpbmcpKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0RmFuZmFyZVBsYXlpbmcocGxheWluZzogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICh0aGlzLmZhbmZhcmVQbGF5aW5nID09PSBwbGF5aW5nKSByZXR1cm47XG4gICAgdGhpcy5mYW5mYXJlUGxheWluZyA9IHBsYXlpbmc7XG4gICAgdGhpcy51cGRhdGVCZ21Wb2x1bWUoKTtcbiAgfVxuXG4gIGlzQ29hY2hTcGVha2luZygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy52b2ljZVBsYXlpbmc7XG4gIH1cblxuICB1bmxvY2soKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCkge1xuICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICB3aW5kb3cuQXVkaW9Db250ZXh0IHx8XG4gICAgICAgICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHdlYmtpdEF1ZGlvQ29udGV4dDogdHlwZW9mIEF1ZGlvQ29udGV4dCB9KS53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICBpZiAoQXVkaW9DdHgpIHtcbiAgICAgICAgdGhpcy5jdHggPSBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdGhpcy5jdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cblxuICAgIGlmICghdGhpcy51bmxvY2tlZCkge1xuICAgICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG4gICAgICB0aGlzLnByZWxvYWRTZngoKTtcbiAgICAgIHRoaXMuaW5pdEJnbSgpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm11c2ljRW5hYmxlZCAmJiB0aGlzLmJnbUVsICYmIHRoaXMuYmdtRWwucGF1c2VkKSB7XG4gICAgICB0aGlzLmJnbUVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0QmdtKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJnbUVsKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW8oJ2Fzc2V0cy9hdWRpby9jbGFzc2ljYWxfYmdtLm1wMycpO1xuICAgIGF1ZGlvLmxvb3AgPSB0cnVlO1xuICAgIHRoaXMuYmdtRWwgPSBhdWRpbztcbiAgICB0aGlzLnVwZGF0ZUJnbVZvbHVtZSgpO1xuICAgIGF1ZGlvLnByZWxvYWQgPSAnYXV0byc7XG4gICAgaWYgKHRoaXMubXVzaWNFbmFibGVkKSB7XG4gICAgICBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgcHJlbG9hZFNmeCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkaW5nU2Z4IHx8ICF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGluZ1NmeCA9IHRydWU7XG4gICAgY29uc3QgbmFtZXM6IFNmeE5hbWVbXSA9IFsnbW92ZScsICdjYXB0dXJlJywgJ2Nhc3RsZScsICdjaGVjaycsICd2aWN0b3J5JywgJ3dyb25nJywgJ2NsaWNrJ107XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBuYW1lcy5tYXAoYXN5bmMgKG5hbWUpID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCByZXNwID0gYXdhaXQgZmV0Y2goYGFzc2V0cy9hdWRpby8ke25hbWV9LndhdmApO1xuICAgICAgICAgIGlmICghcmVzcC5vaykgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IGFyciA9IGF3YWl0IHJlc3AuYXJyYXlCdWZmZXIoKTtcbiAgICAgICAgICBpZiAodGhpcy5jdHgpIHtcbiAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IHRoaXMuY3R4LmRlY29kZUF1ZGlvRGF0YShhcnIpO1xuICAgICAgICAgICAgdGhpcy5zZnhCdWZmZXJzLnNldChuYW1lLCBidWYpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gR3JhY2VmdWwgZmFsbGJhY2sgaWYgYXVkaW8gdW5hdmFpbGFibGUgaW4gaGVhZGxlc3MgbW9kZVxuICAgICAgICB9XG4gICAgICB9KVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGxhc3RTZnhUaW1lID0gMDtcblxuICBwbGF5U2Z4KG5hbWU6IFNmeE5hbWUsIG9wdHM/OiB7IHRocm90dGxlTXM/OiBudW1iZXI7IHZvbHVtZVNjYWxlPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2Z4RW5hYmxlZCkgcmV0dXJuO1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkgdGhpcy51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuY3R4KSByZXR1cm47XG4gICAgY29uc3QgYnVmID0gdGhpcy5zZnhCdWZmZXJzLmdldChuYW1lKTtcbiAgICBpZiAoIWJ1ZikgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgaWYgKG9wdHM/LnRocm90dGxlTXMgJiYgbmFtZSAhPT0gJ3ZpY3RvcnknICYmIG5vdyAtIHRoaXMubGFzdFNmeFRpbWUgPCBvcHRzLnRocm90dGxlTXMpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5sYXN0U2Z4VGltZSA9IG5vdztcblxuICAgIHRyeSB7XG4gICAgICBjb25zdCBzcmMgPSB0aGlzLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNyYy5idWZmZXIgPSBidWY7XG4gICAgICBjb25zdCBnYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgYmFzZVZvbCA9IG5hbWUgPT09ICdjbGljaycgPyAwLjU1IDogMC44NTtcbiAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGJhc2VWb2wgKiAob3B0cz8udm9sdW1lU2NhbGUgPz8gMSk7XG4gICAgICBzcmMuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzcmMuc3RhcnQoMCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgcGxheWJhY2sgZXJyb3JzXG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFNhZmUgZ2VudGxlIGhhcHRpYyBwdWxzZSAobW9iaWxlIGRldmljZXMgdGhhdCBzdXBwb3J0IFZpYnJhdGlvbiBBUEkpLlxuICAgKi9cbiAgdmlicmF0ZShwYXR0ZXJuOiBudW1iZXIgfCBudW1iZXJbXSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zZnhFbmFibGVkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGlmICh0eXBlb2YgbmF2aWdhdG9yICE9PSAndW5kZWZpbmVkJyAmJiB0eXBlb2YgbmF2aWdhdG9yLnZpYnJhdGUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgbmF2aWdhdG9yLnZpYnJhdGUocGF0dGVybik7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgb24gdW5zdXBwb3J0ZWQgYnJvd3NlcnMgLyBpT1MgU2FmYXJpXG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFN0b3BzIGFueSBjdXJyZW50bHkgcGxheWluZyBDb2FjaCBRdWlsbCB2b2ljZS1hY3RlZCBsaW5lIG9yIHNwZWVjaCBzeW50aGVzaXMuXG4gICAqL1xuICBzdG9wQ29hY2hTcGVlY2goKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudm9pY2VFbCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgdGhpcy52b2ljZUVsLm9uZW5kZWQgPSBudWxsO1xuICAgICAgICB0aGlzLnZvaWNlRWwub25lcnJvciA9IG51bGw7XG4gICAgICAgIHRoaXMudm9pY2VFbC5wYXVzZSgpO1xuICAgICAgICB0aGlzLnZvaWNlRWwuY3VycmVudFRpbWUgPSAwO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZSBjbGVhbnVwIGVycm9yc1xuICAgICAgfVxuICAgICAgdGhpcy52b2ljZUVsID0gbnVsbDtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiAnc3BlZWNoU3ludGhlc2lzJyBpbiB3aW5kb3cgJiYgd2luZG93LnNwZWVjaFN5bnRoZXNpcykge1xuICAgICAgICB3aW5kb3cuc3BlZWNoU3ludGhlc2lzLmNhbmNlbCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIHNwZWVjaFN5bnRoZXNpcyBlcnJvcnMgaW4gcmVzdHJpY3RlZCBjb250ZXh0c1xuICAgIH1cbiAgICB0aGlzLnNldFZvaWNlUGxheWluZyhmYWxzZSk7XG4gIH1cblxuICAvKipcbiAgICogUGxheXMgYSB2b2ljZS1hY3RlZCBzcG9rZW4gZGlhbG9ndWUgbGluZSBmb3IgQ29hY2ggUXVpbGwgKGJ1bmRsZWQgTVAzIGNsaXAgcHJlZmVycmVkLFxuICAgKiB3aXRoIGdyYWNlZnVsIGVuLUdCIFdlYiBTcGVlY2ggQVBJIGZhbGxiYWNrIHdoZW4gbm8gY2xpcCBpcyBwcm92aWRlZCkuXG4gICAqL1xuICBzcGVha0NvYWNoTGluZSh2b2ljZVVybD86IHN0cmluZywgZmFsbGJhY2tUZXh0Pzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zdG9wQ29hY2hTcGVlY2goKTtcbiAgICBpZiAoIXRoaXMudm9pY2VFbmFibGVkIHx8IHRoaXMudm9pY2VWb2x1bWUgPD0gMC4wMSkgcmV0dXJuO1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkgdGhpcy51bmxvY2soKTtcblxuICAgIGlmICh2b2ljZVVybCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZWwgPSBuZXcgQXVkaW8odm9pY2VVcmwpO1xuICAgICAgICBlbC52b2x1bWUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB0aGlzLnZvaWNlVm9sdW1lKSk7XG4gICAgICAgIGVsLnByZWxvYWQgPSAnYXV0byc7XG4gICAgICAgIHRoaXMudm9pY2VFbCA9IGVsO1xuXG4gICAgICAgIGVsLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMudm9pY2VFbCA9PT0gZWwpIHtcbiAgICAgICAgICAgIHRoaXMudm9pY2VFbCA9IG51bGw7XG4gICAgICAgICAgICB0aGlzLnNldFZvaWNlUGxheWluZyhmYWxzZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9O1xuICAgICAgICBlbC5vbmVycm9yID0gKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnZvaWNlRWwgPT09IGVsKSB7XG4gICAgICAgICAgICB0aGlzLnZvaWNlRWwgPSBudWxsO1xuICAgICAgICAgICAgdGhpcy5zZXRWb2ljZVBsYXlpbmcoZmFsc2UpO1xuICAgICAgICAgICAgaWYgKGZhbGxiYWNrVGV4dCkge1xuICAgICAgICAgICAgICB0aGlzLnNwZWFrV2l0aFdlYlNwZWVjaChmYWxsYmFja1RleHQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICB0aGlzLnNldFZvaWNlUGxheWluZyh0cnVlKTtcbiAgICAgICAgY29uc3QgcGxheVByb21pc2UgPSBlbC5wbGF5KCk7XG4gICAgICAgIGlmIChwbGF5UHJvbWlzZSAmJiB0eXBlb2YgcGxheVByb21pc2UuY2F0Y2ggPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICBwbGF5UHJvbWlzZS5jYXRjaCgoKSA9PiB7XG4gICAgICAgICAgICAvLyBBdXRvcGxheSBibG9ja2VkIG9yIGhlYWRsZXNzIG1vZGUgXHUyMDE0IGNsZWFuIHVwIHNpbGVudGx5XG4gICAgICAgICAgICBpZiAodGhpcy52b2ljZUVsID09PSBlbCkge1xuICAgICAgICAgICAgICB0aGlzLnZvaWNlRWwgPSBudWxsO1xuICAgICAgICAgICAgICB0aGlzLnNldFZvaWNlUGxheWluZyhmYWxzZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHRoaXMudm9pY2VFbCA9IG51bGw7XG4gICAgICAgIHRoaXMuc2V0Vm9pY2VQbGF5aW5nKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoZmFsbGJhY2tUZXh0KSB7XG4gICAgICB0aGlzLnNwZWFrV2l0aFdlYlNwZWVjaChmYWxsYmFja1RleHQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3BlYWtXaXRoV2ViU3BlZWNoKHRleHQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICBpZiAoXG4gICAgICAgIHR5cGVvZiB3aW5kb3cgPT09ICd1bmRlZmluZWQnIHx8XG4gICAgICAgICEoJ3NwZWVjaFN5bnRoZXNpcycgaW4gd2luZG93KSB8fFxuICAgICAgICB0eXBlb2YgU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlID09PSAndW5kZWZpbmVkJ1xuICAgICAgKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHN5bnRoID0gd2luZG93LnNwZWVjaFN5bnRoZXNpcztcbiAgICAgIHN5bnRoLmNhbmNlbCgpO1xuXG4gICAgICBjb25zdCBjbGVhbmVkID0gdGV4dC5yZXBsYWNlKC9eVGlwOlxccyovaSwgJycpLnRyaW0oKTtcbiAgICAgIGlmICghY2xlYW5lZCkgcmV0dXJuO1xuXG4gICAgICBjb25zdCB1dHRlciA9IG5ldyBTcGVlY2hTeW50aGVzaXNVdHRlcmFuY2UoY2xlYW5lZCk7XG4gICAgICB1dHRlci5sYW5nID0gJ2VuLUdCJztcbiAgICAgIHV0dGVyLnJhdGUgPSAwLjk2O1xuICAgICAgdXR0ZXIucGl0Y2ggPSAxLjAyO1xuICAgICAgdXR0ZXIudm9sdW1lID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdGhpcy52b2ljZVZvbHVtZSkpO1xuXG4gICAgICBjb25zdCB2b2ljZXMgPSBzeW50aC5nZXRWb2ljZXM/LigpID8/IFtdO1xuICAgICAgY29uc3QgZ2JWb2ljZSA9XG4gICAgICAgIHZvaWNlcy5maW5kKCh2KSA9PiB2Lmxhbmc/LnRvTG93ZXJDYXNlKCkuc3RhcnRzV2l0aCgnZW4tZ2InKSkgPz9cbiAgICAgICAgdm9pY2VzLmZpbmQoKHYpID0+IHYubGFuZz8udG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKCdlbicpKTtcbiAgICAgIGlmIChnYlZvaWNlKSB1dHRlci52b2ljZSA9IGdiVm9pY2U7XG5cbiAgICAgIHV0dGVyLm9uc3RhcnQgPSAoKSA9PiB0aGlzLnNldFZvaWNlUGxheWluZyh0cnVlKTtcbiAgICAgIHV0dGVyLm9uZW5kID0gKCkgPT4gdGhpcy5zZXRWb2ljZVBsYXlpbmcoZmFsc2UpO1xuICAgICAgdXR0ZXIub25lcnJvciA9ICgpID0+IHRoaXMuc2V0Vm9pY2VQbGF5aW5nKGZhbHNlKTtcblxuICAgICAgc3ludGguc3BlYWsodXR0ZXIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5zZXRWb2ljZVBsYXlpbmcoZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBTdWJ0bGUgb3dsIGNvYWNoIHZvY2FsIGNoaW1lcyAmIGNyeXN0YWxsaW5lIGhhcHRpYyBjdWVzIGZvciBDb2FjaCBRdWlsbFxuICAgKiB1c2luZyBXZWIgQXVkaW8gQVBJICgxMDAlIG9mZmxpbmUtcmVsaWFibGUsIHJlc3BlY3RzIHNmeEVuYWJsZWQgbXV0ZSBzZXR0aW5nKS5cbiAgICovXG4gIHBsYXlDb2FjaFZvaWNlKGtpbmQ6IENvYWNoVm9pY2VLaW5kKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNmeEVuYWJsZWQpIHJldHVybjtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHRoaXMudW5sb2NrKCk7XG5cbiAgICAvLyBHZW50bGUgaGFwdGljIGNoaW1lIGNhZGVuY2UgbWF0Y2hlZCB0byBlYWNoIENvYWNoIFF1aWxsIGN1ZVxuICAgIGlmIChraW5kID09PSAnaW50cm8nKSB7XG4gICAgICB0aGlzLnZpYnJhdGUoWzE0LCA0NSwgMjJdKTtcbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICd0aXAnKSB7XG4gICAgICB0aGlzLnZpYnJhdGUoWzEyLCAzMiwgMTZdKTtcbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdzdWNjZXNzJykge1xuICAgICAgdGhpcy52aWJyYXRlKFsxNSwgMzIsIDE4LCAzMiwgMjZdKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy52aWJyYXRlKFsxOF0pO1xuICAgIH1cblxuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcblxuICAgIHRyeSB7XG4gICAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZSArIDAuMDE7XG4gICAgICAvLyBLZWVwIGNoaW1lcyBnZW50bGUgd2hlbiBzcG9rZW4gbmFycmF0aW9uIGlzIGFsc28gYWN0aXZlXG4gICAgICBjb25zdCBzY2FsZSA9IHRoaXMudm9pY2VFbmFibGVkID8gMC42NSA6IDEuMDtcbiAgICAgIGlmIChraW5kID09PSAnaW50cm8nKSB7XG4gICAgICAgIC8vIFdhcm0gdHdvLXN5bGxhYmxlIGZyaWVuZGx5IG93bCBcImhvby1IT09PIVwiICsgY3J5c3RhbGxpbmUgd2VsY29taW5nIGNoaW1lXG4gICAgICAgIHRoaXMuc3ludGhPd2xTeWxsYWJsZShub3csIDQ3MCwgNTYwLCAwLjEyLCAwLjE0ICogc2NhbGUsIDUuNSk7XG4gICAgICAgIHRoaXMuc3ludGhPd2xTeWxsYWJsZShub3cgKyAwLjE2LCA0MjAsIDUxNSwgMC4yNCwgMC4xNyAqIHNjYWxlLCA2LjIpO1xuICAgICAgICB0aGlzLnN5bnRoQ2hpbWVOb3RlKG5vdyArIDAuMDYsIDEwNDYuNSwgMC4yOCwgMC4wNyAqIHNjYWxlKTsgLy8gQzZcbiAgICAgICAgdGhpcy5zeW50aENoaW1lTm90ZShub3cgKyAwLjE1LCAxMzE4LjUsIDAuMzQsIDAuMDc1ICogc2NhbGUpOyAvLyBFNlxuICAgICAgICB0aGlzLnN5bnRoQ2hpbWVOb3RlKG5vdyArIDAuMjQsIDE1NjguMCwgMC40MiwgMC4wNjUgKiBzY2FsZSk7IC8vIEc2XG4gICAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICd0aXAnKSB7XG4gICAgICAgIC8vIEN1cmlvdXMgYXNjZW5kaW5nIG93bCBjaGlycCAoXCJoaWktaG9vP1wiKSArIGNyaXNwIGR1YWwtYmVsbCBoaW50IGNoaW1lXG4gICAgICAgIHRoaXMuc3ludGhPd2xTeWxsYWJsZShub3csIDU2MCwgNzQwLCAwLjExLCAwLjEzICogc2NhbGUsIDguMCk7XG4gICAgICAgIHRoaXMuc3ludGhPd2xTeWxsYWJsZShub3cgKyAwLjEzLCA2MjAsIDc5MCwgMC4xNCwgMC4xMiAqIHNjYWxlLCA3LjApO1xuICAgICAgICB0aGlzLnN5bnRoQ2hpbWVOb3RlKG5vdyArIDAuMDMsIDExNzQuNywgMC4yNiwgMC4wOCAqIHNjYWxlKTsgLy8gRDZcbiAgICAgICAgdGhpcy5zeW50aENoaW1lTm90ZShub3cgKyAwLjEyLCAxNzYwLjAsIDAuMzgsIDAuMDg1ICogc2NhbGUpOyAvLyBBNlxuICAgICAgfSBlbHNlIGlmIChraW5kID09PSAnc3VjY2VzcycpIHtcbiAgICAgICAgLy8gQ2hlZXJmdWwgY2VsZWJyYXRvcnkgb3dsIHRyaWxsICsgc3BhcmtsaW5nIGFycGVnZ2lvIGNoaW1lXG4gICAgICAgIHRoaXMuc3ludGhPd2xTeWxsYWJsZShub3csIDUyMCwgNjgwLCAwLjEsIDAuMTMgKiBzY2FsZSwgOS4wKTtcbiAgICAgICAgdGhpcy5zeW50aE93bFN5bGxhYmxlKG5vdyArIDAuMTIsIDY2MCwgODgwLCAwLjE2LCAwLjE0ICogc2NhbGUsIDkuNSk7XG4gICAgICAgIHRoaXMuc3ludGhDaGltZU5vdGUobm93ICsgMC4wNSwgMTA0Ni41LCAwLjI0LCAwLjA3ICogc2NhbGUpOyAvLyBDNlxuICAgICAgICB0aGlzLnN5bnRoQ2hpbWVOb3RlKG5vdyArIDAuMTMsIDEzMTguNSwgMC4yOCwgMC4wNzUgKiBzY2FsZSk7IC8vIEU2XG4gICAgICAgIHRoaXMuc3ludGhDaGltZU5vdGUobm93ICsgMC4yMSwgMTU2OC4wLCAwLjM0LCAwLjA4ICogc2NhbGUpOyAvLyBHNlxuICAgICAgICB0aGlzLnN5bnRoQ2hpbWVOb3RlKG5vdyArIDAuMjksIDIwOTMuMCwgMC40NCwgMC4wNyAqIHNjYWxlKTsgLy8gQzdcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEdlbnRsZSwgZW5jb3VyYWdpbmcgZG93bndhcmQgb3dsIGNvbyAoXCJob28taG1tXCIpXG4gICAgICAgIHRoaXMuc3ludGhPd2xTeWxsYWJsZShub3csIDQ2MCwgMzYwLCAwLjE2LCAwLjEyICogc2NhbGUsIDQuNSk7XG4gICAgICAgIHRoaXMuc3ludGhDaGltZU5vdGUobm93ICsgMC4wOCwgNjU5LjI1LCAwLjIsIDAuMDUgKiBzY2FsZSk7IC8vIEU1IHNvZnQgd29vZC1iZWxsXG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgc3ludGhlc2lzIGVycm9ycyBpbiByZXN0cmljdGVkIGNvbnRleHRzXG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFN1YnRsZSByZXNvbmFudCBsb3cgdGh1bXAgKyBjcmlzcCBtZXRhbGxpYyBzaGltbWVyIHdoZW4gYSBRdWVlbiBvciBSb29rIGlzIGNhcHR1cmVkLlxuICAgKi9cbiAgcGxheU1ham9yQ2FwdHVyZUltcGFjdChwaWVjZTogJ3EnIHwgJ3InLCBzcGVlZFNjYWxlOiAxIHwgNSB8IDEwID0gMSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zZnhFbmFibGVkKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSB0aGlzLnVubG9jaygpO1xuXG4gICAgaWYgKHNwZWVkU2NhbGUgPT09IDEpIHtcbiAgICAgIHRoaXMudmlicmF0ZShwaWVjZSA9PT0gJ3EnID8gWzI0LCAyMiwgMTZdIDogWzE2XSk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IG5vdyA9IHRoaXMuY3R4LmN1cnJlbnRUaW1lICsgMC4wMDU7XG4gICAgICBjb25zdCB2b2xTY2FsZSA9IHNwZWVkU2NhbGUgPT09IDEwID8gMC4zNSA6IHNwZWVkU2NhbGUgPT09IDUgPyAwLjYgOiAxO1xuICAgICAgY29uc3Qgb3NjID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgIGNvbnN0IHN0YXJ0RnJlcSA9IHBpZWNlID09PSAncScgPyAxNDUgOiAxMjU7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKHN0YXJ0RnJlcSwgbm93KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg0Miwgbm93ICsgKHBpZWNlID09PSAncScgPyAwLjE4IDogMC4xMykpO1xuXG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyk7XG4gICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoKHBpZWNlID09PSAncScgPyAwLjI0IDogMC4xNikgKiB2b2xTY2FsZSwgbm93ICsgMC4wMTIpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDA4LCBub3cgKyAocGllY2UgPT09ICdxJyA/IDAuMjIgOiAwLjE2KSk7XG5cbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KHRoaXMuY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIG9zYy5zdGFydChub3cpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgMC4yNCk7XG5cbiAgICAgIC8vIFN1YnRsZSBicmlnaHQgYWNjZW50IG92ZXJ0b25lIGZvciBRdWVlbiBjYXB0dXJlcyBhdCBub3JtYWwgc3BlZWRcbiAgICAgIGlmIChwaWVjZSA9PT0gJ3EnICYmIHNwZWVkU2NhbGUgPT09IDEpIHtcbiAgICAgICAgdGhpcy5zeW50aENoaW1lTm90ZShub3cgKyAwLjAxNSwgODgwLCAwLjIyLCAwLjA1NSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmVcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bnRoT3dsU3lsbGFibGUoXG4gICAgc3RhcnQ6IG51bWJlcixcbiAgICBmU3RhcnQ6IG51bWJlcixcbiAgICBmUGVhazogbnVtYmVyLFxuICAgIGR1cmF0aW9uOiBudW1iZXIsXG4gICAgdm9sdW1lOiBudW1iZXIsXG4gICAgdmliUmF0ZTogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgaGFybSA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCB2aWIgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgdmliR2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBjb25zdCBmaWx0ZXIgPSB0aGlzLmN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBjb25zdCBnYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuXG4gICAgLy8gV2FybSBob2xsb3cgb3dsIHZvY2FsIHRpbWJyZSAoc2luZSBmdW5kYW1lbnRhbCArIHNvZnQgdHJpYW5nbGUgZm9ybWFudClcbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBoYXJtLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZlN0YXJ0LCBzdGFydCk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKGZQZWFrLCBzdGFydCArIGR1cmF0aW9uICogMC40Mik7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKGZTdGFydCAqIDAuOTIsIHN0YXJ0ICsgZHVyYXRpb24pO1xuXG4gICAgaGFybS5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZlN0YXJ0ICogMiwgc3RhcnQpO1xuICAgIGhhcm0uZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoZlBlYWsgKiAyLCBzdGFydCArIGR1cmF0aW9uICogMC40Mik7XG4gICAgaGFybS5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShmU3RhcnQgKiAxLjg0LCBzdGFydCArIGR1cmF0aW9uKTtcblxuICAgIC8vIEdlbnRsZSBvcmdhbmljIHZpYnJhdG9cbiAgICB2aWIudHlwZSA9ICdzaW5lJztcbiAgICB2aWIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKHZpYlJhdGUsIHN0YXJ0KTtcbiAgICB2aWJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMTAsIHN0YXJ0KTtcbiAgICB2aWIuY29ubmVjdCh2aWJHYWluKTtcbiAgICB2aWJHYWluLmNvbm5lY3Qob3NjLmZyZXF1ZW5jeSk7XG5cbiAgICAvLyBXYXJtIHJlc29uYW50IGJhbmRwYXNzL2xvd3Bhc3MgZm9ybWFudCBzaGFwaW5nXG4gICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxMzUwLCBzdGFydCk7XG4gICAgZmlsdGVyLlEuc2V0VmFsdWVBdFRpbWUoMi4yLCBzdGFydCk7XG5cbiAgICBjb25zdCBoYXJtR2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBoYXJtR2Fpbi5nYWluLnZhbHVlID0gMC4yMjtcblxuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMDgsIHN0YXJ0KTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodm9sdW1lLCBzdGFydCArIE1hdGgubWluKDAuMDMsIGR1cmF0aW9uICogMC4yNSkpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwOCwgc3RhcnQgKyBkdXJhdGlvbik7XG5cbiAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgIGhhcm0uY29ubmVjdChoYXJtR2Fpbik7XG4gICAgaGFybUdhaW4uY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICBvc2Muc3RhcnQoc3RhcnQpO1xuICAgIGhhcm0uc3RhcnQoc3RhcnQpO1xuICAgIHZpYi5zdGFydChzdGFydCk7XG4gICAgb3NjLnN0b3Aoc3RhcnQgKyBkdXJhdGlvbiArIDAuMDIpO1xuICAgIGhhcm0uc3RvcChzdGFydCArIGR1cmF0aW9uICsgMC4wMik7XG4gICAgdmliLnN0b3Aoc3RhcnQgKyBkdXJhdGlvbiArIDAuMDIpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW50aENoaW1lTm90ZShzdGFydDogbnVtYmVyLCBmcmVxOiBudW1iZXIsIGR1cmF0aW9uOiBudW1iZXIsIHZvbHVtZTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIGNvbnN0IG9zYyA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBzaGltbWVyID0gdGhpcy5jdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgY29uc3Qgc2hpbUdhaW4gPSB0aGlzLmN0eC5jcmVhdGVHYWluKCk7XG5cbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHN0YXJ0KTtcblxuICAgIHNoaW1tZXIudHlwZSA9ICdzaW5lJztcbiAgICBzaGltbWVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogMi4wMDUsIHN0YXJ0KTtcbiAgICBzaGltR2Fpbi5nYWluLnZhbHVlID0gMC4xODtcblxuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMDUsIHN0YXJ0KTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodm9sdW1lLCBzdGFydCArIDAuMDA4KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDUsIHN0YXJ0ICsgZHVyYXRpb24pO1xuXG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgc2hpbW1lci5jb25uZWN0KHNoaW1HYWluKTtcbiAgICBzaGltR2Fpbi5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICBvc2Muc3RhcnQoc3RhcnQpO1xuICAgIHNoaW1tZXIuc3RhcnQoc3RhcnQpO1xuICAgIG9zYy5zdG9wKHN0YXJ0ICsgZHVyYXRpb24gKyAwLjAyKTtcbiAgICBzaGltbWVyLnN0b3Aoc3RhcnQgKyBkdXJhdGlvbiArIDAuMDIpO1xuICB9XG5cbiAgLyoqXG4gICAqIFN0b3BzIGFueSBhY3RpdmUgY2VsZWJyYXRvcnkgb3JjaGVzdHJhbCBmYW5mYXJlICYgYXBwbGF1c2UgYW5kIHJlc3RvcmVzIEJHTSB2b2x1bWUuXG4gICAqL1xuICBzdG9wQ2VsZWJyYXRpb25GYW5mYXJlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmZhbmZhcmVEdWNrVGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5mYW5mYXJlRHVja1RpbWVyKTtcbiAgICAgIHRoaXMuZmFuZmFyZUR1Y2tUaW1lciA9IG51bGw7XG4gICAgfVxuICAgIGlmICh0aGlzLmZhbmZhcmVNYXN0ZXJHYWluICYmIHRoaXMuY3R4KSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBub3cgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgdGhpcy5mYW5mYXJlTWFzdGVyR2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcyhub3cpO1xuICAgICAgICB0aGlzLmZhbmZhcmVNYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoXG4gICAgICAgICAgTWF0aC5tYXgoMC4wMDAxLCB0aGlzLmZhbmZhcmVNYXN0ZXJHYWluLmdhaW4udmFsdWUpLFxuICAgICAgICAgIG5vd1xuICAgICAgICApO1xuICAgICAgICB0aGlzLmZhbmZhcmVNYXN0ZXJHYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyArIDAuMDYpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZSBjbGVhbnVwIGVycm9yc1xuICAgICAgfVxuICAgICAgdGhpcy5mYW5mYXJlTWFzdGVyR2FpbiA9IG51bGw7XG4gICAgfVxuICAgIHRoaXMuc2V0RmFuZmFyZVBsYXlpbmcoZmFsc2UpO1xuICB9XG5cbiAgLyoqXG4gICAqIFJpY2ggY2VsZWJyYXRvcnkgb3JjaGVzdHJhbCBmYW5mYXJlIChsYXllcmVkIGJyYXNzLCB3YXJtIHN0cmluZyBjaG9yZHMsXG4gICAqIHRpbXBhbmkgYWNjZW50cywgZ2xvY2tlbnNwaWVsIHNoaW1tZXIpIGJsZW5kZWQgd2l0aCBhIHdhcm0gc3RlcmVvIGNyb3dkXG4gICAqIGFwcGxhdXNlIC8gY2hlZXJpbmcgc3dlbGwuIFJlc3BlY3RzIHNmeEVuYWJsZWQgYW5kIGdlbnRseSBkdWNrcyBCR00uXG4gICAqL1xuICBwbGF5Q2VsZWJyYXRpb25GYW5mYXJlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zZnhFbmFibGVkKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSB0aGlzLnVubG9jaygpO1xuXG4gICAgdGhpcy5zdG9wQ2VsZWJyYXRpb25GYW5mYXJlKCk7XG4gICAgdGhpcy52aWJyYXRlKFsyMiwgNDIsIDIyLCA0MiwgMzQsIDUyLCA0OF0pO1xuXG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lICsgMC4wMjtcblxuICAgICAgLy8gTWFzdGVyIGJ1cyB3aXRoIGdlbnRsZSBjb21wcmVzc29yIHNvIGxheWVyZWQgYnJhc3MgKyBzdHJpbmdzICsgYXBwbGF1c2Ugc3RheSB3YXJtICYgY2xlYW5cbiAgICAgIGNvbnN0IG1hc3RlciA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBtYXN0ZXIuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgbm93KTtcbiAgICAgIG1hc3Rlci5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuODIsIG5vdyArIDAuMDQpO1xuICAgICAgbWFzdGVyLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC44Miwgbm93ICsgMy4xKTtcbiAgICAgIG1hc3Rlci5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDA4LCBub3cgKyAzLjg1KTtcblxuICAgICAgY29uc3QgY29tcCA9IGN0eC5jcmVhdGVEeW5hbWljc0NvbXByZXNzb3IoKTtcbiAgICAgIGNvbXAudGhyZXNob2xkLnZhbHVlID0gLTE0O1xuICAgICAgY29tcC5rbmVlLnZhbHVlID0gMTg7XG4gICAgICBjb21wLnJhdGlvLnZhbHVlID0gMy41O1xuICAgICAgY29tcC5hdHRhY2sudmFsdWUgPSAwLjAxO1xuICAgICAgY29tcC5yZWxlYXNlLnZhbHVlID0gMC4yO1xuXG4gICAgICBtYXN0ZXIuY29ubmVjdChjb21wKTtcbiAgICAgIGNvbXAuY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgdGhpcy5mYW5mYXJlTWFzdGVyR2FpbiA9IG1hc3RlcjtcblxuICAgICAgLy8gRHVjayBCR00gZ2VudGx5IHdoaWxlIGZhbmZhcmUgJiBhcHBsYXVzZSBwbGF5XG4gICAgICB0aGlzLnNldEZhbmZhcmVQbGF5aW5nKHRydWUpO1xuICAgICAgdGhpcy5mYW5mYXJlRHVja1RpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICB0aGlzLmZhbmZhcmVEdWNrVGltZXIgPSBudWxsO1xuICAgICAgICBpZiAodGhpcy5mYW5mYXJlTWFzdGVyR2FpbiA9PT0gbWFzdGVyKSB7XG4gICAgICAgICAgdGhpcy5mYW5mYXJlTWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zZXRGYW5mYXJlUGxheWluZyhmYWxzZSk7XG4gICAgICB9LCAzOTAwKTtcblxuICAgICAgLy8gMS4gV2FybSBvcmNoZXN0cmFsIHN0cmluZyBjaG9yZHMgKEMgLT4gRiAtPiBHIC0+IHRyaXVtcGhhbnQgQyBtYWpvcilcbiAgICAgIHRoaXMuc3ludGhTdHJpbmdDaG9yZChtYXN0ZXIsIG5vdyArIDAuMDYsIFsyNjEuNjMsIDMyOS42MywgMzkyLjBdLCAwLjQ1LCAwLjExKTsgLy8gQzQtRTQtRzRcbiAgICAgIHRoaXMuc3ludGhTdHJpbmdDaG9yZChtYXN0ZXIsIG5vdyArIDAuNDgsIFsxNzQuNjEsIDI2MS42MywgMzQ5LjIzLCA0NDAuMF0sIDAuNDQsIDAuMTEpOyAvLyBGIG1ham9yXG4gICAgICB0aGlzLnN5bnRoU3RyaW5nQ2hvcmQobWFzdGVyLCBub3cgKyAwLjksIFsxOTYuMCwgMjkzLjY2LCAzOTIuMCwgNDkzLjg4XSwgMC4zOCwgMC4xMik7IC8vIEcgbWFqb3JcbiAgICAgIHRoaXMuc3ludGhTdHJpbmdDaG9yZChcbiAgICAgICAgbWFzdGVyLFxuICAgICAgICBub3cgKyAxLjI0LFxuICAgICAgICBbMTMwLjgxLCAyNjEuNjMsIDMyOS42MywgMzkyLjAsIDUyMy4yNSwgNjU5LjI1XSxcbiAgICAgICAgMS45NSxcbiAgICAgICAgMC4xNFxuICAgICAgKTsgLy8gR3JhbmQgQyBtYWpvclxuXG4gICAgICAvLyAyLiBOb2JsZSBicmFzcyB0cnVtcGV0IGZhbmZhcmUgbWVsb2R5IChHNCAtPiBDNSAtPiBFNSAtPiBHNSwgRTUgLT4gRzUgLT4gQzYhKVxuICAgICAgY29uc3QgbWVsb2R5OiBBcnJheTx7IHQ6IG51bWJlcjsgZjogbnVtYmVyOyBkdXI6IG51bWJlcjsgdm9sOiBudW1iZXI7IHZpYj86IGJvb2xlYW4gfT4gPSBbXG4gICAgICAgIHsgdDogMC4wLCBmOiAzOTIuMCwgZHVyOiAwLjEzLCB2b2w6IDAuMTUgfSwgLy8gRzRcbiAgICAgICAgeyB0OiAwLjE0LCBmOiA1MjMuMjUsIGR1cjogMC4xNSwgdm9sOiAwLjE4IH0sIC8vIEM1XG4gICAgICAgIHsgdDogMC4zLCBmOiA2NTkuMjUsIGR1cjogMC4xNywgdm9sOiAwLjE5IH0sIC8vIEU1XG4gICAgICAgIHsgdDogMC40OCwgZjogNzgzLjk5LCBkdXI6IDAuMzksIHZvbDogMC4yMSB9LCAvLyBHNVxuICAgICAgICB7IHQ6IDAuOSwgZjogNjU5LjI1LCBkdXI6IDAuMTUsIHZvbDogMC4xOCB9LCAvLyBFNVxuICAgICAgICB7IHQ6IDEuMDYsIGY6IDc4My45OSwgZHVyOiAwLjE4LCB2b2w6IDAuMiB9LCAvLyBHNVxuICAgICAgICB7IHQ6IDEuMjYsIGY6IDEwNDYuNSwgZHVyOiAxLjc1LCB2b2w6IDAuMjQsIHZpYjogdHJ1ZSB9LCAvLyBDNiB0cml1bXBoYW50IGNsaW1heCFcbiAgICAgIF07XG4gICAgICBmb3IgKGNvbnN0IG5vdGUgb2YgbWVsb2R5KSB7XG4gICAgICAgIHRoaXMuc3ludGhCcmFzc05vdGUobWFzdGVyLCBub3cgKyBub3RlLnQsIG5vdGUuZiwgbm90ZS5kdXIsIG5vdGUudm9sLCBub3RlLnZpYik7XG4gICAgICB9XG5cbiAgICAgIC8vIEhhcm1vbnkgaG9ybiBsaW5lIHJlaW5mb3JjaW5nIHRoZSBmYW5mYXJlXG4gICAgICB0aGlzLnN5bnRoQnJhc3NOb3RlKG1hc3Rlciwgbm93ICsgMC40OCwgNTIzLjI1LCAwLjM5LCAwLjExKTsgLy8gQzVcbiAgICAgIHRoaXMuc3ludGhCcmFzc05vdGUobWFzdGVyLCBub3cgKyAxLjA2LCA1ODcuMzMsIDAuMTgsIDAuMTEpOyAvLyBENVxuICAgICAgdGhpcy5zeW50aEJyYXNzTm90ZShtYXN0ZXIsIG5vdyArIDEuMjYsIDY1OS4yNSwgMS43LCAwLjE0LCB0cnVlKTsgLy8gRTVcbiAgICAgIHRoaXMuc3ludGhCcmFzc05vdGUobWFzdGVyLCBub3cgKyAxLjI2LCA3ODMuOTksIDEuNywgMC4xMywgdHJ1ZSk7IC8vIEc1XG5cbiAgICAgIC8vIDMuIE9yY2hlc3RyYWwgdGltcGFuaSBoaXRzIG9uIGtleSBkb3duYmVhdHNcbiAgICAgIHRoaXMuc3ludGhUaW1wYW5pSGl0KG1hc3Rlciwgbm93ICsgMC4xNCwgMTMwLjgxLCAwLjIyKTsgLy8gQzNcbiAgICAgIHRoaXMuc3ludGhUaW1wYW5pSGl0KG1hc3Rlciwgbm93ICsgMC40OCwgMTc0LjYxLCAwLjIyKTsgLy8gRjNcbiAgICAgIHRoaXMuc3ludGhUaW1wYW5pSGl0KG1hc3Rlciwgbm93ICsgMS4wNiwgMTk2LjAsIDAuMjQpOyAvLyBHM1xuICAgICAgdGhpcy5zeW50aFRpbXBhbmlIaXQobWFzdGVyLCBub3cgKyAxLjI2LCAxMzAuODEsIDAuMzIpOyAvLyBDMyBncmFuZCBkb3duYmVhdFxuXG4gICAgICAvLyA0LiBTcGFya2xpbmcgaGFycC9nbG9ja2Vuc3BpZWwgYXNjZW5kaW5nIGFycGVnZ2lvIG9uIHRoZSBjbGltYXhcbiAgICAgIGNvbnN0IHNoaW1tZXJOb3RlcyA9IFs1MjMuMjUsIDY1OS4yNSwgNzgzLjk5LCAxMDQ2LjUsIDEzMTguNTEsIDE1NjcuOTgsIDIwOTMuMF07XG4gICAgICBzaGltbWVyTm90ZXMuZm9yRWFjaCgoZnJlcSwgaSkgPT4ge1xuICAgICAgICB0aGlzLnN5bnRoQ2hpbWVUb05vZGUobWFzdGVyLCBub3cgKyAxLjI4ICsgaSAqIDAuMDY1LCBmcmVxLCAwLjY1LCAwLjA1NSk7XG4gICAgICB9KTtcblxuICAgICAgLy8gNS4gV2FybSBzdGVyZW8gY3Jvd2QgYXBwbGF1c2UgJiBjaGVlcmluZyBzd2VsbFxuICAgICAgdGhpcy5zeW50aENyb3dkQXBwbGF1c2UobWFzdGVyLCBub3cgKyAwLjE4LCAzLjU1LCAwLjM2KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRoaXMuc2V0RmFuZmFyZVBsYXlpbmcoZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3ludGhCcmFzc05vdGUoXG4gICAgZGVzdDogQXVkaW9Ob2RlLFxuICAgIHN0YXJ0OiBudW1iZXIsXG4gICAgZnJlcTogbnVtYmVyLFxuICAgIGR1cmF0aW9uOiBudW1iZXIsXG4gICAgdm9sdW1lOiBudW1iZXIsXG4gICAgd2l0aFZpYnJhdG8gPSBmYWxzZVxuICApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4KSByZXR1cm47XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3Qgb3NjMSA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3Qgb3NjMiA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuXG4gICAgb3NjMS50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICBvc2MyLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgIG9zYzEuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHN0YXJ0KTtcbiAgICBvc2MyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogMS4wMDQ1LCBzdGFydCk7XG5cbiAgICAvLyBXYXJtIGJyYXNzIGZvcm1hbnQgc3dlZXAgKGJyaWdodCBhdHRhY2sgc2V0dGxpbmcgaW50byByaWNoIGhvcm4gc3VzdGFpbilcbiAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICBmaWx0ZXIuUS52YWx1ZSA9IDEuNjtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKE1hdGgubWluKDkwMCwgZnJlcSAqIDEuNCksIHN0YXJ0KTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoTWF0aC5taW4oMzYwMCwgZnJlcSAqIDQuMiksIHN0YXJ0ICsgMC4wNTUpO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShcbiAgICAgIE1hdGgubWluKDIyMDAsIGZyZXEgKiAyLjUpLFxuICAgICAgc3RhcnQgKyBNYXRoLm1heCgwLjEyLCBkdXJhdGlvbiAqIDAuNilcbiAgICApO1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwOCwgc3RhcnQpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh2b2x1bWUsIHN0YXJ0ICsgMC4wMzIpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSh2b2x1bWUgKiAwLjg4LCBzdGFydCArIE1hdGgubWF4KDAuMDQsIGR1cmF0aW9uIC0gMC4xNCkpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwOCwgc3RhcnQgKyBkdXJhdGlvbiArIDAuMDgpO1xuXG4gICAgaWYgKHdpdGhWaWJyYXRvKSB7XG4gICAgICBjb25zdCB2aWIgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgdmliR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICB2aWIudHlwZSA9ICdzaW5lJztcbiAgICAgIHZpYi5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNS40LCBzdGFydCArIDAuMjUpO1xuICAgICAgdmliR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBzdGFydCk7XG4gICAgICB2aWJHYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoZnJlcSAqIDAuMDA4NSwgc3RhcnQgKyAwLjQ1KTtcbiAgICAgIHZpYi5jb25uZWN0KHZpYkdhaW4pO1xuICAgICAgdmliR2Fpbi5jb25uZWN0KG9zYzEuZnJlcXVlbmN5KTtcbiAgICAgIHZpYkdhaW4uY29ubmVjdChvc2MyLmZyZXF1ZW5jeSk7XG4gICAgICB2aWIuc3RhcnQoc3RhcnQpO1xuICAgICAgdmliLnN0b3Aoc3RhcnQgKyBkdXJhdGlvbiArIDAuMTIpO1xuICAgIH1cblxuICAgIG9zYzEuY29ubmVjdChmaWx0ZXIpO1xuICAgIG9zYzIuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChkZXN0KTtcblxuICAgIG9zYzEuc3RhcnQoc3RhcnQpO1xuICAgIG9zYzIuc3RhcnQoc3RhcnQpO1xuICAgIG9zYzEuc3RvcChzdGFydCArIGR1cmF0aW9uICsgMC4xMik7XG4gICAgb3NjMi5zdG9wKHN0YXJ0ICsgZHVyYXRpb24gKyAwLjEyKTtcbiAgfVxuXG4gIHByaXZhdGUgc3ludGhTdHJpbmdDaG9yZChcbiAgICBkZXN0OiBBdWRpb05vZGUsXG4gICAgc3RhcnQ6IG51bWJlcixcbiAgICBmcmVxczogbnVtYmVyW10sXG4gICAgZHVyYXRpb246IG51bWJlcixcbiAgICB2b2x1bWU6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4KSByZXR1cm47XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTY1MCwgc3RhcnQpO1xuICAgIGZpbHRlci5RLnZhbHVlID0gMC43O1xuXG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgY29uc3QgYXRrID0gTWF0aC5taW4oMC4xNCwgZHVyYXRpb24gKiAwLjM1KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDA4LCBzdGFydCk7XG4gICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHZvbHVtZSAvIE1hdGguc3FydChmcmVxcy5sZW5ndGgpLCBzdGFydCArIGF0ayk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKFxuICAgICAgKHZvbHVtZSAvIE1hdGguc3FydChmcmVxcy5sZW5ndGgpKSAqIDAuODUsXG4gICAgICBzdGFydCArIE1hdGgubWF4KGF0aywgZHVyYXRpb24gKiAwLjcpXG4gICAgKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDgsIHN0YXJ0ICsgZHVyYXRpb24gKyAwLjE4KTtcblxuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChkZXN0KTtcblxuICAgIGZvciAoY29uc3QgZiBvZiBmcmVxcykge1xuICAgICAgY29uc3QgbzEgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgbzIgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgbzEudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvMi50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIG8xLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmICogMC45OTcsIHN0YXJ0KTtcbiAgICAgIG8yLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmICogMS4wMDMsIHN0YXJ0KTtcbiAgICAgIGNvbnN0IG8yR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvMkdhaW4uZ2Fpbi52YWx1ZSA9IDAuMjg7XG4gICAgICBvMS5jb25uZWN0KGZpbHRlcik7XG4gICAgICBvMi5jb25uZWN0KG8yR2Fpbik7XG4gICAgICBvMkdhaW4uY29ubmVjdChmaWx0ZXIpO1xuICAgICAgbzEuc3RhcnQoc3RhcnQpO1xuICAgICAgbzIuc3RhcnQoc3RhcnQpO1xuICAgICAgbzEuc3RvcChzdGFydCArIGR1cmF0aW9uICsgMC4yMik7XG4gICAgICBvMi5zdG9wKHN0YXJ0ICsgZHVyYXRpb24gKyAwLjIyKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bnRoVGltcGFuaUhpdChkZXN0OiBBdWRpb05vZGUsIHN0YXJ0OiBudW1iZXIsIGZyZXE6IG51bWJlciwgdm9sdW1lOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3R4KSByZXR1cm47XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEgKiAxLjE4LCBzdGFydCk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKGZyZXEsIHN0YXJ0ICsgMC4wNyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKGZyZXEgKiAwLjk0LCBzdGFydCArIDAuNDIpO1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBzdGFydCk7XG4gICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHZvbHVtZSwgc3RhcnQgKyAwLjAwOCk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDA4LCBzdGFydCArIDAuNDYpO1xuXG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgIG9zYy5zdGFydChzdGFydCk7XG4gICAgb3NjLnN0b3Aoc3RhcnQgKyAwLjUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW50aENoaW1lVG9Ob2RlKFxuICAgIGRlc3Q6IEF1ZGlvTm9kZSxcbiAgICBzdGFydDogbnVtYmVyLFxuICAgIGZyZXE6IG51bWJlcixcbiAgICBkdXJhdGlvbjogbnVtYmVyLFxuICAgIHZvbHVtZTogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICBjb25zdCBvc2MgPSB0aGlzLmN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3Qgc2hpbW1lciA9IHRoaXMuY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgIGNvbnN0IHNoaW1HYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuXG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBzdGFydCk7XG4gICAgc2hpbW1lci50eXBlID0gJ3NpbmUnO1xuICAgIHNoaW1tZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEgKiAyLjAwNCwgc3RhcnQpO1xuICAgIHNoaW1HYWluLmdhaW4udmFsdWUgPSAwLjE2O1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwNSwgc3RhcnQpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh2b2x1bWUsIHN0YXJ0ICsgMC4wMDgpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwNSwgc3RhcnQgKyBkdXJhdGlvbik7XG5cbiAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICBzaGltbWVyLmNvbm5lY3Qoc2hpbUdhaW4pO1xuICAgIHNoaW1HYWluLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuXG4gICAgb3NjLnN0YXJ0KHN0YXJ0KTtcbiAgICBzaGltbWVyLnN0YXJ0KHN0YXJ0KTtcbiAgICBvc2Muc3RvcChzdGFydCArIGR1cmF0aW9uICsgMC4wMik7XG4gICAgc2hpbW1lci5zdG9wKHN0YXJ0ICsgZHVyYXRpb24gKyAwLjAyKTtcbiAgfVxuXG4gIHByaXZhdGUgc3ludGhDcm93ZEFwcGxhdXNlKFxuICAgIGRlc3Q6IEF1ZGlvTm9kZSxcbiAgICBzdGFydDogbnVtYmVyLFxuICAgIGR1cmF0aW9uOiBudW1iZXIsXG4gICAgdm9sdW1lOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGNvbnN0IHNhbXBsZVJhdGUgPSBjdHguc2FtcGxlUmF0ZTtcbiAgICBjb25zdCBsZW5ndGggPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNhbXBsZVJhdGUgKiBkdXJhdGlvbikpO1xuICAgIGNvbnN0IGJ1ZmZlciA9IGN0eC5jcmVhdGVCdWZmZXIoMiwgbGVuZ3RoLCBzYW1wbGVSYXRlKTtcblxuICAgIC8vIERldGVybWluaXN0aWMtZnJpZW5kbHkgb3JnYW5pYyBhcHBsYXVzZTogbGF5ZXJlZCBzdG9jaGFzdGljIGhhbmRjbGFwIGJ1cnN0c1xuICAgIC8vIG92ZXIgYSB3YXJtIGhhbGwgYmVkIHNvIGl0IHNvdW5kcyBsaWtlIGFuIGVudGh1c2lhc3RpYyBhdWRpZW5jZSByYXRoZXIgdGhhbiBmbGF0IHN0YXRpYy5cbiAgICBmb3IgKGxldCBjaCA9IDA7IGNoIDwgMjsgY2grKykge1xuICAgICAgY29uc3QgZGF0YSA9IGJ1ZmZlci5nZXRDaGFubmVsRGF0YShjaCk7XG5cbiAgICAgIC8vIFNvZnQgYW1iaWVudCBoYWxsIG11cm11ciBiYXNlXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIDAuMTY7XG4gICAgICB9XG5cbiAgICAgIC8vIFNjYXR0ZXIgfjM0MCBpbmRpdmlkdWFsIGhhbmRjbGFwcyB3aXRoIG5hdHVyYWwgc3dlbGwgZGVuc2l0eVxuICAgICAgY29uc3QgY2xhcENvdW50ID0gMzQwO1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBjbGFwQ291bnQ7IGMrKykge1xuICAgICAgICAvLyBDb25jZW50cmF0ZSBjbGFwcyBhcm91bmQgdGhlIHRyaXVtcGhhbnQgY2xpbWF4ICh0ID0gMC4yLi4wLjc1IG9mIGR1cmF0aW9uKVxuICAgICAgICBjb25zdCB1ID0gTWF0aC5yYW5kb20oKTtcbiAgICAgICAgY29uc3QgcG9zTm9ybSA9IE1hdGgucG93KHUsIDAuODUpICogMC44ODtcbiAgICAgICAgY29uc3QgaWR4ID0gTWF0aC5mbG9vcihwb3NOb3JtICogbGVuZ3RoKTtcbiAgICAgICAgY29uc3QgY2xhcExlbiA9IE1hdGguZmxvb3Ioc2FtcGxlUmF0ZSAqICgwLjAxOCArIE1hdGgucmFuZG9tKCkgKiAwLjAyNikpO1xuICAgICAgICBjb25zdCBhbXAgPSAwLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuNTU7XG4gICAgICAgIGNvbnN0IGRlY2F5ID0gNyArIE1hdGgucmFuZG9tKCkgKiA5O1xuXG4gICAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgY2xhcExlbiAmJiBpZHggKyBrIDwgbGVuZ3RoOyBrKyspIHtcbiAgICAgICAgICBjb25zdCBlbnYgPSBNYXRoLmV4cCgoLWRlY2F5ICogaykgLyBjbGFwTGVuKTtcbiAgICAgICAgICBkYXRhW2lkeCArIGtdICs9IChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogYW1wICogZW52O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIHNyYy5idWZmZXIgPSBidWZmZXI7XG5cbiAgICAvLyBXYXJtIGF1ZGllbmNlIGJvZHkgYmFuZHBhc3MgKH4xMDUwIEh6KVxuICAgIGNvbnN0IGJvZHlGaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgYm9keUZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBib2R5RmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxMDUwLCBzdGFydCk7XG4gICAgYm9keUZpbHRlci5RLnZhbHVlID0gMC43NTtcblxuICAgIC8vIENyaXNwIHBhbG0tY2xhcCBhaXIgYmFuZHBhc3MgKH4yNDUwIEh6KVxuICAgIGNvbnN0IGNsYXBGaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgY2xhcEZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBjbGFwRmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyNDUwLCBzdGFydCk7XG4gICAgY2xhcEZpbHRlci5RLnZhbHVlID0gMS4wNTtcblxuICAgIGNvbnN0IGJvZHlHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBib2R5R2Fpbi5nYWluLnZhbHVlID0gMC42MjtcbiAgICBjb25zdCBjbGFwR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgY2xhcEdhaW4uZ2Fpbi52YWx1ZSA9IDAuNDI7XG5cbiAgICBjb25zdCBlbnZHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBlbnZHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDA4LCBzdGFydCk7XG4gICAgZW52R2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHZvbHVtZSAqIDAuNTIsIHN0YXJ0ICsgMC41NSk7XG4gICAgZW52R2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHZvbHVtZSwgc3RhcnQgKyAxLjE1KTtcbiAgICBlbnZHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sdW1lICogMC45Miwgc3RhcnQgKyAyLjE1KTtcbiAgICBlbnZHYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDgsIHN0YXJ0ICsgZHVyYXRpb24pO1xuXG4gICAgc3JjLmNvbm5lY3QoYm9keUZpbHRlcik7XG4gICAgc3JjLmNvbm5lY3QoY2xhcEZpbHRlcik7XG4gICAgYm9keUZpbHRlci5jb25uZWN0KGJvZHlHYWluKTtcbiAgICBjbGFwRmlsdGVyLmNvbm5lY3QoY2xhcEdhaW4pO1xuICAgIGJvZHlHYWluLmNvbm5lY3QoZW52R2Fpbik7XG4gICAgY2xhcEdhaW4uY29ubmVjdChlbnZHYWluKTtcbiAgICBlbnZHYWluLmNvbm5lY3QoZGVzdCk7XG5cbiAgICBzcmMuc3RhcnQoc3RhcnQpO1xuICAgIHNyYy5zdG9wKHN0YXJ0ICsgZHVyYXRpb24gKyAwLjA0KTtcbiAgfVxuXG4gIHByaXZhdGUgbGFzdERyYWdTb3VuZFRpbWUgPSAwO1xuICBwcml2YXRlIGxhc3RQbGFjZUNsYWNrVGltZSA9IDA7XG5cbiAgLyoqXG4gICAqIFN1YnRsZSB0YWN0aWxlIHdvb2RlbiBsaWZ0ICYgZmVsdC1yZWxlYXNlIHNvdW5kIHdoZW4gcGlja2luZyB1cCBhIGNoZXNzIHBpZWNlLlxuICAgKi9cbiAgcGxheVBpZWNlUGlja3VwKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zZnhFbmFibGVkKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSB0aGlzLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcblxuICAgIHRyeSB7XG4gICAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZSArIDAuMDA0O1xuXG4gICAgICAvLyBTb2Z0IGhvbGxvdyB3b29kZW4gdGFwICh1cHdhcmQgbWljcm8tcGl0Y2ggbGlmdClcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgIGNvbnN0IGJhc2UgPSAyNzAgKyBNYXRoLnJhbmRvbSgpICogMzU7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGJhc2UsIG5vdyk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoYmFzZSAqIDEuMzgsIG5vdyArIDAuMDI4KTtcblxuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwOCwgbm93KTtcbiAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjA5LCBub3cgKyAwLjAwNCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDgsIG5vdyArIDAuMDM2KTtcblxuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIG9zYy5zdGFydChub3cpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgMC4wNDIpO1xuXG4gICAgICAvLyBXaGlzcGVyLXNvZnQgZmVsdCBicnVzaCB0cmFuc2llbnRcbiAgICAgIHRoaXMuc3ludGhGaWx0ZXJlZE5vaXNlQnVyc3Qobm93LCAwLjAzMiwgMTI1MCwgMS40LCAwLjA0NSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgc3ludGhlc2lzIGVycm9yc1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBUaHJvdHRsZWQgc3VidGxlIGZlbHQtb24td29vZCBnbGlkZSArIG9jY2FzaW9uYWwgdGlueSB3b29kIGdyYWluIGNyZWFrIHdoaWxlIGRyYWdnaW5nIGEgcGllY2UuXG4gICAqL1xuICBwbGF5UGllY2VEcmFnU2xpZGUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNmeEVuYWJsZWQpIHJldHVybjtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHRoaXMudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93TXMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBpZiAobm93TXMgLSB0aGlzLmxhc3REcmFnU291bmRUaW1lIDwgMTQwKSByZXR1cm47XG4gICAgdGhpcy5sYXN0RHJhZ1NvdW5kVGltZSA9IG5vd01zO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lICsgMC4wMDM7XG4gICAgICBjb25zdCBjZW50ZXIgPSA4MjAgKyBNYXRoLnJhbmRvbSgpICogMjYwO1xuICAgICAgdGhpcy5zeW50aEZpbHRlcmVkTm9pc2VCdXJzdChub3csIDAuMDQyLCBjZW50ZXIsIDIuMCwgMC4wMzgpO1xuXG4gICAgICAvLyBTdWJ0bGUgbWljcm8gd29vZCBncmFpbiByZXNvbmFuY2UgKH4zNSUgY2hhbmNlKVxuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjM1KSB7XG4gICAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgICAgY29uc3QgZjAgPSAxNDUgKyBNYXRoLnJhbmRvbSgpICogNDU7XG4gICAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZjAsIG5vdyk7XG4gICAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShmMCAqIDAuODYsIG5vdyArIDAuMDU1KTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwNSwgbm93KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMDIyLCBub3cgKyAwLjAxMik7XG4gICAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwNSwgbm93ICsgMC4wNik7XG4gICAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgICAgIG9zYy5zdG9wKG5vdyArIDAuMDY1KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZVxuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBUYWN0aWxlIGhhcmR3b29kIHBpZWNlIGNsYWNrIHdoZW4gcGxhY2luZyBhIHBpZWNlIG9uIHRoZSBib2FyZC5cbiAgICogUmVzcGVjdHMgc2Z4RW5hYmxlZCBhbmQgdG9uZXMgZG93biB2b2x1bWUgJiBmcmVxdWVuY3kgZHVyaW5nIDV4LzEweCBBdXRvLUJvdCBzcGVlZHMuXG4gICAqL1xuICBwbGF5UGllY2VQbGFjZShvcHRzPzogeyBzcGVlZFNjYWxlPzogMSB8IDUgfCAxMDsgaXNDYXB0dXJlPzogYm9vbGVhbiB9KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNmeEVuYWJsZWQpIHJldHVybjtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHRoaXMudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgc3BlZWRTY2FsZSA9IG9wdHM/LnNwZWVkU2NhbGUgPz8gMTtcbiAgICBjb25zdCB0aHJvdHRsZU1zID0gc3BlZWRTY2FsZSA9PT0gMTAgPyAxODUgOiBzcGVlZFNjYWxlID09PSA1ID8gMTI1IDogMjU7XG4gICAgY29uc3Qgbm93TXMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBpZiAobm93TXMgLSB0aGlzLmxhc3RQbGFjZUNsYWNrVGltZSA8IHRocm90dGxlTXMpIHJldHVybjtcbiAgICB0aGlzLmxhc3RQbGFjZUNsYWNrVGltZSA9IG5vd01zO1xuXG4gICAgY29uc3Qgdm9sU2NhbGUgPSBzcGVlZFNjYWxlID09PSAxMCA/IDAuMjQgOiBzcGVlZFNjYWxlID09PSA1ID8gMC40OCA6IDEuMDtcblxuICAgIHRyeSB7XG4gICAgICBjb25zdCBjdHggPSB0aGlzLmN0eDtcbiAgICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZSArIDAuMDAzO1xuICAgICAgY29uc3QgcGl0Y2hKaXR0ZXIgPSAwLjk0ICsgTWF0aC5yYW5kb20oKSAqIDAuMTI7XG5cbiAgICAgIC8vIDEuIFJlc29uYW50IGhhcmR3b29kIGJvZHkga25vY2sgKH4zNDBIeiAtPiAxMzBIeilcbiAgICAgIGNvbnN0IGJvZHlPc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgYm9keUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYm9keU9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgIGJvZHlPc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKChvcHRzPy5pc0NhcHR1cmUgPyAzOTAgOiAzNDApICogcGl0Y2hKaXR0ZXIsIG5vdyk7XG4gICAgICBib2R5T3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDEyNSAqIHBpdGNoSml0dGVyLCBub3cgKyAwLjA0OCk7XG5cbiAgICAgIGJvZHlHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyk7XG4gICAgICBib2R5R2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKChvcHRzPy5pc0NhcHR1cmUgPyAwLjE5IDogMC4xNSkgKiB2b2xTY2FsZSwgbm93ICsgMC4wMDMpO1xuICAgICAgYm9keUdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwOCwgbm93ICsgMC4wNTgpO1xuXG4gICAgICBib2R5T3NjLmNvbm5lY3QoYm9keUdhaW4pO1xuICAgICAgYm9keUdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgYm9keU9zYy5zdGFydChub3cpO1xuICAgICAgYm9keU9zYy5zdG9wKG5vdyArIDAuMDY1KTtcblxuICAgICAgLy8gMi4gQ3Jpc3Agd29vZGVuIGNsaWNrIHRyYW5zaWVudCAofjE1MDBIeiBiYW5kcGFzcyBub2lzZSBidXJzdClcbiAgICAgIHRoaXMuc3ludGhGaWx0ZXJlZE5vaXNlQnVyc3QoXG4gICAgICAgIG5vdyxcbiAgICAgICAgMC4wMjIsXG4gICAgICAgIChvcHRzPy5pc0NhcHR1cmUgPyAxODUwIDogMTQ4MCkgKiBwaXRjaEppdHRlcixcbiAgICAgICAgMi4yLFxuICAgICAgICAob3B0cz8uaXNDYXB0dXJlID8gMC4xNCA6IDAuMTEpICogdm9sU2NhbGVcbiAgICAgICk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmVcbiAgICB9XG4gIH1cblxuICAvKipcbiAgICogVWx0cmEtc3VidGxlIGFtYmllbnQgdGFibGV0b3Agd29vZCBjcmVhayBmb3IgY296eSBwaHlzaWNhbCBjaGVzcyByb29tIGF0bW9zcGhlcmUuXG4gICAqIFJlc3BlY3RzIHNmeEVuYWJsZWQgYW5kIHN0YXlzIHZlcnkgcXVpZXQgc28gaXQgbmV2ZXIgZGlzdHJhY3RzIGZyb20gbXVzaWMgb3IgbmFycmF0aW9uLlxuICAgKi9cbiAgcGxheUFtYmllbnRXb29kQ3JlYWsoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNmeEVuYWJsZWQpIHJldHVybjtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQgfHwgIXRoaXMuY3R4IHx8IHRoaXMuY3R4LnN0YXRlICE9PSAncnVubmluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy52b2ljZVBsYXlpbmcgfHwgdGhpcy5mYW5mYXJlUGxheWluZykgcmV0dXJuO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lICsgMC4wMTtcbiAgICAgIGNvbnN0IGR1ciA9IDAuMzQgKyBNYXRoLnJhbmRvbSgpICogMC4yNDtcblxuICAgICAgLy8gV2FybSBsb3cgd29vZHkgcmVzb25hbmNlIHN3ZWVwaW5nIGdlbnRseSBsaWtlIGFnZWQgb2FrIHNldHRsaW5nXG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG5cbiAgICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIGNvbnN0IGZTdGFydCA9IDExOCArIE1hdGgucmFuZG9tKCkgKiAzODtcbiAgICAgIGNvbnN0IGZNaWQgPSBmU3RhcnQgKiAoMS4yMiArIE1hdGgucmFuZG9tKCkgKiAwLjI0KTtcbiAgICAgIGNvbnN0IGZFbmQgPSBmU3RhcnQgKiAwLjg4O1xuXG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZTdGFydCwgbm93KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShmTWlkLCBub3cgKyBkdXIgKiAwLjQ4KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShmRW5kLCBub3cgKyBkdXIpO1xuXG4gICAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDQyMCArIE1hdGgucmFuZG9tKCkgKiAxNDAsIG5vdyk7XG4gICAgICBmaWx0ZXIuUS52YWx1ZSA9IDMuMjtcblxuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwNCwgbm93KTtcbiAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjAzMiwgbm93ICsgZHVyICogMC4yOCk7XG4gICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4wMTgsIG5vdyArIGR1ciAqIDAuNjUpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDA0LCBub3cgKyBkdXIpO1xuXG4gICAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcblxuICAgICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgICBvc2Muc3RvcChub3cgKyBkdXIgKyAwLjAyKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3ludGhGaWx0ZXJlZE5vaXNlQnVyc3QoXG4gICAgc3RhcnQ6IG51bWJlcixcbiAgICBkdXJhdGlvbjogbnVtYmVyLFxuICAgIGNlbnRlckZyZXE6IG51bWJlcixcbiAgICBxOiBudW1iZXIsXG4gICAgdm9sdW1lOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCkgcmV0dXJuO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4O1xuICAgIGNvbnN0IGxlbmd0aCA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiBkdXJhdGlvbikpO1xuICAgIGNvbnN0IGJ1ZmZlciA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgbGVuZ3RoLCBjdHguc2FtcGxlUmF0ZSk7XG4gICAgY29uc3QgZGF0YSA9IGJ1ZmZlci5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBlbnYgPSBNYXRoLmV4cCgoLTYuNSAqIGkpIC8gbGVuZ3RoKTtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGVudjtcbiAgICB9XG5cbiAgICBjb25zdCBzcmMgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgc3JjLmJ1ZmZlciA9IGJ1ZmZlcjtcblxuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShjZW50ZXJGcmVxLCBzdGFydCk7XG4gICAgZmlsdGVyLlEudmFsdWUgPSBxO1xuXG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKHZvbHVtZSwgc3RhcnQpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwNiwgc3RhcnQgKyBkdXJhdGlvbik7XG5cbiAgICBzcmMuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgIHNyYy5zdGFydChzdGFydCk7XG4gICAgc3JjLnN0b3Aoc3RhcnQgKyBkdXJhdGlvbiArIDAuMDEpO1xuICB9XG5cbiAgc2V0TXVzaWNFbmFibGVkKGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11c2ljRW5hYmxlZCA9IGVuYWJsZWQ7XG4gICAgaWYgKCF0aGlzLmJnbUVsICYmIGVuYWJsZWQgJiYgdGhpcy51bmxvY2tlZCkge1xuICAgICAgdGhpcy5pbml0QmdtKCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmJnbUVsKSB7XG4gICAgICBpZiAoZW5hYmxlZCAmJiB0aGlzLnVubG9ja2VkKSB7XG4gICAgICAgIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYmdtRWwucGF1c2UoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBzZXRTZnhFbmFibGVkKGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNmeEVuYWJsZWQgPSBlbmFibGVkO1xuICAgIGlmICghZW5hYmxlZCkge1xuICAgICAgdGhpcy5zdG9wQ2VsZWJyYXRpb25GYW5mYXJlKCk7XG4gICAgfVxuICB9XG5cbiAgc2V0Vm9pY2VFbmFibGVkKGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnZvaWNlRW5hYmxlZCA9IGVuYWJsZWQ7XG4gICAgaWYgKCFlbmFibGVkKSB7XG4gICAgICB0aGlzLnN0b3BDb2FjaFNwZWVjaCgpO1xuICAgIH1cbiAgfVxuXG4gIHNldFZvaWNlVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy52b2ljZVZvbHVtZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHZvbHVtZSkpO1xuICAgIGlmICh0aGlzLnZvaWNlRWwpIHtcbiAgICAgIHRoaXMudm9pY2VFbC52b2x1bWUgPSB0aGlzLnZvaWNlVm9sdW1lO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9NYW5hZ2VyKCk7XG4iLCAiaW1wb3J0IHR5cGUgeyBDb2xvciwgR2FtZVJlc3VsdCwgTW92ZSwgUGllY2UsIFBpZWNlVHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU1RBUlRJTkdfRkVOID0gJ3JuYnFrYm5yL3BwcHBwcHBwLzgvOC84LzgvUFBQUFBQUFAvUk5CUUtCTlIgdyBLUWtxIC0gMCAxJztcblxuZXhwb3J0IGNvbnN0IEZJTEVTID0gWydhJywgJ2InLCAnYycsICdkJywgJ2UnLCAnZicsICdnJywgJ2gnXSBhcyBjb25zdDtcbmV4cG9ydCBjb25zdCBQSUVDRV9WQUxVRVM6IFJlY29yZDxQaWVjZVR5cGUsIG51bWJlcj4gPSB7XG4gIHA6IDEsXG4gIG46IDMsXG4gIGI6IDMsXG4gIHI6IDUsXG4gIHE6IDksXG4gIGs6IDAsXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIENhc3RsaW5nUmlnaHRzIHtcbiAgd0s6IGJvb2xlYW47XG4gIHdROiBib29sZWFuO1xuICBiSzogYm9vbGVhbjtcbiAgYlE6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBIaXN0b3J5U25hcHNob3Qge1xuICBtb3ZlOiBNb3ZlO1xuICBjYXN0bGluZzogQ2FzdGxpbmdSaWdodHM7XG4gIGVuUGFzc2FudDogbnVtYmVyIHwgbnVsbDtcbiAgaGFsZk1vdmVDbG9jazogbnVtYmVyO1xuICBmdWxsTW92ZU51bWJlcjogbnVtYmVyO1xuICBwb3NpdGlvbktleTogc3RyaW5nO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3FUb0Nvb3JkcyhzcTogbnVtYmVyKTogeyByOiBudW1iZXI7IGM6IG51bWJlciB9IHtcbiAgcmV0dXJuIHsgcjogc3EgPj4gMywgYzogc3EgJiA3IH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb29yZHNUb1NxKHI6IG51bWJlciwgYzogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIChyIDw8IDMpIHwgYztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNxVG9BbGcoc3E6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IHsgciwgYyB9ID0gc3FUb0Nvb3JkcyhzcSk7XG4gIHJldHVybiBgJHtGSUxFU1tjXX0kezggLSByfWA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhbGdUb1NxKGFsZzogc3RyaW5nKTogbnVtYmVyIHtcbiAgY29uc3QgYyA9IGFsZy5jaGFyQ29kZUF0KDApIC0gOTc7XG4gIGNvbnN0IHIgPSA4IC0gcGFyc2VJbnQoYWxnWzFdLCAxMCk7XG4gIHJldHVybiBjb29yZHNUb1NxKHIsIGMpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbW92ZVRvVWNpKG06IE1vdmUpOiBzdHJpbmcge1xuICByZXR1cm4gc3FUb0FsZyhtLmZyb20pICsgc3FUb0FsZyhtLnRvKSArIChtLnByb21vdGlvbiA/PyAnJyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcHBDb2xvcihjOiBDb2xvcik6IENvbG9yIHtcbiAgcmV0dXJuIGMgPT09ICd3JyA/ICdiJyA6ICd3Jztcbn1cblxuZXhwb3J0IGNsYXNzIENoZXNzRW5naW5lIHtcbiAgYm9hcmQ6IChQaWVjZSB8IG51bGwpW10gPSBuZXcgQXJyYXkoNjQpLmZpbGwobnVsbCk7XG4gIHR1cm46IENvbG9yID0gJ3cnO1xuICBjYXN0bGluZzogQ2FzdGxpbmdSaWdodHMgPSB7IHdLOiB0cnVlLCB3UTogdHJ1ZSwgYks6IHRydWUsIGJROiB0cnVlIH07XG4gIGVuUGFzc2FudDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIGhhbGZNb3ZlQ2xvY2sgPSAwO1xuICBmdWxsTW92ZU51bWJlciA9IDE7XG4gIGhpc3Rvcnk6IEhpc3RvcnlTbmFwc2hvdFtdID0gW107XG4gIHBvc2l0aW9uQ291bnRzOiBNYXA8c3RyaW5nLCBudW1iZXI+ID0gbmV3IE1hcCgpO1xuXG4gIGNvbnN0cnVjdG9yKGZlbjogc3RyaW5nID0gU1RBUlRJTkdfRkVOKSB7XG4gICAgdGhpcy5sb2FkRmVuKGZlbik7XG4gIH1cblxuICBsb2FkRmVuKGZlbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5ib2FyZC5maWxsKG51bGwpO1xuICAgIHRoaXMuaGlzdG9yeSA9IFtdO1xuICAgIHRoaXMucG9zaXRpb25Db3VudHMuY2xlYXIoKTtcblxuICAgIGNvbnN0IHBhcnRzID0gZmVuLnRyaW0oKS5zcGxpdCgvXFxzKy8pO1xuICAgIGNvbnN0IHJvd3MgPSBwYXJ0c1swXS5zcGxpdCgnLycpO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgODsgcisrKSB7XG4gICAgICBsZXQgYyA9IDA7XG4gICAgICBmb3IgKGNvbnN0IGNoIG9mIHJvd3Nbcl0pIHtcbiAgICAgICAgaWYgKGNoID49ICcxJyAmJiBjaCA8PSAnOCcpIHtcbiAgICAgICAgICBjICs9IHBhcnNlSW50KGNoLCAxMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgY29sb3I6IENvbG9yID0gY2ggPT09IGNoLnRvVXBwZXJDYXNlKCkgPyAndycgOiAnYic7XG4gICAgICAgICAgY29uc3QgdHlwZSA9IGNoLnRvTG93ZXJDYXNlKCkgYXMgUGllY2VUeXBlO1xuICAgICAgICAgIHRoaXMuYm9hcmRbY29vcmRzVG9TcShyLCBjKV0gPSB7IHR5cGUsIGNvbG9yIH07XG4gICAgICAgICAgYysrO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy50dXJuID0gcGFydHNbMV0gPT09ICdiJyA/ICdiJyA6ICd3JztcblxuICAgIGNvbnN0IGNhc3QgPSBwYXJ0c1syXSA/PyAnLSc7XG4gICAgdGhpcy5jYXN0bGluZyA9IHtcbiAgICAgIHdLOiBjYXN0LmluY2x1ZGVzKCdLJyksXG4gICAgICB3UTogY2FzdC5pbmNsdWRlcygnUScpLFxuICAgICAgYks6IGNhc3QuaW5jbHVkZXMoJ2snKSxcbiAgICAgIGJROiBjYXN0LmluY2x1ZGVzKCdxJyksXG4gICAgfTtcblxuICAgIHRoaXMuZW5QYXNzYW50ID0gcGFydHNbM10gJiYgcGFydHNbM10gIT09ICctJyA/IGFsZ1RvU3EocGFydHNbM10pIDogbnVsbDtcbiAgICB0aGlzLmhhbGZNb3ZlQ2xvY2sgPSBwYXJ0c1s0XSA/IHBhcnNlSW50KHBhcnRzWzRdLCAxMCkgfHwgMCA6IDA7XG4gICAgdGhpcy5mdWxsTW92ZU51bWJlciA9IHBhcnRzWzVdID8gcGFyc2VJbnQocGFydHNbNV0sIDEwKSB8fCAxIDogMTtcblxuICAgIGNvbnN0IGtleSA9IHRoaXMuZ2V0UG9zaXRpb25LZXkoKTtcbiAgICB0aGlzLnBvc2l0aW9uQ291bnRzLnNldChrZXksIDEpO1xuICB9XG5cbiAgdG9GZW4oKTogc3RyaW5nIHtcbiAgICBsZXQgcm93cyA9ICcnO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgODsgcisrKSB7XG4gICAgICBsZXQgZW1wdHkgPSAwO1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCA4OyBjKyspIHtcbiAgICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbY29vcmRzVG9TcShyLCBjKV07XG4gICAgICAgIGlmICghcCkge1xuICAgICAgICAgIGVtcHR5Kys7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaWYgKGVtcHR5ID4gMCkge1xuICAgICAgICAgICAgcm93cyArPSBlbXB0eTtcbiAgICAgICAgICAgIGVtcHR5ID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgICAgcm93cyArPSBwLmNvbG9yID09PSAndycgPyBwLnR5cGUudG9VcHBlckNhc2UoKSA6IHAudHlwZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKGVtcHR5ID4gMCkgcm93cyArPSBlbXB0eTtcbiAgICAgIGlmIChyIDwgNykgcm93cyArPSAnLyc7XG4gICAgfVxuICAgIGxldCBjYXN0ID0gJyc7XG4gICAgaWYgKHRoaXMuY2FzdGxpbmcud0spIGNhc3QgKz0gJ0snO1xuICAgIGlmICh0aGlzLmNhc3RsaW5nLndRKSBjYXN0ICs9ICdRJztcbiAgICBpZiAodGhpcy5jYXN0bGluZy5iSykgY2FzdCArPSAnayc7XG4gICAgaWYgKHRoaXMuY2FzdGxpbmcuYlEpIGNhc3QgKz0gJ3EnO1xuICAgIGlmICghY2FzdCkgY2FzdCA9ICctJztcbiAgICBjb25zdCBlcCA9IHRoaXMuZW5QYXNzYW50ICE9PSBudWxsID8gc3FUb0FsZyh0aGlzLmVuUGFzc2FudCkgOiAnLSc7XG4gICAgcmV0dXJuIGAke3Jvd3N9ICR7dGhpcy50dXJufSAke2Nhc3R9ICR7ZXB9ICR7dGhpcy5oYWxmTW92ZUNsb2NrfSAke3RoaXMuZnVsbE1vdmVOdW1iZXJ9YDtcbiAgfVxuXG4gIGdldFBvc2l0aW9uS2V5KCk6IHN0cmluZyB7XG4gICAgbGV0IHMgPSAnJztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW2ldO1xuICAgICAgcyArPSBwID8gKHAuY29sb3IgPT09ICd3JyA/IHAudHlwZS50b1VwcGVyQ2FzZSgpIDogcC50eXBlKSA6ICcuJztcbiAgICB9XG4gICAgY29uc3QgYyA9XG4gICAgICAodGhpcy5jYXN0bGluZy53SyA/ICdLJyA6ICcnKSArXG4gICAgICAodGhpcy5jYXN0bGluZy53USA/ICdRJyA6ICcnKSArXG4gICAgICAodGhpcy5jYXN0bGluZy5iSyA/ICdrJyA6ICcnKSArXG4gICAgICAodGhpcy5jYXN0bGluZy5iUSA/ICdxJyA6ICcnKTtcbiAgICByZXR1cm4gYCR7c318JHt0aGlzLnR1cm59fCR7Y318JHt0aGlzLmVuUGFzc2FudCA/PyAnLSd9YDtcbiAgfVxuXG4gIGNsb25lKCk6IENoZXNzRW5naW5lIHtcbiAgICBjb25zdCBjb3B5ID0gbmV3IENoZXNzRW5naW5lKHRoaXMudG9GZW4oKSk7XG4gICAgY29weS5wb3NpdGlvbkNvdW50cyA9IG5ldyBNYXAodGhpcy5wb3NpdGlvbkNvdW50cyk7XG4gICAgcmV0dXJuIGNvcHk7XG4gIH1cblxuICBmaW5kS2luZyhjb2xvcjogQ29sb3IpOiBudW1iZXIge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjQ7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbaV07XG4gICAgICBpZiAocCAmJiBwLnR5cGUgPT09ICdrJyAmJiBwLmNvbG9yID09PSBjb2xvcikgcmV0dXJuIGk7XG4gICAgfVxuICAgIHJldHVybiAtMTtcbiAgfVxuXG4gIGlzU3F1YXJlQXR0YWNrZWQoc3E6IG51bWJlciwgYnlDb2xvcjogQ29sb3IpOiBib29sZWFuIHtcbiAgICBjb25zdCB7IHIsIGMgfSA9IHNxVG9Db29yZHMoc3EpO1xuXG4gICAgLy8gUGF3biBhdHRhY2tzXG4gICAgY29uc3QgcGF3bkRpciA9IGJ5Q29sb3IgPT09ICd3JyA/IDEgOiAtMTtcbiAgICBjb25zdCBwciA9IHIgKyBwYXduRGlyO1xuICAgIGlmIChwciA+PSAwICYmIHByIDwgOCkge1xuICAgICAgaWYgKGMgPiAwKSB7XG4gICAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW2Nvb3Jkc1RvU3EocHIsIGMgLSAxKV07XG4gICAgICAgIGlmIChwICYmIHAuY29sb3IgPT09IGJ5Q29sb3IgJiYgcC50eXBlID09PSAncCcpIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKGMgPCA3KSB7XG4gICAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW2Nvb3Jkc1RvU3EocHIsIGMgKyAxKV07XG4gICAgICAgIGlmIChwICYmIHAuY29sb3IgPT09IGJ5Q29sb3IgJiYgcC50eXBlID09PSAncCcpIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEtuaWdodCBhdHRhY2tzXG4gICAgY29uc3Qga25PZmZzZXRzID0gW1xuICAgICAgWy0yLCAtMV0sIFstMiwgMV0sIFstMSwgLTJdLCBbLTEsIDJdLFxuICAgICAgWzEsIC0yXSwgWzEsIDJdLCBbMiwgLTFdLCBbMiwgMV0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IFtkciwgZGNdIG9mIGtuT2Zmc2V0cykge1xuICAgICAgY29uc3QgbnIgPSByICsgZHI7XG4gICAgICBjb25zdCBuYyA9IGMgKyBkYztcbiAgICAgIGlmIChuciA+PSAwICYmIG5yIDwgOCAmJiBuYyA+PSAwICYmIG5jIDwgOCkge1xuICAgICAgICBjb25zdCBwID0gdGhpcy5ib2FyZFtjb29yZHNUb1NxKG5yLCBuYyldO1xuICAgICAgICBpZiAocCAmJiBwLmNvbG9yID09PSBieUNvbG9yICYmIHAudHlwZSA9PT0gJ24nKSByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBLaW5nIGF0dGFja3NcbiAgICBmb3IgKGxldCBkciA9IC0xOyBkciA8PSAxOyBkcisrKSB7XG4gICAgICBmb3IgKGxldCBkYyA9IC0xOyBkYyA8PSAxOyBkYysrKSB7XG4gICAgICAgIGlmIChkciA9PT0gMCAmJiBkYyA9PT0gMCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IG5yID0gciArIGRyO1xuICAgICAgICBjb25zdCBuYyA9IGMgKyBkYztcbiAgICAgICAgaWYgKG5yID49IDAgJiYgbnIgPCA4ICYmIG5jID49IDAgJiYgbmMgPCA4KSB7XG4gICAgICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbY29vcmRzVG9TcShuciwgbmMpXTtcbiAgICAgICAgICBpZiAocCAmJiBwLmNvbG9yID09PSBieUNvbG9yICYmIHAudHlwZSA9PT0gJ2snKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNsaWRpbmcgc3RyYWlnaHQgKFJvb2sgLyBRdWVlbilcbiAgICBjb25zdCBzdHJhaWdodERpcnMgPSBbWy0xLCAwXSwgWzEsIDBdLCBbMCwgLTFdLCBbMCwgMV1dO1xuICAgIGZvciAoY29uc3QgW2RyLCBkY10gb2Ygc3RyYWlnaHREaXJzKSB7XG4gICAgICBsZXQgbnIgPSByICsgZHI7XG4gICAgICBsZXQgbmMgPSBjICsgZGM7XG4gICAgICB3aGlsZSAobnIgPj0gMCAmJiBuciA8IDggJiYgbmMgPj0gMCAmJiBuYyA8IDgpIHtcbiAgICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbY29vcmRzVG9TcShuciwgbmMpXTtcbiAgICAgICAgaWYgKHApIHtcbiAgICAgICAgICBpZiAocC5jb2xvciA9PT0gYnlDb2xvciAmJiAocC50eXBlID09PSAncicgfHwgcC50eXBlID09PSAncScpKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBuciArPSBkcjtcbiAgICAgICAgbmMgKz0gZGM7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2xpZGluZyBkaWFnb25hbCAoQmlzaG9wIC8gUXVlZW4pXG4gICAgY29uc3QgZGlhZ0RpcnMgPSBbWy0xLCAtMV0sIFstMSwgMV0sIFsxLCAtMV0sIFsxLCAxXV07XG4gICAgZm9yIChjb25zdCBbZHIsIGRjXSBvZiBkaWFnRGlycykge1xuICAgICAgbGV0IG5yID0gciArIGRyO1xuICAgICAgbGV0IG5jID0gYyArIGRjO1xuICAgICAgd2hpbGUgKG5yID49IDAgJiYgbnIgPCA4ICYmIG5jID49IDAgJiYgbmMgPCA4KSB7XG4gICAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW2Nvb3Jkc1RvU3EobnIsIG5jKV07XG4gICAgICAgIGlmIChwKSB7XG4gICAgICAgICAgaWYgKHAuY29sb3IgPT09IGJ5Q29sb3IgJiYgKHAudHlwZSA9PT0gJ2InIHx8IHAudHlwZSA9PT0gJ3EnKSkgcmV0dXJuIHRydWU7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgbnIgKz0gZHI7XG4gICAgICAgIG5jICs9IGRjO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIGlzSW5DaGVjayhjb2xvcjogQ29sb3IgPSB0aGlzLnR1cm4pOiBib29sZWFuIHtcbiAgICBjb25zdCBrU3EgPSB0aGlzLmZpbmRLaW5nKGNvbG9yKTtcbiAgICBpZiAoa1NxIDwgMCkgcmV0dXJuIGZhbHNlO1xuICAgIHJldHVybiB0aGlzLmlzU3F1YXJlQXR0YWNrZWQoa1NxLCBvcHBDb2xvcihjb2xvcikpO1xuICB9XG5cbiAgZ2VuZXJhdGVQc2V1ZG9MZWdhbE1vdmVzKGNvbG9yOiBDb2xvciA9IHRoaXMudHVybik6IE1vdmVbXSB7XG4gICAgY29uc3QgbW92ZXM6IE1vdmVbXSA9IFtdO1xuICAgIGNvbnN0IGVuZW15ID0gb3BwQ29sb3IoY29sb3IpO1xuXG4gICAgZm9yIChsZXQgc3EgPSAwOyBzcSA8IDY0OyBzcSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5ib2FyZFtzcV07XG4gICAgICBpZiAoIXAgfHwgcC5jb2xvciAhPT0gY29sb3IpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgeyByLCBjIH0gPSBzcVRvQ29vcmRzKHNxKTtcblxuICAgICAgaWYgKHAudHlwZSA9PT0gJ3AnKSB7XG4gICAgICAgIGNvbnN0IGRpciA9IGNvbG9yID09PSAndycgPyAtMSA6IDE7XG4gICAgICAgIGNvbnN0IHN0YXJ0Um93ID0gY29sb3IgPT09ICd3JyA/IDYgOiAxO1xuICAgICAgICBjb25zdCBwcm9tb1JvdyA9IGNvbG9yID09PSAndycgPyAwIDogNztcbiAgICAgICAgY29uc3QgbmV4dFIgPSByICsgZGlyO1xuXG4gICAgICAgIGlmIChuZXh0UiA+PSAwICYmIG5leHRSIDwgOCkge1xuICAgICAgICAgIC8vIFNpbmdsZSBzdGVwXG4gICAgICAgICAgY29uc3Qgb25lU3EgPSBjb29yZHNUb1NxKG5leHRSLCBjKTtcbiAgICAgICAgICBpZiAoIXRoaXMuYm9hcmRbb25lU3FdKSB7XG4gICAgICAgICAgICBpZiAobmV4dFIgPT09IHByb21vUm93KSB7XG4gICAgICAgICAgICAgIGZvciAoY29uc3QgcHJvbW8gb2YgWydxJywgJ3InLCAnYicsICduJ10gYXMgUGllY2VUeXBlW10pIHtcbiAgICAgICAgICAgICAgICBtb3Zlcy5wdXNoKHsgZnJvbTogc3EsIHRvOiBvbmVTcSwgcGllY2U6ICdwJywgY29sb3IsIHByb21vdGlvbjogcHJvbW8gfSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIG1vdmVzLnB1c2goeyBmcm9tOiBzcSwgdG86IG9uZVNxLCBwaWVjZTogJ3AnLCBjb2xvciB9KTtcbiAgICAgICAgICAgICAgLy8gRG91YmxlIHN0ZXBcbiAgICAgICAgICAgICAgaWYgKHIgPT09IHN0YXJ0Um93KSB7XG4gICAgICAgICAgICAgICAgY29uc3QgdHdvU3EgPSBjb29yZHNUb1NxKHIgKyBkaXIgKiAyLCBjKTtcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuYm9hcmRbdHdvU3FdKSB7XG4gICAgICAgICAgICAgICAgICBtb3Zlcy5wdXNoKHsgZnJvbTogc3EsIHRvOiB0d29TcSwgcGllY2U6ICdwJywgY29sb3IgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gQ2FwdHVyZXNcbiAgICAgICAgICBmb3IgKGNvbnN0IGRjIG9mIFstMSwgMV0pIHtcbiAgICAgICAgICAgIGNvbnN0IG5jID0gYyArIGRjO1xuICAgICAgICAgICAgaWYgKG5jIDwgMCB8fCBuYyA+IDcpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgY2FwU3EgPSBjb29yZHNUb1NxKG5leHRSLCBuYyk7XG4gICAgICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmJvYXJkW2NhcFNxXTtcbiAgICAgICAgICAgIGlmICh0YXJnZXQgJiYgdGFyZ2V0LmNvbG9yID09PSBlbmVteSkge1xuICAgICAgICAgICAgICBpZiAobmV4dFIgPT09IHByb21vUm93KSB7XG4gICAgICAgICAgICAgICAgZm9yIChjb25zdCBwcm9tbyBvZiBbJ3EnLCAncicsICdiJywgJ24nXSBhcyBQaWVjZVR5cGVbXSkge1xuICAgICAgICAgICAgICAgICAgbW92ZXMucHVzaCh7XG4gICAgICAgICAgICAgICAgICAgIGZyb206IHNxLFxuICAgICAgICAgICAgICAgICAgICB0bzogY2FwU3EsXG4gICAgICAgICAgICAgICAgICAgIHBpZWNlOiAncCcsXG4gICAgICAgICAgICAgICAgICAgIGNvbG9yLFxuICAgICAgICAgICAgICAgICAgICBjYXB0dXJlZDogdGFyZ2V0LnR5cGUsXG4gICAgICAgICAgICAgICAgICAgIHByb21vdGlvbjogcHJvbW8sXG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgbW92ZXMucHVzaCh7XG4gICAgICAgICAgICAgICAgICBmcm9tOiBzcSxcbiAgICAgICAgICAgICAgICAgIHRvOiBjYXBTcSxcbiAgICAgICAgICAgICAgICAgIHBpZWNlOiAncCcsXG4gICAgICAgICAgICAgICAgICBjb2xvcixcbiAgICAgICAgICAgICAgICAgIGNhcHR1cmVkOiB0YXJnZXQudHlwZSxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIGlmICh0aGlzLmVuUGFzc2FudCAhPT0gbnVsbCAmJiBjYXBTcSA9PT0gdGhpcy5lblBhc3NhbnQpIHtcbiAgICAgICAgICAgICAgbW92ZXMucHVzaCh7XG4gICAgICAgICAgICAgICAgZnJvbTogc3EsXG4gICAgICAgICAgICAgICAgdG86IGNhcFNxLFxuICAgICAgICAgICAgICAgIHBpZWNlOiAncCcsXG4gICAgICAgICAgICAgICAgY29sb3IsXG4gICAgICAgICAgICAgICAgY2FwdHVyZWQ6ICdwJyxcbiAgICAgICAgICAgICAgICBpc0VuUGFzc2FudDogdHJ1ZSxcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHAudHlwZSA9PT0gJ24nKSB7XG4gICAgICAgIGNvbnN0IG9mZnNldHMgPSBbXG4gICAgICAgICAgWy0yLCAtMV0sIFstMiwgMV0sIFstMSwgLTJdLCBbLTEsIDJdLFxuICAgICAgICAgIFsxLCAtMl0sIFsxLCAyXSwgWzIsIC0xXSwgWzIsIDFdLFxuICAgICAgICBdO1xuICAgICAgICBmb3IgKGNvbnN0IFtkciwgZGNdIG9mIG9mZnNldHMpIHtcbiAgICAgICAgICBjb25zdCBuciA9IHIgKyBkcjtcbiAgICAgICAgICBjb25zdCBuYyA9IGMgKyBkYztcbiAgICAgICAgICBpZiAobnIgPCAwIHx8IG5yID4gNyB8fCBuYyA8IDAgfHwgbmMgPiA3KSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCB0U3EgPSBjb29yZHNUb1NxKG5yLCBuYyk7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5ib2FyZFt0U3FdO1xuICAgICAgICAgIGlmICghdGFyZ2V0KSB7XG4gICAgICAgICAgICBtb3Zlcy5wdXNoKHsgZnJvbTogc3EsIHRvOiB0U3EsIHBpZWNlOiAnbicsIGNvbG9yIH0pO1xuICAgICAgICAgIH0gZWxzZSBpZiAodGFyZ2V0LmNvbG9yID09PSBlbmVteSkge1xuICAgICAgICAgICAgbW92ZXMucHVzaCh7IGZyb206IHNxLCB0bzogdFNxLCBwaWVjZTogJ24nLCBjb2xvciwgY2FwdHVyZWQ6IHRhcmdldC50eXBlIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChwLnR5cGUgPT09ICdiJyB8fCBwLnR5cGUgPT09ICdyJyB8fCBwLnR5cGUgPT09ICdxJykge1xuICAgICAgICBjb25zdCBkaXJzOiBudW1iZXJbXVtdID0gW107XG4gICAgICAgIGlmIChwLnR5cGUgPT09ICdiJyB8fCBwLnR5cGUgPT09ICdxJykge1xuICAgICAgICAgIGRpcnMucHVzaChbLTEsIC0xXSwgWy0xLCAxXSwgWzEsIC0xXSwgWzEsIDFdKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAocC50eXBlID09PSAncicgfHwgcC50eXBlID09PSAncScpIHtcbiAgICAgICAgICBkaXJzLnB1c2goWy0xLCAwXSwgWzEsIDBdLCBbMCwgLTFdLCBbMCwgMV0pO1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3QgW2RyLCBkY10gb2YgZGlycykge1xuICAgICAgICAgIGxldCBuciA9IHIgKyBkcjtcbiAgICAgICAgICBsZXQgbmMgPSBjICsgZGM7XG4gICAgICAgICAgd2hpbGUgKG5yID49IDAgJiYgbnIgPCA4ICYmIG5jID49IDAgJiYgbmMgPCA4KSB7XG4gICAgICAgICAgICBjb25zdCB0U3EgPSBjb29yZHNUb1NxKG5yLCBuYyk7XG4gICAgICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmJvYXJkW3RTcV07XG4gICAgICAgICAgICBpZiAoIXRhcmdldCkge1xuICAgICAgICAgICAgICBtb3Zlcy5wdXNoKHsgZnJvbTogc3EsIHRvOiB0U3EsIHBpZWNlOiBwLnR5cGUsIGNvbG9yIH0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgaWYgKHRhcmdldC5jb2xvciA9PT0gZW5lbXkpIHtcbiAgICAgICAgICAgICAgICBtb3Zlcy5wdXNoKHsgZnJvbTogc3EsIHRvOiB0U3EsIHBpZWNlOiBwLnR5cGUsIGNvbG9yLCBjYXB0dXJlZDogdGFyZ2V0LnR5cGUgfSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBuciArPSBkcjtcbiAgICAgICAgICAgIG5jICs9IGRjO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChwLnR5cGUgPT09ICdrJykge1xuICAgICAgICBmb3IgKGxldCBkciA9IC0xOyBkciA8PSAxOyBkcisrKSB7XG4gICAgICAgICAgZm9yIChsZXQgZGMgPSAtMTsgZGMgPD0gMTsgZGMrKykge1xuICAgICAgICAgICAgaWYgKGRyID09PSAwICYmIGRjID09PSAwKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IG5yID0gciArIGRyO1xuICAgICAgICAgICAgY29uc3QgbmMgPSBjICsgZGM7XG4gICAgICAgICAgICBpZiAobnIgPCAwIHx8IG5yID4gNyB8fCBuYyA8IDAgfHwgbmMgPiA3KSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IHRTcSA9IGNvb3Jkc1RvU3EobnIsIG5jKTtcbiAgICAgICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuYm9hcmRbdFNxXTtcbiAgICAgICAgICAgIGlmICghdGFyZ2V0KSB7XG4gICAgICAgICAgICAgIG1vdmVzLnB1c2goeyBmcm9tOiBzcSwgdG86IHRTcSwgcGllY2U6ICdrJywgY29sb3IgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHRhcmdldC5jb2xvciA9PT0gZW5lbXkpIHtcbiAgICAgICAgICAgICAgbW92ZXMucHVzaCh7IGZyb206IHNxLCB0bzogdFNxLCBwaWVjZTogJ2snLCBjb2xvciwgY2FwdHVyZWQ6IHRhcmdldC50eXBlIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENhc3RsaW5nXG4gICAgICAgIGlmIChjb2xvciA9PT0gJ3cnICYmIHNxID09PSA2MCkge1xuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgIHRoaXMuY2FzdGxpbmcud0sgJiZcbiAgICAgICAgICAgICF0aGlzLmJvYXJkWzYxXSAmJlxuICAgICAgICAgICAgIXRoaXMuYm9hcmRbNjJdICYmXG4gICAgICAgICAgICB0aGlzLmJvYXJkWzYzXT8udHlwZSA9PT0gJ3InICYmXG4gICAgICAgICAgICB0aGlzLmJvYXJkWzYzXT8uY29sb3IgPT09ICd3JyAmJlxuICAgICAgICAgICAgIXRoaXMuaXNTcXVhcmVBdHRhY2tlZCg2MCwgJ2InKSAmJlxuICAgICAgICAgICAgIXRoaXMuaXNTcXVhcmVBdHRhY2tlZCg2MSwgJ2InKSAmJlxuICAgICAgICAgICAgIXRoaXMuaXNTcXVhcmVBdHRhY2tlZCg2MiwgJ2InKVxuICAgICAgICAgICkge1xuICAgICAgICAgICAgbW92ZXMucHVzaCh7IGZyb206IDYwLCB0bzogNjIsIHBpZWNlOiAnaycsIGNvbG9yOiAndycsIGlzQ2FzdGxlS2luZ3NpZGU6IHRydWUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgIHRoaXMuY2FzdGxpbmcud1EgJiZcbiAgICAgICAgICAgICF0aGlzLmJvYXJkWzU5XSAmJlxuICAgICAgICAgICAgIXRoaXMuYm9hcmRbNThdICYmXG4gICAgICAgICAgICAhdGhpcy5ib2FyZFs1N10gJiZcbiAgICAgICAgICAgIHRoaXMuYm9hcmRbNTZdPy50eXBlID09PSAncicgJiZcbiAgICAgICAgICAgIHRoaXMuYm9hcmRbNTZdPy5jb2xvciA9PT0gJ3cnICYmXG4gICAgICAgICAgICAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKDYwLCAnYicpICYmXG4gICAgICAgICAgICAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKDU5LCAnYicpICYmXG4gICAgICAgICAgICAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKDU4LCAnYicpXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICBtb3Zlcy5wdXNoKHsgZnJvbTogNjAsIHRvOiA1OCwgcGllY2U6ICdrJywgY29sb3I6ICd3JywgaXNDYXN0bGVRdWVlbnNpZGU6IHRydWUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKGNvbG9yID09PSAnYicgJiYgc3EgPT09IDQpIHtcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICB0aGlzLmNhc3RsaW5nLmJLICYmXG4gICAgICAgICAgICAhdGhpcy5ib2FyZFs1XSAmJlxuICAgICAgICAgICAgIXRoaXMuYm9hcmRbNl0gJiZcbiAgICAgICAgICAgIHRoaXMuYm9hcmRbN10/LnR5cGUgPT09ICdyJyAmJlxuICAgICAgICAgICAgdGhpcy5ib2FyZFs3XT8uY29sb3IgPT09ICdiJyAmJlxuICAgICAgICAgICAgIXRoaXMuaXNTcXVhcmVBdHRhY2tlZCg0LCAndycpICYmXG4gICAgICAgICAgICAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKDUsICd3JykgJiZcbiAgICAgICAgICAgICF0aGlzLmlzU3F1YXJlQXR0YWNrZWQoNiwgJ3cnKVxuICAgICAgICAgICkge1xuICAgICAgICAgICAgbW92ZXMucHVzaCh7IGZyb206IDQsIHRvOiA2LCBwaWVjZTogJ2snLCBjb2xvcjogJ2InLCBpc0Nhc3RsZUtpbmdzaWRlOiB0cnVlIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICB0aGlzLmNhc3RsaW5nLmJRICYmXG4gICAgICAgICAgICAhdGhpcy5ib2FyZFszXSAmJlxuICAgICAgICAgICAgIXRoaXMuYm9hcmRbMl0gJiZcbiAgICAgICAgICAgICF0aGlzLmJvYXJkWzFdICYmXG4gICAgICAgICAgICB0aGlzLmJvYXJkWzBdPy50eXBlID09PSAncicgJiZcbiAgICAgICAgICAgIHRoaXMuYm9hcmRbMF0/LmNvbG9yID09PSAnYicgJiZcbiAgICAgICAgICAgICF0aGlzLmlzU3F1YXJlQXR0YWNrZWQoNCwgJ3cnKSAmJlxuICAgICAgICAgICAgIXRoaXMuaXNTcXVhcmVBdHRhY2tlZCgzLCAndycpICYmXG4gICAgICAgICAgICAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKDIsICd3JylcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIG1vdmVzLnB1c2goeyBmcm9tOiA0LCB0bzogMiwgcGllY2U6ICdrJywgY29sb3I6ICdiJywgaXNDYXN0bGVRdWVlbnNpZGU6IHRydWUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIG1vdmVzO1xuICB9XG5cbiAgZ2VuZXJhdGVMZWdhbE1vdmVzKGNvbG9yOiBDb2xvciA9IHRoaXMudHVybik6IE1vdmVbXSB7XG4gICAgY29uc3QgcHNldWRvID0gdGhpcy5nZW5lcmF0ZVBzZXVkb0xlZ2FsTW92ZXMoY29sb3IpO1xuICAgIGNvbnN0IGxlZ2FsOiBNb3ZlW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IG0gb2YgcHNldWRvKSB7XG4gICAgICB0aGlzLmFwcGx5TW92ZVJhdyhtKTtcbiAgICAgIGNvbnN0IHNhZmUgPSAhdGhpcy5pc0luQ2hlY2soY29sb3IpO1xuICAgICAgdGhpcy51bmFwcGx5TW92ZVJhdygpO1xuICAgICAgaWYgKHNhZmUpIGxlZ2FsLnB1c2gobSk7XG4gICAgfVxuICAgIHJldHVybiBsZWdhbDtcbiAgfVxuXG4gIGdldExlZ2FsTW92ZXNGcm9tKHNxOiBudW1iZXIpOiBNb3ZlW10ge1xuICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW3NxXTtcbiAgICBpZiAoIXAgfHwgcC5jb2xvciAhPT0gdGhpcy50dXJuKSByZXR1cm4gW107XG4gICAgcmV0dXJuIHRoaXMuZ2VuZXJhdGVMZWdhbE1vdmVzKHRoaXMudHVybikuZmlsdGVyKChtKSA9PiBtLmZyb20gPT09IHNxKTtcbiAgfVxuXG4gIC8qKiBGYXN0IGludGVybmFsIG1vdmUgYXBwbGljYXRpb24gd2l0aG91dCBTQU4gY29tcHV0YXRpb24gKGZvciBBSSBzZWFyY2ggJiB2YWxpZGF0aW9uKSAqL1xuICBhcHBseU1vdmVSYXcobW92ZTogTW92ZSk6IHZvaWQge1xuICAgIGNvbnN0IHByZXZLZXkgPSB0aGlzLmdldFBvc2l0aW9uS2V5KCk7XG4gICAgdGhpcy5oaXN0b3J5LnB1c2goe1xuICAgICAgbW92ZSxcbiAgICAgIGNhc3RsaW5nOiB7IC4uLnRoaXMuY2FzdGxpbmcgfSxcbiAgICAgIGVuUGFzc2FudDogdGhpcy5lblBhc3NhbnQsXG4gICAgICBoYWxmTW92ZUNsb2NrOiB0aGlzLmhhbGZNb3ZlQ2xvY2ssXG4gICAgICBmdWxsTW92ZU51bWJlcjogdGhpcy5mdWxsTW92ZU51bWJlcixcbiAgICAgIHBvc2l0aW9uS2V5OiBwcmV2S2V5LFxuICAgIH0pO1xuXG4gICAgY29uc3QgbW92aW5nUGllY2U6IFBpZWNlID0ge1xuICAgICAgdHlwZTogbW92ZS5wcm9tb3Rpb24gPz8gbW92ZS5waWVjZSxcbiAgICAgIGNvbG9yOiBtb3ZlLmNvbG9yLFxuICAgIH07XG5cbiAgICB0aGlzLmJvYXJkW21vdmUuZnJvbV0gPSBudWxsO1xuICAgIHRoaXMuYm9hcmRbbW92ZS50b10gPSBtb3ZpbmdQaWVjZTtcblxuICAgIC8vIEVuIHBhc3NhbnQgY2FwdHVyZSByZW1vdmVzIHBhd24gYmVoaW5kIHRhcmdldCBzcXVhcmVcbiAgICBpZiAobW92ZS5pc0VuUGFzc2FudCkge1xuICAgICAgY29uc3QgY2FwU3EgPSBtb3ZlLmNvbG9yID09PSAndycgPyBtb3ZlLnRvICsgOCA6IG1vdmUudG8gLSA4O1xuICAgICAgdGhpcy5ib2FyZFtjYXBTcV0gPSBudWxsO1xuICAgIH1cblxuICAgIC8vIENhc3RsaW5nIG1vdmVzIHJvb2tcbiAgICBpZiAobW92ZS5pc0Nhc3RsZUtpbmdzaWRlKSB7XG4gICAgICBpZiAobW92ZS5jb2xvciA9PT0gJ3cnKSB7XG4gICAgICAgIHRoaXMuYm9hcmRbNjNdID0gbnVsbDtcbiAgICAgICAgdGhpcy5ib2FyZFs2MV0gPSB7IHR5cGU6ICdyJywgY29sb3I6ICd3JyB9O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5ib2FyZFs3XSA9IG51bGw7XG4gICAgICAgIHRoaXMuYm9hcmRbNV0gPSB7IHR5cGU6ICdyJywgY29sb3I6ICdiJyB9O1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobW92ZS5pc0Nhc3RsZVF1ZWVuc2lkZSkge1xuICAgICAgaWYgKG1vdmUuY29sb3IgPT09ICd3Jykge1xuICAgICAgICB0aGlzLmJvYXJkWzU2XSA9IG51bGw7XG4gICAgICAgIHRoaXMuYm9hcmRbNTldID0geyB0eXBlOiAncicsIGNvbG9yOiAndycgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYm9hcmRbMF0gPSBudWxsO1xuICAgICAgICB0aGlzLmJvYXJkWzNdID0geyB0eXBlOiAncicsIGNvbG9yOiAnYicgfTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgY2FzdGxpbmcgcmlnaHRzXG4gICAgaWYgKG1vdmUucGllY2UgPT09ICdrJykge1xuICAgICAgaWYgKG1vdmUuY29sb3IgPT09ICd3Jykge1xuICAgICAgICB0aGlzLmNhc3RsaW5nLndLID0gZmFsc2U7XG4gICAgICAgIHRoaXMuY2FzdGxpbmcud1EgPSBmYWxzZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuY2FzdGxpbmcuYksgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5jYXN0bGluZy5iUSA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAobW92ZS5mcm9tID09PSA2MyB8fCBtb3ZlLnRvID09PSA2MykgdGhpcy5jYXN0bGluZy53SyA9IGZhbHNlO1xuICAgIGlmIChtb3ZlLmZyb20gPT09IDU2IHx8IG1vdmUudG8gPT09IDU2KSB0aGlzLmNhc3RsaW5nLndRID0gZmFsc2U7XG4gICAgaWYgKG1vdmUuZnJvbSA9PT0gNyB8fCBtb3ZlLnRvID09PSA3KSB0aGlzLmNhc3RsaW5nLmJLID0gZmFsc2U7XG4gICAgaWYgKG1vdmUuZnJvbSA9PT0gMCB8fCBtb3ZlLnRvID09PSAwKSB0aGlzLmNhc3RsaW5nLmJRID0gZmFsc2U7XG5cbiAgICAvLyBVcGRhdGUgZW4gcGFzc2FudCBzcXVhcmVcbiAgICBpZiAobW92ZS5waWVjZSA9PT0gJ3AnICYmIE1hdGguYWJzKG1vdmUudG8gLSBtb3ZlLmZyb20pID09PSAxNikge1xuICAgICAgdGhpcy5lblBhc3NhbnQgPSAobW92ZS5mcm9tICsgbW92ZS50bykgPj4gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lblBhc3NhbnQgPSBudWxsO1xuICAgIH1cblxuICAgIC8vIENsb2Nrc1xuICAgIGlmIChtb3ZlLnBpZWNlID09PSAncCcgfHwgbW92ZS5jYXB0dXJlZCkge1xuICAgICAgdGhpcy5oYWxmTW92ZUNsb2NrID0gMDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5oYWxmTW92ZUNsb2NrKys7XG4gICAgfVxuICAgIGlmIChtb3ZlLmNvbG9yID09PSAnYicpIHtcbiAgICAgIHRoaXMuZnVsbE1vdmVOdW1iZXIrKztcbiAgICB9XG5cbiAgICB0aGlzLnR1cm4gPSBvcHBDb2xvcih0aGlzLnR1cm4pO1xuICAgIGNvbnN0IG5ld0tleSA9IHRoaXMuZ2V0UG9zaXRpb25LZXkoKTtcbiAgICB0aGlzLnBvc2l0aW9uQ291bnRzLnNldChuZXdLZXksICh0aGlzLnBvc2l0aW9uQ291bnRzLmdldChuZXdLZXkpID8/IDApICsgMSk7XG4gIH1cblxuICB1bmFwcGx5TW92ZVJhdygpOiBNb3ZlIHwgbnVsbCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuaGlzdG9yeS5wb3AoKTtcbiAgICBpZiAoIXNuYXApIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgY3VyS2V5ID0gdGhpcy5nZXRQb3NpdGlvbktleSgpO1xuICAgIGNvbnN0IGN1ckNvdW50ID0gdGhpcy5wb3NpdGlvbkNvdW50cy5nZXQoY3VyS2V5KSA/PyAxO1xuICAgIGlmIChjdXJDb3VudCA8PSAxKSB7XG4gICAgICB0aGlzLnBvc2l0aW9uQ291bnRzLmRlbGV0ZShjdXJLZXkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBvc2l0aW9uQ291bnRzLnNldChjdXJLZXksIGN1ckNvdW50IC0gMSk7XG4gICAgfVxuXG4gICAgY29uc3QgbSA9IHNuYXAubW92ZTtcbiAgICB0aGlzLnR1cm4gPSBtLmNvbG9yO1xuICAgIHRoaXMuY2FzdGxpbmcgPSBzbmFwLmNhc3RsaW5nO1xuICAgIHRoaXMuZW5QYXNzYW50ID0gc25hcC5lblBhc3NhbnQ7XG4gICAgdGhpcy5oYWxmTW92ZUNsb2NrID0gc25hcC5oYWxmTW92ZUNsb2NrO1xuICAgIHRoaXMuZnVsbE1vdmVOdW1iZXIgPSBzbmFwLmZ1bGxNb3ZlTnVtYmVyO1xuXG4gICAgdGhpcy5ib2FyZFttLmZyb21dID0geyB0eXBlOiBtLnBpZWNlLCBjb2xvcjogbS5jb2xvciB9O1xuICAgIGlmIChtLmlzRW5QYXNzYW50KSB7XG4gICAgICB0aGlzLmJvYXJkW20udG9dID0gbnVsbDtcbiAgICAgIGNvbnN0IGNhcFNxID0gbS5jb2xvciA9PT0gJ3cnID8gbS50byArIDggOiBtLnRvIC0gODtcbiAgICAgIHRoaXMuYm9hcmRbY2FwU3FdID0geyB0eXBlOiAncCcsIGNvbG9yOiBvcHBDb2xvcihtLmNvbG9yKSB9O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJvYXJkW20udG9dID0gbS5jYXB0dXJlZFxuICAgICAgICA/IHsgdHlwZTogbS5jYXB0dXJlZCwgY29sb3I6IG9wcENvbG9yKG0uY29sb3IpIH1cbiAgICAgICAgOiBudWxsO1xuICAgIH1cblxuICAgIGlmIChtLmlzQ2FzdGxlS2luZ3NpZGUpIHtcbiAgICAgIGlmIChtLmNvbG9yID09PSAndycpIHtcbiAgICAgICAgdGhpcy5ib2FyZFs2MV0gPSBudWxsO1xuICAgICAgICB0aGlzLmJvYXJkWzYzXSA9IHsgdHlwZTogJ3InLCBjb2xvcjogJ3cnIH07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmJvYXJkWzVdID0gbnVsbDtcbiAgICAgICAgdGhpcy5ib2FyZFs3XSA9IHsgdHlwZTogJ3InLCBjb2xvcjogJ2InIH07XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChtLmlzQ2FzdGxlUXVlZW5zaWRlKSB7XG4gICAgICBpZiAobS5jb2xvciA9PT0gJ3cnKSB7XG4gICAgICAgIHRoaXMuYm9hcmRbNTldID0gbnVsbDtcbiAgICAgICAgdGhpcy5ib2FyZFs1Nl0gPSB7IHR5cGU6ICdyJywgY29sb3I6ICd3JyB9O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5ib2FyZFszXSA9IG51bGw7XG4gICAgICAgIHRoaXMuYm9hcmRbMF0gPSB7IHR5cGU6ICdyJywgY29sb3I6ICdiJyB9O1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBtO1xuICB9XG5cbiAgLyoqIE1ha2VzIGEgbGVnYWwgbW92ZSBhbmQgYW5ub3RhdGVzIGl0cyBTdGFuZGFyZCBBbGdlYnJhaWMgTm90YXRpb24gKFNBTikgKi9cbiAgbWFrZU1vdmUobW92ZTogTW92ZSk6IE1vdmUge1xuICAgIGNvbnN0IGxlZ2FsTW92ZXMgPSB0aGlzLmdlbmVyYXRlTGVnYWxNb3Zlcyh0aGlzLnR1cm4pO1xuICAgIGNvbnN0IHNhbiA9IHRoaXMuY29tcHV0ZVNhbihtb3ZlLCBsZWdhbE1vdmVzKTtcbiAgICBjb25zdCBhbm5vdGF0ZWQ6IE1vdmUgPSB7IC4uLm1vdmUsIHNhbiB9O1xuICAgIHRoaXMuYXBwbHlNb3ZlUmF3KGFubm90YXRlZCk7XG5cbiAgICAvLyBBcHBlbmQgY2hlY2sgLyBjaGVja21hdGUgc3VmZml4XG4gICAgY29uc3QgaW5DaGVjayA9IHRoaXMuaXNJbkNoZWNrKHRoaXMudHVybik7XG4gICAgaWYgKGluQ2hlY2spIHtcbiAgICAgIGNvbnN0IHJlcGxpZXMgPSB0aGlzLmdlbmVyYXRlTGVnYWxNb3Zlcyh0aGlzLnR1cm4pO1xuICAgICAgYW5ub3RhdGVkLnNhbiA9IChhbm5vdGF0ZWQuc2FuID8/ICcnKSArIChyZXBsaWVzLmxlbmd0aCA9PT0gMCA/ICcjJyA6ICcrJyk7XG4gICAgfVxuICAgIHJldHVybiBhbm5vdGF0ZWQ7XG4gIH1cblxuICBtYWtlVWNpTW92ZSh1Y2k6IHN0cmluZyk6IE1vdmUgfCBudWxsIHtcbiAgICBjb25zdCBmcm9tID0gYWxnVG9TcSh1Y2kuc2xpY2UoMCwgMikpO1xuICAgIGNvbnN0IHRvID0gYWxnVG9TcSh1Y2kuc2xpY2UoMiwgNCkpO1xuICAgIGNvbnN0IHByb21vID0gdWNpLmxlbmd0aCA+IDQgPyAodWNpWzRdLnRvTG93ZXJDYXNlKCkgYXMgUGllY2VUeXBlKSA6IHVuZGVmaW5lZDtcbiAgICBjb25zdCBsZWdhbCA9IHRoaXMuZ2VuZXJhdGVMZWdhbE1vdmVzKHRoaXMudHVybik7XG4gICAgY29uc3QgbWF0Y2ggPSBsZWdhbC5maW5kKFxuICAgICAgKG0pID0+IG0uZnJvbSA9PT0gZnJvbSAmJiBtLnRvID09PSB0byAmJiAobS5wcm9tb3Rpb24gPz8gdW5kZWZpbmVkKSA9PT0gcHJvbW9cbiAgICApO1xuICAgIGlmICghbWF0Y2gpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB0aGlzLm1ha2VNb3ZlKG1hdGNoKTtcbiAgfVxuXG4gIHVuZG9Nb3ZlKCk6IE1vdmUgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy51bmFwcGx5TW92ZVJhdygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlU2FuKG1vdmU6IE1vdmUsIGxlZ2FsTW92ZXM6IE1vdmVbXSk6IHN0cmluZyB7XG4gICAgaWYgKG1vdmUuaXNDYXN0bGVLaW5nc2lkZSkgcmV0dXJuICdPLU8nO1xuICAgIGlmIChtb3ZlLmlzQ2FzdGxlUXVlZW5zaWRlKSByZXR1cm4gJ08tTy1PJztcblxuICAgIGNvbnN0IHRvQWxnID0gc3FUb0FsZyhtb3ZlLnRvKTtcbiAgICBpZiAobW92ZS5waWVjZSA9PT0gJ3AnKSB7XG4gICAgICBsZXQgcyA9ICcnO1xuICAgICAgaWYgKG1vdmUuY2FwdHVyZWQpIHtcbiAgICAgICAgcyArPSBGSUxFU1tzcVRvQ29vcmRzKG1vdmUuZnJvbSkuY10gKyAneCc7XG4gICAgICB9XG4gICAgICBzICs9IHRvQWxnO1xuICAgICAgaWYgKG1vdmUucHJvbW90aW9uKSB7XG4gICAgICAgIHMgKz0gJz0nICsgbW92ZS5wcm9tb3Rpb24udG9VcHBlckNhc2UoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBzO1xuICAgIH1cblxuICAgIGNvbnN0IHBpZWNlQ2hhciA9IG1vdmUucGllY2UudG9VcHBlckNhc2UoKTtcbiAgICBjb25zdCBhbWJpZ3VvdXMgPSBsZWdhbE1vdmVzLmZpbHRlcihcbiAgICAgIChtKSA9PiBtLnBpZWNlID09PSBtb3ZlLnBpZWNlICYmIG0udG8gPT09IG1vdmUudG8gJiYgbS5mcm9tICE9PSBtb3ZlLmZyb21cbiAgICApO1xuICAgIGxldCBkaXNhbWJpZyA9ICcnO1xuICAgIGlmIChhbWJpZ3VvdXMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgeyByLCBjIH0gPSBzcVRvQ29vcmRzKG1vdmUuZnJvbSk7XG4gICAgICBjb25zdCBzYW1lRmlsZSA9IGFtYmlndW91cy5zb21lKChtKSA9PiBzcVRvQ29vcmRzKG0uZnJvbSkuYyA9PT0gYyk7XG4gICAgICBjb25zdCBzYW1lUmFuayA9IGFtYmlndW91cy5zb21lKChtKSA9PiBzcVRvQ29vcmRzKG0uZnJvbSkuciA9PT0gcik7XG4gICAgICBpZiAoIXNhbWVGaWxlKSB7XG4gICAgICAgIGRpc2FtYmlnID0gRklMRVNbY107XG4gICAgICB9IGVsc2UgaWYgKCFzYW1lUmFuaykge1xuICAgICAgICBkaXNhbWJpZyA9IFN0cmluZyg4IC0gcik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkaXNhbWJpZyA9IHNxVG9BbGcobW92ZS5mcm9tKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gYCR7cGllY2VDaGFyfSR7ZGlzYW1iaWd9JHttb3ZlLmNhcHR1cmVkID8gJ3gnIDogJyd9JHt0b0FsZ31gO1xuICB9XG5cbiAgZ2V0R2FtZVJlc3VsdCgpOiBHYW1lUmVzdWx0IHtcbiAgICBjb25zdCBsZWdhbCA9IHRoaXMuZ2VuZXJhdGVMZWdhbE1vdmVzKHRoaXMudHVybik7XG4gICAgaWYgKGxlZ2FsLmxlbmd0aCA9PT0gMCkge1xuICAgICAgaWYgKHRoaXMuaXNJbkNoZWNrKHRoaXMudHVybikpIHtcbiAgICAgICAgcmV0dXJuIHsgc3RhdHVzOiAnY2hlY2ttYXRlJywgd2lubmVyOiBvcHBDb2xvcih0aGlzLnR1cm4pIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyBzdGF0dXM6ICdzdGFsZW1hdGUnIH07XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuaGFsZk1vdmVDbG9jayA+PSAxMDApIHtcbiAgICAgIHJldHVybiB7IHN0YXR1czogJ2RyYXcnLCByZWFzb246ICdmaWZ0eS1tb3ZlJyB9O1xuICAgIH1cblxuICAgIGlmICh0aGlzLmlzSW5zdWZmaWNpZW50TWF0ZXJpYWwoKSkge1xuICAgICAgcmV0dXJuIHsgc3RhdHVzOiAnZHJhdycsIHJlYXNvbjogJ2luc3VmZmljaWVudCcgfTtcbiAgICB9XG5cbiAgICBjb25zdCBrZXkgPSB0aGlzLmdldFBvc2l0aW9uS2V5KCk7XG4gICAgaWYgKCh0aGlzLnBvc2l0aW9uQ291bnRzLmdldChrZXkpID8/IDApID49IDMpIHtcbiAgICAgIHJldHVybiB7IHN0YXR1czogJ2RyYXcnLCByZWFzb246ICdyZXBldGl0aW9uJyB9O1xuICAgIH1cblxuICAgIHJldHVybiB7IHN0YXR1czogJ3BsYXlpbmcnIH07XG4gIH1cblxuICBpc0luc3VmZmljaWVudE1hdGVyaWFsKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBpZWNlczogeyB0eXBlOiBQaWVjZVR5cGU7IGNvbG9yOiBDb2xvcjsgc3E6IG51bWJlciB9W10gPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW2ldO1xuICAgICAgaWYgKHAgJiYgcC50eXBlICE9PSAnaycpIHtcbiAgICAgICAgcGllY2VzLnB1c2goeyB0eXBlOiBwLnR5cGUsIGNvbG9yOiBwLmNvbG9yLCBzcTogaSB9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHBpZWNlcy5sZW5ndGggPT09IDApIHJldHVybiB0cnVlOyAvLyBLIHZzIEtcbiAgICBpZiAocGllY2VzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgcmV0dXJuIHBpZWNlc1swXS50eXBlID09PSAnYicgfHwgcGllY2VzWzBdLnR5cGUgPT09ICduJzsgLy8gSytCIHZzIEsgb3IgSytOIHZzIEtcbiAgICB9XG4gICAgaWYgKHBpZWNlcy5sZW5ndGggPT09IDIgJiYgcGllY2VzWzBdLnR5cGUgPT09ICdiJyAmJiBwaWVjZXNbMV0udHlwZSA9PT0gJ2InKSB7XG4gICAgICBpZiAocGllY2VzWzBdLmNvbG9yICE9PSBwaWVjZXNbMV0uY29sb3IpIHtcbiAgICAgICAgY29uc3QgYzAgPSAoc3FUb0Nvb3JkcyhwaWVjZXNbMF0uc3EpLnIgKyBzcVRvQ29vcmRzKHBpZWNlc1swXS5zcSkuYykgJiAxO1xuICAgICAgICBjb25zdCBjMSA9IChzcVRvQ29vcmRzKHBpZWNlc1sxXS5zcSkuciArIHNxVG9Db29yZHMocGllY2VzWzFdLnNxKS5jKSAmIDE7XG4gICAgICAgIGlmIChjMCA9PT0gYzEpIHJldHVybiB0cnVlOyAvLyBTYW1lLWNvbG91cmVkIGJpc2hvcHNcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgLyoqIFJldHVybnMgY2FwdHVyZWQgcGllY2VzIGFuZCBtYXRlcmlhbCBhZHZhbnRhZ2UgZm9yIGVhY2ggc2lkZSAqL1xuICBnZXRNYXRlcmlhbEluZm8oKToge1xuICAgIGNhcHR1cmVkQnlXaGl0ZTogUGllY2VUeXBlW107XG4gICAgY2FwdHVyZWRCeUJsYWNrOiBQaWVjZVR5cGVbXTtcbiAgICB3aGl0ZUFkdjogbnVtYmVyO1xuICAgIGJsYWNrQWR2OiBudW1iZXI7XG4gIH0ge1xuICAgIGNvbnN0IHN0YXJ0Q291bnRzOiBSZWNvcmQ8UGllY2VUeXBlLCBudW1iZXI+ID0geyBwOiA4LCBuOiAyLCBiOiAyLCByOiAyLCBxOiAxLCBrOiAxIH07XG4gICAgY29uc3Qgd0N1cjogUmVjb3JkPFBpZWNlVHlwZSwgbnVtYmVyPiA9IHsgcDogMCwgbjogMCwgYjogMCwgcjogMCwgcTogMCwgazogMCB9O1xuICAgIGNvbnN0IGJDdXI6IFJlY29yZDxQaWVjZVR5cGUsIG51bWJlcj4gPSB7IHA6IDAsIG46IDAsIGI6IDAsIHI6IDAsIHE6IDAsIGs6IDAgfTtcblxuICAgIGxldCB3TWF0ID0gMDtcbiAgICBsZXQgYk1hdCA9IDA7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW2ldO1xuICAgICAgaWYgKCFwKSBjb250aW51ZTtcbiAgICAgIGlmIChwLmNvbG9yID09PSAndycpIHtcbiAgICAgICAgd0N1cltwLnR5cGVdKys7XG4gICAgICAgIHdNYXQgKz0gUElFQ0VfVkFMVUVTW3AudHlwZV07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBiQ3VyW3AudHlwZV0rKztcbiAgICAgICAgYk1hdCArPSBQSUVDRV9WQUxVRVNbcC50eXBlXTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBvcmRlcjogUGllY2VUeXBlW10gPSBbJ3EnLCAncicsICdiJywgJ24nLCAncCddO1xuICAgIGNvbnN0IGNhcHR1cmVkQnlXaGl0ZTogUGllY2VUeXBlW10gPSBbXTtcbiAgICBjb25zdCBjYXB0dXJlZEJ5QmxhY2s6IFBpZWNlVHlwZVtdID0gW107XG5cbiAgICBmb3IgKGNvbnN0IHQgb2Ygb3JkZXIpIHtcbiAgICAgIGNvbnN0IG1pc3NpbmdCID0gTWF0aC5tYXgoMCwgc3RhcnRDb3VudHNbdF0gLSBiQ3VyW3RdKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbWlzc2luZ0I7IGkrKykgY2FwdHVyZWRCeVdoaXRlLnB1c2godCk7XG4gICAgICBjb25zdCBtaXNzaW5nVyA9IE1hdGgubWF4KDAsIHN0YXJ0Q291bnRzW3RdIC0gd0N1clt0XSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1pc3NpbmdXOyBpKyspIGNhcHR1cmVkQnlCbGFjay5wdXNoKHQpO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBjYXB0dXJlZEJ5V2hpdGUsXG4gICAgICBjYXB0dXJlZEJ5QmxhY2ssXG4gICAgICB3aGl0ZUFkdjogTWF0aC5tYXgoMCwgd01hdCAtIGJNYXQpLFxuICAgICAgYmxhY2tBZHY6IE1hdGgubWF4KDAsIGJNYXQgLSB3TWF0KSxcbiAgICB9O1xuICB9XG5cbiAgZ2V0TGFzdE1vdmUoKTogTW92ZSB8IG51bGwge1xuICAgIGlmICh0aGlzLmhpc3RvcnkubGVuZ3RoID09PSAwKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gdGhpcy5oaXN0b3J5W3RoaXMuaGlzdG9yeS5sZW5ndGggLSAxXS5tb3ZlO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBCb2FyZFRoZW1lLCBCb2FyZFRoZW1lSWQsIFNhdmVkUHJlZnMgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEJPQVJEX1RIRU1FUzogUmVjb3JkPEJvYXJkVGhlbWVJZCwgQm9hcmRUaGVtZT4gPSB7XG4gIHdvb2Q6IHtcbiAgICBpZDogJ3dvb2QnLFxuICAgIG5hbWU6ICdDbGFzc2ljIFdvb2QnLFxuICAgIGxpZ2h0OiAnI2VkZDZiMCcsXG4gICAgZGFyazogJyNiODg3NjInLFxuICAgIGxhc3RNb3ZlRnJvbTogJ3JnYmEoMjQ2LCAyMDYsIDcwLCAwLjI4KScsXG4gICAgbGFzdE1vdmVUbzogJ3JnYmEoMjQ2LCAyMDYsIDcwLCAwLjQyKScsXG4gICAgbGFzdE1vdmVCb3JkZXI6ICdyZ2JhKDE4MCwgMTMwLCAyMCwgMC40MiknLFxuICAgIHNlbGVjdGVkOiAncmdiYSg1NiwgMTg5LCAyNDgsIDAuMzQpJyxcbiAgICBzZWxlY3RlZEJvcmRlcjogJ3JnYmEoMTQsIDE2NSwgMjMzLCAwLjY1KScsXG4gICAgbGVnYWxEb3RMaWdodDogJ3JnYmEoNDIsIDMwLCAxOCwgMC4yNCknLFxuICAgIGxlZ2FsRG90RGFyazogJ3JnYmEoMjU1LCAyNDgsIDIzMiwgMC4zNCknLFxuICAgIGNhcHR1cmVSaW5nTGlnaHQ6ICdyZ2JhKDQyLCAzMCwgMTgsIDAuMzIpJyxcbiAgICBjYXB0dXJlUmluZ0Rhcms6ICdyZ2JhKDI1NSwgMjQ4LCAyMzIsIDAuNDQpJyxcbiAgICBjb29yZExpZ2h0OiAnIzhmNWYzYicsXG4gICAgY29vcmREYXJrOiAnI2Y1ZTRjOCcsXG4gIH0sXG4gIGdyZWVuOiB7XG4gICAgaWQ6ICdncmVlbicsXG4gICAgbmFtZTogJ1RvdXJuYW1lbnQgR3JlZW4nLFxuICAgIGxpZ2h0OiAnI2VlZWVkMicsXG4gICAgZGFyazogJyM3Njk2NTYnLFxuICAgIGxhc3RNb3ZlRnJvbTogJ3JnYmEoMjQ2LCAyMjQsIDcyLCAwLjMwKScsXG4gICAgbGFzdE1vdmVUbzogJ3JnYmEoMjQ2LCAyMjQsIDcyLCAwLjQ1KScsXG4gICAgbGFzdE1vdmVCb3JkZXI6ICdyZ2JhKDE1NCwgMTUyLCAyNCwgMC40MiknLFxuICAgIHNlbGVjdGVkOiAncmdiYSg1NiwgMTg5LCAyNDgsIDAuMzQpJyxcbiAgICBzZWxlY3RlZEJvcmRlcjogJ3JnYmEoMTQsIDE2NSwgMjMzLCAwLjY1KScsXG4gICAgbGVnYWxEb3RMaWdodDogJ3JnYmEoMjQsIDQyLCAxOCwgMC4yMiknLFxuICAgIGxlZ2FsRG90RGFyazogJ3JnYmEoMjQ4LCAyNTIsIDIzOCwgMC4zNCknLFxuICAgIGNhcHR1cmVSaW5nTGlnaHQ6ICdyZ2JhKDI0LCA0MiwgMTgsIDAuMzApJyxcbiAgICBjYXB0dXJlUmluZ0Rhcms6ICdyZ2JhKDI0OCwgMjUyLCAyMzgsIDAuNDQpJyxcbiAgICBjb29yZExpZ2h0OiAnIzVhN2EzZScsXG4gICAgY29vcmREYXJrOiAnI2VlZWVkMicsXG4gIH0sXG4gIHNsYXRlOiB7XG4gICAgaWQ6ICdzbGF0ZScsXG4gICAgbmFtZTogJ1NsYXRlJyxcbiAgICBsaWdodDogJyNkZWUzZTYnLFxuICAgIGRhcms6ICcjOGNhMmFkJyxcbiAgICBsYXN0TW92ZUZyb206ICdyZ2JhKDI1MCwgMjA0LCAyMSwgMC4yMiknLFxuICAgIGxhc3RNb3ZlVG86ICdyZ2JhKDI1MCwgMjA0LCAyMSwgMC4zNiknLFxuICAgIGxhc3RNb3ZlQm9yZGVyOiAncmdiYSgxODAsIDE0MiwgMjQsIDAuNDApJyxcbiAgICBzZWxlY3RlZDogJ3JnYmEoNTYsIDE4OSwgMjQ4LCAwLjMyKScsXG4gICAgc2VsZWN0ZWRCb3JkZXI6ICdyZ2JhKDIsIDEzMiwgMTk5LCAwLjY1KScsXG4gICAgbGVnYWxEb3RMaWdodDogJ3JnYmEoMTUsIDIzLCA0MiwgMC4yMiknLFxuICAgIGxlZ2FsRG90RGFyazogJ3JnYmEoMjQxLCAyNDUsIDI0OSwgMC4zOCknLFxuICAgIGNhcHR1cmVSaW5nTGlnaHQ6ICdyZ2JhKDE1LCAyMywgNDIsIDAuMzApJyxcbiAgICBjYXB0dXJlUmluZ0Rhcms6ICdyZ2JhKDI0MSwgMjQ1LCAyNDksIDAuNDYpJyxcbiAgICBjb29yZExpZ2h0OiAnIzVlNzQ4MCcsXG4gICAgY29vcmREYXJrOiAnI2YwZjRmNycsXG4gIH0sXG4gIG9jZWFuOiB7XG4gICAgaWQ6ICdvY2VhbicsXG4gICAgbmFtZTogJ09jZWFuIEJsdWUnLFxuICAgIGxpZ2h0OiAnI2UyZWRmNycsXG4gICAgZGFyazogJyMyZjcyYjgnLFxuICAgIGxhc3RNb3ZlRnJvbTogJ3JnYmEoMjUxLCAyMTEsIDc3LCAwLjI2KScsXG4gICAgbGFzdE1vdmVUbzogJ3JnYmEoMjUxLCAyMTEsIDc3LCAwLjQwKScsXG4gICAgbGFzdE1vdmVCb3JkZXI6ICdyZ2JhKDIxNywgMTU4LCAyNCwgMC40OCknLFxuICAgIHNlbGVjdGVkOiAncmdiYSg1NiwgMjI0LCAxOTgsIDAuMzIpJyxcbiAgICBzZWxlY3RlZEJvcmRlcjogJ3JnYmEoMjAsIDE4NCwgMTY2LCAwLjcyKScsXG4gICAgbGVnYWxEb3RMaWdodDogJ3JnYmEoMTUsIDM1LCA2NiwgMC4yNCknLFxuICAgIGxlZ2FsRG90RGFyazogJ3JnYmEoMjMyLCAyNDQsIDI1NSwgMC40MCknLFxuICAgIGNhcHR1cmVSaW5nTGlnaHQ6ICdyZ2JhKDE1LCAzNSwgNjYsIDAuMzIpJyxcbiAgICBjYXB0dXJlUmluZ0Rhcms6ICdyZ2JhKDIzMiwgMjQ0LCAyNTUsIDAuNDgpJyxcbiAgICBjb29yZExpZ2h0OiAnIzI0NTg4ZicsXG4gICAgY29vcmREYXJrOiAnI2UyZWRmNycsXG4gIH0sXG4gIHJveWFsX2FtZXRoeXN0OiB7XG4gICAgaWQ6ICdyb3lhbF9hbWV0aHlzdCcsXG4gICAgbmFtZTogJ1JveWFsIEFtZXRoeXN0JyxcbiAgICB1bmxvY2tEYWlseVN0cmVhazogMyxcbiAgICBsaWdodDogJyNlZmU2ZmInLFxuICAgIGRhcms6ICcjNmQ0ODljJyxcbiAgICBsYXN0TW92ZUZyb206ICdyZ2JhKDI0NSwgMTk2LCA4MSwgMC4yOCknLFxuICAgIGxhc3RNb3ZlVG86ICdyZ2JhKDI0NSwgMTk2LCA4MSwgMC40NCknLFxuICAgIGxhc3RNb3ZlQm9yZGVyOiAncmdiYSgyMTcsIDE1OCwgMjQsIDAuNTIpJyxcbiAgICBzZWxlY3RlZDogJ3JnYmEoNTYsIDE4OSwgMjQ4LCAwLjM0KScsXG4gICAgc2VsZWN0ZWRCb3JkZXI6ICdyZ2JhKDU2LCAxODksIDI0OCwgMC43MiknLFxuICAgIGxlZ2FsRG90TGlnaHQ6ICdyZ2JhKDQ2LCAxNiwgMTAxLCAwLjI0KScsXG4gICAgbGVnYWxEb3REYXJrOiAncmdiYSgyNDUsIDIzOCwgMjU1LCAwLjQyKScsXG4gICAgY2FwdHVyZVJpbmdMaWdodDogJ3JnYmEoNDYsIDE2LCAxMDEsIDAuMzIpJyxcbiAgICBjYXB0dXJlUmluZ0Rhcms6ICdyZ2JhKDI0NSwgMjM4LCAyNTUsIDAuNTApJyxcbiAgICBjb29yZExpZ2h0OiAnIzU4MzM4NScsXG4gICAgY29vcmREYXJrOiAnI2VmZTZmYicsXG4gIH0sXG4gIGdpbGRlZF9tYXJibGU6IHtcbiAgICBpZDogJ2dpbGRlZF9tYXJibGUnLFxuICAgIG5hbWU6ICdHaWxkZWQgTWFyYmxlJyxcbiAgICB1bmxvY2tEYWlseVN0cmVhazogNyxcbiAgICBsaWdodDogJyNmN2YxZTMnLFxuICAgIGRhcms6ICcjOGQ2YzNkJyxcbiAgICBsYXN0TW92ZUZyb206ICdyZ2JhKDU2LCAxODksIDI0OCwgMC4yNCknLFxuICAgIGxhc3RNb3ZlVG86ICdyZ2JhKDU2LCAxODksIDI0OCwgMC4zOCknLFxuICAgIGxhc3RNb3ZlQm9yZGVyOiAncmdiYSgxNCwgMTY1LCAyMzMsIDAuNTIpJyxcbiAgICBzZWxlY3RlZDogJ3JnYmEoMjUwLCAyMDQsIDIxLCAwLjM0KScsXG4gICAgc2VsZWN0ZWRCb3JkZXI6ICdyZ2JhKDIzNCwgMTc5LCA4LCAwLjc0KScsXG4gICAgbGVnYWxEb3RMaWdodDogJ3JnYmEoNjYsIDMyLCA2LCAwLjI0KScsXG4gICAgbGVnYWxEb3REYXJrOiAncmdiYSgyNTUsIDI0OCwgMjMwLCAwLjQyKScsXG4gICAgY2FwdHVyZVJpbmdMaWdodDogJ3JnYmEoNjYsIDMyLCA2LCAwLjMyKScsXG4gICAgY2FwdHVyZVJpbmdEYXJrOiAncmdiYSgyNTUsIDI0OCwgMjMwLCAwLjUwKScsXG4gICAgY29vcmRMaWdodDogJyM2ZTUxMjgnLFxuICAgIGNvb3JkRGFyazogJyNmN2YxZTMnLFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGlzQm9hcmRUaGVtZVVubG9ja2VkKFxuICBpZDogQm9hcmRUaGVtZUlkLFxuICBkYWlseUJlc3RTdHJlYWsgPSAwLFxuICBjbGFpbWVkTWlsZXN0b25lczogbnVtYmVyW10gPSBbXVxuKTogYm9vbGVhbiB7XG4gIGNvbnN0IHRoZW1lID0gQk9BUkRfVEhFTUVTW2lkXTtcbiAgaWYgKCF0aGVtZSB8fCAhdGhlbWUudW5sb2NrRGFpbHlTdHJlYWspIHJldHVybiB0cnVlO1xuICByZXR1cm4gZGFpbHlCZXN0U3RyZWFrID49IHRoZW1lLnVubG9ja0RhaWx5U3RyZWFrIHx8IGNsYWltZWRNaWxlc3RvbmVzLmluY2x1ZGVzKHRoZW1lLnVubG9ja0RhaWx5U3RyZWFrKTtcbn1cblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfUFJFRlM6IFNhdmVkUHJlZnMgPSB7XG4gIHRoZW1lOiAnZGFyaycsXG4gIGJvYXJkVGhlbWU6ICd3b29kJyxcbiAgcGllY2VTZXQ6ICdjbGFzc2ljJyxcbiAgbXVzaWNFbmFibGVkOiB0cnVlLFxuICBzZnhFbmFibGVkOiB0cnVlLFxuICB2b2ljZUVuYWJsZWQ6IHRydWUsXG4gIHZvaWNlVm9sdW1lOiAwLjksXG4gIGF1dG9GbGlwOiBmYWxzZSxcbiAgZGlmZmljdWx0eTogJ2ludGVybWVkaWF0ZScsXG4gIGNvbXB1dGVyU3RhZ2U6IDIsXG4gIHNpZGVDaG9pY2U6ICd3JyxcbiAgcHV6emxlUG9pbnRzOiAwLFxuICBzb2x2ZWRQdXp6bGVzOiBbXSxcbiAgY3VycmVudFB1enpsZUluZGV4OiAwLFxuICBjb21wbGV0ZWRMZXNzb25zOiBbXSxcbiAgY3VycmVudExlc3NvbkluZGV4OiAwLFxuICBkYWlseVNvbHZlZERhdGVzOiBbXSxcbiAgZGFpbHlTdHJlYWs6IDAsXG4gIGRhaWx5QmVzdFN0cmVhazogMCxcbiAgZGFpbHlDbGFpbWVkTWlsZXN0b25lczogW10sXG59O1xuXG5jb25zdCBWQUxJRF9QSUVDRV9TRVRTID0gbmV3IFNldChbXG4gICdjbGFzc2ljJyxcbiAgJ2FyY2FuZScsXG4gICdvYnNpZGlhbicsXG4gICdzeWx2YW4nLFxuICAnY2VsZXN0aWFsJyxcbiAgJ2NyaW1zb24nLFxuICAnZXRoZXJlYWwnLFxuICAnc29sc3RpY2UnLFxuXSk7XG5jb25zdCBTVE9SQUdFX0tFWSA9ICdydGNfcHJlZnNfdjEnO1xuY29uc3QgbWVtRmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgdW5rbm93bj4oKTtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRQcmVmcygpOiBQcm9taXNlPFNhdmVkUHJlZnM+IHtcbiAgdHJ5IHtcbiAgICBsZXQgcmF3OiB1bmtub3duID0gbnVsbDtcbiAgICBpZiAod2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2UpIHtcbiAgICAgIHJhdyA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHdpbmRvdy5waWxsb3dmb3J0LnN0b3JhZ2UuZ2V0KFNUT1JBR0VfS0VZLCBudWxsKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgMzUwKSksXG4gICAgICBdKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgc3RyID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKFNUT1JBR0VfS0VZKTtcbiAgICAgICAgaWYgKHN0cikgcmF3ID0gSlNPTi5wYXJzZShzdHIpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhdyA9IG1lbUZhbGxiYWNrLmdldChTVE9SQUdFX0tFWSkgPz8gbnVsbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uREVGQVVMVF9QUkVGUyxcbiAgICAgICAgc29sdmVkUHV6emxlczogW10sXG4gICAgICAgIGNvbXBsZXRlZExlc3NvbnM6IFtdLFxuICAgICAgICBkYWlseVNvbHZlZERhdGVzOiBbXSxcbiAgICAgICAgZGFpbHlDbGFpbWVkTWlsZXN0b25lczogW10sXG4gICAgICB9O1xuICAgIH1cbiAgICBjb25zdCByID0gcmF3IGFzIFBhcnRpYWw8U2F2ZWRQcmVmcz47XG4gICAgY29uc3QgZGlmZiA9XG4gICAgICByLmRpZmZpY3VsdHkgPT09ICdiZWdpbm5lcicgfHwgci5kaWZmaWN1bHR5ID09PSAnaW50ZXJtZWRpYXRlJyB8fCByLmRpZmZpY3VsdHkgPT09ICdhZHZhbmNlZCdcbiAgICAgICAgPyByLmRpZmZpY3VsdHlcbiAgICAgICAgOiAnaW50ZXJtZWRpYXRlJztcbiAgICBjb25zdCBkZWZhdWx0U3RhZ2UgPSBkaWZmID09PSAnYmVnaW5uZXInID8gMSA6IGRpZmYgPT09ICdpbnRlcm1lZGlhdGUnID8gMiA6IDM7XG4gICAgY29uc3QgbG9hZGVkU3RhZ2UgPVxuICAgICAgTnVtYmVyLmlzRmluaXRlKHIuY29tcHV0ZXJTdGFnZSkgJiYgKHIuY29tcHV0ZXJTdGFnZSBhcyBudW1iZXIpID49IDFcbiAgICAgICAgPyBNYXRoLm1pbigxMCwgTWF0aC5mbG9vcihyLmNvbXB1dGVyU3RhZ2UgYXMgbnVtYmVyKSlcbiAgICAgICAgOiBkZWZhdWx0U3RhZ2U7XG4gICAgY29uc3QgbG9hZGVkVm9pY2VWb2wgPVxuICAgICAgTnVtYmVyLmlzRmluaXRlKHIudm9pY2VWb2x1bWUpICYmIChyLnZvaWNlVm9sdW1lIGFzIG51bWJlcikgPj0gMCAmJiAoci52b2ljZVZvbHVtZSBhcyBudW1iZXIpIDw9IDFcbiAgICAgICAgPyAoci52b2ljZVZvbHVtZSBhcyBudW1iZXIpXG4gICAgICAgIDogMC45O1xuXG4gICAgY29uc3QgZGFpbHlTb2x2ZWREYXRlcyA9IEFycmF5LmlzQXJyYXkoci5kYWlseVNvbHZlZERhdGVzKVxuICAgICAgPyBBcnJheS5mcm9tKFxuICAgICAgICAgIG5ldyBTZXQoXG4gICAgICAgICAgICByLmRhaWx5U29sdmVkRGF0ZXMuZmlsdGVyKChzKTogcyBpcyBzdHJpbmcgPT4gdHlwZW9mIHMgPT09ICdzdHJpbmcnICYmIC9eXFxkezR9LVxcZHsyfS1cXGR7Mn0kLy50ZXN0KHMpKVxuICAgICAgICAgIClcbiAgICAgICAgKS5zb3J0KClcbiAgICAgIDogW107XG4gICAgY29uc3QgZGFpbHlDbGFpbWVkTWlsZXN0b25lcyA9IEFycmF5LmlzQXJyYXkoci5kYWlseUNsYWltZWRNaWxlc3RvbmVzKVxuICAgICAgPyBBcnJheS5mcm9tKG5ldyBTZXQoci5kYWlseUNsYWltZWRNaWxlc3RvbmVzLmZpbHRlcigobikgPT4gTnVtYmVyLmlzRmluaXRlKG4pKSkpXG4gICAgICA6IFtdO1xuICAgIGNvbnN0IGRhaWx5U3RyZWFrID0gTnVtYmVyLmlzRmluaXRlKHIuZGFpbHlTdHJlYWspICYmIChyLmRhaWx5U3RyZWFrIGFzIG51bWJlcikgPj0gMCA/IE1hdGguZmxvb3Ioci5kYWlseVN0cmVhayBhcyBudW1iZXIpIDogMDtcbiAgICBjb25zdCBkYWlseUJlc3RTdHJlYWsgPVxuICAgICAgTnVtYmVyLmlzRmluaXRlKHIuZGFpbHlCZXN0U3RyZWFrKSAmJiAoci5kYWlseUJlc3RTdHJlYWsgYXMgbnVtYmVyKSA+PSAwXG4gICAgICAgID8gTWF0aC5tYXgoZGFpbHlTdHJlYWssIE1hdGguZmxvb3Ioci5kYWlseUJlc3RTdHJlYWsgYXMgbnVtYmVyKSlcbiAgICAgICAgOiBkYWlseVN0cmVhaztcblxuICAgIHJldHVybiB7XG4gICAgICB0aGVtZTogci50aGVtZSA9PT0gJ2xpZ2h0JyA/ICdsaWdodCcgOiAnZGFyaycsXG4gICAgICBib2FyZFRoZW1lOiByLmJvYXJkVGhlbWUgJiYgci5ib2FyZFRoZW1lIGluIEJPQVJEX1RIRU1FUyA/IHIuYm9hcmRUaGVtZSA6ICd3b29kJyxcbiAgICAgIHBpZWNlU2V0OiByLnBpZWNlU2V0ICYmIFZBTElEX1BJRUNFX1NFVFMuaGFzKHIucGllY2VTZXQpID8gci5waWVjZVNldCA6ICdjbGFzc2ljJyxcbiAgICAgIG11c2ljRW5hYmxlZDogdHlwZW9mIHIubXVzaWNFbmFibGVkID09PSAnYm9vbGVhbicgPyByLm11c2ljRW5hYmxlZCA6IHRydWUsXG4gICAgICBzZnhFbmFibGVkOiB0eXBlb2Ygci5zZnhFbmFibGVkID09PSAnYm9vbGVhbicgPyByLnNmeEVuYWJsZWQgOiB0cnVlLFxuICAgICAgdm9pY2VFbmFibGVkOiB0eXBlb2Ygci52b2ljZUVuYWJsZWQgPT09ICdib29sZWFuJyA/IHIudm9pY2VFbmFibGVkIDogdHJ1ZSxcbiAgICAgIHZvaWNlVm9sdW1lOiBsb2FkZWRWb2ljZVZvbCxcbiAgICAgIGF1dG9GbGlwOiB0eXBlb2Ygci5hdXRvRmxpcCA9PT0gJ2Jvb2xlYW4nID8gci5hdXRvRmxpcCA6IGZhbHNlLFxuICAgICAgZGlmZmljdWx0eTogZGlmZixcbiAgICAgIGNvbXB1dGVyU3RhZ2U6IGxvYWRlZFN0YWdlLFxuICAgICAgc2lkZUNob2ljZTogci5zaWRlQ2hvaWNlID09PSAndycgfHwgci5zaWRlQ2hvaWNlID09PSAnYicgfHwgci5zaWRlQ2hvaWNlID09PSAncmFuZG9tJyA/IHIuc2lkZUNob2ljZSA6ICd3JyxcbiAgICAgIHB1enpsZVBvaW50czogTnVtYmVyLmlzRmluaXRlKHIucHV6emxlUG9pbnRzKSA/IChyLnB1enpsZVBvaW50cyBhcyBudW1iZXIpIDogMCxcbiAgICAgIHNvbHZlZFB1enpsZXM6IEFycmF5LmlzQXJyYXkoci5zb2x2ZWRQdXp6bGVzKSA/IHIuc29sdmVkUHV6emxlcy5maWx0ZXIoKG4pID0+IE51bWJlci5pc0Zpbml0ZShuKSkgOiBbXSxcbiAgICAgIGN1cnJlbnRQdXp6bGVJbmRleDogTnVtYmVyLmlzRmluaXRlKHIuY3VycmVudFB1enpsZUluZGV4KSA/IChyLmN1cnJlbnRQdXp6bGVJbmRleCBhcyBudW1iZXIpIDogMCxcbiAgICAgIGNvbXBsZXRlZExlc3NvbnM6IEFycmF5LmlzQXJyYXkoci5jb21wbGV0ZWRMZXNzb25zKVxuICAgICAgICA/IHIuY29tcGxldGVkTGVzc29ucy5maWx0ZXIoKG4pID0+IE51bWJlci5pc0Zpbml0ZShuKSlcbiAgICAgICAgOiBbXSxcbiAgICAgIGN1cnJlbnRMZXNzb25JbmRleDogTnVtYmVyLmlzRmluaXRlKHIuY3VycmVudExlc3NvbkluZGV4KSA/IChyLmN1cnJlbnRMZXNzb25JbmRleCBhcyBudW1iZXIpIDogMCxcbiAgICAgIGRhaWx5U29sdmVkRGF0ZXMsXG4gICAgICBkYWlseVN0cmVhayxcbiAgICAgIGRhaWx5QmVzdFN0cmVhayxcbiAgICAgIGRhaWx5Q2xhaW1lZE1pbGVzdG9uZXMsXG4gICAgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLkRFRkFVTFRfUFJFRlMsXG4gICAgICBzb2x2ZWRQdXp6bGVzOiBbXSxcbiAgICAgIGNvbXBsZXRlZExlc3NvbnM6IFtdLFxuICAgICAgZGFpbHlTb2x2ZWREYXRlczogW10sXG4gICAgICBkYWlseUNsYWltZWRNaWxlc3RvbmVzOiBbXSxcbiAgICB9O1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlUHJlZnMocHJlZnM6IFNhdmVkUHJlZnMpOiB2b2lkIHtcbiAgbWVtRmFsbGJhY2suc2V0KFNUT1JBR0VfS0VZLCBwcmVmcyk7XG4gIGlmICh3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZSkge1xuICAgIHdpbmRvdy5waWxsb3dmb3J0LnN0b3JhZ2Uuc2V0KFNUT1JBR0VfS0VZLCBwcmVmcykuY2F0Y2goKCkgPT4ge30pO1xuICB9IGVsc2Uge1xuICAgIHRyeSB7XG4gICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oU1RPUkFHRV9LRVksIEpTT04uc3RyaW5naWZ5KHByZWZzKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTYW5kYm94ZWQgaWZyYW1lIHdpdGhvdXQgcGlsbG93Zm9ydCBzdG9yYWdlXG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgQ2hlc3NFbmdpbmUsIEZJTEVTLCBjb29yZHNUb1NxLCBvcHBDb2xvciwgc3FUb0Nvb3JkcyB9IGZyb20gJy4vY2hlc3MnO1xuaW1wb3J0IHsgUGllY2VTcHJpdGVCYW5rIH0gZnJvbSAnLi9waWVjZXMnO1xuaW1wb3J0IHsgQk9BUkRfVEhFTUVTIH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgdHlwZSB7IEJvYXJkVGhlbWVJZCwgQ29sb3IsIE1vdmUsIFBpZWNlVHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgU2xpZGVBbmltIHtcbiAgcGllY2U6IHsgdHlwZTogUGllY2VUeXBlOyBjb2xvcjogQ29sb3IgfTtcbiAgZnJvbVNxOiBudW1iZXI7XG4gIHRvU3E6IG51bWJlcjtcbiAgcHJvZ3Jlc3M6IG51bWJlcjsgLy8gMC4uMVxuICBkdXJhdGlvbjogbnVtYmVyO1xuICBsaWZ0U2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENhcHR1cmVQYXJ0aWNsZSB7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBzaXplOiBudW1iZXI7XG4gIGNvbG9yOiBzdHJpbmc7XG4gIHJvdGF0aW9uOiBudW1iZXI7XG4gIHZSb3Q6IG51bWJlcjtcbiAgc2hhcGU6ICdjaXJjbGUnIHwgJ2RpYW1vbmQnO1xufVxuXG5pbnRlcmZhY2UgQ2FwdHVyZUVmZmVjdCB7XG4gIHNxOiBudW1iZXI7XG4gIGNhcHR1cmVkUGllY2U/OiB7IHR5cGU6IFBpZWNlVHlwZTsgY29sb3I6IENvbG9yIH07XG4gIGRlbGF5OiBudW1iZXI7XG4gIGVsYXBzZWQ6IG51bWJlcjtcbiAgZHVyYXRpb246IG51bWJlcjtcbiAgcmluZ0NvbG9yOiBzdHJpbmc7XG4gIGZsYXNoQ29sb3I6IHN0cmluZztcbiAgaXNNYWpvcjogYm9vbGVhbjtcbiAgaXNRdWVlbjogYm9vbGVhbjtcbiAgcGFydGljbGVzOiBDYXB0dXJlUGFydGljbGVbXTtcbn1cblxuaW50ZXJmYWNlIEJvYXJkU2hha2VTdGF0ZSB7XG4gIGRlbGF5OiBudW1iZXI7XG4gIGVsYXBzZWQ6IG51bWJlcjtcbiAgZHVyYXRpb246IG51bWJlcjtcbiAgaW50ZW5zaXR5OiBudW1iZXI7XG4gIHBoYXNlWDogbnVtYmVyO1xuICBwaGFzZVk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNjcmVlbkltcGFjdFN0YXRlIHtcbiAgZGVsYXk6IG51bWJlcjtcbiAgZWxhcHNlZDogbnVtYmVyO1xuICBkdXJhdGlvbjogbnVtYmVyO1xuICBzcTogbnVtYmVyO1xuICBpc1F1ZWVuOiBib29sZWFuO1xuICBzdHJlbmd0aDogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEJvYXJkTW92ZUFuaW1PcHRpb25zIHtcbiAgZHVyYXRpb24/OiBudW1iZXI7XG4gIC8qKiBTa2lwIHBpZWNlIHNsaWRpbmcgKGUuZy4gd2hlbiB0aGUgcGxheWVyIGFscmVhZHkgZHJhZ2dlZCB0aGUgcGllY2UgdG8gdGhlIHNxdWFyZSkgKi9cbiAgc2tpcFNsaWRlPzogYm9vbGVhbjtcbiAgLyoqIENvbXBhY3QgZWZmZWN0cyBmb3IgNXggLyAxMHggQXV0by1Cb3Qgc3BlZWRzICovXG4gIHNwZWVkU2NhbGU/OiAxIHwgNSB8IDEwO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEJvYXJkQ2FsbGJhY2tzIHtcbiAgb25TZWxlY3RNb3ZlOiAoZnJvbTogbnVtYmVyLCB0bzogbnVtYmVyLCB2aWFEcmFnOiBib29sZWFuKSA9PiB2b2lkO1xuICBnZXRMZWdhbFRhcmdldHM6IChmcm9tU3E6IG51bWJlcikgPT4gTW92ZVtdO1xuICBjYW5JbnRlcmFjdFdpdGhTcXVhcmU6IChzcTogbnVtYmVyKSA9PiBib29sZWFuO1xuICBvblBpZWNlUGlja3VwPzogKCkgPT4gdm9pZDtcbiAgb25QaWVjZURyYWdTcXVhcmU/OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgQm9hcmRSZW5kZXJlciB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBmcmFtZUVsOiBIVE1MRWxlbWVudCB8IG51bGw7XG4gIHByaXZhdGUgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQ7XG4gIHByaXZhdGUgc3ByaXRlczogUGllY2VTcHJpdGVCYW5rO1xuICBwcml2YXRlIGNhbGxiYWNrczogQm9hcmRDYWxsYmFja3M7XG5cbiAgcHJpdmF0ZSBzaXplID0gNDAwO1xuICBwcml2YXRlIGRwciA9IDE7XG4gIGZsaXBwZWQgPSBmYWxzZTtcbiAgdGhlbWVJZDogQm9hcmRUaGVtZUlkID0gJ3dvb2QnO1xuXG4gIHNlbGVjdGVkU3E6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBsZWdhbFRhcmdldHM6IE1vdmVbXSA9IFtdO1xuICBsYXN0TW92ZTogeyBmcm9tOiBudW1iZXI7IHRvOiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICBoaW50TW92ZTogeyBmcm9tOiBudW1iZXI7IHRvOiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICBndWlkZVNxdWFyZXM6IG51bWJlcltdID0gW107XG4gIHdyb25nRmxhc2hTcTogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgd3JvbmdGbGFzaFRpbWVyID0gMDtcblxuICAvLyBIb3ZlciAmIGRyYWcgc3RhdGVcbiAgcHJpdmF0ZSBob3ZlclNxOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBkcmFnZ2luZ1NxOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0RHJhZ0hvdmVyU3E6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdTdGFydFggPSAwO1xuICBwcml2YXRlIGRyYWdTdGFydFkgPSAwO1xuICBwcml2YXRlIGRyYWdYID0gMDtcbiAgcHJpdmF0ZSBkcmFnWSA9IDA7XG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIHBvaW50ZXJJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gQW5pbWF0aW9ucywgY2FwdHVyZSBlZmZlY3RzICYgbWFqb3ItcGllY2UgaW1wYWN0IHNoYWtlXG4gIHByaXZhdGUgc2xpZGVBbmltczogU2xpZGVBbmltW10gPSBbXTtcbiAgcHJpdmF0ZSBjYXB0dXJlRWZmZWN0czogQ2FwdHVyZUVmZmVjdFtdID0gW107XG4gIHByaXZhdGUgYm9hcmRTaGFrZTogQm9hcmRTaGFrZVN0YXRlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2NyZWVuSW1wYWN0OiBTY3JlZW5JbXBhY3RTdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFuaW1DbG9jayA9IDA7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgc3ByaXRlczogUGllY2VTcHJpdGVCYW5rLCBjYWxsYmFja3M6IEJvYXJkQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgdGhpcy5mcmFtZUVsID0gY2FudmFzLnBhcmVudEVsZW1lbnQ7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjdHgpIHRocm93IG5ldyBFcnJvcignQ291bGQgbm90IGFjcXVpcmUgMkQgY2FudmFzIGNvbnRleHQnKTtcbiAgICB0aGlzLmN0eCA9IGN0eDtcbiAgICB0aGlzLnNwcml0ZXMgPSBzcHJpdGVzO1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuXG4gICAgdGhpcy5iaW5kUG9pbnRlckV2ZW50cygpO1xuICB9XG5cbiAgcmVzaXplKGNzc1NpemU6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgyMDAsIE1hdGguZmxvb3IoY3NzU2l6ZSkpO1xuICAgIHRoaXMuc2l6ZSA9IGNsYW1wZWQ7XG4gICAgdGhpcy5kcHIgPSBNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKTtcbiAgICB0aGlzLmNhbnZhcy53aWR0aCA9IE1hdGgucm91bmQoY2xhbXBlZCAqIHRoaXMuZHByKTtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLnJvdW5kKGNsYW1wZWQgKiB0aGlzLmRwcik7XG4gICAgdGhpcy5jYW52YXMuc3R5bGUud2lkdGggPSBgJHtjbGFtcGVkfXB4YDtcbiAgICB0aGlzLmNhbnZhcy5zdHlsZS5oZWlnaHQgPSBgJHtjbGFtcGVkfXB4YDtcbiAgfVxuXG4gIGdldFNpemUoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5zaXplO1xuICB9XG5cbiAgY2xlYXJTZWxlY3Rpb24oKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZFNxID0gbnVsbDtcbiAgICB0aGlzLmxlZ2FsVGFyZ2V0cyA9IFtdO1xuICB9XG5cbiAgY2xlYXJIaW50KCk6IHZvaWQge1xuICAgIHRoaXMuaGludE1vdmUgPSBudWxsO1xuICB9XG5cbiAgY2xlYXJFZmZlY3RzKCk6IHZvaWQge1xuICAgIHRoaXMuc2xpZGVBbmltcyA9IFtdO1xuICAgIHRoaXMuY2FwdHVyZUVmZmVjdHMgPSBbXTtcbiAgICB0aGlzLmJvYXJkU2hha2UgPSBudWxsO1xuICAgIHRoaXMuc2NyZWVuSW1wYWN0ID0gbnVsbDtcbiAgICBpZiAodGhpcy5mcmFtZUVsKSB7XG4gICAgICB0aGlzLmZyYW1lRWwuc3R5bGUudHJhbnNmb3JtID0gJyc7XG4gICAgfVxuICAgIHRoaXMud3JvbmdGbGFzaFNxID0gbnVsbDtcbiAgICB0aGlzLndyb25nRmxhc2hUaW1lciA9IDA7XG4gIH1cblxuICBzZXRHdWlkZVNxdWFyZXMoc3F1YXJlczogbnVtYmVyW10pOiB2b2lkIHtcbiAgICB0aGlzLmd1aWRlU3F1YXJlcyA9IHNxdWFyZXM7XG4gIH1cblxuICBjbGVhckd1aWRlU3F1YXJlcygpOiB2b2lkIHtcbiAgICB0aGlzLmd1aWRlU3F1YXJlcyA9IFtdO1xuICB9XG5cbiAgc2V0SGludChmcm9tOiBudW1iZXIsIHRvOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmhpbnRNb3ZlID0geyBmcm9tLCB0byB9O1xuICB9XG5cbiAgZmxhc2hXcm9uZyhzcTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy53cm9uZ0ZsYXNoU3EgPSBzcTtcbiAgICB0aGlzLndyb25nRmxhc2hUaW1lciA9IDAuNTtcbiAgfVxuXG4gIHRyaWdnZXJNb3ZlQW5pbShtb3ZlOiBNb3ZlLCBvcHRzOiBCb2FyZE1vdmVBbmltT3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgY29uc3Qgc3BlZWRTY2FsZSA9IG9wdHMuc3BlZWRTY2FsZSA/PyAxO1xuICAgIGNvbnN0IGR1cmF0aW9uID0gTWF0aC5tYXgoMC4wMywgb3B0cy5kdXJhdGlvbiA/PyAoc3BlZWRTY2FsZSA9PT0gMTAgPyAwLjA1IDogc3BlZWRTY2FsZSA9PT0gNSA/IDAuMDk1IDogMC4xNykpO1xuICAgIGNvbnN0IGxpZnRTY2FsZSA9IHNwZWVkU2NhbGUgPT09IDEwID8gMC4wMiA6IHNwZWVkU2NhbGUgPT09IDUgPyAwLjA1IDogMC4wOTtcblxuICAgIC8vIFJlcGxhY2UgcHJldmlvdXMgc2xpZGUgYW5pbWF0aW9ucyBzbyByYXBpZCBBdXRvLUJvdCBtb3ZlcyBuZXZlciBsYWcgYmVoaW5kXG4gICAgdGhpcy5zbGlkZUFuaW1zID0gW107XG5cbiAgICBpZiAoIW9wdHMuc2tpcFNsaWRlKSB7XG4gICAgICB0aGlzLnNsaWRlQW5pbXMucHVzaCh7XG4gICAgICAgIHBpZWNlOiB7IHR5cGU6IG1vdmUucHJvbW90aW9uID8/IG1vdmUucGllY2UsIGNvbG9yOiBtb3ZlLmNvbG9yIH0sXG4gICAgICAgIGZyb21TcTogbW92ZS5mcm9tLFxuICAgICAgICB0b1NxOiBtb3ZlLnRvLFxuICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgZHVyYXRpb24sXG4gICAgICAgIGxpZnRTY2FsZSxcbiAgICAgIH0pO1xuXG4gICAgICAvLyBBbHNvIHNtb290aGx5IHNsaWRlIHRoZSBSb29rIGR1cmluZyBjYXN0bGluZ1xuICAgICAgaWYgKG1vdmUuaXNDYXN0bGVLaW5nc2lkZSkge1xuICAgICAgICB0aGlzLnNsaWRlQW5pbXMucHVzaCh7XG4gICAgICAgICAgcGllY2U6IHsgdHlwZTogJ3InLCBjb2xvcjogbW92ZS5jb2xvciB9LFxuICAgICAgICAgIGZyb21TcTogbW92ZS5jb2xvciA9PT0gJ3cnID8gNjMgOiA3LFxuICAgICAgICAgIHRvU3E6IG1vdmUuY29sb3IgPT09ICd3JyA/IDYxIDogNSxcbiAgICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgICBkdXJhdGlvbjogZHVyYXRpb24gKiAxLjA1LFxuICAgICAgICAgIGxpZnRTY2FsZTogbGlmdFNjYWxlICogMC43LFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSBpZiAobW92ZS5pc0Nhc3RsZVF1ZWVuc2lkZSkge1xuICAgICAgICB0aGlzLnNsaWRlQW5pbXMucHVzaCh7XG4gICAgICAgICAgcGllY2U6IHsgdHlwZTogJ3InLCBjb2xvcjogbW92ZS5jb2xvciB9LFxuICAgICAgICAgIGZyb21TcTogbW92ZS5jb2xvciA9PT0gJ3cnID8gNTYgOiAwLFxuICAgICAgICAgIHRvU3E6IG1vdmUuY29sb3IgPT09ICd3JyA/IDU5IDogMyxcbiAgICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgICBkdXJhdGlvbjogZHVyYXRpb24gKiAxLjA1LFxuICAgICAgICAgIGxpZnRTY2FsZTogbGlmdFNjYWxlICogMC43LFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUcmlnZ2VyIGNyaXNwIGNhcHR1cmUgYnVyc3Qgb24gY2FwdHVyZSBvciBlbiBwYXNzYW50XG4gICAgaWYgKG1vdmUuY2FwdHVyZWQgfHwgbW92ZS5pc0VuUGFzc2FudCkge1xuICAgICAgY29uc3QgY2FwU3EgPSBtb3ZlLmlzRW5QYXNzYW50XG4gICAgICAgID8gbW92ZS5jb2xvciA9PT0gJ3cnXG4gICAgICAgICAgPyBtb3ZlLnRvICsgOFxuICAgICAgICAgIDogbW92ZS50byAtIDhcbiAgICAgICAgOiBtb3ZlLnRvO1xuICAgICAgY29uc3QgY2FwQ29sb3IgPSBvcHBDb2xvcihtb3ZlLmNvbG9yKTtcbiAgICAgIGNvbnN0IGltcGFjdERlbGF5ID0gb3B0cy5za2lwU2xpZGUgPyAwIDogZHVyYXRpb24gKiAwLjY4O1xuICAgICAgdGhpcy5zcGF3bkNhcHR1cmVFZmZlY3QoXG4gICAgICAgIGNhcFNxLFxuICAgICAgICB7IHR5cGU6IG1vdmUuY2FwdHVyZWQgPz8gJ3AnLCBjb2xvcjogY2FwQ29sb3IgfSxcbiAgICAgICAgaW1wYWN0RGVsYXksXG4gICAgICAgIHNwZWVkU2NhbGVcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkNhcHR1cmVFZmZlY3QoXG4gICAgc3E6IG51bWJlcixcbiAgICBjYXB0dXJlZFBpZWNlOiB7IHR5cGU6IFBpZWNlVHlwZTsgY29sb3I6IENvbG9yIH0sXG4gICAgZGVsYXk6IG51bWJlcixcbiAgICBzcGVlZFNjYWxlOiAxIHwgNSB8IDEwXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGlzUXVlZW4gPSBjYXB0dXJlZFBpZWNlLnR5cGUgPT09ICdxJztcbiAgICBjb25zdCBpc01ham9yID0gaXNRdWVlbiB8fCBjYXB0dXJlZFBpZWNlLnR5cGUgPT09ICdyJztcbiAgICBjb25zdCBiYXNlQ291bnQgPSBzcGVlZFNjYWxlID09PSAxMCA/IDQgOiBzcGVlZFNjYWxlID09PSA1ID8gNiA6IDEwO1xuICAgIGNvbnN0IGNvdW50ID0gaXNNYWpvciAmJiBzcGVlZFNjYWxlID09PSAxID8gYmFzZUNvdW50ICsgKGlzUXVlZW4gPyA2IDogNCkgOiBiYXNlQ291bnQ7XG4gICAgY29uc3QgZHVyYXRpb24gPVxuICAgICAgc3BlZWRTY2FsZSA9PT0gMTAgPyAwLjE0IDogc3BlZWRTY2FsZSA9PT0gNSA/IDAuMjIgOiBpc01ham9yID8gKGlzUXVlZW4gPyAwLjQ0IDogMC4zOSkgOiAwLjM0O1xuICAgIGNvbnN0IGJhc2VTcGVlZCA9IHNwZWVkU2NhbGUgPT09IDEwID8gMS41NSA6IHNwZWVkU2NhbGUgPT09IDUgPyAxLjQgOiBpc01ham9yID8gMS40NSA6IDEuMjU7XG5cbiAgICBjb25zdCBwYWxldHRlID1cbiAgICAgIGlzUXVlZW5cbiAgICAgICAgPyBbJyNmZmZiZWInLCAnI2ZkZTA0NycsICcjZjU5ZTBiJywgJyNmZmZmZmYnXVxuICAgICAgICA6IGNhcHR1cmVkUGllY2UuY29sb3IgPT09ICd3J1xuICAgICAgICAgID8gWycjZmZmYmViJywgJyNmZGU2OGEnLCAnI2Y1YzQ1MScsICcjZmZmZmZmJ11cbiAgICAgICAgICA6IFsnI2Y1YzQ1MScsICcjY2JkNWUxJywgJyM5NGEzYjgnLCAnI2ZkZTY4YSddO1xuXG4gICAgY29uc3QgcGFydGljbGVzOiBDYXB0dXJlUGFydGljbGVbXSA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIGNvdW50ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC40NTtcbiAgICAgIGNvbnN0IHNwZCA9ICgwLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuNjUpICogYmFzZVNwZWVkOyAvLyBpbiBjZWxsIHVuaXRzIHBlciBzZWNvbmRcbiAgICAgIHBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogMCxcbiAgICAgICAgeTogMCxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZ2xlKSAqIHNwZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZ2xlKSAqIHNwZCxcbiAgICAgICAgc2l6ZTogc3BlZWRTY2FsZSA9PT0gMTAgPyAwLjA1NSA6IChpc01ham9yID8gMC4wNjIgOiAwLjA1KSArIE1hdGgucmFuZG9tKCkgKiAwLjA0NSxcbiAgICAgICAgY29sb3I6IHBhbGV0dGVbaSAlIHBhbGV0dGUubGVuZ3RoXSxcbiAgICAgICAgcm90YXRpb246IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJLFxuICAgICAgICB2Um90OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA3LFxuICAgICAgICBzaGFwZTogaSAlIDIgPT09IDAgPyAnZGlhbW9uZCcgOiAnY2lyY2xlJyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuY2FwdHVyZUVmZmVjdHMucHVzaCh7XG4gICAgICBzcSxcbiAgICAgIGNhcHR1cmVkUGllY2UsXG4gICAgICBkZWxheSxcbiAgICAgIGVsYXBzZWQ6IDAsXG4gICAgICBkdXJhdGlvbixcbiAgICAgIHJpbmdDb2xvcjogaXNRdWVlblxuICAgICAgICA/ICdyZ2JhKDI1MywgMjI0LCA3MSwgMC45MiknXG4gICAgICAgIDogY2FwdHVyZWRQaWVjZS5jb2xvciA9PT0gJ3cnXG4gICAgICAgICAgPyAncmdiYSgyNTQsIDI0MywgMTk5LCAwLjg1KSdcbiAgICAgICAgICA6ICdyZ2JhKDI0NSwgMTk2LCA4MSwgMC44MiknLFxuICAgICAgZmxhc2hDb2xvcjogJ3JnYmEoMjU1LCAyNDgsIDIyMCwgMC41MiknLFxuICAgICAgaXNNYWpvcixcbiAgICAgIGlzUXVlZW4sXG4gICAgICBwYXJ0aWNsZXMsXG4gICAgfSk7XG5cbiAgICAvLyBUcmlnZ2VyIHN1YnRsZSBjYW1lcmEvYm9hcmQgc2hha2UgJiBicmllZiBzY3JlZW4gaW1wYWN0IGVmZmVjdCBvbiBRdWVlbiBvciBSb29rIGNhcHR1cmVcbiAgICBpZiAoaXNNYWpvcikge1xuICAgICAgY29uc3Qgc2hha2VJbnRlbnNpdHkgPVxuICAgICAgICBzcGVlZFNjYWxlID09PSAxMFxuICAgICAgICAgID8gaXNRdWVlblxuICAgICAgICAgICAgPyAxLjFcbiAgICAgICAgICAgIDogMC43NVxuICAgICAgICAgIDogc3BlZWRTY2FsZSA9PT0gNVxuICAgICAgICAgICAgPyBpc1F1ZWVuXG4gICAgICAgICAgICAgID8gMi40XG4gICAgICAgICAgICAgIDogMS42XG4gICAgICAgICAgICA6IGlzUXVlZW5cbiAgICAgICAgICAgICAgPyA1LjJcbiAgICAgICAgICAgICAgOiAzLjQ7XG4gICAgICBjb25zdCBzaGFrZUR1cmF0aW9uID1cbiAgICAgICAgc3BlZWRTY2FsZSA9PT0gMTAgPyAwLjA3NSA6IHNwZWVkU2NhbGUgPT09IDUgPyAwLjEzIDogaXNRdWVlbiA/IDAuMjcgOiAwLjIxO1xuXG4gICAgICB0aGlzLmJvYXJkU2hha2UgPSB7XG4gICAgICAgIGRlbGF5LFxuICAgICAgICBlbGFwc2VkOiAwLFxuICAgICAgICBkdXJhdGlvbjogc2hha2VEdXJhdGlvbixcbiAgICAgICAgaW50ZW5zaXR5OiBzaGFrZUludGVuc2l0eSxcbiAgICAgICAgcGhhc2VYOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICAgIHBoYXNlWTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgfTtcblxuICAgICAgdGhpcy5zY3JlZW5JbXBhY3QgPSB7XG4gICAgICAgIGRlbGF5LFxuICAgICAgICBlbGFwc2VkOiAwLFxuICAgICAgICBkdXJhdGlvbjogc3BlZWRTY2FsZSA9PT0gMTAgPyAwLjEgOiBzcGVlZFNjYWxlID09PSA1ID8gMC4xNiA6IGlzUXVlZW4gPyAwLjM0IDogMC4yNixcbiAgICAgICAgc3EsXG4gICAgICAgIGlzUXVlZW4sXG4gICAgICAgIHN0cmVuZ3RoOiBzcGVlZFNjYWxlID09PSAxMCA/IDAuMzUgOiBzcGVlZFNjYWxlID09PSA1ID8gMC42IDogMSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgLy8gS2VlcCBidXJzdCBzdGFjayB0aWR5IGV2ZW4gYXQgMTB4IHNwZWVkXG4gICAgaWYgKHRoaXMuY2FwdHVyZUVmZmVjdHMubGVuZ3RoID4gNCkge1xuICAgICAgdGhpcy5jYXB0dXJlRWZmZWN0cy5zaGlmdCgpO1xuICAgIH1cbiAgfVxuXG4gIHRpY2soZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYW5pbUNsb2NrICs9IGR0O1xuXG4gICAgaWYgKHRoaXMuc2xpZGVBbmltcy5sZW5ndGggPiAwKSB7XG4gICAgICBmb3IgKGxldCBpID0gdGhpcy5zbGlkZUFuaW1zLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICAgIGNvbnN0IGFuaW0gPSB0aGlzLnNsaWRlQW5pbXNbaV07XG4gICAgICAgIGFuaW0ucHJvZ3Jlc3MgKz0gZHQgLyBhbmltLmR1cmF0aW9uO1xuICAgICAgICBpZiAoYW5pbS5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgICAgdGhpcy5zbGlkZUFuaW1zLnNwbGljZShpLCAxKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLmNhcHR1cmVFZmZlY3RzLmxlbmd0aCA+IDApIHtcbiAgICAgIGZvciAobGV0IGkgPSB0aGlzLmNhcHR1cmVFZmZlY3RzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICAgIGNvbnN0IGZ4ID0gdGhpcy5jYXB0dXJlRWZmZWN0c1tpXTtcbiAgICAgICAgaWYgKGZ4LmRlbGF5ID4gMCkge1xuICAgICAgICAgIGZ4LmRlbGF5IC09IGR0O1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGZ4LmVsYXBzZWQgKz0gZHQ7XG4gICAgICAgIGNvbnN0IGRhbXBpbmcgPSBNYXRoLnBvdygwLjA4LCBkdCk7XG4gICAgICAgIGZvciAoY29uc3QgcCBvZiBmeC5wYXJ0aWNsZXMpIHtcbiAgICAgICAgICBwLnggKz0gcC52eCAqIGR0O1xuICAgICAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgICAgICAgcC52eCAqPSBkYW1waW5nO1xuICAgICAgICAgIHAudnkgKj0gZGFtcGluZztcbiAgICAgICAgICBwLnJvdGF0aW9uICs9IHAudlJvdCAqIGR0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChmeC5lbGFwc2VkID49IGZ4LmR1cmF0aW9uKSB7XG4gICAgICAgICAgdGhpcy5jYXB0dXJlRWZmZWN0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgc3VidGxlIGJvYXJkL2NhbWVyYSBzaGFrZSBmb3IgbWFqb3IgcGllY2UgY2FwdHVyZXNcbiAgICBpZiAodGhpcy5ib2FyZFNoYWtlKSB7XG4gICAgICBpZiAodGhpcy5ib2FyZFNoYWtlLmRlbGF5ID4gMCkge1xuICAgICAgICB0aGlzLmJvYXJkU2hha2UuZGVsYXkgLT0gZHQ7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmJvYXJkU2hha2UuZWxhcHNlZCArPSBkdDtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuYm9hcmRTaGFrZS5lbGFwc2VkIC8gdGhpcy5ib2FyZFNoYWtlLmR1cmF0aW9uO1xuICAgICAgICBpZiAodCA+PSAxKSB7XG4gICAgICAgICAgdGhpcy5ib2FyZFNoYWtlID0gbnVsbDtcbiAgICAgICAgICBpZiAodGhpcy5mcmFtZUVsKSB0aGlzLmZyYW1lRWwuc3R5bGUudHJhbnNmb3JtID0gJyc7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5mcmFtZUVsKSB7XG4gICAgICAgICAgY29uc3QgZGVjYXkgPSBNYXRoLnBvdygxIC0gdCwgMS44NSk7XG4gICAgICAgICAgY29uc3QgYW1wID0gdGhpcy5ib2FyZFNoYWtlLmludGVuc2l0eSAqIGRlY2F5O1xuICAgICAgICAgIGNvbnN0IGR4ID0gTWF0aC5zaW4odGhpcy5ib2FyZFNoYWtlLmVsYXBzZWQgKiA3OCArIHRoaXMuYm9hcmRTaGFrZS5waGFzZVgpICogYW1wO1xuICAgICAgICAgIGNvbnN0IGR5ID0gTWF0aC5jb3ModGhpcy5ib2FyZFNoYWtlLmVsYXBzZWQgKiA2NCArIHRoaXMuYm9hcmRTaGFrZS5waGFzZVkpICogYW1wICogMC43ODtcbiAgICAgICAgICB0aGlzLmZyYW1lRWwuc3R5bGUudHJhbnNmb3JtID0gYHRyYW5zbGF0ZTNkKCR7ZHgudG9GaXhlZCgyKX1weCwgJHtkeS50b0ZpeGVkKDIpfXB4LCAwKWA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgYnJpZWYgc2NyZWVuIGltcGFjdCBmbGFzaCAmIHJpcHBsZVxuICAgIGlmICh0aGlzLnNjcmVlbkltcGFjdCkge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuSW1wYWN0LmRlbGF5ID4gMCkge1xuICAgICAgICB0aGlzLnNjcmVlbkltcGFjdC5kZWxheSAtPSBkdDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc2NyZWVuSW1wYWN0LmVsYXBzZWQgKz0gZHQ7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbkltcGFjdC5lbGFwc2VkID49IHRoaXMuc2NyZWVuSW1wYWN0LmR1cmF0aW9uKSB7XG4gICAgICAgICAgdGhpcy5zY3JlZW5JbXBhY3QgPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMud3JvbmdGbGFzaFRpbWVyID4gMCkge1xuICAgICAgdGhpcy53cm9uZ0ZsYXNoVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy53cm9uZ0ZsYXNoVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLndyb25nRmxhc2hTcSA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcVRvUGl4ZWwoc3E6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgeyByLCBjIH0gPSBzcVRvQ29vcmRzKHNxKTtcbiAgICBjb25zdCBjZWxsID0gdGhpcy5zaXplIC8gODtcbiAgICBjb25zdCBkaXNwUiA9IHRoaXMuZmxpcHBlZCA/IDcgLSByIDogcjtcbiAgICBjb25zdCBkaXNwQyA9IHRoaXMuZmxpcHBlZCA/IDcgLSBjIDogYztcbiAgICByZXR1cm4geyB4OiBkaXNwQyAqIGNlbGwsIHk6IGRpc3BSICogY2VsbCB9O1xuICB9XG5cbiAgcHJpdmF0ZSBwaXhlbFRvU3EoeDogbnVtYmVyLCB5OiBudW1iZXIpOiBudW1iZXIgfCBudWxsIHtcbiAgICBjb25zdCBjZWxsID0gdGhpcy5zaXplIC8gODtcbiAgICBjb25zdCBkaXNwQyA9IE1hdGguZmxvb3IoeCAvIGNlbGwpO1xuICAgIGNvbnN0IGRpc3BSID0gTWF0aC5mbG9vcih5IC8gY2VsbCk7XG4gICAgaWYgKGRpc3BDIDwgMCB8fCBkaXNwQyA+IDcgfHwgZGlzcFIgPCAwIHx8IGRpc3BSID4gNykgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgciA9IHRoaXMuZmxpcHBlZCA/IDcgLSBkaXNwUiA6IGRpc3BSO1xuICAgIGNvbnN0IGMgPSB0aGlzLmZsaXBwZWQgPyA3IC0gZGlzcEMgOiBkaXNwQztcbiAgICByZXR1cm4gY29vcmRzVG9TcShyLCBjKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0TG9jYWxQb2ludChlOiBQb2ludGVyRXZlbnQpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IHJlY3QgPSB0aGlzLmNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICByZXR1cm4ge1xuICAgICAgeDogKChlLmNsaWVudFggLSByZWN0LmxlZnQpIC8gcmVjdC53aWR0aCkgKiB0aGlzLnNpemUsXG4gICAgICB5OiAoKGUuY2xpZW50WSAtIHJlY3QudG9wKSAvIHJlY3QuaGVpZ2h0KSAqIHRoaXMuc2l6ZSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kUG9pbnRlckV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5idXR0b24gIT09IDAgJiYgZS5wb2ludGVyVHlwZSA9PT0gJ21vdXNlJykgcmV0dXJuO1xuICAgICAgY29uc3QgcHQgPSB0aGlzLmdldExvY2FsUG9pbnQoZSk7XG4gICAgICBjb25zdCBzcSA9IHRoaXMucGl4ZWxUb1NxKHB0LngsIHB0LnkpO1xuICAgICAgaWYgKHNxID09PSBudWxsKSByZXR1cm47XG5cbiAgICAgIC8vIElmIGNsaWNraW5nIGEgbGVnYWwgZGVzdGluYXRpb24gZm9yIGFscmVhZHktc2VsZWN0ZWQgcGllY2UsIG1vdmUgaW1tZWRpYXRlbHkgKGFuaW1hdGVkIHNsaWRlKVxuICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRTcSAhPT0gbnVsbCAmJiB0aGlzLmxlZ2FsVGFyZ2V0cy5zb21lKChtKSA9PiBtLnRvID09PSBzcSkpIHtcbiAgICAgICAgY29uc3QgZnJvbSA9IHRoaXMuc2VsZWN0ZWRTcTtcbiAgICAgICAgdGhpcy5jbGVhclNlbGVjdGlvbigpO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdE1vdmUoZnJvbSwgc3EsIGZhbHNlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5jYWxsYmFja3MuY2FuSW50ZXJhY3RXaXRoU3F1YXJlKHNxKSkge1xuICAgICAgICBjb25zdCB0YXJnZXRzID0gdGhpcy5jYWxsYmFja3MuZ2V0TGVnYWxUYXJnZXRzKHNxKTtcbiAgICAgICAgY29uc3QgaXNOZXdTZWxlY3QgPSB0aGlzLnNlbGVjdGVkU3EgIT09IHNxO1xuICAgICAgICB0aGlzLnNlbGVjdGVkU3EgPSBzcTtcbiAgICAgICAgdGhpcy5sZWdhbFRhcmdldHMgPSB0YXJnZXRzO1xuICAgICAgICB0aGlzLmRyYWdnaW5nU3EgPSBzcTtcbiAgICAgICAgdGhpcy5sYXN0RHJhZ0hvdmVyU3EgPSBzcTtcbiAgICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcHQueDtcbiAgICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcHQueTtcbiAgICAgICAgdGhpcy5kcmFnWCA9IHB0Lng7XG4gICAgICAgIHRoaXMuZHJhZ1kgPSBwdC55O1xuICAgICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5wb2ludGVySWQgPSBlLnBvaW50ZXJJZDtcbiAgICAgICAgaWYgKGlzTmV3U2VsZWN0KSB7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25QaWVjZVBpY2t1cD8uKCk7XG4gICAgICAgIH1cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICB0aGlzLmNhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZShlLnBvaW50ZXJJZCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIElnbm9yZSBpZiBjYXB0dXJlIG5vdCBzdXBwb3J0ZWRcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jbGVhclNlbGVjdGlvbigpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCAoZSkgPT4ge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLmdldExvY2FsUG9pbnQoZSk7XG4gICAgICB0aGlzLmhvdmVyU3EgPSB0aGlzLnBpeGVsVG9TcShwdC54LCBwdC55KTtcblxuICAgICAgaWYgKHRoaXMuZHJhZ2dpbmdTcSA9PT0gbnVsbCB8fCB0aGlzLnBvaW50ZXJJZCAhPT0gZS5wb2ludGVySWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGR4ID0gcHQueCAtIHRoaXMuZHJhZ1N0YXJ0WDtcbiAgICAgIGNvbnN0IGR5ID0gcHQueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nICYmIE1hdGguaHlwb3QoZHgsIGR5KSA+IDYpIHtcbiAgICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZHJhZ1ggPSBwdC54O1xuICAgICAgdGhpcy5kcmFnWSA9IHB0Lnk7XG4gICAgICBpZiAodGhpcy5pc0RyYWdnaW5nICYmIHRoaXMuaG92ZXJTcSAhPT0gbnVsbCAmJiB0aGlzLmhvdmVyU3EgIT09IHRoaXMubGFzdERyYWdIb3ZlclNxKSB7XG4gICAgICAgIHRoaXMubGFzdERyYWdIb3ZlclNxID0gdGhpcy5ob3ZlclNxO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblBpZWNlRHJhZ1NxdWFyZT8uKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybGVhdmUnLCAoKSA9PiB7XG4gICAgICB0aGlzLmhvdmVyU3EgPSBudWxsO1xuICAgIH0pO1xuXG4gICAgY29uc3QgZW5kRHJhZyA9IChlOiBQb2ludGVyRXZlbnQpID0+IHtcbiAgICAgIGlmICh0aGlzLmRyYWdnaW5nU3EgPT09IG51bGwgfHwgdGhpcy5wb2ludGVySWQgIT09IGUucG9pbnRlcklkKSByZXR1cm47XG4gICAgICBjb25zdCBmcm9tU3EgPSB0aGlzLmRyYWdnaW5nU3E7XG4gICAgICBjb25zdCB3YXNEcmFnZ2luZyA9IHRoaXMuaXNEcmFnZ2luZztcbiAgICAgIHRoaXMuZHJhZ2dpbmdTcSA9IG51bGw7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMucG9pbnRlcklkID0gbnVsbDtcblxuICAgICAgaWYgKHdhc0RyYWdnaW5nKSB7XG4gICAgICAgIGNvbnN0IHB0ID0gdGhpcy5nZXRMb2NhbFBvaW50KGUpO1xuICAgICAgICBjb25zdCBkcm9wU3EgPSB0aGlzLnBpeGVsVG9TcShwdC54LCBwdC55KTtcbiAgICAgICAgaWYgKGRyb3BTcSAhPT0gbnVsbCAmJiBkcm9wU3EgIT09IGZyb21TcSAmJiB0aGlzLmxlZ2FsVGFyZ2V0cy5zb21lKChtKSA9PiBtLnRvID09PSBkcm9wU3EpKSB7XG4gICAgICAgICAgdGhpcy5jbGVhclNlbGVjdGlvbigpO1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2VsZWN0TW92ZShmcm9tU3EsIGRyb3BTcSwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9O1xuXG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgZW5kRHJhZyk7XG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmNhbmNlbCcsICgpID0+IHtcbiAgICAgIHRoaXMuZHJhZ2dpbmdTcSA9IG51bGw7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMucG9pbnRlcklkID0gbnVsbDtcbiAgICB9KTtcbiAgfVxuXG4gIHJlbmRlcihlbmdpbmU6IENoZXNzRW5naW5lKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdGhlbWUgPSBCT0FSRF9USEVNRVNbdGhpcy50aGVtZUlkXTtcbiAgICBjb25zdCBjZWxsID0gdGhpcy5zaXplIC8gODtcblxuICAgIGN0eC5zYXZlKCk7XG4gICAgY3R4LnNjYWxlKHRoaXMuZHByLCB0aGlzLmRwcik7XG5cbiAgICBjb25zdCBndWlkZVNldCA9IHRoaXMuZ3VpZGVTcXVhcmVzLmxlbmd0aCA+IDAgPyBuZXcgU2V0KHRoaXMuZ3VpZGVTcXVhcmVzKSA6IG51bGw7XG5cbiAgICAvLyAxLiBEcmF3IGJhc2Ugc3F1YXJlcyArIHN1YnRsZSBwcmV2aW91cy1tb3ZlLCB0ZWFjaGluZy1ndWlkZSwgYW5kIHNlbGVjdGVkIGhpZ2hsaWdodHNcbiAgICBmb3IgKGxldCBkaXNwUiA9IDA7IGRpc3BSIDwgODsgZGlzcFIrKykge1xuICAgICAgZm9yIChsZXQgZGlzcEMgPSAwOyBkaXNwQyA8IDg7IGRpc3BDKyspIHtcbiAgICAgICAgY29uc3QgciA9IHRoaXMuZmxpcHBlZCA/IDcgLSBkaXNwUiA6IGRpc3BSO1xuICAgICAgICBjb25zdCBjID0gdGhpcy5mbGlwcGVkID8gNyAtIGRpc3BDIDogZGlzcEM7XG4gICAgICAgIGNvbnN0IHNxID0gY29vcmRzVG9TcShyLCBjKTtcbiAgICAgICAgY29uc3QgaXNMaWdodCA9ICgociArIGMpICYgMSkgPT09IDA7XG4gICAgICAgIGNvbnN0IHggPSBkaXNwQyAqIGNlbGw7XG4gICAgICAgIGNvbnN0IHkgPSBkaXNwUiAqIGNlbGw7XG5cbiAgICAgICAgLy8gQmFzZSB0aWxlIGNvbG91clxuICAgICAgICBjdHguZmlsbFN0eWxlID0gaXNMaWdodCA/IHRoZW1lLmxpZ2h0IDogdGhlbWUuZGFyaztcbiAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIGNlbGwsIGNlbGwpO1xuXG4gICAgICAgIC8vIFN1YnRsZSBwcmV2aW91cy1tb3ZlIHRpbnQgKG9yaWdpbiBzbGlnaHRseSBzb2Z0ZXIgdGhhbiBkZXN0aW5hdGlvbilcbiAgICAgICAgaWYgKHRoaXMubGFzdE1vdmUpIHtcbiAgICAgICAgICBpZiAoc3EgPT09IHRoaXMubGFzdE1vdmUuZnJvbSkge1xuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9IHRoZW1lLmxhc3RNb3ZlRnJvbTtcbiAgICAgICAgICAgIGN0eC5maWxsUmVjdCh4LCB5LCBjZWxsLCBjZWxsKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHNxID09PSB0aGlzLmxhc3RNb3ZlLnRvKSB7XG4gICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gdGhlbWUubGFzdE1vdmVUbztcbiAgICAgICAgICAgIGN0eC5maWxsUmVjdCh4LCB5LCBjZWxsLCBjZWxsKTtcbiAgICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IHRoZW1lLmxhc3RNb3ZlQm9yZGVyO1xuICAgICAgICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDEuNSwgY2VsbCAqIDAuMDMyKTtcbiAgICAgICAgICAgIGNvbnN0IGluc2V0ID0gY3R4LmxpbmVXaWR0aCAvIDI7XG4gICAgICAgICAgICBjdHguc3Ryb2tlUmVjdCh4ICsgaW5zZXQsIHkgKyBpbnNldCwgY2VsbCAtIGluc2V0ICogMiwgY2VsbCAtIGluc2V0ICogMik7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gTGVzc29uIGd1aWRlIGhpZ2hsaWdodCAoc29mdCBlbWVyYWxkL3RlYWwgZnJhbWluZyBmb3IgQ29hY2ggUXVpbGwncyB0aXBzKVxuICAgICAgICBpZiAoZ3VpZGVTZXQ/LmhhcyhzcSkpIHtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTYsIDE4NSwgMTI5LCAwLjIwKSc7XG4gICAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIGNlbGwsIGNlbGwpO1xuICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE2LCAxODUsIDEyOSwgMC41NSknO1xuICAgICAgICAgIGN0eC5saW5lV2lkdGggPSBNYXRoLm1heCgxLjUsIGNlbGwgKiAwLjAzNSk7XG4gICAgICAgICAgY29uc3QgaW5zZXQgPSBjdHgubGluZVdpZHRoIC8gMiArIDE7XG4gICAgICAgICAgY3R4LnN0cm9rZVJlY3QoeCArIGluc2V0LCB5ICsgaW5zZXQsIGNlbGwgLSBpbnNldCAqIDIsIGNlbGwgLSBpbnNldCAqIDIpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2VsZWN0ZWQgcGllY2Ugc3F1YXJlIGhpZ2hsaWdodFxuICAgICAgICBpZiAodGhpcy5zZWxlY3RlZFNxID09PSBzcSkge1xuICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSB0aGVtZS5zZWxlY3RlZDtcbiAgICAgICAgICBjdHguZmlsbFJlY3QoeCwgeSwgY2VsbCwgY2VsbCk7XG4gICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gdGhlbWUuc2VsZWN0ZWRCb3JkZXI7XG4gICAgICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDIsIGNlbGwgKiAwLjA0Mik7XG4gICAgICAgICAgY29uc3QgaW5zZXQgPSBjdHgubGluZVdpZHRoIC8gMjtcbiAgICAgICAgICBjdHguc3Ryb2tlUmVjdCh4ICsgaW5zZXQsIHkgKyBpbnNldCwgY2VsbCAtIGluc2V0ICogMiwgY2VsbCAtIGluc2V0ICogMik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBXcm9uZyBtb3ZlIGZsYXNoIChwdXp6bGUgJiBsZXNzb24gZmVlZGJhY2spXG4gICAgICAgIGlmICh0aGlzLndyb25nRmxhc2hTcSA9PT0gc3EgJiYgdGhpcy53cm9uZ0ZsYXNoVGltZXIgPiAwKSB7XG4gICAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGByZ2JhKDIzOSwgNjgsIDY4LCAke01hdGgubWluKDAuNTUsIHRoaXMud3JvbmdGbGFzaFRpbWVyICogMS4xKX0pYDtcbiAgICAgICAgICBjdHguZmlsbFJlY3QoeCwgeSwgY2VsbCwgY2VsbCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBSYW5rICYgZmlsZSBjb29yZGluYXRlcyBvbiBlZGdlc1xuICAgICAgICBjb25zdCBjb29yZEZvbnQgPSBNYXRoLm1heCgxMCwgTWF0aC5yb3VuZChjZWxsICogMC4xOSkpO1xuICAgICAgICBjdHguZm9udCA9IGA3MDAgJHtjb29yZEZvbnR9cHggJ1ZhcmVsYVJvdW5kJywgc2Fucy1zZXJpZmA7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBpc0xpZ2h0ID8gdGhlbWUuY29vcmRMaWdodCA6IHRoZW1lLmNvb3JkRGFyaztcbiAgICAgICAgaWYgKGRpc3BDID09PSAwKSB7XG4gICAgICAgICAgY3R4LnRleHRBbGlnbiA9ICdsZWZ0JztcbiAgICAgICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgICAgICAgY3R4LmZpbGxUZXh0KFN0cmluZyg4IC0gciksIHggKyAzLCB5ICsgMyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRpc3BSID09PSA3KSB7XG4gICAgICAgICAgY3R4LnRleHRBbGlnbiA9ICdyaWdodCc7XG4gICAgICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdib3R0b20nO1xuICAgICAgICAgIGN0eC5maWxsVGV4dChGSUxFU1tjXSwgeCArIGNlbGwgLSAzLCB5ICsgY2VsbCAtIDIpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gQ2hlY2sgLyBDaGVja21hdGUgaGlnaGxpZ2h0IG9uIGNoZWNrZWQga2luZyAoZHJhd24gYWJvdmUgbW92ZSB0aW50cyBzbyBpdCBuZXZlciBjbGFzaGVzKVxuICAgIGlmIChlbmdpbmUuaXNJbkNoZWNrKGVuZ2luZS50dXJuKSkge1xuICAgICAgY29uc3Qga1NxID0gZW5naW5lLmZpbmRLaW5nKGVuZ2luZS50dXJuKTtcbiAgICAgIGlmIChrU3EgPj0gMCkge1xuICAgICAgICBjb25zdCBpc01hdGUgPSBlbmdpbmUuZ2VuZXJhdGVMZWdhbE1vdmVzKGVuZ2luZS50dXJuKS5sZW5ndGggPT09IDA7XG4gICAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy5zcVRvUGl4ZWwoa1NxKTtcbiAgICAgICAgY29uc3QgY3ggPSB4ICsgY2VsbCAvIDI7XG4gICAgICAgIGNvbnN0IGN5ID0geSArIGNlbGwgLyAyO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KGN4LCBjeSwgY2VsbCAqIDAuMDgsIGN4LCBjeSwgY2VsbCAqIDAuNjQpO1xuICAgICAgICBpZiAoaXNNYXRlKSB7XG4gICAgICAgICAgY29uc3QgcHVsc2UgPSAwLjg1ICsgTWF0aC5zaW4odGhpcy5hbmltQ2xvY2sgKiA0LjUpICogMC4xO1xuICAgICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsIGByZ2JhKDIyMCwgMzgsIDM4LCAke3B1bHNlfSlgKTtcbiAgICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjU4LCAncmdiYSgxODUsIDI4LCAyOCwgMC43MiknKTtcbiAgICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgxNTMsIDI3LCAyNywgMC4xNSknKTtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgICBjdHguZmlsbFJlY3QoeCwgeSwgY2VsbCwgY2VsbCk7XG4gICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjU0LCAyMDIsIDIwMiwgMC44KSc7XG4gICAgICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDIsIGNlbGwgKiAwLjA1KTtcbiAgICAgICAgICBjb25zdCBpbnNldCA9IGN0eC5saW5lV2lkdGggLyAyO1xuICAgICAgICAgIGN0eC5zdHJva2VSZWN0KHggKyBpbnNldCwgeSArIGluc2V0LCBjZWxsIC0gaW5zZXQgKiAyLCBjZWxsIC0gaW5zZXQgKiAyKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyMzksIDY4LCA2OCwgMC44OCknKTtcbiAgICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjU1LCAncmdiYSgyMjAsIDM4LCAzOCwgMC41NiknKTtcbiAgICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyMjAsIDM4LCAzOCwgMCknKTtcbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgICBjdHguZmlsbFJlY3QoeCwgeSwgY2VsbCwgY2VsbCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBIaW50IHNxdWFyZSBoaWdobGlnaHRcbiAgICBpZiAodGhpcy5oaW50TW92ZSkge1xuICAgICAgZm9yIChjb25zdCBoc3Egb2YgW3RoaXMuaGludE1vdmUuZnJvbSwgdGhpcy5oaW50TW92ZS50b10pIHtcbiAgICAgICAgY29uc3QgeyB4LCB5IH0gPSB0aGlzLnNxVG9QaXhlbChoc3EpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMzQsIDE5NywgOTQsIDAuMzApJztcbiAgICAgICAgY3R4LmZpbGxSZWN0KHgsIHksIGNlbGwsIGNlbGwpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFZhbGlkIGRlc3RpbmF0aW9uIGluZGljYXRvcnMgZm9yIHNlbGVjdGVkIHBpZWNlIChkZWR1cGxpY2F0ZWQgYnkgZGVzdGluYXRpb24gc3F1YXJlKVxuICAgIGNvbnN0IHVuaXF1ZVRhcmdldHMgPSBuZXcgTWFwPG51bWJlciwgTW92ZT4oKTtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5sZWdhbFRhcmdldHMpIHtcbiAgICAgIHVuaXF1ZVRhcmdldHMuc2V0KG0udG8sIG0pO1xuICAgIH1cblxuICAgIGNvbnN0IGFjdGl2ZUhvdmVyU3EgPSB0aGlzLmlzRHJhZ2dpbmcgPyB0aGlzLnBpeGVsVG9TcSh0aGlzLmRyYWdYLCB0aGlzLmRyYWdZKSA6IHRoaXMuaG92ZXJTcTtcblxuICAgIGZvciAoY29uc3QgW3RvU3EsIG1vdmVdIG9mIHVuaXF1ZVRhcmdldHMpIHtcbiAgICAgIGNvbnN0IHsgciwgYyB9ID0gc3FUb0Nvb3Jkcyh0b1NxKTtcbiAgICAgIGNvbnN0IGlzTGlnaHQgPSAoKHIgKyBjKSAmIDEpID09PSAwO1xuICAgICAgY29uc3QgeyB4LCB5IH0gPSB0aGlzLnNxVG9QaXhlbCh0b1NxKTtcbiAgICAgIGNvbnN0IGN4ID0geCArIGNlbGwgLyAyO1xuICAgICAgY29uc3QgY3kgPSB5ICsgY2VsbCAvIDI7XG4gICAgICBjb25zdCBpc0NhcHR1cmUgPSBCb29sZWFuKG1vdmUuY2FwdHVyZWQgfHwgbW92ZS5pc0VuUGFzc2FudCk7XG4gICAgICBjb25zdCBpc0hvdmVyZWQgPSBhY3RpdmVIb3ZlclNxID09PSB0b1NxO1xuXG4gICAgICBpZiAoaXNIb3ZlcmVkKSB7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBpc0xpZ2h0ID8gJ3JnYmEoMTUsIDIzLCA0MiwgMC4wOCknIDogJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC4xNCknO1xuICAgICAgICBjdHguZmlsbFJlY3QoeCwgeSwgY2VsbCwgY2VsbCk7XG4gICAgICB9XG5cbiAgICAgIGlmIChpc0NhcHR1cmUpIHtcbiAgICAgICAgLy8gU3VidGxlIGNhcHR1cmUgY29ybmVyIGFjY2VudHMgKyBjbGVhbiByaW5nIGFyb3VuZCB0aGUgdGFyZ2V0IHBpZWNlIChuZXV0cmFsIHRvbmUgc28gaXQgbmV2ZXIgY2xhc2hlcyB3aXRoIENoZWNrIHJlZClcbiAgICAgICAgY29uc3QgY29ybmVyTGVuID0gY2VsbCAqIDAuMjE7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBpc0xpZ2h0ID8gdGhlbWUuY2FwdHVyZVJpbmdMaWdodCA6IHRoZW1lLmNhcHR1cmVSaW5nRGFyaztcbiAgICAgICAgLy8gRm91ciBzdWJ0bGUgY29ybmVyIHRyaWFuZ2xlc1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oeCwgeSk7XG4gICAgICAgIGN0eC5saW5lVG8oeCArIGNvcm5lckxlbiwgeSk7XG4gICAgICAgIGN0eC5saW5lVG8oeCwgeSArIGNvcm5lckxlbik7XG4gICAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgICAgY3R4Lm1vdmVUbyh4ICsgY2VsbCwgeSk7XG4gICAgICAgIGN0eC5saW5lVG8oeCArIGNlbGwgLSBjb3JuZXJMZW4sIHkpO1xuICAgICAgICBjdHgubGluZVRvKHggKyBjZWxsLCB5ICsgY29ybmVyTGVuKTtcbiAgICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgICBjdHgubW92ZVRvKHgsIHkgKyBjZWxsKTtcbiAgICAgICAgY3R4LmxpbmVUbyh4ICsgY29ybmVyTGVuLCB5ICsgY2VsbCk7XG4gICAgICAgIGN0eC5saW5lVG8oeCwgeSArIGNlbGwgLSBjb3JuZXJMZW4pO1xuICAgICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oeCArIGNlbGwsIHkgKyBjZWxsKTtcbiAgICAgICAgY3R4LmxpbmVUbyh4ICsgY2VsbCAtIGNvcm5lckxlbiwgeSArIGNlbGwpO1xuICAgICAgICBjdHgubGluZVRvKHggKyBjZWxsLCB5ICsgY2VsbCAtIGNvcm5lckxlbik7XG4gICAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcblxuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMoY3gsIGN5LCBjZWxsICogMC40MywgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBpc0xpZ2h0ID8gdGhlbWUuY2FwdHVyZVJpbmdMaWdodCA6IHRoZW1lLmNhcHR1cmVSaW5nRGFyaztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDMsIGNlbGwgKiAwLjA3NSk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIENsZWFuLCBzdWJ0bGUgY2VudHJlIGRvdCBmb3IgZW1wdHkgbGVnYWwgc3F1YXJlc1xuICAgICAgICBjb25zdCBkb3RSID0gaXNIb3ZlcmVkID8gY2VsbCAqIDAuMTc1IDogY2VsbCAqIDAuMTQ1O1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMoY3gsIGN5LCBkb3RSLCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBpc0xpZ2h0ID8gdGhlbWUubGVnYWxEb3RMaWdodCA6IHRoZW1lLmxlZ2FsRG90RGFyaztcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEcmFnIGhvdmVyIGNyaXNwIGZyYW1lXG4gICAgaWYgKHRoaXMuaXNEcmFnZ2luZyAmJiBhY3RpdmVIb3ZlclNxICE9PSBudWxsICYmIHVuaXF1ZVRhcmdldHMuaGFzKGFjdGl2ZUhvdmVyU3EpKSB7XG4gICAgICBjb25zdCB7IHgsIHkgfSA9IHRoaXMuc3FUb1BpeGVsKGFjdGl2ZUhvdmVyU3EpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC43OCknO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDIsIGNlbGwgKiAwLjA1NSk7XG4gICAgICBjdHguc3Ryb2tlUmVjdCh4ICsgMiwgeSArIDIsIGNlbGwgLSA0LCBjZWxsIC0gNCk7XG4gICAgfVxuXG4gICAgLy8gNS4gRHJhdyBzdGF0aWMgcGllY2VzIChleGNsdWRpbmcgZHJhZ2dlZCBwaWVjZSAmIGN1cnJlbnRseSBzbGlkaW5nIGRlc3RpbmF0aW9ucylcbiAgICBjb25zdCBwYWQgPSBjZWxsICogMC4wNjtcbiAgICBjb25zdCBkcmF3U2l6ZSA9IGNlbGwgLSBwYWQgKiAyO1xuICAgIGNvbnN0IGFuaW1hdGluZ0Rlc3QgPSBuZXcgU2V0KHRoaXMuc2xpZGVBbmltcy5tYXAoKGEpID0+IGEudG9TcSkpO1xuXG4gICAgZm9yIChsZXQgc3EgPSAwOyBzcSA8IDY0OyBzcSsrKSB7XG4gICAgICBjb25zdCBwID0gZW5naW5lLmJvYXJkW3NxXTtcbiAgICAgIGlmICghcCkgY29udGludWU7XG4gICAgICBpZiAodGhpcy5pc0RyYWdnaW5nICYmIHRoaXMuZHJhZ2dpbmdTcSA9PT0gc3EpIGNvbnRpbnVlO1xuICAgICAgaWYgKGFuaW1hdGluZ0Rlc3QuaGFzKHNxKSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuc3ByaXRlcy5nZXQocC50eXBlLCBwLmNvbG9yKTtcbiAgICAgIGlmICghaW1nKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy5zcVRvUGl4ZWwoc3EpO1xuICAgICAgY3R4LmRyYXdJbWFnZShpbWcsIHggKyBwYWQsIHkgKyBwYWQsIGRyYXdTaXplLCBkcmF3U2l6ZSk7XG4gICAgfVxuXG4gICAgLy8gNi4gRHJhdyBjYXB0dXJlZC1waWVjZSBzaHJpbmtpbmcgZ2hvc3QgKGJlbmVhdGggc2xpZGluZyBhdHRhY2tlciBmb3IgY3Jpc3AgaW1wYWN0IGZlZWwpXG4gICAgZm9yIChjb25zdCBmeCBvZiB0aGlzLmNhcHR1cmVFZmZlY3RzKSB7XG4gICAgICBpZiAoIWZ4LmNhcHR1cmVkUGllY2UpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgaW1nID0gdGhpcy5zcHJpdGVzLmdldChmeC5jYXB0dXJlZFBpZWNlLnR5cGUsIGZ4LmNhcHR1cmVkUGllY2UuY29sb3IpO1xuICAgICAgaWYgKCFpbWcpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgeyB4LCB5IH0gPSB0aGlzLnNxVG9QaXhlbChmeC5zcSk7XG4gICAgICBpZiAoZnguZGVsYXkgPiAwKSB7XG4gICAgICAgIC8vIFN0aWxsIHdhaXRpbmcgZm9yIGF0dGFja2VyIHRvIGFycml2ZSBcdTIwMTQga2VlcCBjYXB0dXJlZCBwaWVjZSB2aXNpYmxlIHVudGlsIGltcGFjdCFcbiAgICAgICAgY3R4LmRyYXdJbWFnZShpbWcsIHggKyBwYWQsIHkgKyBwYWQsIGRyYXdTaXplLCBkcmF3U2l6ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCB0ID0gTWF0aC5taW4oMSwgZnguZWxhcHNlZCAvIChmeC5kdXJhdGlvbiAqIDAuNykpO1xuICAgICAgICBpZiAodCA8IDEpIHtcbiAgICAgICAgICBjb25zdCBlYXNlID0gMSAtIE1hdGgucG93KDEgLSB0LCAyKTtcbiAgICAgICAgICBjb25zdCBzY2FsZSA9IDEgLSBlYXNlICogMC40NTtcbiAgICAgICAgICBjb25zdCBzeiA9IGRyYXdTaXplICogc2NhbGU7XG4gICAgICAgICAgY29uc3QgY3ggPSB4ICsgY2VsbCAvIDI7XG4gICAgICAgICAgY29uc3QgY3kgPSB5ICsgY2VsbCAvIDI7XG4gICAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgICBjdHguZ2xvYmFsQWxwaGEgPSAoMSAtIGVhc2UpICogMC43ODtcbiAgICAgICAgICBjdHguZHJhd0ltYWdlKGltZywgY3ggLSBzeiAvIDIsIGN5IC0gc3ogLyAyLCBzeiwgc3opO1xuICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBEcmF3IHNsaWRpbmcgcGllY2UgYW5pbWF0aW9ucyAoc3VwcG9ydHMgS2luZyArIFJvb2sgc2ltdWx0YW5lb3VzIGNhc3RsaW5nISlcbiAgICBmb3IgKGNvbnN0IGFuaW0gb2YgdGhpcy5zbGlkZUFuaW1zKSB7XG4gICAgICBjb25zdCBjbGFtcGVkID0gTWF0aC5taW4oMSwgYW5pbS5wcm9ncmVzcyk7XG4gICAgICBjb25zdCB0ID0gMSAtIE1hdGgucG93KDEgLSBjbGFtcGVkLCAzKTsgLy8gZWFzZU91dEN1YmljXG4gICAgICBjb25zdCBwMCA9IHRoaXMuc3FUb1BpeGVsKGFuaW0uZnJvbVNxKTtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy5zcVRvUGl4ZWwoYW5pbS50b1NxKTtcbiAgICAgIGNvbnN0IHggPSBwMC54ICsgKHAxLnggLSBwMC54KSAqIHQ7XG4gICAgICBjb25zdCB5ID0gcDAueSArIChwMS55IC0gcDAueSkgKiB0O1xuICAgICAgY29uc3QgbGlmdCA9IE1hdGguc2luKGNsYW1wZWQgKiBNYXRoLlBJKTtcbiAgICAgIGNvbnN0IHNjYWxlID0gMSArIGxpZnQgKiBhbmltLmxpZnRTY2FsZTtcbiAgICAgIGNvbnN0IHN6ID0gZHJhd1NpemUgKiBzY2FsZTtcbiAgICAgIGNvbnN0IGN4ID0geCArIGNlbGwgLyAyO1xuICAgICAgY29uc3QgY3kgPSB5ICsgY2VsbCAvIDIgLSBsaWZ0ICogY2VsbCAqIDAuMDU7XG5cbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuc3ByaXRlcy5nZXQoYW5pbS5waWVjZS50eXBlLCBhbmltLnBpZWNlLmNvbG9yKTtcbiAgICAgIGlmIChpbWcpIHtcbiAgICAgICAgY3R4LnNhdmUoKTtcbiAgICAgICAgaWYgKGFuaW0ubGlmdFNjYWxlID4gMC4wMykge1xuICAgICAgICAgIGN0eC5zaGFkb3dDb2xvciA9IGByZ2JhKDAsIDAsIDAsICR7MC4yNiAqIGxpZnR9KWA7XG4gICAgICAgICAgY3R4LnNoYWRvd0JsdXIgPSA4ICogbGlmdDtcbiAgICAgICAgICBjdHguc2hhZG93T2Zmc2V0WSA9IDQgKiBsaWZ0O1xuICAgICAgICB9XG4gICAgICAgIGN0eC5kcmF3SW1hZ2UoaW1nLCBjeCAtIHN6IC8gMiwgY3kgLSBzeiAvIDIsIHN6LCBzeik7XG4gICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOC4gRHJhdyBjYXB0dXJlIGltcGFjdCBmbGFzaCwgZXhwYW5kaW5nIHJpbmcgJiBwYXJ0aWNsZSBidXJzdHNcbiAgICBmb3IgKGNvbnN0IGZ4IG9mIHRoaXMuY2FwdHVyZUVmZmVjdHMpIHtcbiAgICAgIGlmIChmeC5kZWxheSA+IDApIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdCA9IE1hdGgubWluKDEsIGZ4LmVsYXBzZWQgLyBmeC5kdXJhdGlvbik7XG4gICAgICBjb25zdCBlYXNlT3V0ID0gMSAtIE1hdGgucG93KDEgLSB0LCAzKTtcbiAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy5zcVRvUGl4ZWwoZnguc3EpO1xuICAgICAgY29uc3QgY3ggPSB4ICsgY2VsbCAvIDI7XG4gICAgICBjb25zdCBjeSA9IHkgKyBjZWxsIC8gMjtcblxuICAgICAgY3R4LnNhdmUoKTtcblxuICAgICAgLy8gQnJpZWYgaW1wYWN0IGZsYXNoXG4gICAgICBpZiAodCA8IDAuNDUpIHtcbiAgICAgICAgY29uc3QgZmxhc2hBbHBoYSA9ICgxIC0gdCAvIDAuNDUpICogMC41NTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudChjeCwgY3ksIGNlbGwgKiAwLjA0LCBjeCwgY3ksIGNlbGwgKiAwLjUyKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgYHJnYmEoMjU1LCAyNTAsIDIzMCwgJHtmbGFzaEFscGhhfSlgKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC42LCBgcmdiYSgyNDUsIDE5NiwgODEsICR7Zmxhc2hBbHBoYSAqIDAuNTV9KWApO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyNDUsIDE5NiwgODEsIDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguZmlsbFJlY3QoeCwgeSwgY2VsbCwgY2VsbCk7XG4gICAgICB9XG5cbiAgICAgIC8vIEV4cGFuZGluZyBzaG9ja3dhdmUgcmluZ1xuICAgICAgY29uc3QgcmluZ1IgPSBjZWxsICogKDAuMTYgKyBlYXNlT3V0ICogMC4zOCk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKGN4LCBjeSwgcmluZ1IsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9ICgxIC0gdCkgKiAwLjcyO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gZngucmluZ0NvbG9yO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDEuNSwgY2VsbCAqIDAuMDU1ICogKDEgLSB0ICogMC42NSkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBDcmlzcCByYWRpYXRpbmcgcGFydGljbGVzXG4gICAgICBmb3IgKGNvbnN0IHAgb2YgZngucGFydGljbGVzKSB7XG4gICAgICAgIGNvbnN0IHB4ID0gY3ggKyBwLnggKiBjZWxsO1xuICAgICAgICBjb25zdCBweSA9IGN5ICsgcC55ICogY2VsbDtcbiAgICAgICAgY29uc3QgcHIgPSBNYXRoLm1heCgxLjUsIHAuc2l6ZSAqIGNlbGwgKiAoMSAtIHQgKiAwLjU1KSk7XG4gICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgIGN0eC50cmFuc2xhdGUocHgsIHB5KTtcbiAgICAgICAgY3R4LnJvdGF0ZShwLnJvdGF0aW9uKTtcbiAgICAgICAgY3R4Lmdsb2JhbEFscGhhID0gTWF0aC5tYXgoMCwgMSAtIHQgKiAxLjA1KTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IHAuY29sb3I7XG4gICAgICAgIGlmIChwLnNoYXBlID09PSAnZGlhbW9uZCcpIHtcbiAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgY3R4Lm1vdmVUbygwLCAtcHIgKiAxLjI1KTtcbiAgICAgICAgICBjdHgubGluZVRvKHByICogMC44NSwgMCk7XG4gICAgICAgICAgY3R4LmxpbmVUbygwLCBwciAqIDEuMjUpO1xuICAgICAgICAgIGN0eC5saW5lVG8oLXByICogMC44NSwgMCk7XG4gICAgICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIGN0eC5hcmMoMCwgMCwgcHIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICB9XG4gICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICB9XG5cbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gOS4gRHJhdyBoaW50IGFycm93IG92ZXIgcGllY2VzXG4gICAgaWYgKHRoaXMuaGludE1vdmUpIHtcbiAgICAgIHRoaXMuZHJhd0Fycm93KGN0eCwgdGhpcy5oaW50TW92ZS5mcm9tLCB0aGlzLmhpbnRNb3ZlLnRvLCBjZWxsLCAncmdiYSgzNCwgMTk3LCA5NCwgMC44OCknKTtcbiAgICB9XG5cbiAgICAvLyAxMC4gRHJhdyBkcmFnZ2VkIHBpZWNlIG9uIHRvcFxuICAgIGlmICh0aGlzLmlzRHJhZ2dpbmcgJiYgdGhpcy5kcmFnZ2luZ1NxICE9PSBudWxsKSB7XG4gICAgICBjb25zdCBwID0gZW5naW5lLmJvYXJkW3RoaXMuZHJhZ2dpbmdTcV07XG4gICAgICBpZiAocCkge1xuICAgICAgICBjb25zdCBpbWcgPSB0aGlzLnNwcml0ZXMuZ2V0KHAudHlwZSwgcC5jb2xvcik7XG4gICAgICAgIGlmIChpbWcpIHtcbiAgICAgICAgICBjb25zdCBkcmFnU2l6ZSA9IGNlbGwgKiAxLjA4O1xuICAgICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgICAgY3R4LnNoYWRvd0NvbG9yID0gJ3JnYmEoMCwgMCwgMCwgMC40MiknO1xuICAgICAgICAgIGN0eC5zaGFkb3dCbHVyID0gMTI7XG4gICAgICAgICAgY3R4LnNoYWRvd09mZnNldFkgPSA2O1xuICAgICAgICAgIGN0eC5kcmF3SW1hZ2UoaW1nLCB0aGlzLmRyYWdYIC0gZHJhZ1NpemUgLyAyLCB0aGlzLmRyYWdZIC0gZHJhZ1NpemUgLyAyLCBkcmFnU2l6ZSwgZHJhZ1NpemUpO1xuICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3QXJyb3coXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgZnJvbVNxOiBudW1iZXIsXG4gICAgdG9TcTogbnVtYmVyLFxuICAgIGNlbGw6IG51bWJlcixcbiAgICBjb2xvcjogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHAwID0gdGhpcy5zcVRvUGl4ZWwoZnJvbVNxKTtcbiAgICBjb25zdCBwMSA9IHRoaXMuc3FUb1BpeGVsKHRvU3EpO1xuICAgIGNvbnN0IHgwID0gcDAueCArIGNlbGwgLyAyO1xuICAgIGNvbnN0IHkwID0gcDAueSArIGNlbGwgLyAyO1xuICAgIGNvbnN0IHgxID0gcDEueCArIGNlbGwgLyAyO1xuICAgIGNvbnN0IHkxID0gcDEueSArIGNlbGwgLyAyO1xuXG4gICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHkxIC0geTAsIHgxIC0geDApO1xuICAgIGNvbnN0IGhlYWRMZW4gPSBjZWxsICogMC4zNDtcbiAgICBjb25zdCBzaGFmdEVuZFggPSB4MSAtIE1hdGguY29zKGFuZ2xlKSAqIChoZWFkTGVuICogMC43Mik7XG4gICAgY29uc3Qgc2hhZnRFbmRZID0geTEgLSBNYXRoLnNpbihhbmdsZSkgKiAoaGVhZExlbiAqIDAuNzIpO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvcjtcbiAgICBjdHguZmlsbFN0eWxlID0gY29sb3I7XG4gICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDUsIGNlbGwgKiAwLjE0KTtcbiAgICBjdHgubGluZUNhcCA9ICdyb3VuZCc7XG5cbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh4MCwgeTApO1xuICAgIGN0eC5saW5lVG8oc2hhZnRFbmRYLCBzaGFmdEVuZFkpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHgxLCB5MSk7XG4gICAgY3R4LmxpbmVUbyh4MSAtIGhlYWRMZW4gKiBNYXRoLmNvcyhhbmdsZSAtIE1hdGguUEkgLyA2KSwgeTEgLSBoZWFkTGVuICogTWF0aC5zaW4oYW5nbGUgLSBNYXRoLlBJIC8gNikpO1xuICAgIGN0eC5saW5lVG8oeDEgLSBoZWFkTGVuICogTWF0aC5jb3MoYW5nbGUgKyBNYXRoLlBJIC8gNiksIHkxIC0gaGVhZExlbiAqIE1hdGguc2luKGFuZ2xlICsgTWF0aC5QSSAvIDYpKTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBQdXp6bGVEZWYgfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiAzMCBwcm9ncmVzc2l2ZSB0YWN0aWNhbCBwdXp6bGVzIG9yZGVyZWQgYnkgYXNjZW5kaW5nIHN0YWdlIGRpZmZpY3VsdHkgJiByYXRpbmcgKDgwMCAtPiAyODUwKTpcbiAqIC0gU3RhZ2VzIDFcdTIwMTM0ICAgKFRpZXIgMSBcdTAwQjcgRWFzeSk6ICAgICAgICAxLW1vdmUgY2hlY2ttYXRlc1xuICogLSBTdGFnZXMgNVx1MjAxMzggICAoVGllciAyIFx1MDBCNyBNZWRpdW0pOiAgICAgIFBhdHRlcm4gbWF0ZXMgJiBhYnNvbHV0ZSBwaW5zXG4gKiAtIFN0YWdlcyA5XHUyMDEzMTMgIChUaWVyIDMgXHUwMEI3IEhhcmQpOiAgICAgICAgTXVsdGktbW92ZSBmb3Jrcywgc2tld2VycywgZGlzY292ZXJlZCBhdHRhY2tzICYgcm9sbGVyc1xuICogLSBTdGFnZXMgMTRcdTIwMTMxOCAoVGllciA0IFx1MDBCNyBNYXN0ZXIpOiAgICAgIERlZXAgZGVmbGVjdGlvbnMsIHNhY3JpZmljZXMsIEFuYXN0YXNpYSdzIE1hdGUgJiBNYXRlIGluIDNcbiAqIC0gU3RhZ2VzIDE5XHUyMDEzMzAgKFRpZXIgNSBcdTAwQjcgR3JhbmRtYXN0ZXIpOiBJY29uaWMgZW5kZ2FtZSBzdHVkaWVzICYgbXVsdGktbW92ZSBjb21iaW5hdGlvbnNcbiAqIEV2ZXJ5IHBvc2l0aW9uIGFuZCBVQ0kgbW92ZSBzZXF1ZW5jZSBpcyB2ZXJpZmllZCBhZ2FpbnN0IENoZXNzRW5naW5lLlxuICovXG5leHBvcnQgY29uc3QgUFVaWkxFUzogUHV6emxlRGVmW10gPSBbXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFRJRVIgMTogRUFTWSAoU1RBR0VTIDFcdTIwMTM0KSA9PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6IDEsXG4gICAgdGl0bGU6ICdCYWNrIFJhbmsgU3RyaWtlJyxcbiAgICBjYXRlZ29yeTogJ01hdGUgaW4gMScsXG4gICAgZGlmZmljdWx0eTogMSxcbiAgICByYXRpbmc6IDgwMCxcbiAgICBwb2ludHM6IDUwLFxuICAgIGZlbjogJzZrMS81cHBwLzgvOC84LzgvNVBQUC8zUjJLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2QxZDgnXSxcbiAgICBoaW50VGV4dDogJ1RoZSBCbGFjayBraW5nIGlzIHRyYXBwZWQgYmVoaW5kIGl0cyBvd24gcGF3bnMgb24gdGhlIGJhY2sgcmFuay4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDIsXG4gICAgdGl0bGU6ICdTY2hvbGFyXHUyMDE5cyBGaW5hbGUnLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAxJyxcbiAgICBkaWZmaWN1bHR5OiAxLFxuICAgIHJhdGluZzogODUwLFxuICAgIHBvaW50czogNTUsXG4gICAgZmVuOiAncjFicWtibnIvcHBwcDFwcHAvMm41LzRwMlEvMkIxUDMvOC9QUFBQMVBQUC9STkIxSzFOUiB3IEtRa3EgLSA0IDQnLFxuICAgIHNvbHV0aW9uOiBbJ2g1ZjcnXSxcbiAgICBsYXN0TW92ZTogJ2I4YzYnLFxuICAgIGhpbnRUZXh0OiAnQXR0YWNrIHRoZSB2dWxuZXJhYmxlIGY3IHNxdWFyZSBzdXBwb3J0ZWQgYnkgeW91ciBiaXNob3AuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAzLFxuICAgIHRpdGxlOiAnQmF0dGVyeSBBc3NhdWx0JyxcbiAgICBjYXRlZ29yeTogJ01hdGUgaW4gMScsXG4gICAgZGlmZmljdWx0eTogMSxcbiAgICByYXRpbmc6IDkwMCxcbiAgICBwb2ludHM6IDYwLFxuICAgIGZlbjogJzVyazEvNXBwcC84LzgvM1E0LzJCNS81UFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2Q0ZzcnXSxcbiAgICBoaW50VGV4dDogJ1VubGVhc2ggeW91ciBxdWVlbiBhbmQgYmlzaG9wIGJhdHRlcnkgZGlyZWN0bHkgb24gZzcuJyxcbiAgfSxcbiAge1xuICAgIGlkOiA0LFxuICAgIHRpdGxlOiAnUHJvbW90aW9uIENoZWNrbWF0ZScsXG4gICAgY2F0ZWdvcnk6ICdNYXRlIGluIDEnLFxuICAgIGRpZmZpY3VsdHk6IDEsXG4gICAgcmF0aW5nOiA5NTAsXG4gICAgcG9pbnRzOiA2NSxcbiAgICBmZW46ICc2azEvNFBwcHAvOC84LzgvOC81UFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2U3ZThxJ10sXG4gICAgaGludFRleHQ6ICdQcm9tb3RlIHlvdXIgcGF3biB0byBhIHF1ZWVuIG9uIHRoZSBiYWNrIHJhbmsgZm9yIGluc3RhbnQgY2hlY2ttYXRlLicsXG4gIH0sXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gVElFUiAyOiBNRURJVU0gKFNUQUdFUyA1XHUyMDEzOCkgPT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiA1LFxuICAgIHRpdGxlOiAnQXJhYmlhbiBDb3JuZXInLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAxJyxcbiAgICBkaWZmaWN1bHR5OiAyLFxuICAgIHJhdGluZzogMTA1MCxcbiAgICBwb2ludHM6IDc1LFxuICAgIGZlbjogJzdrLzgvNU4yLzgvOC84L1BQNi82S1IgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydoMWg3J10sXG4gICAgaGludFRleHQ6ICdZb3VyIGtuaWdodCBjb3ZlcnMgZzggYW5kIGRlZmVuZHMgaDcgXHUyMDE0IHN3aW5nIHRoZSByb29rIHVwIScsXG4gIH0sXG4gIHtcbiAgICBpZDogNixcbiAgICB0aXRsZTogJ1Ntb3RoZXJlZCBDcm93bicsXG4gICAgY2F0ZWdvcnk6ICdNYXRlIGluIDEnLFxuICAgIGRpZmZpY3VsdHk6IDIsXG4gICAgcmF0aW5nOiAxMTAwLFxuICAgIHBvaW50czogODAsXG4gICAgZmVuOiAnNnJrLzZwcC83Ti84LzgvOC82UFAvNksxIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnaDZmNyddLFxuICAgIGhpbnRUZXh0OiAnVGhlIEJsYWNrIGtpbmcgaXMgaGVtbWVkIGluIGJ5IGl0cyBvd24gcGllY2VzIFx1MjAxNCBsZWFwIHdpdGggdGhlIGtuaWdodCEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDcsXG4gICAgdGl0bGU6ICdBYnNvbHV0ZSBGaWxlIFBpbicsXG4gICAgY2F0ZWdvcnk6ICdQaW4nLFxuICAgIGRpZmZpY3VsdHk6IDIsXG4gICAgcmF0aW5nOiAxMTgwLFxuICAgIHBvaW50czogODUsXG4gICAgZmVuOiAnNGszLzRxMy84LzgvOC84LzRSMy80SzMgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydlMmU3J10sXG4gICAgaGludFRleHQ6ICdUaGUgQmxhY2sgcXVlZW4gaXMgcGlubmVkIHRvIHRoZSBraW5nIGFsb25nIHRoZSBlLWZpbGUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiA4LFxuICAgIHRpdGxlOiAnRGlhZ29uYWwgUGluIFdpbicsXG4gICAgY2F0ZWdvcnk6ICdQaW4nLFxuICAgIGRpZmZpY3VsdHk6IDIsXG4gICAgcmF0aW5nOiAxMjQwLFxuICAgIHBvaW50czogOTAsXG4gICAgZmVuOiAnNmsxLzVwMi80cTMvOC84LzFCNi81UFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2IzZTYnXSxcbiAgICBoaW50VGV4dDogJ0NhcHR1cmUgdGhlIHBpbm5lZCBxdWVlbiBhbG9uZyB0aGUgYTJcdTIwMTNnOCBkaWFnb25hbC4nLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFRJRVIgMzogSEFSRCAoU1RBR0VTIDlcdTIwMTMxMykgPT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiA5LFxuICAgIHRpdGxlOiAnQmxhY2sgQmFjay1SYW5rIEFtYnVzaCcsXG4gICAgY2F0ZWdvcnk6ICdCYWNrIFJhbmsnLFxuICAgIGRpZmZpY3VsdHk6IDMsXG4gICAgcmF0aW5nOiAxMzIwLFxuICAgIHBvaW50czogMTAwLFxuICAgIGZlbjogJzNyMmsxLzVwcHAvOC84LzgvOC81UFBQLzZLMSBiIC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2Q4ZDEnXSxcbiAgICBoaW50VGV4dDogJ1BsYXlpbmcgYXMgQmxhY2s6IHN0cmlrZSB0aGUgdW5kZWZlbmRlZCBmaXJzdCByYW5rIScsXG4gIH0sXG4gIHtcbiAgICBpZDogMTAsXG4gICAgdGl0bGU6ICdSb3lhbCBLbmlnaHQgRm9yaycsXG4gICAgY2F0ZWdvcnk6ICdGb3JrJyxcbiAgICBkaWZmaWN1bHR5OiAzLFxuICAgIHJhdGluZzogMTM4MCxcbiAgICBwb2ludHM6IDExMCxcbiAgICBmZW46ICc0azFxMS9wcDYvOC84LzROMy84L1BQNi80SzMgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydlNGY2JywgJ2U4ZjcnLCAnZjZnOCddLFxuICAgIGhpbnRUZXh0OiAnTGVhcCB5b3VyIGtuaWdodCB0byBmNiB0byBjaGVjayB0aGUga2luZyBhbmQgYXR0YWNrIHRoZSBxdWVlbiBhdCBvbmNlIScsXG4gIH0sXG4gIHtcbiAgICBpZDogMTEsXG4gICAgdGl0bGU6ICdSb3lhbCBGaWxlIFNrZXdlcicsXG4gICAgY2F0ZWdvcnk6ICdTa2V3ZXInLFxuICAgIGRpZmZpY3VsdHk6IDMsXG4gICAgcmF0aW5nOiAxNDQwLFxuICAgIHBvaW50czogMTE1LFxuICAgIGZlbjogJzRxMy84LzgvNGszLzgvOC81UFBQL1I1SzEgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydhMWUxJywgJ2U1ZjUnLCAnZTFlOCddLFxuICAgIGhpbnRUZXh0OiAnQ2hlY2sgdGhlIEJsYWNrIGtpbmcgYWxvbmcgdGhlIGUtZmlsZSB0byBza2V3ZXIgdGhlIHF1ZWVuIGJlaGluZCBpdC4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDEyLFxuICAgIHRpdGxlOiAnRGlzY292ZXJlZCBSb29rIFN0cmlrZScsXG4gICAgY2F0ZWdvcnk6ICdEaXNjb3ZlcmVkIEF0dGFjaycsXG4gICAgZGlmZmljdWx0eTogMyxcbiAgICByYXRpbmc6IDE1MDAsXG4gICAgcG9pbnRzOiAxMjAsXG4gICAgZmVuOiAnNGsyci81cHBwLzgvNEIzLzgvOC81UFBQLzRSMUsxIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnZTVnNycsICdlOGQ3JywgJ2c3aDgnXSxcbiAgICBoaW50VGV4dDogJ01vdmUgeW91ciBiaXNob3AgdG8gY2FwdHVyZSBnNywgdW52ZWlsaW5nIGEgZGlzY292ZXJlZCBjaGVjayBmcm9tIHlvdXIgcm9vayEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDEzLFxuICAgIHRpdGxlOiAnRG91YmxlIFJvb2sgUm9sbGVyJyxcbiAgICBjYXRlZ29yeTogJ01hdGUgaW4gMicsXG4gICAgZGlmZmljdWx0eTogMyxcbiAgICByYXRpbmc6IDE1NTAsXG4gICAgcG9pbnRzOiAxMjUsXG4gICAgZmVuOiAnN2svOC81SzIvOC84LzgvUjcvMVI2IHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnYjFoMScsICdoOGc4JywgJ2EyYTgnXSxcbiAgICBoaW50VGV4dDogJ0ZvcmNlIHRoZSBraW5nIHRvIGc4IHdpdGggUmgxKywgdGhlbiBkZWxpdmVyIGNoZWNrbWF0ZSBvbiBhOCEnLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFRJRVIgNDogTUFTVEVSIChTVEFHRVMgMTRcdTIwMTMxOCkgPT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAxNCxcbiAgICB0aXRsZTogJ1F1ZWVuIERlZmxlY3Rpb24nLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAyJyxcbiAgICBkaWZmaWN1bHR5OiA0LFxuICAgIHJhdGluZzogMTYyMCxcbiAgICBwb2ludHM6IDE0MCxcbiAgICBmZW46ICcycjNrMS81cHBwLzgvOC84LzgvM1ExUFBQLzNSMksxIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnZDJkOCcsICdjOGQ4JywgJ2QxZDgnXSxcbiAgICBoaW50VGV4dDogJ1NhY3JpZmljZSB5b3VyIHF1ZWVuIG9uIGQ4IHRvIGRlZmxlY3QgdGhlIGRlZmVuZGluZyByb29rIScsXG4gIH0sXG4gIHtcbiAgICBpZDogMTUsXG4gICAgdGl0bGU6ICdCYWNrLVJhbmsgU2FjcmlmaWNlJyxcbiAgICBjYXRlZ29yeTogJ01hdGUgaW4gMicsXG4gICAgZGlmZmljdWx0eTogNCxcbiAgICByYXRpbmc6IDE2ODAsXG4gICAgcG9pbnRzOiAxNTAsXG4gICAgZmVuOiAnMnIzazEvNXBwcC84LzgvOC84LzRSUFBQLzRSMUsxIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnZTJlOCcsICdjOGU4JywgJ2UxZTgnXSxcbiAgICBoaW50VGV4dDogJ0RlZmxlY3QgdGhlIEJsYWNrIHJvb2sgZnJvbSB0aGUgYmFjayByYW5rIHdpdGggYSByb29rIHNhY3JpZmljZSEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDE2LFxuICAgIHRpdGxlOiAnQW5hc3Rhc2lhXHUyMDE5cyBTYWNyaWZpY2UnLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAyJyxcbiAgICBkaWZmaWN1bHR5OiA0LFxuICAgIHJhdGluZzogMTc1MCxcbiAgICBwb2ludHM6IDE2NSxcbiAgICBmZW46ICc1cjFrLzROcHBwLzgvOC84LzNRUjMvNVBQUC82SzEgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydkM2g3JywgJ2g4aDcnLCAnZTNoMyddLFxuICAgIGhpbnRUZXh0OiAnU2FjcmlmaWNlIHlvdXIgcXVlZW4gb24gaDcgdG8gZHJhZyB0aGUga2luZyBpbnRvIGEga25pZ2h0LWFuZC1yb29rIG1hdGluZyBuZXQhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAxNyxcbiAgICB0aXRsZTogJ09wZXJhIEJveCBNYXRlJyxcbiAgICBjYXRlZ29yeTogJ01hdGUgaW4gMicsXG4gICAgZGlmZmljdWx0eTogNCxcbiAgICByYXRpbmc6IDE4MjAsXG4gICAgcG9pbnRzOiAxNzUsXG4gICAgZmVuOiAnNGtiMXIvcDJuMXBwcC80cTMvNHAxQjEvNFAzLzFRNi9QUFAyUFBQLzJLUjQgdyBrIC0gMSAxNicsXG4gICAgc29sdXRpb246IFsnYjNiOCcsICdkN2I4JywgJ2QxZDgnXSxcbiAgICBoaW50VGV4dDogJ1NhY3JpZmljZSB0aGUgcXVlZW4gb24gYjggdG8gY2xlYXIgdGhlIGQtZmlsZSBmb3IgeW91ciByb29rIScsXG4gIH0sXG4gIHtcbiAgICBpZDogMTgsXG4gICAgdGl0bGU6ICdHcmFuZCBCYXR0ZXJ5IEZpbmFsZScsXG4gICAgY2F0ZWdvcnk6ICdNYXRlIGluIDMnLFxuICAgIGRpZmZpY3VsdHk6IDQsXG4gICAgcmF0aW5nOiAxOTAwLFxuICAgIHBvaW50czogMjAwLFxuICAgIGZlbjogJ3ExcjFyMWsxLzVwcHAvOC84LzgvNFEzLzRSUFBQLzRSMUsxIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnZTNlOCcsICdjOGU4JywgJ2UyZTgnLCAnYThlOCcsICdlMWU4J10sXG4gICAgaGludFRleHQ6ICdPdmVybG9hZCB0aGUgYmFjayByYW5rIHdpdGggdHdvIGNvbnNlY3V0aXZlIHNhY3JpZmljZXMgb24gZTghJyxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBUSUVSIDU6IEdSQU5ETUFTVEVSIChTVEFHRVMgMTlcdTIwMTMyNCkgPT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAxOSxcbiAgICB0aXRsZTogJ0x1Y2VuYVx1MjAxOXMgQnJpZGdlJyxcbiAgICBjYXRlZ29yeTogJ0VuZGdhbWUgU3R1ZHknLFxuICAgIGRpZmZpY3VsdHk6IDUsXG4gICAgcmF0aW5nOiAyMDAwLFxuICAgIHBvaW50czogMjIwLFxuICAgIGZlbjogJzgvNFAxazEvM0s0LzgvNVIyLzgvM3I0LzggdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydkNmU1JywgJ2QyZTInLCAnZjRlNCcsICdlMmU0JywgJ2U1ZTQnXSxcbiAgICBoaW50VGV4dDogJ1N0ZXAgeW91ciBraW5nIHRvIGU1IHNvIHlvdXIgcm9vayBjYW4gYnVpbGQgdGhlIHdpbm5pbmcgNHRoLXJhbmsgTHVjZW5hIGJyaWRnZSBvbiBlNCEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDIwLFxuICAgIHRpdGxlOiAnUGhpbGlkb3JcdTIwMTlzIExlZ2FjeScsXG4gICAgY2F0ZWdvcnk6ICdDb21iaW5hdGlvbicsXG4gICAgZGlmZmljdWx0eTogNSxcbiAgICByYXRpbmc6IDIwODAsXG4gICAgcG9pbnRzOiAyMzUsXG4gICAgZmVuOiAnNXIxay82cHAvOC80TjMvOC8xUTYvNVBQUC82SzEgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydlNWY3JywgJ2g4ZzgnLCAnZjdoNicsICdnOGg4JywgJ2IzZzgnLCAnZjhnOCcsICdoNmY3J10sXG4gICAgaGludFRleHQ6ICdVbmxlYXNoIHRoZSBpbW1vcnRhbCA0LW1vdmUgc21vdGhlcmVkIG1hdGU6IE5mNyssIGRvdWJsZSBjaGVjayBOaDYrKywgdGhlbiBzYWNyaWZpY2UgdGhlIHF1ZWVuIG9uIGc4IScsXG4gIH0sXG4gIHtcbiAgICBpZDogMjEsXG4gICAgdGl0bGU6ICdUaHJlZS1QYXduIEJyZWFrdGhyb3VnaCcsXG4gICAgY2F0ZWdvcnk6ICdFbmRnYW1lIFN0dWR5JyxcbiAgICBkaWZmaWN1bHR5OiA1LFxuICAgIHJhdGluZzogMjE2MCxcbiAgICBwb2ludHM6IDI1MCxcbiAgICBmZW46ICc4LzVwcHAvOC81UFBQLzgvOC8xazYvNEszIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnZzVnNicsICdoN2c2JywgJ2Y1ZjYnLCAnZzdmNicsICdoNWg2J10sXG4gICAgaGludFRleHQ6ICdTYWNyaWZpY2UgdGhlIGNlbnRyZSBwYXduIGZpcnN0IChnNiEpLCB0aGVuIGY2ISwgdG8gdW5sZWFzaCBhbiB1bnN0b3BwYWJsZSBwYXNzZWQgcGF3biEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDIyLFxuICAgIHRpdGxlOiAnQW5hc3Rhc2lhXHUyMDE5cyBFeHRlbmRlZCBOZXQnLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAzJyxcbiAgICBkaWZmaWN1bHR5OiA1LFxuICAgIHJhdGluZzogMjI0MCxcbiAgICBwb2ludHM6IDI2NSxcbiAgICBmZW46ICc1cmsxLzROcDFwLzVQMi8zcjQvOC8zUVIzLzRCUFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2QzaDcnLCAnZzhoNycsICdlM2gzJywgJ2Q1aDUnLCAnaDNoNSddLFxuICAgIGhpbnRUZXh0OiAnU2FjcmlmaWNlIHlvdXIgcXVlZW4gb24gaDcgdG8gZHJhZyB0aGUga2luZyBvbnRvIHRoZSBoLWZpbGUsIHRoZW4gY3Jhc2ggdGhyb3VnaCB0aGUgZGVmZW5kaW5nIHJvb2sgd2l0aCB5b3VyIGJpc2hvcFx1MjAxOXMgc3VwcG9ydCEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDIzLFxuICAgIHRpdGxlOiAnVW5kZXJwcm9tb3Rpb24gRm9yaycsXG4gICAgY2F0ZWdvcnk6ICdFbmRnYW1lIFN0dWR5JyxcbiAgICBkaWZmaWN1bHR5OiA1LFxuICAgIHJhdGluZzogMjM0MCxcbiAgICBwb2ludHM6IDI4MCxcbiAgICBmZW46ICc4LzVQMi80azFxMS84LzgvOC81UFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2Y3ZjhuJywgJ2U2ZjUnLCAnZjhnNiddLFxuICAgIGhpbnRUZXh0OiAnUHJvbW90aW5nIHRvIGEgcXVlZW4gYWxsb3dzIFFiMSMhIFVuZGVycHJvbW90ZSB0byBhIGtuaWdodCBvbiBmOCB0byBjaGVjayB0aGUga2luZyBhbmQgZm9yayB0aGUgcXVlZW4hJyxcbiAgfSxcbiAge1xuICAgIGlkOiAyNCxcbiAgICB0aXRsZTogJ0dyYW5kbWFzdGVyIEJhY2stUmFuayBDYXNjYWRlJyxcbiAgICBjYXRlZ29yeTogJ01hdGUgaW4gNCcsXG4gICAgZGlmZmljdWx0eTogNSxcbiAgICByYXRpbmc6IDI0NTAsXG4gICAgcG9pbnRzOiAzMDAsXG4gICAgZmVuOiAnMnIycmsxLzNOMXBwcC84LzgvMkI1LzgvNFFQUFAvNFIxSzEgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydjNGY3JywgJ2Y4ZjcnLCAnZTJlOCcsICdjOGU4JywgJ2UxZTgnLCAnZjdmOCcsICdlOGY4J10sXG4gICAgaGludFRleHQ6ICdCZWdpbiB3aXRoIGEgYmlzaG9wIHNhY3JpZmljZSBvbiBmNyB0byBsdXJlIEJsYWNrXHUyMDE5cyByb29rIGF3YXkgZnJvbSB0aGUgYmFjayByYW5rLCB0aGVuIHN0cmlrZSBvbiBlOCB3aXRoIHlvdXIga25pZ2h0IGd1YXJkaW5nIGY4IScsXG4gIH0sXG4gIHtcbiAgICBpZDogMjUsXG4gICAgdGl0bGU6ICdTYWF2ZWRyYVx1MjAxOXMgVW5kZXJwcm9tb3Rpb24nLFxuICAgIGNhdGVnb3J5OiAnRW5kZ2FtZSBTdHVkeScsXG4gICAgZGlmZmljdWx0eTogNSxcbiAgICByYXRpbmc6IDI1MjAsXG4gICAgcG9pbnRzOiAzMjAsXG4gICAgZmVuOiAnOC8yUDUvOC84LzgvMUsxcjQvOC9rNyB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2IzYzInLCAnZDNkNCcsICdjN2M4cicsICdkNGE0JywgJ2MyYjMnXSxcbiAgICBoaW50VGV4dDogJ0NvYWNoIFF1aWxsIHNheXM6IFN0ZXAgb3V0IG9mIGNoZWNrIHRvIGMyLCB0aGVuIHVuZGVycHJvbW90ZSB0byBhIHJvb2sgb24gYzghIFByb21vdGluZyB0byBhIHF1ZWVuIGFsbG93cyB0aGUgc3RhbGVtYXRlIHRyYXAgUmM0KyEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDI2LFxuICAgIHRpdGxlOiAnRGFtaWFub1x1MjAxOXMgUm9vayBTYWNyaWZpY2UnLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAzJyxcbiAgICBkaWZmaWN1bHR5OiA1LFxuICAgIHJhdGluZzogMjU4MCxcbiAgICBwb2ludHM6IDMzNSxcbiAgICBmZW46ICc0cnJrMS81cDIvNlAxLzgvOC84LzVQUDEvM1EyS1IgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydoMWg4JywgJ2c4aDgnLCAnZDFoNScsICdoOGc4JywgJ2g1aDcnXSxcbiAgICBoaW50VGV4dDogJ0NvYWNoIFF1aWxsIHNheXM6IFNhY3JpZmljZSB5b3VyIHJvb2sgb24gaDggdG8gbHVyZSB0aGUga2luZyBpbnRvIHRoZSBjb3JuZXIsIHRoZW4gc3dpbmcgeW91ciBxdWVlbiB0byBoNSBhbmQgbWF0ZSBvbiBoNyB3aXRoIHlvdXIgZzYgcGF3blx1MjAxOXMgc3VwcG9ydCEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDI3LFxuICAgIHRpdGxlOiAnUlx1MDBFOXRpXHUyMDE5cyBEaWFnb25hbCBDaGFzZScsXG4gICAgY2F0ZWdvcnk6ICdFbmRnYW1lIFN0dWR5JyxcbiAgICBkaWZmaWN1bHR5OiA1LFxuICAgIHJhdGluZzogMjY0MCxcbiAgICBwb2ludHM6IDM1MCxcbiAgICBmZW46ICc3Sy84L2sxUDUvN3AvOC84LzgvOCB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2g4ZzcnLCAnaDVoNCcsICdnN2Y2JywgJ2E2YjYnLCAnZjZlNScsICdiNmM2JywgJ2U1ZjQnXSxcbiAgICBoaW50VGV4dDogJ0NvYWNoIFF1aWxsIHNheXM6IE1hcmNoIHlvdXIga2luZyBkaWFnb25hbGx5IFx1MjAxNCBLZzcsIEtmNiwgS2U1ISBZb3UgdGhyZWF0ZW4gYm90aCB0byBlc2NvcnQgeW91ciBjLXBhd24gYW5kIHRvIGNhdGNoIEJsYWNrXHUyMDE5cyBoLXBhd24gaW4gdGltZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6IDI4LFxuICAgIHRpdGxlOiAnTGFza2VyXHUyMDE5cyBXaW5kbWlsbCcsXG4gICAgY2F0ZWdvcnk6ICdDb21iaW5hdGlvbicsXG4gICAgZGlmZmljdWx0eTogNSxcbiAgICByYXRpbmc6IDI3MDAsXG4gICAgcG9pbnRzOiAzNjUsXG4gICAgZmVuOiAnNW5rMS8xcDNwcDEvcDRCMi82UnEvOC84LzVQUFAvNksxIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnZzVnNycsICdnOGg4JywgJ2c3ZjcnLCAnaDhnOCcsICdmN2c3JywgJ2c4aDgnLCAnZzdnNScsICdoOGg3JywgJ2c1aDUnXSxcbiAgICBoaW50VGV4dDogJ0NvYWNoIFF1aWxsIHNheXM6IFVubGVhc2ggdGhlIFdpbmRtaWxsISBBbHRlcm5hdGUgcm9vayBjaGVja3Mgb24gZzcgd2l0aCBkaXNjb3ZlcmVkIGNoZWNrcyBmcm9tIHlvdXIgZjYgYmlzaG9wIHRvIGhhcnZlc3QgdGhlIHNldmVudGggcmFuayBhbmQgY2FwdHVyZSB0aGUgQmxhY2sgcXVlZW4gb24gaDUhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAyOSxcbiAgICB0aXRsZTogJ0JvZGVuXHUyMDE5cyBDcmlzcy1Dcm9zcyBGaW5hbGUnLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAyJyxcbiAgICBkaWZmaWN1bHR5OiA1LFxuICAgIHJhdGluZzogMjc3MCxcbiAgICBwb2ludHM6IDM4MCxcbiAgICBmZW46ICcya3Izci9wcDFuMXBwcC8ycDUvOC81QjIvMlFCNC9QUFAyUFBQLzJLUjQgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydjM2M2JywgJ2I3YzYnLCAnZDNhNiddLFxuICAgIGhpbnRUZXh0OiAnQ29hY2ggUXVpbGwgc2F5czogU2FjcmlmaWNlIHlvdXIgcXVlZW4gb24gYzYgdG8gcmlwIG9wZW4gdGhlIGE2XHUyMDEzYzggZGlhZ29uYWwgc28geW91ciB0d2luIGJpc2hvcHMgY2FuIGRlbGl2ZXIgQm9kZW5cdTIwMTlzIGNyaXNzLWNyb3NzIGNoZWNrbWF0ZSEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDMwLFxuICAgIHRpdGxlOiAnUm95YWwgU2V2ZW50aC1SYW5rIFNrZXdlcicsXG4gICAgY2F0ZWdvcnk6ICdFbmRnYW1lIFN0dWR5JyxcbiAgICBkaWZmaWN1bHR5OiA1LFxuICAgIHJhdGluZzogMjg1MCxcbiAgICBwb2ludHM6IDQwMCxcbiAgICBmZW46ICc4L1A0azIvOC84LzgvOC81SzIvcjZSIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnaDFoOCcsICdhMWE3JywgJ2g4aDcnLCAnZjdnNicsICdoN2E3J10sXG4gICAgaGludFRleHQ6ICdDb2FjaCBRdWlsbCBzYXlzOiBDbGVhciB0aGUgcHJvbW90aW9uIHNxdWFyZSB3aXRoIFJoOCEgT25jZSBCbGFja1x1MjAxOXMgcm9vayBjYXB0dXJlcyBvbiBhNywgY2hlY2sgYWxvbmcgdGhlIHNldmVudGggcmFuayB3aXRoIFJoNysgdG8gc2tld2VyIGFuZCB3aW4gdGhlIHJvb2suJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgUFVaWkxFUyB9IGZyb20gJy4vcHV6emxlcyc7XG5pbXBvcnQgdHlwZSB7IERhaWx5UmV3YXJkRGVmLCBQdXp6bGVEZWYsIFNhdmVkUHJlZnMgfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiBDdXJhdGVkIGJvbnVzIHRhY3RpY2FsIGNvbWJpbmF0aW9ucyAmIGVuZGdhbWUgc3R1ZGllcyBlbnJpY2hpbmcgdGhlIERhaWx5IFB1enpsZSBwb29sXG4gKiAoY29tYmluZWQgd2l0aCBhbGwgMzAgcHJvZ3Jlc3NpdmUgc3RhZ2UgcHV6emxlcyA9IDM4IGRpc3RpbmN0IGRhaWx5IGNoYWxsZW5nZXMsIGNvcHJpbWUgc3RyaWRlIDE3KS5cbiAqIEV2ZXJ5IEZFTiBhbmQgVUNJIG1vdmUgc2VxdWVuY2UgaXMgdmVyaWZpZWQgYWdhaW5zdCBDaGVzc0VuZ2luZS5cbiAqL1xuZXhwb3J0IGNvbnN0IERBSUxZX0JPTlVTX1BVWlpMRVM6IFB1enpsZURlZltdID0gW1xuICB7XG4gICAgaWQ6IDEwMSxcbiAgICB0aXRsZTogJ0FyYWJpYW4gUm9vayBGaW5hbGUnLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAyJyxcbiAgICBkaWZmaWN1bHR5OiAzLFxuICAgIHJhdGluZzogMTQ2MCxcbiAgICBwb2ludHM6IDEzMCxcbiAgICBmZW46ICc2azEvNXAxcC81TnAxLzgvOC84LzVQUFAvNFIxSzEgdyAtIC0gMCAxJyxcbiAgICBzb2x1dGlvbjogWydlMWU4JywgJ2c4ZzcnLCAnZThnOCddLFxuICAgIGhpbnRUZXh0OiAnQ29hY2ggUXVpbGwgc2F5czogQ2hlY2sgb24gZTggZmlyc3QgdG8gZHJpdmUgdGhlIGtpbmcgdG8gZzcsIHRoZW4gZGVsaXZlciBjaGVja21hdGUgb24gZzggd2l0aCB5b3VyIGtuaWdodCBndWFyZGluZyBmNyBhbmQgaDchJyxcbiAgfSxcbiAge1xuICAgIGlkOiAxMDIsXG4gICAgdGl0bGU6ICdSb3lhbCBRdWVlbiBGb3JrJyxcbiAgICBjYXRlZ29yeTogJ0ZvcmsnLFxuICAgIGRpZmZpY3VsdHk6IDIsXG4gICAgcmF0aW5nOiAxMjIwLFxuICAgIHBvaW50czogOTUsXG4gICAgZmVuOiAncjNrMy9wMXAycHBwLzgvOC8zUTQvOC9QUFAyUFBQLzRLMyB3IHEgLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2Q0ZTQnLCAnZThkNycsICdlNGE4J10sXG4gICAgaGludFRleHQ6ICdDb2FjaCBRdWlsbCBzYXlzOiBTbGlkZSB5b3VyIHF1ZWVuIHRvIGU0IHdpdGggY2hlY2ssIHNpbXVsdGFuZW91c2x5IHRhcmdldGluZyB0aGUgdW5kZWZlbmRlZCByb29rIG9uIGE4IScsXG4gIH0sXG4gIHtcbiAgICBpZDogMTAzLFxuICAgIHRpdGxlOiAnU2V2ZW50aC1SYW5rIFN3YXJtJyxcbiAgICBjYXRlZ29yeTogJ01hdGUgaW4gMScsXG4gICAgZGlmZmljdWx0eTogMixcbiAgICByYXRpbmc6IDExMjAsXG4gICAgcG9pbnRzOiA4NSxcbiAgICBmZW46ICc1azIvUjcvNUsyLzgvOC84LzgvMVI2IHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnYjFiOCddLFxuICAgIGhpbnRUZXh0OiAnQ29hY2ggUXVpbGwgc2F5czogWW91ciByb29rIG9uIGE3IGN1dHMgb2ZmIHRoZSBzZXZlbnRoIHJhbmsgXHUyMDE0IHN3aW5nIHRoZSBiMSByb29rIHN0cmFpZ2h0IHRvIHRoZSBiYWNrIHJhbmshJyxcbiAgfSxcbiAge1xuICAgIGlkOiAxMDQsXG4gICAgdGl0bGU6ICdMb25nLURpYWdvbmFsIFNrZXdlcicsXG4gICAgY2F0ZWdvcnk6ICdTa2V3ZXInLFxuICAgIGRpZmZpY3VsdHk6IDMsXG4gICAgcmF0aW5nOiAxMzkwLFxuICAgIHBvaW50czogMTE1LFxuICAgIGZlbjogJzdyLzgvNWsyLzgvOC9CNy81UFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2EzYjInLCAnZjZmNScsICdiMmg4J10sXG4gICAgaGludFRleHQ6ICdDb2FjaCBRdWlsbCBzYXlzOiBEcm9wIHlvdXIgYmlzaG9wIGJhY2sgdG8gYjIgd2l0aCBjaGVjayB0byBza2V3ZXIgdGhlIEJsYWNrIGtpbmcgYW5kIHRoZSByb29rIG9uIGg4IScsXG4gIH0sXG4gIHtcbiAgICBpZDogMTA1LFxuICAgIHRpdGxlOiAnQmFjay1SYW5rIFJvb2sgT3ZlcmxvYWQnLFxuICAgIGNhdGVnb3J5OiAnTWF0ZSBpbiAyJyxcbiAgICBkaWZmaWN1bHR5OiA0LFxuICAgIHJhdGluZzogMTcyMCxcbiAgICBwb2ludHM6IDE2NSxcbiAgICBmZW46ICcycnIyazEvNXBwcC84LzgvOC8zUTQvNVBQUC8zUjJLMSB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2QzZDgnLCAnYzhkOCcsICdkMWQ4J10sXG4gICAgaGludFRleHQ6ICdDb2FjaCBRdWlsbCBzYXlzOiBTYWNyaWZpY2UgeW91ciBxdWVlbiBvbiBkOCB0byBkZWZsZWN0IHRoZSBkZWZlbmRpbmcgcm9vaywgdGhlbiBmb2xsb3cgdXAgd2l0aCBSeGQ4IyEnLFxuICB9LFxuICB7XG4gICAgaWQ6IDEwNixcbiAgICB0aXRsZTogJ0tuaWdodCAmIFJvb2sgQ29ybmVyIE5ldCcsXG4gICAgY2F0ZWdvcnk6ICdNYXRlIGluIDEnLFxuICAgIGRpZmZpY3VsdHk6IDMsXG4gICAgcmF0aW5nOiAxNDgwLFxuICAgIHBvaW50czogMTM1LFxuICAgIGZlbjogJzdrLzVOcHAvOC84LzgvOC81UFBQLzRSMUsxIHcgLSAtIDAgMScsXG4gICAgc29sdXRpb246IFsnZTFlOCddLFxuICAgIGhpbnRUZXh0OiAnQ29hY2ggUXVpbGwgc2F5czogWW91ciBrbmlnaHQgYWxyZWFkeSBzZWFscyBvZmYgZzggYW5kIGg2IFx1MjAxNCBkZWxpdmVyIGEgY3Jpc3AgYmFjay1yYW5rIGNoZWNrbWF0ZSB3aXRoIFJlOCMhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAxMDcsXG4gICAgdGl0bGU6ICdLaW5nICYgUGF3biBPcHBvc2l0aW9uJyxcbiAgICBjYXRlZ29yeTogJ0VuZGdhbWUgU3R1ZHknLFxuICAgIGRpZmZpY3VsdHk6IDMsXG4gICAgcmF0aW5nOiAxNTgwLFxuICAgIHBvaW50czogMTQ1LFxuICAgIGZlbjogJzRrMy84LzRLMy80UDMvOC84LzgvOCB3IC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2U2ZDYnLCAnZThkOCcsICdlNWU2J10sXG4gICAgaGludFRleHQ6ICdDb2FjaCBRdWlsbCBzYXlzOiBTdGVwIGFzaWRlIHRvIGQ2IHNvIHlvdXIgZS1wYXduIGNhbiBhZHZhbmNlIHRvIGU2IHdpdGggdGVtcG8hJyxcbiAgfSxcbiAge1xuICAgIGlkOiAxMDgsXG4gICAgdGl0bGU6ICdCbGFjayBCYWNrLVJhbmsgRGVmbGVjdGlvbicsXG4gICAgY2F0ZWdvcnk6ICdNYXRlIGluIDInLFxuICAgIGRpZmZpY3VsdHk6IDQsXG4gICAgcmF0aW5nOiAxNzYwLFxuICAgIHBvaW50czogMTcwLFxuICAgIGZlbjogJzZrMS81cHBwLzgvOC84LzRyMy80cVBQUC8zUjJLMSBiIC0gLSAwIDEnLFxuICAgIHNvbHV0aW9uOiBbJ2UyZTEnLCAnZDFlMScsICdlM2UxJ10sXG4gICAgaGludFRleHQ6ICdDb2FjaCBRdWlsbCBzYXlzOiBQbGF5aW5nIGFzIEJsYWNrLCBzYWNyaWZpY2UgeW91ciBxdWVlbiBvbiBlMSB0byBkZWZsZWN0IFdoaXRlXHUyMDE5cyByb29rLCB0aGVuIG1hdGUgd2l0aCBSeGUxIyEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFZFUklGSUVEX0RBSUxZX1BPT0w6IFB1enpsZURlZltdID0gW1xuICAuLi5QVVpaTEVTLFxuICAuLi5EQUlMWV9CT05VU19QVVpaTEVTLFxuXTtcblxuLyoqXG4gKiBTcGVjaWFsIERhaWx5IFN0cmVhayBNaWxlc3RvbmUgUmV3YXJkcyAodW5sb2NrZWQgcGVybWFuZW50bHkgb25jZSByZWFjaGVkKS5cbiAqL1xuZXhwb3J0IGNvbnN0IERBSUxZX1JFV0FSRFM6IERhaWx5UmV3YXJkRGVmW10gPSBbXG4gIHtcbiAgICBkYXlzOiAzLFxuICAgIHRpdGxlOiAnUm95YWwgQW1ldGh5c3QnLFxuICAgIHN1YnRpdGxlOiAnRXhjbHVzaXZlIHZlbHZldC12aW9sZXQgRGFpbHkgQ2hhbGxlbmdlIGJvYXJkIHRoZW1lJyxcbiAgICBraW5kOiAnYm9hcmQnLFxuICAgIHRhcmdldElkOiAncm95YWxfYW1ldGh5c3QnLFxuICAgIGljb246ICdcdUQ4M0RcdURDOEUnLFxuICB9LFxuICB7XG4gICAgZGF5czogNyxcbiAgICB0aXRsZTogJ0dpbGRlZCBNYXJibGUnLFxuICAgIHN1YnRpdGxlOiAnRXhjbHVzaXZlIGFsYWJhc3RlciAmIGJ1cm5pc2hlZCBnb2xkIGJvYXJkIHRoZW1lJyxcbiAgICBraW5kOiAnYm9hcmQnLFxuICAgIHRhcmdldElkOiAnZ2lsZGVkX21hcmJsZScsXG4gICAgaWNvbjogJ1x1RDgzQ1x1REZEQicsXG4gIH0sXG4gIHtcbiAgICBkYXlzOiAxNCxcbiAgICB0aXRsZTogJ1NvbGFyIE1vbmFyY2gnLFxuICAgIHN1YnRpdGxlOiAnRXhjbHVzaXZlIHN1bi1mb3JnZWQgcm95YWwgZmFudGFzeSBwaWVjZSBzZXQnLFxuICAgIGtpbmQ6ICdwaWVjZXNldCcsXG4gICAgdGFyZ2V0SWQ6ICdzb2xzdGljZScsXG4gICAgaWNvbjogJ1x1RDgzRFx1REM1MScsXG4gIH0sXG5dO1xuXG5jb25zdCBNT05USFNfR0IgPSBbJ0phbicsICdGZWInLCAnTWFyJywgJ0FwcicsICdNYXknLCAnSnVuJywgJ0p1bCcsICdBdWcnLCAnU2VwJywgJ09jdCcsICdOb3YnLCAnRGVjJ107XG5cbi8qKlxuICogUmV0dXJucyBsb2NhbCBjYWxlbmRhciBkYXRlIGFzIFlZWVktTU0tREQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRMb2NhbERhdGVLZXkoZGF0ZTogRGF0ZSA9IG5ldyBEYXRlKCkpOiBzdHJpbmcge1xuICBjb25zdCB5ID0gZGF0ZS5nZXRGdWxsWWVhcigpO1xuICBjb25zdCBtID0gU3RyaW5nKGRhdGUuZ2V0TW9udGgoKSArIDEpLnBhZFN0YXJ0KDIsICcwJyk7XG4gIGNvbnN0IGQgPSBTdHJpbmcoZGF0ZS5nZXREYXRlKCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gIHJldHVybiBgJHt5fS0ke219LSR7ZH1gO1xufVxuXG4vKipcbiAqIFBhcnNlcyBZWVlZLU1NLUREIGFuZCByZXR1cm5zIHRoZSBwcmV2aW91cyBjYWxlbmRhciBkYXRlIGtleS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFByZXZpb3VzRGF0ZUtleShkYXRlS2V5OiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCBbeSwgbSwgZF0gPSBkYXRlS2V5LnNwbGl0KCctJykubWFwKChuKSA9PiBwYXJzZUludChuLCAxMCkpO1xuICBjb25zdCBkdCA9IG5ldyBEYXRlKHksIChtIHx8IDEpIC0gMSwgKGQgfHwgMSkgLSAxKTtcbiAgcmV0dXJuIGdldExvY2FsRGF0ZUtleShkdCk7XG59XG5cbi8qKlxuICogRm9ybWF0cyBZWVlZLU1NLUREIGluIFVLIEVuZ2xpc2ggc3R5bGUsIGUuZy4gXCIxNCBEZWMgMjAyNlwiLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0RGlzcGxheURhdGUoZGF0ZUtleTogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgW3ksIG0sIGRdID0gZGF0ZUtleS5zcGxpdCgnLScpLm1hcCgobikgPT4gcGFyc2VJbnQobiwgMTApKTtcbiAgY29uc3QgbW9uID0gTU9OVEhTX0dCWygobSB8fCAxKSAtIDEgKyAxMikgJSAxMl0gPz8gJ0phbic7XG4gIHJldHVybiBgJHtkIHx8IDF9ICR7bW9ufSAke3kgfHwgMjAyNn1gO1xufVxuXG4vKipcbiAqIERldGVybWluaXN0aWNhbGx5IHNlbGVjdHMgYSBmcmVzaCB0YWN0aWNhbCBwdXp6bGUgZm9yIGEgZ2l2ZW4gbG9jYWwgZGF0ZSAoWVlZWS1NTS1ERCkuXG4gKiBVc2VzIGEgY29wcmltZSBzdHJpZGUgKDE3KSBvdmVyIHRoZSAzOC1wdXp6bGUgcG9vbCBzbyBjb25zZWN1dGl2ZSBjYWxlbmRhciBkYXlzXG4gKiBhbHdheXMgZGVsaXZlciBkaXN0aW5jdCB0YWN0aWNhbCB0aGVtZXMgYW5kIGRpZmZpY3VsdGllcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldERhaWx5UHV6emxlKGRhdGVLZXk6IHN0cmluZyk6IFB1enpsZURlZiB7XG4gIGNvbnN0IFt5LCBtLCBkXSA9IGRhdGVLZXkuc3BsaXQoJy0nKS5tYXAoKG4pID0+IHBhcnNlSW50KG4sIDEwKSk7XG4gIGNvbnN0IGRheXNTaW5jZUVwb2NoID0gTWF0aC5mbG9vcihEYXRlLlVUQyh5IHx8IDIwMjYsIChtIHx8IDEpIC0gMSwgZCB8fCAxKSAvIDg2XzQwMF8wMDApO1xuICBjb25zdCBwb29sID0gVkVSSUZJRURfREFJTFlfUE9PTDtcbiAgY29uc3QgbiA9IHBvb2wubGVuZ3RoOyAvLyAzOCAoZ2NkKDE3LCAzOCkgPT09IDEpXG4gIGNvbnN0IGlkeCA9ICgoKGRheXNTaW5jZUVwb2NoICogMTcgKyA5KSAlIG4pICsgbikgJSBuO1xuICByZXR1cm4gcG9vbFtpZHhdO1xufVxuXG4vKipcbiAqIENvbXB1dGVzIGN1cnJlbnQgYWN0aXZlIHN0cmVhaywgYmVzdCBzdHJlYWssIGFuZCB3aGV0aGVyIHRvZGF5J3MgcHV6emxlIGlzIHNvbHZlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVEYWlseVN0cmVhayhcbiAgc29sdmVkRGF0ZXM6IHN0cmluZ1tdLFxuICB0b2RheUtleTogc3RyaW5nLFxuICBzdG9yZWRCZXN0ID0gMFxuKTogeyBjdXJyZW50OiBudW1iZXI7IGJlc3Q6IG51bWJlcjsgc29sdmVkVG9kYXk6IGJvb2xlYW4gfSB7XG4gIGNvbnN0IHZhbGlkU2V0ID0gbmV3IFNldChzb2x2ZWREYXRlcy5maWx0ZXIoKHMpID0+IC9eXFxkezR9LVxcZHsyfS1cXGR7Mn0kLy50ZXN0KHMpKSk7XG4gIGNvbnN0IHNvbHZlZFRvZGF5ID0gdmFsaWRTZXQuaGFzKHRvZGF5S2V5KTtcblxuICAvLyBDdXJyZW50IGFjdGl2ZSBzdHJlYWs6IGNvdW50cyBiYWNrd2FyZHMgZnJvbSB0b2RheSBpZiBzb2x2ZWQgdG9kYXksIGVsc2UgZnJvbSB5ZXN0ZXJkYXlcbiAgbGV0IGN1cnJlbnQgPSAwO1xuICBsZXQgY3Vyc29yID0gc29sdmVkVG9kYXkgPyB0b2RheUtleSA6IGdldFByZXZpb3VzRGF0ZUtleSh0b2RheUtleSk7XG4gIHdoaWxlICh2YWxpZFNldC5oYXMoY3Vyc29yKSkge1xuICAgIGN1cnJlbnQrKztcbiAgICBjdXJzb3IgPSBnZXRQcmV2aW91c0RhdGVLZXkoY3Vyc29yKTtcbiAgfVxuXG4gIC8vIENvbXB1dGUgbG9uZ2VzdCBoaXN0b3JpY2FsIHJ1biBhY3Jvc3Mgc29ydGVkIHVuaXF1ZSBkYXRlc1xuICBjb25zdCBzb3J0ZWQgPSBBcnJheS5mcm9tKHZhbGlkU2V0KS5zb3J0KCk7XG4gIGxldCBtYXhSdW4gPSAwO1xuICBsZXQgcnVuID0gMDtcbiAgbGV0IHByZXY6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBmb3IgKGNvbnN0IGRrIG9mIHNvcnRlZCkge1xuICAgIGlmIChwcmV2ICYmIGdldFByZXZpb3VzRGF0ZUtleShkaykgPT09IHByZXYpIHtcbiAgICAgIHJ1bisrO1xuICAgIH0gZWxzZSB7XG4gICAgICBydW4gPSAxO1xuICAgIH1cbiAgICBpZiAocnVuID4gbWF4UnVuKSBtYXhSdW4gPSBydW47XG4gICAgcHJldiA9IGRrO1xuICB9XG5cbiAgY29uc3QgYmVzdCA9IE1hdGgubWF4KHN0b3JlZEJlc3QsIG1heFJ1biwgY3VycmVudCk7XG4gIHJldHVybiB7IGN1cnJlbnQsIGJlc3QsIHNvbHZlZFRvZGF5IH07XG59XG5cbi8qKlxuICogUmVjb3JkcyB0b2RheSdzIERhaWx5IFB1enpsZSBzb2x2ZSwgdXBkYXRlcyBzdHJlYWsgY291bnRlcnMsIGFuZCByZXR1cm5zIGFueSBuZXdseSB1bmxvY2tlZCByZXdhcmRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVjb3JkRGFpbHlTb2x2ZShcbiAgcHJlZnM6IFNhdmVkUHJlZnMsXG4gIHRvZGF5S2V5OiBzdHJpbmdcbik6IHtcbiAgYWxyZWFkeVNvbHZlZDogYm9vbGVhbjtcbiAgbmV3U3RyZWFrOiBudW1iZXI7XG4gIG5ld0Jlc3Q6IG51bWJlcjtcbiAgbmV3bHlVbmxvY2tlZFJld2FyZHM6IERhaWx5UmV3YXJkRGVmW107XG59IHtcbiAgY29uc3QgYmVmb3JlQmVzdCA9IHByZWZzLmRhaWx5QmVzdFN0cmVhaztcbiAgY29uc3QgYWxyZWFkeVNvbHZlZCA9IHByZWZzLmRhaWx5U29sdmVkRGF0ZXMuaW5jbHVkZXModG9kYXlLZXkpO1xuXG4gIGlmICghYWxyZWFkeVNvbHZlZCkge1xuICAgIHByZWZzLmRhaWx5U29sdmVkRGF0ZXMucHVzaCh0b2RheUtleSk7XG4gICAgcHJlZnMuZGFpbHlTb2x2ZWREYXRlcyA9IEFycmF5LmZyb20obmV3IFNldChwcmVmcy5kYWlseVNvbHZlZERhdGVzKSkuc29ydCgpO1xuICB9XG5cbiAgY29uc3Qgc3RhdHMgPSBjb21wdXRlRGFpbHlTdHJlYWsocHJlZnMuZGFpbHlTb2x2ZWREYXRlcywgdG9kYXlLZXksIGJlZm9yZUJlc3QpO1xuICBwcmVmcy5kYWlseVN0cmVhayA9IHN0YXRzLmN1cnJlbnQ7XG4gIHByZWZzLmRhaWx5QmVzdFN0cmVhayA9IHN0YXRzLmJlc3Q7XG5cbiAgY29uc3QgbmV3bHlVbmxvY2tlZFJld2FyZHM6IERhaWx5UmV3YXJkRGVmW10gPSBbXTtcbiAgZm9yIChjb25zdCByZXdhcmQgb2YgREFJTFlfUkVXQVJEUykge1xuICAgIGlmIChcbiAgICAgIHN0YXRzLmJlc3QgPj0gcmV3YXJkLmRheXMgJiZcbiAgICAgICFwcmVmcy5kYWlseUNsYWltZWRNaWxlc3RvbmVzLmluY2x1ZGVzKHJld2FyZC5kYXlzKVxuICAgICkge1xuICAgICAgcHJlZnMuZGFpbHlDbGFpbWVkTWlsZXN0b25lcy5wdXNoKHJld2FyZC5kYXlzKTtcbiAgICAgIG5ld2x5VW5sb2NrZWRSZXdhcmRzLnB1c2gocmV3YXJkKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGFscmVhZHlTb2x2ZWQsXG4gICAgbmV3U3RyZWFrOiBzdGF0cy5jdXJyZW50LFxuICAgIG5ld0Jlc3Q6IHN0YXRzLmJlc3QsXG4gICAgbmV3bHlVbmxvY2tlZFJld2FyZHMsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0RhaWx5UmV3YXJkVW5sb2NrZWQoXG4gIHJld2FyZDogRGFpbHlSZXdhcmREZWYsXG4gIGRhaWx5QmVzdFN0cmVhazogbnVtYmVyLFxuICBjbGFpbWVkTWlsZXN0b25lczogbnVtYmVyW11cbik6IGJvb2xlYW4ge1xuICByZXR1cm4gZGFpbHlCZXN0U3RyZWFrID49IHJld2FyZC5kYXlzIHx8IGNsYWltZWRNaWxlc3RvbmVzLmluY2x1ZGVzKHJld2FyZC5kYXlzKTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IExlc3NvbkRlZiB9IGZyb20gJy4vdHlwZXMnO1xuXG4vKipcbiAqIDE0IGN1cmF0ZWQgcHJvZ3Jlc3NpdmUgY2hlc3MgbGVzc29ucyBuYXJyYXRlZCBieSBDb2FjaCBRdWlsbCAoYSBmcmllbmRseSBvd2wpLlxuICogT3JkZXJlZCBieSBhc2NlbmRpbmcgc3RhZ2UgZGlmZmljdWx0eSAoVGllciAxIEVhc3kgLT4gVGllciA0IE1hc3RlciksIGN1bG1pbmF0aW5nIGluXG4gKiA0IGRlZGljYXRlZCBBZHZhbmNlZCBUYWN0aWNhbCBsZXNzb25zIGNvdmVyaW5nIEZvcmssIFBpbiwgU2tld2VyLCBhbmQgRGlzY292ZXJlZCBBdHRhY2sgcGF0dGVybnMuXG4gKiBBbGwgY29weSBpcyBpbiBFbmdsaXNoIChVSykgYW5kIGV2ZXJ5IEZFTiAvIFVDSSBzZXF1ZW5jZSBpcyB2ZXJpZmllZCBhZ2FpbnN0IENoZXNzRW5naW5lLlxuICovXG5leHBvcnQgY29uc3QgTEVTU09OUzogTGVzc29uRGVmW10gPSBbXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFRJRVIgMTogRUFTWSAoU1RBR0VTIDFcdTIwMTM0KSA9PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6IDEsXG4gICAgdGl0bGU6ICdQaWVjZSBNb3ZlbWVudCAmIEJhc2ljcycsXG4gICAgY2F0ZWdvcnk6ICdCYXNpY3MnLFxuICAgIGRpZmZpY3VsdHk6IDEsXG4gICAgc3VtbWFyeTogJ01hc3RlciB0aGUgUm9va1x1MjAxOXMgc3RyYWlnaHQgbGluZXMgYW5kIHRoZSBLbmlnaHRcdTIwMTlzIGNsZXZlciBMLXNoYXBlZCBsZWFwLicsXG4gICAgc3RlcHM6IFtcbiAgICAgIHtcbiAgICAgICAgZmVuOiAnNGszLzgvOC8zcDQvOC84LzgvM1IySzEgdyAtIC0gMCAxJyxcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydkMScsICdkNSddLFxuICAgICAgICB2b2ljZUxpbmU6ICdhc3NldHMvYXVkaW8vdm9pY2UvbGVzc29uXzAxX2ludHJvLm1wMycsXG4gICAgICAgIGNvYWNoVGV4dDpcbiAgICAgICAgICAnSG9vLWhvbyEgV2VsY29tZSB0byBDaGVzcyBBY2FkZW15IFx1MjAxNCBJXHUyMDE5bSBDb2FjaCBRdWlsbC4gTGV0XHUyMDE5cyBiZWdpbiB3aXRoIHRoZSBSb29rOiBpdCBnbGlkZXMgYWxvbmcgb3BlbiBmaWxlcyBhbmQgcmFua3MuIENhcHR1cmUgdGhlIHVuZGVmZW5kZWQgQmxhY2sgcGF3biBvbiBkNSEnLFxuICAgICAgICB0aXBUZXh0OiAnU2VsZWN0IHlvdXIgV2hpdGUgUm9vayBvbiBkMSBhbmQgZm9sbG93IHRoZSBoaWdobGlnaHRlZCBzcXVhcmVzIHVwIHRoZSBkLWZpbGUgdG8gZDUuJyxcbiAgICAgICAgYWNjZXB0ZWRNb3ZlczogWydkMWQ1J10sXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnU3BsZW5kaWQhIFlvdXIgUm9vayBzd2VwdCBjbGVhbmx5IHVwIHRoZSBvcGVuIGZpbGUgdG8gY2xhaW0gdGhlIHBhd24uJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnTm90IHF1aXRlIFx1MjAxNCB0YXAgeW91ciBSb29rIG9uIGQxIGFuZCBzbGlkZSBpdCBzdHJhaWdodCB1cCB0byBjYXB0dXJlIG9uIGQ1LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBmZW46ICc0azMvOC84LzgvM2I0LzNQUFAyLzROMy80SzMgdyAtIC0gMCAxJyxcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydlMicsICdkNCddLFxuICAgICAgICBjb2FjaFRleHQ6XG4gICAgICAgICAgJ1VubGlrZSBhbnkgb3RoZXIgcGllY2UsIHRoZSBLbmlnaHQgbGVhcHMgaW4gYW4gTC1zaGFwZSBhbmQgaG9wcyByaWdodCBvdmVyIHBhd25zISBKdW1wIHlvdXIgS25pZ2h0IGZyb20gZTIgdG8gY2FwdHVyZSB0aGUgQmxhY2sgQmlzaG9wIG9uIGQ0LicsXG4gICAgICAgIHRpcFRleHQ6ICdNb3ZlIHR3byBzcXVhcmVzIHVwIGFuZCBvbmUgc3F1YXJlIGxlZnQgXHUyMDE0IGZyb20gZTIgc3RyYWlnaHQgb250byBkNC4nLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2UyZDQnXSxcbiAgICAgICAgc3VjY2Vzc1RleHQ6ICdCcmlsbGlhbnQgbGVhcCEgS25pZ2h0cyB0aHJpdmUgd2hlbiB0aGUgYm9hcmQgaXMgY3Jvd2RlZCB3aXRoIHBhd25zLicsXG4gICAgICAgIHdyb25nVGV4dDogJ0hhdmUgYW5vdGhlciBnbyEgU2VsZWN0IHlvdXIgS25pZ2h0IG9uIGUyIGFuZCBsZWFwIG92ZXIgeW91ciBwYXducyBvbnRvIGQ0LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMixcbiAgICB0aXRsZTogJ0NvbnRyb2xsaW5nIHRoZSBDZW50cmUnLFxuICAgIGNhdGVnb3J5OiAnT3BlbmluZycsXG4gICAgZGlmZmljdWx0eTogMSxcbiAgICBzdW1tYXJ5OiAnQ2xhaW0gdGhlIGZvdXIgY2VudHJhbCBzcXVhcmVzIGVhcmx5IGFuZCBkZXZlbG9wIHlvdXIgcGllY2VzIHJhcGlkbHkuJyxcbiAgICBzdGVwczogW1xuICAgICAge1xuICAgICAgICBmZW46ICdybmJxa2Juci9wcHBwcHBwcC84LzgvOC84L1BQUFBQUFBQL1JOQlFLQk5SIHcgS1FrcSAtIDAgMScsXG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnZDQnLCAnZDUnLCAnZTQnLCAnZTUnXSxcbiAgICAgICAgdm9pY2VMaW5lOiAnYXNzZXRzL2F1ZGlvL3ZvaWNlL2xlc3Nvbl8wMl9jZW50cmUubXAzJyxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdUaGUgZm91ciBjZW50cmFsIHNxdWFyZXMgXHUyMDE0IGQ0LCBkNSwgZTQsIGFuZCBlNSBcdTIwMTQgYXJlIHRoZSBoZWFydCBvZiB0aGUgY2hlc3Nib2FyZC4gUHVzaCBhIGNlbnRyYWwgcGF3biB0d28gc3F1YXJlcyAoZTQgb3IgZDQpIHRvIHN0YWtlIHlvdXIgY2xhaW0gYW5kIGZyZWUgeW91ciBCaXNob3AhJyxcbiAgICAgICAgdGlwVGV4dDogJ0FkdmFuY2UgZWl0aGVyIHlvdXIgZS1wYXduIHRvIGU0IG9yIHlvdXIgZC1wYXduIHRvIGQ0LicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTJlNCcsICdkMmQ0J10sXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnVGV4dGJvb2sgb3BlbmluZyEgQ29udHJvbGxpbmcgdGhlIGNlbnRyZSBnaXZlcyB5b3VyIHBpZWNlcyBtYXhpbXVtIHJlYWNoLicsXG4gICAgICAgIHdyb25nVGV4dDogJ0FpbSBmb3IgdGhlIGhpZ2hsaWdodGVkIGNlbnRyZSBcdTIwMTQgcHVzaCB5b3VyIHBhd24gZnJvbSBlMiB0byBlNCAob3IgZDIgdG8gZDQpLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBmZW46ICdybmJxa2Juci9wcHBwMXBwcC84LzRwMy80UDMvOC9QUFBQMVBQUC9STkJRS0JOUiB3IEtRa3EgLSAwIDInLFxuICAgICAgICBsYXN0TW92ZTogJ2U3ZTUnLFxuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2YzJywgJ2U1J10sXG4gICAgICAgIGNvYWNoVGV4dDpcbiAgICAgICAgICAnQmxhY2sgYW5zd2VyZWQgd2l0aCBlNS4gTm93IHByYWN0aXNlIHJhcGlkIGRldmVsb3BtZW50OiBicmluZyB5b3VyIEtpbmdzaWRlIEtuaWdodCBvdXQgdG8gZjMgc28gaXQgY29udHJvbHMgdGhlIGNlbnRyZSBhbmQgYXR0YWNrcyBCbGFja1x1MjAxOXMgcGF3biBvbiBlNSEnLFxuICAgICAgICB0aXBUZXh0OiAnTW92ZSB5b3VyIEtuaWdodCBmcm9tIGcxIHRvIGl0cyBpZGVhbCBkZXZlbG9waW5nIHNxdWFyZSBvbiBmMy4nLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2cxZjMnXSxcbiAgICAgICAgc3VjY2Vzc1RleHQ6ICdTcG90IG9uISBEZXZlbG9waW5nIHdpdGggYSB0aHJlYXQga2VlcHMgdGhlIGluaXRpYXRpdmUgaW4geW91ciBoYW5kcy4nLFxuICAgICAgICB3cm9uZ1RleHQ6ICdMb29rIGF0IHlvdXIgS2luZ3NpZGUgS25pZ2h0IG9uIGcxIFx1MjAxNCBicmluZyBpdCB0byBmMyB0byBhdHRhY2sgdGhlIGU1IHBhd24uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAzLFxuICAgIHRpdGxlOiAnS2luZyBTYWZldHkgJiBDYXN0bGluZycsXG4gICAgY2F0ZWdvcnk6ICdPcGVuaW5nJyxcbiAgICBkaWZmaWN1bHR5OiAxLFxuICAgIHN1bW1hcnk6ICdUdWNrIHlvdXIgS2luZyBpbnRvIGEgc2FmZSBzaGVsdGVyIHdoaWxzdCBhY3RpdmF0aW5nIHlvdXIgUm9vay4nLFxuICAgIHN0ZXBzOiBbXG4gICAgICB7XG4gICAgICAgIGZlbjogJ3IxYnFrMnIvcHBwcDFwcHAvMm4ybjIvMmIxcDMvMkIxUDMvNU4yL1BQUFAxUFBQL1JOQlFLMlIgdyBLUWtxIC0gNCA0JyxcbiAgICAgICAgbGFzdE1vdmU6ICdmOGM1JyxcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydlMScsICdnMScsICdoMSddLFxuICAgICAgICB2b2ljZUxpbmU6ICdhc3NldHMvYXVkaW8vdm9pY2UvbGVzc29uXzAzX2Nhc3RsZS5tcDMnLFxuICAgICAgICBjb2FjaFRleHQ6XG4gICAgICAgICAgJ1dpdGggeW91ciBLbmlnaHQgYW5kIEJpc2hvcCBkZXZlbG9wZWQsIHRoZSBwYXRoIGJldHdlZW4gS2luZyBhbmQgUm9vayBpcyBjbGVhciEgQ2FzdGxlIGtpbmdzaWRlIGJ5IG1vdmluZyB5b3VyIEtpbmcgdHdvIHNxdWFyZXMgdG8gZzEgXHUyMDE0IHlvdXIgUm9vayB3aWxsIGF1dG9tYXRpY2FsbHkgbGVhcCBvdmVyLicsXG4gICAgICAgIHRpcFRleHQ6ICdTZWxlY3QgeW91ciBXaGl0ZSBLaW5nIG9uIGUxIGFuZCBtb3ZlIGl0IHR3byBzcXVhcmVzIHJpZ2h0IHRvIGcxLicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTFnMSddLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ1N1cGVyYiEgQ2FzdGxpbmcgcHJvdGVjdHMgeW91ciBLaW5nIGJlaGluZCBwYXducyBhbmQgYnJpbmdzIHlvdXIgUm9vayBpbnRvIHBsYXkuJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnU2VsZWN0IHlvdXIgS2luZyBvbiBlMSBhbmQgdGFwIHRoZSBoaWdobGlnaHRlZCBnMSBzcXVhcmUgdG8gY2FzdGxlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogNCxcbiAgICB0aXRsZTogJ0VuIFBhc3NhbnQgQ2FwdHVyZScsXG4gICAgY2F0ZWdvcnk6ICdCYXNpY3MnLFxuICAgIGRpZmZpY3VsdHk6IDEsXG4gICAgc3VtbWFyeTogJ1VzZSB0aGUgc3BlY2lhbCBcdTIwMUNpbiBwYXNzaW5nXHUyMDFEIHBhd24gY2FwdHVyZSB3aGVuIGEgcml2YWwgcGF3biBsZWFwcyBwYXN0IHlvdXJzLicsXG4gICAgc3RlcHM6IFtcbiAgICAgIHtcbiAgICAgICAgZmVuOiAnNGszLzgvOC8zcFAzLzgvOC84LzRLMyB3IC0gZDYgMCAxJyxcbiAgICAgICAgbGFzdE1vdmU6ICdkN2Q1JyxcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydlNScsICdkNiddLFxuICAgICAgICB2b2ljZUxpbmU6ICdhc3NldHMvYXVkaW8vdm9pY2UvbGVzc29uXzA0X2VucGFzc2FudC5tcDMnLFxuICAgICAgICBjb2FjaFRleHQ6XG4gICAgICAgICAgJ0JsYWNrIGp1c3QgZGFzaGVkIHR3byBzcXVhcmVzIGZyb20gZDcgdG8gZDUsIHRyeWluZyB0byBzbGlwIHBhc3QgeW91ciBlNSBwYXduISBPbiB0aGUgdmVyeSBuZXh0IHR1cm4sIHlvdSBtYXkgY2FwdHVyZSBcdTIwMUNlbiBwYXNzYW50XHUyMDFEIGJ5IG1vdmluZyBkaWFnb25hbGx5IHRvIGQ2IFx1MjAxNCByZW1vdmluZyB0aGUgZDUgcGF3biBhcyB5b3UgcGFzcy4nLFxuICAgICAgICB0aXBUZXh0OiAnU2VsZWN0IHlvdXIgV2hpdGUgcGF3biBvbiBlNSBhbmQgbW92ZSBpdCBkaWFnb25hbGx5IG9udG8gdGhlIGhpZ2hsaWdodGVkIGQ2IHNxdWFyZS4nLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2U1ZDYnXSxcbiAgICAgICAgc3VjY2Vzc1RleHQ6ICdIb28taG9vISBZb3VcdTIwMTl2ZSBtYXN0ZXJlZCBlbiBwYXNzYW50IFx1MjAxNCBhIHJhcmUgYW5kIGNsZXZlciBydWxlIHRvIGtlZXAgdXAgeW91ciBzbGVldmUhJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnU2VsZWN0IHlvdXIgcGF3biBvbiBlNSBhbmQgdGFwIHRoZSBkaWFnb25hbCBjYXB0dXJlIHNxdWFyZSBvbiBkNi4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFRJRVIgMjogTUVESVVNIChTVEFHRVMgNVx1MjAxMzkpID09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpZDogNSxcbiAgICB0aXRsZTogJ1Bhd24gUHJvbW90aW9uJyxcbiAgICBjYXRlZ29yeTogJ0VuZGdhbWUnLFxuICAgIGRpZmZpY3VsdHk6IDIsXG4gICAgc3VtbWFyeTogJ01hcmNoIGEgcGFzc2VkIHBhd24gdG8gdGhlIGZpbmFsIHJhbmsgdG8gY3Jvd24gYSBicmFuZC1uZXcgUXVlZW4uJyxcbiAgICBzdGVwczogW1xuICAgICAge1xuICAgICAgICBmZW46ICc2azEvNFBwcHAvOC84LzgvOC81UFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2U3JywgJ2U4J10sXG4gICAgICAgIHZvaWNlTGluZTogJ2Fzc2V0cy9hdWRpby92b2ljZS9sZXNzb25fMDVfcHJvbW90aW9uLm1wMycsXG4gICAgICAgIGNvYWNoVGV4dDpcbiAgICAgICAgICAnV2hlbiBhIHBhd24gcmVhY2hlcyB0aGUgZmFyIGVkZ2Ugb2YgdGhlIGJvYXJkLCBpdCBwcm9tb3RlcyBpbnRvIGEgc3Ryb25nZXIgcGllY2UhIFB1c2ggeW91ciBwYXduIGZyb20gZTcgdG8gZTggYW5kIGNob29zZSBhIFF1ZWVuIChvciBSb29rKSBmb3IgaW1tZWRpYXRlIGNoZWNrbWF0ZS4nLFxuICAgICAgICB0aXBUZXh0OiAnQWR2YW5jZSB5b3VyIHBhd24gb24gZTcgdG8gZTgsIHRoZW4gcGljayB0aGUgUXVlZW4gaW4gdGhlIHByb21vdGlvbiBtZW51LicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTdlOHEnLCAnZTdlOHInXSxcbiAgICAgICAgc3VjY2Vzc1RleHQ6ICdIdXp6YWghIEEgaHVtYmxlIHBhd24ganVzdCBjcm93bmVkIGl0c2VsZiBhbmQgd29uIHRoZSBnYW1lLicsXG4gICAgICAgIHdyb25nVGV4dDogJ1B1c2ggeW91ciBwYXduIGZyb20gZTcgdG8gZTggYW5kIHByb21vdGUgaXQgdG8gYSBRdWVlbiBvciBSb29rLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogNixcbiAgICB0aXRsZTogJ1RoZSBLbmlnaHQgRm9yaycsXG4gICAgY2F0ZWdvcnk6ICdUYWN0aWNzJyxcbiAgICBkaWZmaWN1bHR5OiAyLFxuICAgIHN1bW1hcnk6ICdBdHRhY2sgdHdvIHZhbHVhYmxlIGVuZW15IHBpZWNlcyBhdCBvbmNlIHdpdGggYSBzaW5nbGUgS25pZ2h0IGxlYXAuJyxcbiAgICBzdGVwczogW1xuICAgICAge1xuICAgICAgICBmZW46ICc0azFxMS9wcDYvOC84LzROMy84L1BQNi80SzMgdyAtIC0gMCAxJyxcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydmNicsICdlOCcsICdnOCddLFxuICAgICAgICB2b2ljZUxpbmU6ICdhc3NldHMvYXVkaW8vdm9pY2UvbGVzc29uXzA2X2ZvcmsubXAzJyxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdBIGZvcmsgYXR0YWNrcyB0d28gdGFyZ2V0cyBhdCB0aGUgc2FtZSB0aW1lIHNvIHlvdXIgb3Bwb25lbnQgY2Fubm90IHNhdmUgYm90aCEgTGVhcCB5b3VyIEtuaWdodCB0byBmNiB0byBjaGVjayB0aGUgQmxhY2sgS2luZyBhbmQgYXR0YWNrIHRoZSBRdWVlbiBzaW11bHRhbmVvdXNseS4nLFxuICAgICAgICB0aXBUZXh0OiAnTW92ZSB5b3VyIEtuaWdodCBmcm9tIGU0IHRvIGY2IFx1MjAxNCBhIGNsYXNzaWMgcm95YWwgZm9yayEnLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2U0ZjYnXSxcbiAgICAgICAgb3Bwb25lbnRSZXBseTogJ2U4ZjcnLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ01hZ25pZmljZW50IGZvcmshIEJsYWNrXHUyMDE5cyBLaW5nIGhhZCB0byBmbGVlLCBsZWF2aW5nIHRoZSBRdWVlbiBkZWZlbmNlbGVzcy4nLFxuICAgICAgICB3cm9uZ1RleHQ6ICdGaW5kIHRoZSBzcXVhcmUgd2hlcmUgeW91ciBLbmlnaHQgYXR0YWNrcyBib3RoIGU4IGFuZCBnOCBhdCBvbmNlIFx1MjAxNCB0cnkgZjYhJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnZzgnXSxcbiAgICAgICAgY29hY2hUZXh0OiAnVGhlIEJsYWNrIEtpbmcgc3RlcHBlZCBhc2lkZSB0byBmNy4gTm93IGZpbmlzaCB0aGUgdGFjdGljIGFuZCBjYXB0dXJlIHRoZSBRdWVlbiEnLFxuICAgICAgICB0aXBUZXh0OiAnQ2FwdHVyZSB0aGUgQmxhY2sgUXVlZW4gb24gZzggd2l0aCB5b3VyIEtuaWdodCBvbiBmNi4nLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2Y2ZzgnXSxcbiAgICAgICAgc3VjY2Vzc1RleHQ6ICdXZWxsIGRvbmUhIFRoYXQgaXMgdGhlIGRldmFzdGF0aW5nIHBvd2VyIG9mIGEgS25pZ2h0IGZvcmsuJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnRG9uXHUyMDE5dCBsZXQgdGhlIFF1ZWVuIGVzY2FwZSBcdTIwMTQgY2FwdHVyZSBoZXIgb24gZzggd2l0aCB5b3VyIEtuaWdodCEnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6IDcsXG4gICAgdGl0bGU6ICdUaGUgQWJzb2x1dGUgUGluJyxcbiAgICBjYXRlZ29yeTogJ1RhY3RpY3MnLFxuICAgIGRpZmZpY3VsdHk6IDIsXG4gICAgc3VtbWFyeTogJ0ltbW9iaWxpc2UgYW4gZW5lbXkgcGllY2UgYnkgcGlubmluZyBpdCBhZ2FpbnN0IHRoZSBLaW5nIGJlaGluZCBpdC4nLFxuICAgIHN0ZXBzOiBbXG4gICAgICB7XG4gICAgICAgIGZlbjogJzRrMy8zcTFwcHAvOC84L1AxQjUvOC81UFBQLzZLMSB3IC0gLSAwIDEnLFxuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2I1JywgJ2Q3JywgJ2U4J10sXG4gICAgICAgIHZvaWNlTGluZTogJ2Fzc2V0cy9hdWRpby92b2ljZS9sZXNzb25fMDdfcGluLm1wMycsXG4gICAgICAgIGNvYWNoVGV4dDpcbiAgICAgICAgICAnV2hlbiBhIHBpZWNlIHNoaWVsZHMgaXRzIG93biBLaW5nLCBpdCBpcyBpbiBhbiBhYnNvbHV0ZSBwaW4gYW5kIGNhbm5vdCBsZWdhbGx5IG1vdmUgb2ZmIHRoZSBsaW5lLiBTbGlkZSB5b3VyIEJpc2hvcCB0byBiNSAocHJvdGVjdGVkIGJ5IHlvdXIgYTQgcGF3bikgdG8gcGluIEJsYWNrXHUyMDE5cyBRdWVlbiEnLFxuICAgICAgICB0aXBUZXh0OiAnTW92ZSB5b3VyIEJpc2hvcCBmcm9tIGM0IHRvIGI1IGFsb25nIHRoZSBkaWFnb25hbCBwb2ludGluZyBhdCBkNyBhbmQgZTguJyxcbiAgICAgICAgYWNjZXB0ZWRNb3ZlczogWydjNGI1J10sXG4gICAgICAgIG9wcG9uZW50UmVwbHk6ICdkN2I1JyxcbiAgICAgICAgc3VjY2Vzc1RleHQ6ICdDbGV2ZXJseSBzcG90dGVkISBCbGFja1x1MjAxOXMgUXVlZW4gY291bGQgbm90IGZsZWUgYW5kIGhhZCB0byB0YWtlIHlvdXIgQmlzaG9wLicsXG4gICAgICAgIHdyb25nVGV4dDogJ1BpbiB0aGUgUXVlZW4gb24gZDcgYWdhaW5zdCB0aGUgS2luZyBvbiBlOCBieSBzbGlkaW5nIHlvdXIgQmlzaG9wIHRvIGI1LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2I1J10sXG4gICAgICAgIGNvYWNoVGV4dDogJ0JlY2F1c2UgeW91ciBhNCBwYXduIGJhY2tlZCB1cCB0aGUgQmlzaG9wLCB5b3UgY2FuIG5vdyByZWNhcHR1cmUgdGhlIEJsYWNrIFF1ZWVuIScsXG4gICAgICAgIHRpcFRleHQ6ICdDYXB0dXJlIG9uIGI1IHdpdGggeW91ciBwYXduIGZyb20gYTQuJyxcbiAgICAgICAgYWNjZXB0ZWRNb3ZlczogWydhNGI1J10sXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnQ2FwaXRhbCBwbGF5ISBZb3UgdHJhZGVkIGEgQmlzaG9wIGZvciBhIFF1ZWVuIHRoYW5rcyB0byB0aGUgYWJzb2x1dGUgcGluLicsXG4gICAgICAgIHdyb25nVGV4dDogJ1JlY2FwdHVyZSB0aGUgUXVlZW4gb24gYjUgdXNpbmcgeW91ciBwYXduIG9uIGE0LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogOCxcbiAgICB0aXRsZTogJ1RoZSBSb3lhbCBTa2V3ZXInLFxuICAgIGNhdGVnb3J5OiAnVGFjdGljcycsXG4gICAgZGlmZmljdWx0eTogMixcbiAgICBzdW1tYXJ5OiAnRm9yY2UgYSBoaWdoLXZhbHVlIHBpZWNlIHRvIHN0ZXAgYXNpZGUgYW5kIHdpbiB0aGUgcGllY2UgbHVya2luZyBiZWhpbmQgaXQuJyxcbiAgICBzdGVwczogW1xuICAgICAge1xuICAgICAgICBmZW46ICc0cjMvOC84LzRrMy84LzgvOC9SNUsxIHcgLSAtIDAgMScsXG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnZTEnLCAnZTUnLCAnZTgnXSxcbiAgICAgICAgdm9pY2VMaW5lOiAnYXNzZXRzL2F1ZGlvL3ZvaWNlL2xlc3Nvbl8wOF9za2V3ZXIubXAzJyxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdBIHNrZXdlciBpcyB0aGUgcmV2ZXJzZSBvZiBhIHBpbjogYXR0YWNrIHRoZSBtb3JlIHZhbHVhYmxlIHBpZWNlIGluIGZyb250IHNvIGl0IG11c3QgbW92ZSBvdXQgb2YgdGhlIHdheSEgU3dpbmcgeW91ciBSb29rIHRvIGUxIHRvIGNoZWNrIHRoZSBLaW5nIGFuZCBza2V3ZXIgdGhlIFJvb2sgYmVoaW5kIGl0LicsXG4gICAgICAgIHRpcFRleHQ6ICdNb3ZlIHlvdXIgUm9vayBmcm9tIGExIHRvIGUxIHRvIGRlbGl2ZXIgY2hlY2sgYWxvbmcgdGhlIGUtZmlsZS4nLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2ExZTEnXSxcbiAgICAgICAgb3Bwb25lbnRSZXBseTogJ2U1ZjUnLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ1NoYXJwIGV5ZSEgVGhlIEJsYWNrIEtpbmcgd2FzIGZvcmNlZCBvZmYgdGhlIGUtZmlsZSwgZXhwb3NpbmcgdGhlIFJvb2suJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnU2xpZGUgeW91ciBSb29rIGZyb20gYTEgdG8gZTEgdG8gbGluZSB1cCB0aGUgS2luZyBhbmQgUm9vayBvbiB0aGUgZS1maWxlLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2U4J10sXG4gICAgICAgIGNvYWNoVGV4dDogJ1RoZSBLaW5nIHN0ZXBwZWQgYXNpZGUgdG8gZjUuIE5vdyBzd2VlcCB1cCB0aGUgZS1maWxlIGFuZCBjbGFpbSB0aGUgQmxhY2sgUm9vayEnLFxuICAgICAgICB0aXBUZXh0OiAnQ2FwdHVyZSB0aGUgdW5kZWZlbmRlZCBSb29rIG9uIGU4IHdpdGggeW91ciBSb29rIG9uIGUxLicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTFlOCddLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ01hcnZlbGxvdXMhIFNrZXdlcnMgYXJlIGVzcGVjaWFsbHkgZGVhZGx5IGluIFJvb2sgYW5kIEJpc2hvcCBlbmRnYW1lcy4nLFxuICAgICAgICB3cm9uZ1RleHQ6ICdDbGFpbSB5b3VyIHByaXplIFx1MjAxNCBzbGlkZSB5b3VyIFJvb2sgc3RyYWlnaHQgdXAgdG8gY2FwdHVyZSBvbiBlOCEnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6IDksXG4gICAgdGl0bGU6ICdEaXNjb3ZlcmVkIEF0dGFjaycsXG4gICAgY2F0ZWdvcnk6ICdUYWN0aWNzJyxcbiAgICBkaWZmaWN1bHR5OiAyLFxuICAgIHN1bW1hcnk6ICdNb3ZlIG9uZSBwaWVjZSBvdXQgb2YgdGhlIHdheSB0byB1bmxlYXNoIGEgaGlkZGVuIHRocmVhdCBmcm9tIGJlaGluZC4nLFxuICAgIHN0ZXBzOiBbXG4gICAgICB7XG4gICAgICAgIGZlbjogJzRrMnIvNXBwcC84LzRCMy84LzgvNVBQUC80UjFLMSB3IC0gLSAwIDEnLFxuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2UxJywgJ2U1JywgJ2c3JywgJ2g4J10sXG4gICAgICAgIHZvaWNlTGluZTogJ2Fzc2V0cy9hdWRpby92b2ljZS9sZXNzb25fMDlfZGlzY292ZXJlZC5tcDMnLFxuICAgICAgICBjb2FjaFRleHQ6XG4gICAgICAgICAgJ1lvdXIgUm9vayBvbiBlMSBpcyBwZWVyaW5nIHJpZ2h0IHRocm91Z2ggeW91ciBCaXNob3AgYXQgdGhlIEJsYWNrIEtpbmchIENhcHR1cmUgdGhlIGc3IHBhd24gd2l0aCB5b3VyIEJpc2hvcCBcdTIwMTQgdGhpcyB1bmxlYXNoZXMgYSBkaXNjb3ZlcmVkIGNoZWNrIGZyb20geW91ciBSb29rIHdoaWxzdCBhdHRhY2tpbmcgQmxhY2tcdTIwMTlzIFJvb2sgb24gaDghJyxcbiAgICAgICAgdGlwVGV4dDogJ01vdmUgeW91ciBCaXNob3AgZnJvbSBlNSB0byBjYXB0dXJlIG9uIGc3LicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTVnNyddLFxuICAgICAgICBvcHBvbmVudFJlcGx5OiAnZThkNycsXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnRGF6emxpbmchIEJsYWNrIGhhZCB0byByZXNjdWUgdGhlIEtpbmcgZnJvbSBjaGVjaywgbGVhdmluZyB0aGUgaDggUm9vayBzdHJhbmRlZC4nLFxuICAgICAgICB3cm9uZ1RleHQ6ICdDYXB0dXJlIHRoZSBwYXduIG9uIGc3IHdpdGggeW91ciBCaXNob3Agb24gZTUgdG8gcmV2ZWFsIGNoZWNrIGZyb20geW91ciBSb29rLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2g4J10sXG4gICAgICAgIGNvYWNoVGV4dDogJ05vdyBzbmFwIHVwIHRoZSB0cmFwcGVkIEJsYWNrIFJvb2sgaW4gdGhlIGNvcm5lciEnLFxuICAgICAgICB0aXBUZXh0OiAnQ2FwdHVyZSB0aGUgUm9vayBvbiBoOCB3aXRoIHlvdXIgQmlzaG9wIG9uIGc3LicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZzdoOCddLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ0ZpcnN0LXJhdGUgdGFjdGljcyEgQWx3YXlzIHdhdGNoIGZvciBoaWRkZW4gYmF0dGVyaWVzIGFsb25nIGZpbGVzIGFuZCBkaWFnb25hbHMuJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnRmluaXNoIHRoZSBjb21iaW5hdGlvbiBieSBjYXB0dXJpbmcgdGhlIFJvb2sgb24gaDggd2l0aCB5b3VyIEJpc2hvcC4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFRJRVIgMzogSEFSRCAoU1RBR0VTIDEwXHUyMDEzMTIpID09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpZDogMTAsXG4gICAgdGl0bGU6ICdCYWNrLVJhbmsgQ2hlY2ttYXRlJyxcbiAgICBjYXRlZ29yeTogJ0NoZWNrbWF0ZScsXG4gICAgZGlmZmljdWx0eTogMyxcbiAgICBzdW1tYXJ5OiAnUHVuaXNoIGEgS2luZyB0cmFwcGVkIGJlaGluZCBpdHMgb3duIHdhbGwgb2YgY2FzdGxlZCBwYXducy4nLFxuICAgIHN0ZXBzOiBbXG4gICAgICB7XG4gICAgICAgIGZlbjogJzZrMS81cHBwLzgvOC84LzgvNVBQUC8zUjJLMSB3IC0gLSAwIDEnLFxuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2Q4JywgJ2Y3JywgJ2c3JywgJ2g3J10sXG4gICAgICAgIHZvaWNlTGluZTogJ2Fzc2V0cy9hdWRpby92b2ljZS9sZXNzb25fMTBfYmFja3JhbmsubXAzJyxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdCbGFja1x1MjAxOXMgb3duIHBhd25zIG9uIGY3LCBnNywgYW5kIGg3IGFjdCBsaWtlIHByaXNvbiBiYXJzISBTZW5kIHlvdXIgUm9vayB0byB0aGUgOHRoIHJhbmsgb24gZDggdG8gZGVsaXZlciBhbiBpbnN0YW50IGJhY2stcmFuayBjaGVja21hdGUuJyxcbiAgICAgICAgdGlwVGV4dDogJ1NsaWRlIHlvdXIgUm9vayBmcm9tIGQxIGFsbCB0aGUgd2F5IHVwIHRvIGQ4LicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZDFkOCddLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ0NoZWNrbWF0ZSEgQWx3YXlzIHJlbWVtYmVyIHRvIG1ha2UgYSB0aW55IGVzY2FwZSBzcXVhcmUgKFx1MjAxQ2x1ZnRcdTIwMUQpIGZvciB5b3VyIG93biBLaW5nLicsXG4gICAgICAgIHdyb25nVGV4dDogJ1N0cmlrZSB0aGUgdW5kZWZlbmRlZCA4dGggcmFuayBieSBtb3ZpbmcgeW91ciBSb29rIGZyb20gZDEgdG8gZDguJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGZlbjogJzJyM2sxLzVwcHAvOC84LzgvOC8zUTFQUFAvM1IySzEgdyAtIC0gMCAxJyxcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydkOCcsICdjOCddLFxuICAgICAgICBjb2FjaFRleHQ6XG4gICAgICAgICAgJ1RoaXMgdGltZSBhIEJsYWNrIFJvb2sgZ3VhcmRzIGQ4LCBidXQgeW91ciBRdWVlbiBhbmQgUm9vayBmb3JtIGEgYmF0dGVyeSEgU2FjcmlmaWNlIHlvdXIgUXVlZW4gb24gZDggdG8gZGVmbGVjdCB0aGUgZGVmZW5kZXIgYXdheSBmcm9tIHRoZSBiYWNrIHJhbmsuJyxcbiAgICAgICAgdGlwVGV4dDogJ01vdmUgeW91ciBRdWVlbiBmcm9tIGQyIHRvIGQ4IHdpdGggY2hlY2shJyxcbiAgICAgICAgYWNjZXB0ZWRNb3ZlczogWydkMmQ4J10sXG4gICAgICAgIG9wcG9uZW50UmVwbHk6ICdjOGQ4JyxcbiAgICAgICAgc3VjY2Vzc1RleHQ6ICdGZWFybGVzcyBzYWNyaWZpY2UhIE5vdyBCbGFja1x1MjAxOXMgUm9vayBoYXMgYmVlbiBsdXJlZCBvZmYgZ3VhcmQuJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnTGVhZCB3aXRoIHlvdXIgUXVlZW4gXHUyMDE0IHBsYXkgUWQ4KyB0byBmb3JjZSBCbGFja1x1MjAxOXMgUm9vayB0byByZWNhcHR1cmUuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnZDgnXSxcbiAgICAgICAgY29hY2hUZXh0OiAnTm93IGJyaW5nIHlvdXIgUm9vayB1cCB0byBkOCB0byBzZWFsIHRoZSBiYWNrLXJhbmsgY2hlY2ttYXRlIScsXG4gICAgICAgIHRpcFRleHQ6ICdDYXB0dXJlIG9uIGQ4IHdpdGggeW91ciBSb29rIGZyb20gZDEuJyxcbiAgICAgICAgYWNjZXB0ZWRNb3ZlczogWydkMWQ4J10sXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnQnJhdm8hIEEgdGV4dGJvb2sgZGVmbGVjdGlvbiBzYWNyaWZpY2UgaW50byBiYWNrLXJhbmsgY2hlY2ttYXRlLicsXG4gICAgICAgIHdyb25nVGV4dDogJ1JlY2FwdHVyZSBvbiBkOCB3aXRoIHlvdXIgUm9vayBvbiBkMSBmb3IgY2hlY2ttYXRlIScsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMTEsXG4gICAgdGl0bGU6ICdBZHZhbmNlZCBGb3JrOiBEZWNveSAmIFN0cmlrZScsXG4gICAgY2F0ZWdvcnk6ICdBZHZhbmNlZCBUYWN0aWNzJyxcbiAgICBkaWZmaWN1bHR5OiAzLFxuICAgIHN1bW1hcnk6ICdMdXJlIHRoZSBlbmVteSBLaW5nIG9udG8gYSBmb3JrYWJsZSBzcXVhcmUgYmVmb3JlIHNwcmluZ2luZyBhIHJveWFsIEtuaWdodCBmb3JrLicsXG4gICAgc3RlcHM6IFtcbiAgICAgIHtcbiAgICAgICAgZmVuOiAnM3JrMy9wM3BwcHAvN3EvNE4zLzgvOC9QNFBQUC8zUjJLMSB3IC0gLSAwIDEnLFxuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2QxJywgJ2Q4JywgJ2U4J10sXG4gICAgICAgIHZvaWNlTGluZTogJ2Fzc2V0cy9hdWRpby92b2ljZS9sZXNzb25fMTFfYWR2X2ZvcmsubXAzJyxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdXZWxjb21lIHRvIEFkdmFuY2VkIFRhY3RpY3MhIE9mdGVuIGEgZm9yayBpc25cdTIwMTl0IHJlYWR5IHlldCBcdTIwMTQgeW91IG11c3QgY3JlYXRlIGl0LiBUcmFkZSBSb29rcyBvbiBkOCB0byBmb3JjZSB0aGUgQmxhY2sgS2luZyBvbnRvIGQ4LCByaWdodCBpbnRvIHlvdXIgS25pZ2h0XHUyMDE5cyBmb3JrIHJhbmdlIScsXG4gICAgICAgIHRpcFRleHQ6ICdDYXB0dXJlIHRoZSBCbGFjayBSb29rIG9uIGQ4IHdpdGggeW91ciBSb29rIGZyb20gZDEgXHUyMDE0IEJsYWNrXHUyMDE5cyBLaW5nIGhhcyBubyBvdGhlciBsZWdhbCByZXBseSEnLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2QxZDgnXSxcbiAgICAgICAgb3Bwb25lbnRSZXBseTogJ2U4ZDgnLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ01hc3RlcmZ1bCBkZWNveSEgTm90aWNlIGhvdyB5b3VyIEtuaWdodCBvbiBlNSBjb3ZlcmVkIGQ3LCBmb3JjaW5nIHRoZSBLaW5nIG9udG8gZDguJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnU3RhcnQgYnkgY2FwdHVyaW5nIHRoZSBSb29rIG9uIGQ4IHdpdGggeW91ciBSb29rIG9uIGQxIHRvIGx1cmUgdGhlIEtpbmcgZm9yd2FyZC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydmNycsICdkOCcsICdoNiddLFxuICAgICAgICBjb2FjaFRleHQ6XG4gICAgICAgICAgJ05vdyB0aGUgQmxhY2sgS2luZyBvbiBkOCBhbmQgUXVlZW4gb24gaDYgbGllIGluIEtuaWdodC1mb3JrIGdlb21ldHJ5ISBMZWFwIG9udG8gZjcgdG8gY2hlY2sgdGhlIEtpbmcgYW5kIGZvcmsgdGhlIFF1ZWVuIScsXG4gICAgICAgIHRpcFRleHQ6ICdDYXB0dXJlIHRoZSBmNyBwYXduIHdpdGggeW91ciBLbmlnaHQgZnJvbSBlNSAoTnhmNyspLicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTVmNyddLFxuICAgICAgICBvcHBvbmVudFJlcGx5OiAnZDhlOCcsXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnSG9vLWhvbyEgQSB0ZXh0Ym9vayBkZWNveS1pbnRvLXJveWFsLWZvcmsgY29tYmluYXRpb24hJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnSnVtcCB5b3VyIEtuaWdodCBmcm9tIGU1IG9udG8gZjcgdG8gZm9yayBib3RoIHRoZSBLaW5nIG9uIGQ4IGFuZCB0aGUgUXVlZW4gb24gaDYuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnaDYnXSxcbiAgICAgICAgY29hY2hUZXh0OiAnQmxhY2tcdTIwMTlzIEtpbmcgcmV0cmVhdGVkIHRvIGU4LiBTd2VlcCBpbiBhbmQgY2xhaW0gdGhlIFF1ZWVuIG9uIGg2IScsXG4gICAgICAgIHRpcFRleHQ6ICdDYXB0dXJlIHRoZSBCbGFjayBRdWVlbiBvbiBoNiB3aXRoIHlvdXIgS25pZ2h0IG9uIGY3LicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZjdoNiddLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ091dHN0YW5kaW5nISBDb21iaW5pbmcgYSBkZWNveSB3aXRoIGEgZm9yayBpcyBhIGhhbGxtYXJrIG9mIHN0cm9uZyBjbHViIHBsYXllcnMuJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnRmluaXNoIHRoZSBjb21iaW5hdGlvbiBieSBjYXB0dXJpbmcgdGhlIFF1ZWVuIG9uIGg2IHdpdGggeW91ciBLbmlnaHQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAxMixcbiAgICB0aXRsZTogJ0FkdmFuY2VkIFBpbjogUGlsZSBVcCAmIFdpbicsXG4gICAgY2F0ZWdvcnk6ICdBZHZhbmNlZCBUYWN0aWNzJyxcbiAgICBkaWZmaWN1bHR5OiAzLFxuICAgIHN1bW1hcnk6ICdJbW1vYmlsaXNlIGEgZGVmZW5kZXIgd2l0aCBhIHBpbiwgdGhlbiBhZGQgYSBzZWNvbmQgYXR0YWNrZXIgdG8gd2luIG1hdGVyaWFsLicsXG4gICAgc3RlcHM6IFtcbiAgICAgIHtcbiAgICAgICAgZmVuOiAnNmsxLzVuMXAvNnAxLzgvOC84LzRCUFBQL1I1SzEgdyAtIC0gMCAxJyxcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydjNCcsICdmNycsICdnOCddLFxuICAgICAgICB2b2ljZUxpbmU6ICdhc3NldHMvYXVkaW8vdm9pY2UvbGVzc29uXzEyX2Fkdl9waW4ubXAzJyxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdBIGdvbGRlbiB0YWN0aWNhbCBydWxlOiBwdXQgcHJlc3N1cmUgb24gYSBwaW5uZWQgcGllY2UhIEZpcnN0LCBzbGlkZSB5b3VyIEJpc2hvcCB0byBjNCB0byBwaW4gQmxhY2tcdTIwMTlzIEtuaWdodCBvbiBmNyBkaXJlY3RseSB0byB0aGUgS2luZyBvbiBnOC4nLFxuICAgICAgICB0aXBUZXh0OiAnTW92ZSB5b3VyIEJpc2hvcCBmcm9tIGUyIHRvIGM0IGFsb25nIHRoZSBhMlx1MjAxM2c4IGRpYWdvbmFsLicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTJjNCddLFxuICAgICAgICBvcHBvbmVudFJlcGx5OiAnaDdoNScsXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnU3BvdCBvbiEgQmxhY2tcdTIwMTlzIEtuaWdodCBvbiBmNyBpcyBub3cgY29tcGxldGVseSBmcm96ZW4gaW4gcGxhY2UuJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnUGluIHRoZSBLbmlnaHQgb24gZjcgYWdhaW5zdCB0aGUgS2luZyBvbiBnOCBieSBzbGlkaW5nIHlvdXIgQmlzaG9wIHRvIGM0LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2E3JywgJ2Y3J10sXG4gICAgICAgIGNvYWNoVGV4dDpcbiAgICAgICAgICAnQmxhY2tcdTIwMTlzIEtpbmcgZGVmZW5kcyBmNyBvbmNlLCBzbyB0YWtpbmcgaW1tZWRpYXRlbHkgb25seSB0cmFkZXMgcGllY2VzLiBJbnN0ZWFkLCBwaWxlIHVwIGEgc2Vjb25kIGF0dGFja2VyISBTd2luZyB5b3VyIFJvb2sgdG8gYTcgdG8gYXR0YWNrIHRoZSBwaW5uZWQgS25pZ2h0IGFsb25nIHRoZSA3dGggcmFuay4nLFxuICAgICAgICB0aXBUZXh0OiAnTW92ZSB5b3VyIFJvb2sgZnJvbSBhMSB0byBhNyBcdTIwMTQgbm93IGJvdGggeW91ciBCaXNob3AgYW5kIFJvb2sgdGFyZ2V0IGY3IScsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnYTFhNyddLFxuICAgICAgICBvcHBvbmVudFJlcGx5OiAnaDVoNCcsXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnQnJpbGxpYW50ISBXaXRoIHR3byBhdHRhY2tlcnMgYWdhaW5zdCBvbmUgZGVmZW5kZXIsIHRoZSBwaW5uZWQgS25pZ2h0IGNhbm5vdCBiZSBzYXZlZC4nLFxuICAgICAgICB3cm9uZ1RleHQ6ICdBZGQgYSBzZWNvbmQgYXR0YWNrZXIgdG8gZjcgYnkgbGlmdGluZyB5b3VyIFJvb2sgZnJvbSBhMSB0byBhNy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaGlnaGxpZ2h0U3F1YXJlczogWydmNyddLFxuICAgICAgICBjb2FjaFRleHQ6ICdCbGFjayBoYXMgbm8gZGVmZW5jZSBsZWZ0LiBDYXB0dXJlIHRoZSBwaW5uZWQgS25pZ2h0IG9uIGY3IHRvIHdpbiBhIGNsZWFuIHBpZWNlIScsXG4gICAgICAgIHRpcFRleHQ6ICdDYXB0dXJlIG9uIGY3IHdpdGggeW91ciBCaXNob3AgZnJvbSBjNCAob3IgeW91ciBSb29rIGZyb20gYTcpLicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnYzRmNycsICdhN2Y3J10sXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnU3VwZXJiIHRlY2huaXF1ZSEgTmV2ZXIgcnVzaCB0byBjYXNoIGluIGEgcGluIHdoZW4geW91IGNhbiBwaWxlIHVwIG1vcmUgYXR0YWNrZXJzLicsXG4gICAgICAgIHdyb25nVGV4dDogJ0NhcHR1cmUgdGhlIHBpbm5lZCBLbmlnaHQgb24gZjcgd2l0aCB5b3VyIEJpc2hvcCBvbiBjNCBvciBSb29rIG9uIGE3LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gVElFUiA0OiBNQVNURVIgKFNUQUdFUyAxM1x1MjAxMzE0KSA9PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6IDEzLFxuICAgIHRpdGxlOiAnQWR2YW5jZWQgU2tld2VyOiBDcm9zcy1Cb2FyZCBUcmFwJyxcbiAgICBjYXRlZ29yeTogJ0FkdmFuY2VkIFRhY3RpY3MnLFxuICAgIGRpZmZpY3VsdHk6IDQsXG4gICAgc3VtbWFyeTogJ0RyaXZlIHRoZSBlbmVteSBLaW5nIG9udG8gYSBsb25nIGRpYWdvbmFsIHRvIHNrZXdlciB0aGUgUXVlZW4gYWNyb3NzIHRoZSBib2FyZC4nLFxuICAgIHN0ZXBzOiBbXG4gICAgICB7XG4gICAgICAgIGZlbjogJ3E3LzgvOC80azMvOC82UDEvNEJQMVAvNksxIHcgLSAtIDAgMScsXG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnZjQnLCAnZTUnLCAnZDUnXSxcbiAgICAgICAgdm9pY2VMaW5lOiAnYXNzZXRzL2F1ZGlvL3ZvaWNlL2xlc3Nvbl8xM19hZHZfc2tld2VyLm1wMycsXG4gICAgICAgIGNvYWNoVGV4dDpcbiAgICAgICAgICAnTWFzdGVyLWxldmVsIHNrZXdlcnMgb2Z0ZW4gcmVxdWlyZSBhIGZvcmNpbmcgbW92ZSBmaXJzdCEgUHVzaCB5b3VyIGYyIHBhd24gdG8gZjQrIChiYWNrZWQgYnkgeW91ciBnMyBwYXduKSB0byBudWRnZSBCbGFja1x1MjAxOXMgS2luZyBvbnRvIHRoZSBsb25nIGE4XHUyMDEzaDEgZGlhZ29uYWwuJyxcbiAgICAgICAgdGlwVGV4dDogJ0FkdmFuY2UgeW91ciBwYXduIGZyb20gZjIgdG8gZjQgdG8gZGVsaXZlciBjaGVjay4nLFxuICAgICAgICBhY2NlcHRlZE1vdmVzOiBbJ2YyZjQnXSxcbiAgICAgICAgb3Bwb25lbnRSZXBseTogJ2U1ZDUnLFxuICAgICAgICBzdWNjZXNzVGV4dDogJ0NyYWZ0eSBjaGVjayEgQmxhY2tcdTIwMTlzIEtpbmcgc3RlcHBlZCBvbnRvIGQ1IFx1MjAxNCBzdHJhaWdodCBpbiBsaW5lIHdpdGggdGhlIFF1ZWVuIG9uIGE4IScsXG4gICAgICAgIHdyb25nVGV4dDogJ0RlbGl2ZXIgY2hlY2sgd2l0aCB5b3VyIGYtcGF3biBieSBwdXNoaW5nIGl0IGZyb20gZjIgdG8gZjQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnZjMnLCAnZDUnLCAnYTgnXSxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdMb29rIGF0IHRoZSBsb25nIGRhcmstc3F1YXJlZCBkaWFnb25hbCBmcm9tIGYzIHRocm91Z2ggZDUgdG8gYTghIFNsaWRlIHlvdXIgQmlzaG9wIHRvIGYzKyB0byBza2V3ZXIgQmxhY2tcdTIwMTlzIEtpbmcgYW5kIFF1ZWVuIGFjcm9zcyB0aGUgZW50aXJlIGNoZXNzYm9hcmQhJyxcbiAgICAgICAgdGlwVGV4dDogJ01vdmUgeW91ciBCaXNob3AgZnJvbSBlMiB0byBmMyB3aXRoIGNoZWNrLicsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTJmMyddLFxuICAgICAgICBvcHBvbmVudFJlcGx5OiAnZDVjNCcsXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnSG9vLWhvbyEgV2hhdCBhbiBhc3RvbmlzaGluZyBjcm9zcy1ib2FyZCByb3lhbCBza2V3ZXIhJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnTGluZSB1cCB5b3VyIEJpc2hvcCBvbiB0aGUgYThcdTIwMTNoMSBkaWFnb25hbCBieSBwbGF5aW5nIEJmMysuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGhpZ2hsaWdodFNxdWFyZXM6IFsnYTgnXSxcbiAgICAgICAgY29hY2hUZXh0OiAnVGhlIEtpbmcgaGFkIHRvIHN0ZXAgYXdheS4gR2xpZGUgYWxsIHRoZSB3YXkgdG8gYTggYW5kIGNhcHR1cmUgQmxhY2tcdTIwMTlzIFF1ZWVuIScsXG4gICAgICAgIHRpcFRleHQ6ICdDYXB0dXJlIHRoZSBRdWVlbiBvbiBhOCB3aXRoIHlvdXIgQmlzaG9wIGZyb20gZjMuJyxcbiAgICAgICAgYWNjZXB0ZWRNb3ZlczogWydmM2E4J10sXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnTWFnbmlmaWNlbnQhIExvbmctcmFuZ2UgQmlzaG9wcyBjYW4gdHVybiB0aGUgd2hvbGUgYm9hcmQgaW50byBhIHRhY3RpY2FsIHRyYXAuJyxcbiAgICAgICAgd3JvbmdUZXh0OiAnU3dlZXAgdXAgdGhlIGRpYWdvbmFsIGZyb20gZjMgdG8gY2FwdHVyZSB0aGUgUXVlZW4gb24gYTghJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAxNCxcbiAgICB0aXRsZTogJ0FkdmFuY2VkIERpc2NvdmVyZWQgQXR0YWNrOiBEb3VibGUgQ2hlY2snLFxuICAgIGNhdGVnb3J5OiAnQWR2YW5jZWQgVGFjdGljcycsXG4gICAgZGlmZmljdWx0eTogNCxcbiAgICBzdW1tYXJ5OiAnVW5sZWFzaCBhbiB1bnN0b3BwYWJsZSBkb3VibGUgY2hlY2sgd2hlcmUgYm90aCBwaWVjZXMgc3RyaWtlIHRoZSBLaW5nIGF0IG9uY2UuJyxcbiAgICBzdGVwczogW1xuICAgICAge1xuICAgICAgICBmZW46ICc0azMvM3AxcHBwL3EzTjMvOC84LzgvNVBQUC80UjFLMSB3IC0gLSAwIDEnLFxuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2U2JywgJ2M3JywgJ2UxJywgJ2U4J10sXG4gICAgICAgIHZvaWNlTGluZTogJ2Fzc2V0cy9hdWRpby92b2ljZS9sZXNzb25fMTRfZG91YmxlY2hlY2subXAzJyxcbiAgICAgICAgY29hY2hUZXh0OlxuICAgICAgICAgICdUaGUgZGVhZGxpZXN0IGZvcm0gb2YgZGlzY292ZXJlZCBhdHRhY2sgaXMgYSBEb3VibGUgQ2hlY2sgXHUyMDE0IHdoZW4gYm90aCB0aGUgbW92aW5nIHBpZWNlIGFuZCB0aGUgaGlkZGVuIHBpZWNlIGNoZWNrIHRoZSBLaW5nIGF0IG9uY2UhIExlYXAgeW91ciBLbmlnaHQgdG8gYzcgdG8gdW5sZWFzaCBhIGRldmFzdGF0aW5nIGRvdWJsZSBjaGVjayEnLFxuICAgICAgICB0aXBUZXh0OiAnTW92ZSB5b3VyIEtuaWdodCBmcm9tIGU2IHRvIGM3IFx1MjAxNCBjaGVja2luZyB0aGUgS2luZyB3aXRoIGJvdGggS25pZ2h0IGFuZCBSb29rIScsXG4gICAgICAgIGFjY2VwdGVkTW92ZXM6IFsnZTZjNyddLFxuICAgICAgICBvcHBvbmVudFJlcGx5OiAnZThmOCcsXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnRWxlY3RyaWZ5aW5nISBJbiBhIGRvdWJsZSBjaGVjaywgQmxhY2sgY2Fubm90IGNhcHR1cmUgb3IgYmxvY2sgXHUyMDE0IHRoZSBLaW5nIG11c3QgZmxlZSB0byBmOCEnLFxuICAgICAgICB3cm9uZ1RleHQ6ICdMZWFwIHlvdXIgS25pZ2h0IGZyb20gZTYgdG8gYzcgdG8gZGVsaXZlciBhIGRvdWJsZSBjaGVjayBhbG9uZ3NpZGUgeW91ciBSb29rIG9uIGUxLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBoaWdobGlnaHRTcXVhcmVzOiBbJ2U4JywgJ2M3J10sXG4gICAgICAgIGNvYWNoVGV4dDpcbiAgICAgICAgICAnQmVjYXVzZSB5b3VyIEtuaWdodCBvbiBjNyBhbHNvIGd1YXJkcyBlOCwgdGhlIGJhY2sgcmFuayBpcyBjb21wbGV0ZWx5IHlvdXJzISBTZW5kIHlvdXIgUm9vayB0byBlOCBmb3IgYW4gdW5mb3JnZXR0YWJsZSBjaGVja21hdGUhJyxcbiAgICAgICAgdGlwVGV4dDogJ1NsaWRlIHlvdXIgUm9vayBmcm9tIGUxIHN0cmFpZ2h0IHVwIHRvIGU4IGZvciBjaGVja21hdGUuJyxcbiAgICAgICAgYWNjZXB0ZWRNb3ZlczogWydlMWU4J10sXG4gICAgICAgIHN1Y2Nlc3NUZXh0OiAnSG9vLWhvbyEgQ2hlY2ttYXRlISBZb3UgaGF2ZSBjb25xdWVyZWQgZXZlcnkgdGFjdGljYWwgcGF0dGVybiBpbiBDb2FjaCBRdWlsbFx1MjAxOXMgQWNhZGVteSEnLFxuICAgICAgICB3cm9uZ1RleHQ6ICdTZWFsIHRoZSBjaGVja21hdGUgYnkgc2xpZGluZyB5b3VyIFJvb2sgZnJvbSBlMSBhbGwgdGhlIHdheSB0byBlOCEnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgdHlwZSB7IENvbG9yLCBQaWVjZVNldElkLCBQaWVjZVR5cGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBQaWVjZVNldE1ldGEge1xuICBpZDogUGllY2VTZXRJZDtcbiAgbmFtZTogc3RyaW5nO1xuICB0YWdsaW5lOiBzdHJpbmc7XG4gIHVubG9ja1B1enpsZXM6IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIERhaWx5IFN0cmVhayBtaWxlc3RvbmUgcmVxdWlyZWQgaW5zdGVhZCBvZiBwdXp6bGUgY291bnQgKi9cbiAgdW5sb2NrRGFpbHlTdHJlYWs/OiBudW1iZXI7XG4gIGFjY2VudDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgUElFQ0VfU0VUUzogUGllY2VTZXRNZXRhW10gPSBbXG4gIHtcbiAgICBpZDogJ2NsYXNzaWMnLFxuICAgIG5hbWU6ICdDbGFzc2ljIFN0YXVudG9uJyxcbiAgICB0YWdsaW5lOiAnQmFsYW5jZWQgaXZvcnkgJiBjaGFyY29hbCB0b3VybmFtZW50IHNldCcsXG4gICAgdW5sb2NrUHV6emxlczogMCxcbiAgICBhY2NlbnQ6ICcjZjVjNDUxJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXJjYW5lJyxcbiAgICBuYW1lOiAnQXJjYW5lIENyeXN0YWwnLFxuICAgIHRhZ2xpbmU6ICdGcm9zdC1zYXBwaGlyZSBzaGFyZHMgJiBhbWV0aHlzdCBydW5lLXN0b25lJyxcbiAgICB1bmxvY2tQdXp6bGVzOiAzLFxuICAgIGFjY2VudDogJyMzOGJkZjgnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvYnNpZGlhbicsXG4gICAgbmFtZTogJ09ic2lkaWFuIERyYWdvbicsXG4gICAgdGFnbGluZTogJ0dpbGRlZCBkcmFnb25ib25lICYgbW9sdGVuIHZvbGNhbmljIG9ic2lkaWFuJyxcbiAgICB1bmxvY2tQdXp6bGVzOiA2LFxuICAgIGFjY2VudDogJyNmOTczMTYnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzeWx2YW4nLFxuICAgIG5hbWU6ICdTeWx2YW4gRWx2ZW4nLFxuICAgIHRhZ2xpbmU6ICdNb29ubGl0IHNpbHZlci1iaXJjaCAmIGFuY2llbnQgZW1lcmFsZCBncm92ZScsXG4gICAgdW5sb2NrUHV6emxlczogMTAsXG4gICAgYWNjZW50OiAnIzM0ZDM5OScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NlbGVzdGlhbCcsXG4gICAgbmFtZTogJ0NlbGVzdGlhbCBHb2xkJyxcbiAgICB0YWdsaW5lOiAnUmFkaWFudCBzb2xhciBnb2xkICYgYXN0cmFsIG1pZG5pZ2h0IHNhcHBoaXJlJyxcbiAgICB1bmxvY2tQdXp6bGVzOiAxNSxcbiAgICBhY2NlbnQ6ICcjZmRlMDQ3JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY3JpbXNvbicsXG4gICAgbmFtZTogJ0NyaW1zb24gUGhvZW5peCcsXG4gICAgdGFnbGluZTogJ1Jvc2UtaXZvcnkgbWFyYmxlICYgZ2lsZGVkIHBob2VuaXgtZW1iZXInLFxuICAgIHVubG9ja1B1enpsZXM6IDIwLFxuICAgIGFjY2VudDogJyNmYjcxODUnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdldGhlcmVhbCcsXG4gICAgbmFtZTogJ0FzdHJhbCBTb3ZlcmVpZ24nLFxuICAgIHRhZ2xpbmU6ICdJcmlkZXNjZW50IHN0YXJsaWdodCBvcGFsICYgcm95YWwgdm9pZC1hbWV0aHlzdCcsXG4gICAgdW5sb2NrUHV6emxlczogMjUsXG4gICAgYWNjZW50OiAnI2E3OGJmYScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NvbHN0aWNlJyxcbiAgICBuYW1lOiAnU29sYXIgTW9uYXJjaCcsXG4gICAgdGFnbGluZTogJ0RhaWx5IFN0cmVhayBFeGNsdXNpdmUgXHUwMEI3IFN1bi1mb3JnZWQgZ29sZCAmIG1pZG5pZ2h0IGNyaW1zb24nLFxuICAgIHVubG9ja1B1enpsZXM6IDAsXG4gICAgdW5sb2NrRGFpbHlTdHJlYWs6IDE0LFxuICAgIGFjY2VudDogJyNmYmJmMjQnLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGlzUGllY2VTZXRVbmxvY2tlZChcbiAgaWQ6IFBpZWNlU2V0SWQsXG4gIHNvbHZlZFB1enpsZUNvdW50OiBudW1iZXIsXG4gIGRhaWx5QmVzdFN0cmVhayA9IDAsXG4gIGNsYWltZWRNaWxlc3RvbmVzOiBudW1iZXJbXSA9IFtdXG4pOiBib29sZWFuIHtcbiAgY29uc3QgbWV0YSA9IFBJRUNFX1NFVFMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpO1xuICBpZiAoIW1ldGEpIHJldHVybiB0cnVlO1xuICBpZiAobWV0YS51bmxvY2tEYWlseVN0cmVhaykge1xuICAgIHJldHVybiBkYWlseUJlc3RTdHJlYWsgPj0gbWV0YS51bmxvY2tEYWlseVN0cmVhayB8fCBjbGFpbWVkTWlsZXN0b25lcy5pbmNsdWRlcyhtZXRhLnVubG9ja0RhaWx5U3RyZWFrKTtcbiAgfVxuICByZXR1cm4gc29sdmVkUHV6emxlQ291bnQgPj0gbWV0YS51bmxvY2tQdXp6bGVzO1xufVxuXG5pbnRlcmZhY2UgUGllY2VQYWxldHRlIHtcbiAgZ3JhZFRvcDogc3RyaW5nO1xuICBncmFkQm90OiBzdHJpbmc7XG4gIGZpbGxBbHQ6IHN0cmluZztcbiAgc3Ryb2tlOiBzdHJpbmc7XG4gIGRldGFpbDogc3RyaW5nO1xuICBnZW06IHN0cmluZztcbiAgZ2xvdz86IHN0cmluZztcbn1cblxuZnVuY3Rpb24gZ2V0UGllY2VQYWxldHRlKHNldElkOiBQaWVjZVNldElkLCBjb2xvcjogQ29sb3IpOiBQaWVjZVBhbGV0dGUge1xuICBjb25zdCBpc1cgPSBjb2xvciA9PT0gJ3cnO1xuICBzd2l0Y2ggKHNldElkKSB7XG4gICAgY2FzZSAnYXJjYW5lJzpcbiAgICAgIHJldHVybiBpc1dcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBncmFkVG9wOiAnI2YwZjlmZicsXG4gICAgICAgICAgICBncmFkQm90OiAnIzkzYzVmZCcsXG4gICAgICAgICAgICBmaWxsQWx0OiAnIzM4YmRmOCcsXG4gICAgICAgICAgICBzdHJva2U6ICcjMGM0YTZlJyxcbiAgICAgICAgICAgIGRldGFpbDogJyMwMzY5YTEnLFxuICAgICAgICAgICAgZ2VtOiAnIzM4YmRmOCcsXG4gICAgICAgICAgICBnbG93OiAncmdiYSg1NiwxODksMjQ4LDAuNDUpJyxcbiAgICAgICAgICB9XG4gICAgICAgIDoge1xuICAgICAgICAgICAgZ3JhZFRvcDogJyM1YjIxYjYnLFxuICAgICAgICAgICAgZ3JhZEJvdDogJyMxZTFiNGInLFxuICAgICAgICAgICAgZmlsbEFsdDogJyMzMTJlODEnLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzBmMGEyNCcsXG4gICAgICAgICAgICBkZXRhaWw6ICcjYzRiNWZkJyxcbiAgICAgICAgICAgIGdlbTogJyNlODc5ZjknLFxuICAgICAgICAgICAgZ2xvdzogJ3JnYmEoMTkyLDEzMiwyNTIsMC40KScsXG4gICAgICAgICAgfTtcblxuICAgIGNhc2UgJ29ic2lkaWFuJzpcbiAgICAgIHJldHVybiBpc1dcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBncmFkVG9wOiAnI2ZmZjdlZCcsXG4gICAgICAgICAgICBncmFkQm90OiAnI2ZkYmE3NCcsXG4gICAgICAgICAgICBmaWxsQWx0OiAnI2VhNTgwYycsXG4gICAgICAgICAgICBzdHJva2U6ICcjNDMxNDA3JyxcbiAgICAgICAgICAgIGRldGFpbDogJyM5YTM0MTInLFxuICAgICAgICAgICAgZ2VtOiAnI2Y5NzMxNicsXG4gICAgICAgICAgICBnbG93OiAncmdiYSgyNTEsMTQ2LDYwLDAuNCknLFxuICAgICAgICAgIH1cbiAgICAgICAgOiB7XG4gICAgICAgICAgICBncmFkVG9wOiAnIzI5MjUyNCcsXG4gICAgICAgICAgICBncmFkQm90OiAnIzBjMGEwOScsXG4gICAgICAgICAgICBmaWxsQWx0OiAnIzdmMWQxZCcsXG4gICAgICAgICAgICBzdHJva2U6ICcjMDAwMDAwJyxcbiAgICAgICAgICAgIGRldGFpbDogJyNmYjkyM2MnLFxuICAgICAgICAgICAgZ2VtOiAnI2VmNDQ0NCcsXG4gICAgICAgICAgICBnbG93OiAncmdiYSgyMzksNjgsNjgsMC40NSknLFxuICAgICAgICAgIH07XG5cbiAgICBjYXNlICdzeWx2YW4nOlxuICAgICAgcmV0dXJuIGlzV1xuICAgICAgICA/IHtcbiAgICAgICAgICAgIGdyYWRUb3A6ICcjZjBmZGY0JyxcbiAgICAgICAgICAgIGdyYWRCb3Q6ICcjYmJmN2QwJyxcbiAgICAgICAgICAgIGZpbGxBbHQ6ICcjNGFkZTgwJyxcbiAgICAgICAgICAgIHN0cm9rZTogJyMxNDUzMmQnLFxuICAgICAgICAgICAgZGV0YWlsOiAnIzE2NjUzNCcsXG4gICAgICAgICAgICBnZW06ICcjZmJiZjI0JyxcbiAgICAgICAgICAgIGdsb3c6ICdyZ2JhKDc0LDIyMiwxMjgsMC4zOCknLFxuICAgICAgICAgIH1cbiAgICAgICAgOiB7XG4gICAgICAgICAgICBncmFkVG9wOiAnIzA2NWY0NicsXG4gICAgICAgICAgICBncmFkQm90OiAnIzAyMmMyMicsXG4gICAgICAgICAgICBmaWxsQWx0OiAnIzA0Nzg1NycsXG4gICAgICAgICAgICBzdHJva2U6ICcjMDIxYTE0JyxcbiAgICAgICAgICAgIGRldGFpbDogJyNmZGU2OGEnLFxuICAgICAgICAgICAgZ2VtOiAnIzM0ZDM5OScsXG4gICAgICAgICAgICBnbG93OiAncmdiYSg1MiwyMTEsMTUzLDAuMzgpJyxcbiAgICAgICAgICB9O1xuXG4gICAgY2FzZSAnY2VsZXN0aWFsJzpcbiAgICAgIHJldHVybiBpc1dcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBncmFkVG9wOiAnI2ZlZjljMycsXG4gICAgICAgICAgICBncmFkQm90OiAnI2VhYjMwOCcsXG4gICAgICAgICAgICBmaWxsQWx0OiAnI2NhOGEwNCcsXG4gICAgICAgICAgICBzdHJva2U6ICcjNDIyMDA2JyxcbiAgICAgICAgICAgIGRldGFpbDogJyM3MTNmMTInLFxuICAgICAgICAgICAgZ2VtOiAnI2ZmZmZmZicsXG4gICAgICAgICAgICBnbG93OiAncmdiYSgyNTMsMjI0LDcxLDAuNSknLFxuICAgICAgICAgIH1cbiAgICAgICAgOiB7XG4gICAgICAgICAgICBncmFkVG9wOiAnIzFlM2E4YScsXG4gICAgICAgICAgICBncmFkQm90OiAnIzBmMTcyYScsXG4gICAgICAgICAgICBmaWxsQWx0OiAnIzMxMmU4MScsXG4gICAgICAgICAgICBzdHJva2U6ICcjMDIwNjE3JyxcbiAgICAgICAgICAgIGRldGFpbDogJyNmZGUwNDcnLFxuICAgICAgICAgICAgZ2VtOiAnI2ZlZjA4YScsXG4gICAgICAgICAgICBnbG93OiAncmdiYSgyNTAsMjA0LDIxLDAuNDUpJyxcbiAgICAgICAgICB9O1xuXG4gICAgY2FzZSAnY3JpbXNvbic6XG4gICAgICByZXR1cm4gaXNXXG4gICAgICAgID8ge1xuICAgICAgICAgICAgZ3JhZFRvcDogJyNmZmYxZjInLFxuICAgICAgICAgICAgZ3JhZEJvdDogJyNmZGE0YWYnLFxuICAgICAgICAgICAgZmlsbEFsdDogJyNlMTFkNDgnLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzRjMDUxOScsXG4gICAgICAgICAgICBkZXRhaWw6ICcjOWYxMjM5JyxcbiAgICAgICAgICAgIGdlbTogJyNmYmJmMjQnLFxuICAgICAgICAgICAgZ2xvdzogJ3JnYmEoMjUxLDExMywxMzMsMC40NSknLFxuICAgICAgICAgIH1cbiAgICAgICAgOiB7XG4gICAgICAgICAgICBncmFkVG9wOiAnIzg4MTMzNycsXG4gICAgICAgICAgICBncmFkQm90OiAnIzJkMDYxMycsXG4gICAgICAgICAgICBmaWxsQWx0OiAnI2JlMTIzYycsXG4gICAgICAgICAgICBzdHJva2U6ICcjMWMwMzBjJyxcbiAgICAgICAgICAgIGRldGFpbDogJyNmZGUwNDcnLFxuICAgICAgICAgICAgZ2VtOiAnI2ZiNzE4NScsXG4gICAgICAgICAgICBnbG93OiAncmdiYSgyMjUsMjksNzIsMC40OCknLFxuICAgICAgICAgIH07XG5cbiAgICBjYXNlICdldGhlcmVhbCc6XG4gICAgICByZXR1cm4gaXNXXG4gICAgICAgID8ge1xuICAgICAgICAgICAgZ3JhZFRvcDogJyNmYWY1ZmYnLFxuICAgICAgICAgICAgZ3JhZEJvdDogJyNkZGQ2ZmUnLFxuICAgICAgICAgICAgZmlsbEFsdDogJyM4YjVjZjYnLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzJlMTA2NScsXG4gICAgICAgICAgICBkZXRhaWw6ICcjNWIyMWI2JyxcbiAgICAgICAgICAgIGdlbTogJyMyMmQzZWUnLFxuICAgICAgICAgICAgZ2xvdzogJ3JnYmEoMTY3LDEzOSwyNTAsMC40OCknLFxuICAgICAgICAgIH1cbiAgICAgICAgOiB7XG4gICAgICAgICAgICBncmFkVG9wOiAnIzMxMmU4MScsXG4gICAgICAgICAgICBncmFkQm90OiAnIzA5MDYxYScsXG4gICAgICAgICAgICBmaWxsQWx0OiAnIzRjMWQ5NScsXG4gICAgICAgICAgICBzdHJva2U6ICcjMDMwMTBhJyxcbiAgICAgICAgICAgIGRldGFpbDogJyM2N2U4ZjknLFxuICAgICAgICAgICAgZ2VtOiAnI2MwODRmYycsXG4gICAgICAgICAgICBnbG93OiAncmdiYSgxOTIsMTMyLDI1MiwwLjUpJyxcbiAgICAgICAgICB9O1xuXG4gICAgY2FzZSAnc29sc3RpY2UnOlxuICAgICAgcmV0dXJuIGlzV1xuICAgICAgICA/IHtcbiAgICAgICAgICAgIGdyYWRUb3A6ICcjZmZmYmViJyxcbiAgICAgICAgICAgIGdyYWRCb3Q6ICcjZjU5ZTBiJyxcbiAgICAgICAgICAgIGZpbGxBbHQ6ICcjZDk3NzA2JyxcbiAgICAgICAgICAgIHN0cm9rZTogJyM0NTFhMDMnLFxuICAgICAgICAgICAgZGV0YWlsOiAnIzc4MzUwZicsXG4gICAgICAgICAgICBnZW06ICcjZmVmMDhhJyxcbiAgICAgICAgICAgIGdsb3c6ICdyZ2JhKDI1MSwxOTEsMzYsMC41NSknLFxuICAgICAgICAgIH1cbiAgICAgICAgOiB7XG4gICAgICAgICAgICBncmFkVG9wOiAnIzdmMWQxZCcsXG4gICAgICAgICAgICBncmFkQm90OiAnIzFjMDUwOCcsXG4gICAgICAgICAgICBmaWxsQWx0OiAnIzk5MWIxYicsXG4gICAgICAgICAgICBzdHJva2U6ICcjMGMwMjA0JyxcbiAgICAgICAgICAgIGRldGFpbDogJyNmY2QzNGQnLFxuICAgICAgICAgICAgZ2VtOiAnI2Y1OWUwYicsXG4gICAgICAgICAgICBnbG93OiAncmdiYSgyNDUsMTU4LDExLDAuNSknLFxuICAgICAgICAgIH07XG5cbiAgICBjYXNlICdjbGFzc2ljJzpcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIGlzV1xuICAgICAgICA/IHtcbiAgICAgICAgICAgIGdyYWRUb3A6ICcjZmZmZmZmJyxcbiAgICAgICAgICAgIGdyYWRCb3Q6ICcjZWVmMmY3JyxcbiAgICAgICAgICAgIGZpbGxBbHQ6ICcjZGNlM2VjJyxcbiAgICAgICAgICAgIHN0cm9rZTogJyMxYTIwMmMnLFxuICAgICAgICAgICAgZGV0YWlsOiAnIzFhMjAyYycsXG4gICAgICAgICAgICBnZW06ICcjZmZmZmZmJyxcbiAgICAgICAgICB9XG4gICAgICAgIDoge1xuICAgICAgICAgICAgZ3JhZFRvcDogJyMzMzNhNDUnLFxuICAgICAgICAgICAgZ3JhZEJvdDogJyMxODFjMjInLFxuICAgICAgICAgICAgZmlsbEFsdDogJyMxMTE0MTknLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzBkMTAxNScsXG4gICAgICAgICAgICBkZXRhaWw6ICcjZTJlOGYwJyxcbiAgICAgICAgICAgIGdlbTogJyNlMmU4ZjAnLFxuICAgICAgICAgIH07XG4gIH1cbn1cblxuLy8gQ2xlYW4sIGhpZ2gtY29udHJhc3QgU3RhdW50b24gJiBvcmlnaW5hbCBmYW50YXN5LXRoZW1lZCBTVkcgdmVjdG9yIHBpZWNlcyAodmlld0JveCAwIDAgNDUgNDUpXG5mdW5jdGlvbiBidWlsZFBpZWNlU3ZnKHR5cGU6IFBpZWNlVHlwZSwgY29sb3I6IENvbG9yLCBzZXRJZDogUGllY2VTZXRJZCA9ICdjbGFzc2ljJyk6IHN0cmluZyB7XG4gIGNvbnN0IGlzVyA9IGNvbG9yID09PSAndyc7XG4gIGNvbnN0IHBhbCA9IGdldFBpZWNlUGFsZXR0ZShzZXRJZCwgY29sb3IpO1xuICBjb25zdCBncmFkSWQgPSBgZ18ke3NldElkfV8ke2NvbG9yfV8ke3R5cGV9YDtcbiAgY29uc3QgZmlsbCA9IGB1cmwoIyR7Z3JhZElkfSlgO1xuICBjb25zdCBzdyA9ICcxLjYnO1xuXG4gIC8vIFN1YnRsZSBmYW50YXN5IG9ybmFtZW50IHBlciB0aGVtZWQgc2V0IChnZW1zdG9uZSAvIHJ1bmUgLyBzdGFyIC8gY3Jlc3QpXG4gIGNvbnN0IGlzRmFudGFzeSA9IHNldElkICE9PSAnY2xhc3NpYyc7XG4gIGNvbnN0IGNyZXN0TWFyayA9IChjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByID0gMi4xKTogc3RyaW5nID0+IHtcbiAgICBpZiAoIWlzRmFudGFzeSkgcmV0dXJuICcnO1xuICAgIGlmIChzZXRJZCA9PT0gJ2FyY2FuZScpIHtcbiAgICAgIC8vIENyeXN0YWwgZGlhbW9uZCBmYWNldFxuICAgICAgcmV0dXJuIGA8cG9seWdvbiBwb2ludHM9XCIke2N4fSwke2N5IC0gciAqIDEuMzV9ICR7Y3ggKyByfSwke2N5fSAke2N4fSwke2N5ICsgciAqIDEuMzV9ICR7Y3ggLSByfSwke2N5fVwiIGZpbGw9XCIke3BhbC5nZW19XCIgc3Ryb2tlPVwiJHtwYWwuc3Ryb2tlfVwiIHN0cm9rZS13aWR0aD1cIjAuN1wiIG9wYWNpdHk9XCIwLjk1XCIvPmA7XG4gICAgfVxuICAgIGlmIChzZXRJZCA9PT0gJ29ic2lkaWFuJykge1xuICAgICAgLy8gTW9sdGVuIGVtYmVyIGNoZXZyb25cbiAgICAgIHJldHVybiBgPHBhdGggZD1cIk0gJHtjeCAtIHIgKiAxLjJ9LCR7Y3kgKyByICogMC42fSBMICR7Y3h9LCR7Y3kgLSByICogMS4yfSBMICR7Y3ggKyByICogMS4yfSwke2N5ICsgciAqIDAuNn0gTCAke2N4fSwke2N5ICsgciAqIDAuMX0gWlwiIGZpbGw9XCIke3BhbC5nZW19XCIgc3Ryb2tlPVwiJHtwYWwuc3Ryb2tlfVwiIHN0cm9rZS13aWR0aD1cIjAuNjVcIiBvcGFjaXR5PVwiMC45NVwiLz5gO1xuICAgIH1cbiAgICBpZiAoc2V0SWQgPT09ICdzeWx2YW4nKSB7XG4gICAgICAvLyBMZWFmIGNyZXN0XG4gICAgICByZXR1cm4gYDxwYXRoIGQ9XCJNICR7Y3h9LCR7Y3kgLSByICogMS4zfSBRICR7Y3ggKyByICogMS40fSwke2N5fSAke2N4fSwke2N5ICsgciAqIDEuM30gUSAke2N4IC0gciAqIDEuNH0sJHtjeX0gJHtjeH0sJHtjeSAtIHIgKiAxLjN9IFpcIiBmaWxsPVwiJHtwYWwuZ2VtfVwiIHN0cm9rZT1cIiR7cGFsLnN0cm9rZX1cIiBzdHJva2Utd2lkdGg9XCIwLjY1XCIgb3BhY2l0eT1cIjAuOTVcIi8+YDtcbiAgICB9XG4gICAgaWYgKHNldElkID09PSAnY3JpbXNvbicpIHtcbiAgICAgIC8vIFBob2VuaXggcGx1bWUgZmxhbWUgY3Jlc3RcbiAgICAgIHJldHVybiBgPHBhdGggZD1cIk0gJHtjeH0sJHtjeSAtIHIgKiAxLjV9IEMgJHtjeCArIHIgKiAxLjF9LCR7Y3kgLSByICogMC4zNX0gJHtjeCArIHIgKiAxLjE1fSwke2N5ICsgciAqIDAuODV9ICR7Y3h9LCR7Y3kgKyByICogMS4yfSBDICR7Y3ggLSByICogMS4xNX0sJHtjeSArIHIgKiAwLjg1fSAke2N4IC0gciAqIDEuMX0sJHtjeSAtIHIgKiAwLjM1fSAke2N4fSwke2N5IC0gciAqIDEuNX0gWlwiIGZpbGw9XCIke3BhbC5nZW19XCIgc3Ryb2tlPVwiJHtwYWwuc3Ryb2tlfVwiIHN0cm9rZS13aWR0aD1cIjAuNlwiIG9wYWNpdHk9XCIwLjk2XCIvPmA7XG4gICAgfVxuICAgIGlmIChzZXRJZCA9PT0gJ2V0aGVyZWFsJykge1xuICAgICAgLy8gQXN0cmFsIHNvdmVyZWlnbiByaW5nZWQgc3RhciBzaWdpbFxuICAgICAgcmV0dXJuIGA8Y2lyY2xlIGN4PVwiJHtjeH1cIiBjeT1cIiR7Y3l9XCIgcj1cIiR7ciAqIDEuMDV9XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIke3BhbC5kZXRhaWx9XCIgc3Ryb2tlLXdpZHRoPVwiMC43NVwiIG9wYWNpdHk9XCIwLjlcIi8+PHBvbHlnb24gcG9pbnRzPVwiJHtjeH0sJHtjeSAtIHIgKiAxLjQ1fSAke2N4ICsgciAqIDAuNDJ9LCR7Y3kgLSByICogMC40Mn0gJHtjeCArIHIgKiAxLjQ1fSwke2N5fSAke2N4ICsgciAqIDAuNDJ9LCR7Y3kgKyByICogMC40Mn0gJHtjeH0sJHtjeSArIHIgKiAxLjQ1fSAke2N4IC0gciAqIDAuNDJ9LCR7Y3kgKyByICogMC40Mn0gJHtjeCAtIHIgKiAxLjQ1fSwke2N5fSAke2N4IC0gciAqIDAuNDJ9LCR7Y3kgLSByICogMC40Mn1cIiBmaWxsPVwiJHtwYWwuZ2VtfVwiIHN0cm9rZT1cIiR7cGFsLnN0cm9rZX1cIiBzdHJva2Utd2lkdGg9XCIwLjVcIiBvcGFjaXR5PVwiMC45OFwiLz5gO1xuICAgIH1cbiAgICBpZiAoc2V0SWQgPT09ICdzb2xzdGljZScpIHtcbiAgICAgIC8vIFNvbGFyIE1vbmFyY2ggcmFkaWFudCBzdW4gZGlzYyB3aXRoIGNyb3duIHJheXNcbiAgICAgIHJldHVybiBgPGNpcmNsZSBjeD1cIiR7Y3h9XCIgY3k9XCIke2N5fVwiIHI9XCIke3IgKiAwLjg4fVwiIGZpbGw9XCIke3BhbC5nZW19XCIgc3Ryb2tlPVwiJHtwYWwuc3Ryb2tlfVwiIHN0cm9rZS13aWR0aD1cIjAuNjVcIiBvcGFjaXR5PVwiMC45OFwiLz48cGF0aCBkPVwiTSAke2N4fSwke2N5IC0gciAqIDEuNTV9IEwgJHtjeH0sJHtjeSAtIHIgKiAxLjA1fSBNICR7Y3h9LCR7Y3kgKyByICogMS4wNX0gTCAke2N4fSwke2N5ICsgciAqIDEuNTV9IE0gJHtjeCAtIHIgKiAxLjU1fSwke2N5fSBMICR7Y3ggLSByICogMS4wNX0sJHtjeX0gTSAke2N4ICsgciAqIDEuMDV9LCR7Y3l9IEwgJHtjeCArIHIgKiAxLjU1fSwke2N5fVwiIHN0cm9rZT1cIiR7cGFsLmRldGFpbH1cIiBzdHJva2Utd2lkdGg9XCIwLjhcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPmA7XG4gICAgfVxuICAgIC8vIENlbGVzdGlhbCA0LXBvaW50IHN0YXJcbiAgICByZXR1cm4gYDxwb2x5Z29uIHBvaW50cz1cIiR7Y3h9LCR7Y3kgLSByICogMS40NX0gJHtjeCArIHIgKiAwLjQ1fSwke2N5IC0gciAqIDAuNDV9ICR7Y3ggKyByICogMS40NX0sJHtjeX0gJHtjeCArIHIgKiAwLjQ1fSwke2N5ICsgciAqIDAuNDV9ICR7Y3h9LCR7Y3kgKyByICogMS40NX0gJHtjeCAtIHIgKiAwLjQ1fSwke2N5ICsgciAqIDAuNDV9ICR7Y3ggLSByICogMS40NX0sJHtjeX0gJHtjeCAtIHIgKiAwLjQ1fSwke2N5IC0gciAqIDAuNDV9XCIgZmlsbD1cIiR7cGFsLmdlbX1cIiBzdHJva2U9XCIke3BhbC5zdHJva2V9XCIgc3Ryb2tlLXdpZHRoPVwiMC41NVwiIG9wYWNpdHk9XCIwLjk1XCIvPmA7XG4gIH07XG5cbiAgbGV0IGJvZHkgPSAnJztcbiAgc3dpdGNoICh0eXBlKSB7XG4gICAgY2FzZSAncCc6XG4gICAgICBib2R5ID0gYFxuICAgICAgICA8cGF0aCBkPVwiTSAyMi41LDkgQyAyMC4yOSw5IDE4LjUsMTAuNzkgMTguNSwxMyBDIDE4LjUsMTQuNSAxOS4zNCwxNS44MSAyMC41NiwxNi40NyBDIDE4LjEsMTcuNyAxNi41LDIwLjIgMTYuNSwyMyBDIDE2LjUsMjUuMDMgMTcuNDQsMjYuODQgMTguOTEsMjguMDMgQyAxNS45MSwyOS4wOSAxMS41LDMzLjU4IDExLjUsNDAuNSBMIDMzLjUsNDAuNSBDIDMzLjUsMzMuNTggMjkuMDksMjkuMDkgMjYuMDksMjguMDMgQyAyNy41NiwyNi44NCAyOC41LDI1LjAzIDI4LjUsMjMgQyAyOC41LDIwLjIgMjYuOSwxNy43IDI0LjQ0LDE2LjQ3IEMgMjUuNjYsMTUuODEgMjYuNSwxNC41IDI2LjUsMTMgQyAyNi41LDEwLjc5IDI0LjcxLDkgMjIuNSw5IHpcIlxuICAgICAgICAgIGZpbGw9XCIke2ZpbGx9XCIgc3Ryb2tlPVwiJHtwYWwuc3Ryb2tlfVwiIHN0cm9rZS13aWR0aD1cIiR7c3d9XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPlxuICAgICAgICA8cGF0aCBkPVwiTSAxNC41LDM4IEwgMzAuNSwzOFwiIHN0cm9rZT1cIiR7cGFsLmRldGFpbH1cIiBzdHJva2Utd2lkdGg9XCIxLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgb3BhY2l0eT1cIjAuN1wiLz5cbiAgICAgICAgJHtjcmVzdE1hcmsoMjIuNSwgMjMuMiwgMi4wKX1cbiAgICAgIGA7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3InOlxuICAgICAgYm9keSA9IGBcbiAgICAgICAgPGcgZmlsbD1cIiR7ZmlsbH1cIiBzdHJva2U9XCIke3BhbC5zdHJva2V9XCIgc3Ryb2tlLXdpZHRoPVwiJHtzd31cIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIj5cbiAgICAgICAgICA8cGF0aCBkPVwiTSA5LDM5IEwgMzYsMzkgTCAzNiwzNiBMIDksMzYgTCA5LDM5IHpcIi8+XG4gICAgICAgICAgPHBhdGggZD1cIk0gMTIsMzYgTCAxMiwzMiBMIDMzLDMyIEwgMzMsMzYgTCAxMiwzNiB6XCIvPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNIDExLDE0IEwgMTEsOSBMIDE1LDkgTCAxNSwxMSBMIDIwLDExIEwgMjAsOSBMIDI1LDkgTCAyNSwxMSBMIDMwLDExIEwgMzAsOSBMIDM0LDkgTCAzNCwxNFwiLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTSAzNCwxNCBMIDMxLDE3IEwgMTQsMTcgTCAxMSwxNFwiLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTSAzMSwxNyBMIDMxLDI5LjUgTCAxNCwyOS41IEwgMTQsMTdcIi8+XG4gICAgICAgICAgPHBhdGggZD1cIk0gMzEsMjkuNSBMIDMyLjUsMzIgTCAxMi41LDMyIEwgMTQsMjkuNVwiLz5cbiAgICAgICAgPC9nPlxuICAgICAgICA8cGF0aCBkPVwiTSAxNCwxNyBMIDMxLDE3IE0gMTQsMjkuNSBMIDMxLDI5LjUgTSAxMi41LDMyIEwgMzIuNSwzMlwiXG4gICAgICAgICAgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIke3BhbC5kZXRhaWx9XCIgc3Ryb2tlLXdpZHRoPVwiMS4yXCIgb3BhY2l0eT1cIjAuNzVcIi8+XG4gICAgICAgICR7Y3Jlc3RNYXJrKDIyLjUsIDIzLjIsIDIuMyl9XG4gICAgICBgO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICduJzpcbiAgICAgIGJvZHkgPSBgXG4gICAgICAgIDxnIHN0cm9rZT1cIiR7cGFsLnN0cm9rZX1cIiBzdHJva2Utd2lkdGg9XCIke3N3fVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNIDIyLDEwIEMgMzIuNSwxMSAzOC41LDE4IDM4LDM5IEwgMTUsMzkgQyAxNSwzMCAyNSwzMi41IDIzLDE4XCIgZmlsbD1cIiR7ZmlsbH1cIi8+XG4gICAgICAgICAgPHBhdGggZD1cIk0gMjQsMTggQyAyNC4zOCwyMC45MSAxOC40NSwyNS4zNyAxNiwyNyBDIDEzLDI5IDEzLjE4LDMxLjM0IDExLDMxIEMgOS45NTgsMzAuMDYgMTIuNDEsMjcuOTYgMTEsMjggQyAxMCwyOCAxMS4xOSwyOS4yMyAxMCwzMCBDIDksMzAgNS45OTcsMzEgNiwyNiBDIDYsMjQgMTIsMTQgMTIsMTQgQyAxMiwxNCAxMy44OSwxMi4xIDE0LDEwLjUgQyAxMy4yNyw5LjUwNiAxMy41LDguNSAxMy41LDcuNSBDIDE0LjUsNi41IDE2LjUsMTAgMTYuNSwxMCBMIDE4LjUsMTAgQyAxOC41LDEwIDE5LjI4LDguMDA4IDIxLDcgQyAyMiw3IDIyLDEwIDIyLDEwXCIgZmlsbD1cIiR7ZmlsbH1cIi8+XG4gICAgICAgICAgPHBhdGggZD1cIk0gOS41LDI1LjUgQSAwLjUsMC41IDAgMSAxIDguNSwyNS41IEEgMC41LDAuNSAwIDEgMSA5LjUsMjUuNSB6XCIgZmlsbD1cIiR7cGFsLmRldGFpbH1cIiBzdHJva2U9XCIke3BhbC5kZXRhaWx9XCIvPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNIDE1LDE1LjUgQSAwLjUsMS41IDAgMSAxIDE0LDE1LjUgQSAwLjUsMS41IDAgMSAxIDE1LDE1LjUgelwiIHRyYW5zZm9ybT1cIm1hdHJpeCgwLjg2NiwwLjUsLTAuNSwwLjg2Niw5LjY5MywtNS4xNzMpXCIgZmlsbD1cIiR7aXNGYW50YXN5ID8gcGFsLmdlbSA6IHBhbC5kZXRhaWx9XCIgc3Ryb2tlPVwiJHtwYWwuZGV0YWlsfVwiLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTSAyNC41NSwxMC40IEwgMjQuMSwxMS44NSBMIDI0LjYsMTIgQyAyNy43NSwxMyAzMC4yNSwxNC40OSAzMi41LDE4Ljc1IEMgMzQuNzUsMjMuMDEgMzUuNzUsMjkuMDYgMzUuMjUsMzkgTCAzNS4yLDM5LjUgTCAzNy40NSwzOS41IEwgMzcuNSwzOSBDIDM4LDI4Ljk0IDM2LjYyLDIyLjE1IDM0LjI1LDE3LjY2IEMgMzEuODgsMTMuMTcgMjguNDYsMTEuMDIgMjUuMDYsMTAuNSBMIDI0LjU1LDEwLjQgelwiXG4gICAgICAgICAgICBmaWxsPVwiJHtwYWwuZmlsbEFsdH1cIiBzdHJva2U9XCJub25lXCIgb3BhY2l0eT1cIiR7aXNXID8gJzAuNDInIDogJzAuNid9XCIvPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNIDExLDM5IEwgMzgsMzlcIiBzdHJva2U9XCIke3BhbC5zdHJva2V9XCIgc3Ryb2tlLXdpZHRoPVwiMlwiLz5cbiAgICAgICAgPC9nPlxuICAgICAgICAke2NyZXN0TWFyaygyOC41LCAzMiwgMi4wKX1cbiAgICAgIGA7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ2InOlxuICAgICAgYm9keSA9IGBcbiAgICAgICAgPGcgZmlsbD1cIiR7ZmlsbH1cIiBzdHJva2U9XCIke3BhbC5zdHJva2V9XCIgc3Ryb2tlLXdpZHRoPVwiJHtzd31cIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIj5cbiAgICAgICAgICA8cGF0aCBkPVwiTSA5LDM2IEMgMTIuMzksMzUuMDMgMTkuMTEsMzYuNDMgMjIuNSwzNCBDIDI1Ljg5LDM2LjQzIDMyLjYxLDM1LjAzIDM2LDM2IEMgMzYsMzYgMzcuNjUsMzYuNTQgMzksMzggQyAzOC4zMiwzOC45NyAzNy4zNSwzOC45OSAzNiwzOC41IEMgMzIuNjEsMzcuNTMgMjUuODksMzguOTYgMjIuNSwzNy41IEMgMTkuMTEsMzguOTYgMTIuMzksMzcuNTMgOSwzOC41IEMgNy42NDYsMzguOTkgNi42NzcsMzguOTcgNiwzOCBDIDcuMzU0LDM2LjA2IDksMzYgOSwzNiB6XCIvPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNIDE1LDMyIEMgMTcuNSwzNC41IDI3LjUsMzQuNSAzMCwzMiBDIDMwLjUsMzAuNSAzMCwzMCAzMCwzMCBDIDMwLDI3LjUgMjcuNSwyNiAyNy41LDI2IEMgMzMsMjQuNSAzMy41LDE0LjUgMjIuNSwxMC41IEMgMTEuNSwxNC41IDEyLDI0LjUgMTcuNSwyNiBDIDE3LjUsMjYgMTUsMjcuNSAxNSwzMCBDIDE1LDMwIDE0LjUsMzAuNSAxNSwzMiB6XCIvPlxuICAgICAgICAgIDxjaXJjbGUgY3g9XCIyMi41XCIgY3k9XCI4XCIgcj1cIjIuNVwiIGZpbGw9XCIke2lzRmFudGFzeSA/IHBhbC5nZW0gOiBmaWxsfVwiLz5cbiAgICAgICAgPC9nPlxuICAgICAgICA8cGF0aCBkPVwiTSAxNy41LDI2IEwgMjcuNSwyNiBNIDE1LDMwIEwgMzAsMzAgTSAyMi41LDE1LjUgTCAyMi41LDIwLjUgTSAyMCwxOCBMIDI1LDE4XCJcbiAgICAgICAgICBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiR7cGFsLmRldGFpbH1cIiBzdHJva2Utd2lkdGg9XCIxLjVcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIvPlxuICAgICAgYDtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAncSc6XG4gICAgICBib2R5ID0gYFxuICAgICAgICA8ZyBmaWxsPVwiJHtmaWxsfVwiIHN0cm9rZT1cIiR7cGFsLnN0cm9rZX1cIiBzdHJva2Utd2lkdGg9XCIke3N3fVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiPlxuICAgICAgICAgIDxjaXJjbGUgY3g9XCI2XCIgY3k9XCIxMlwiIHI9XCIyLjRcIiBmaWxsPVwiJHtpc0ZhbnRhc3kgPyBwYWwuZ2VtIDogZmlsbH1cIi8+XG4gICAgICAgICAgPGNpcmNsZSBjeD1cIjE0XCIgY3k9XCI5XCIgcj1cIjIuNFwiIGZpbGw9XCIke2lzRmFudGFzeSA/IHBhbC5nZW0gOiBmaWxsfVwiLz5cbiAgICAgICAgICA8Y2lyY2xlIGN4PVwiMjIuNVwiIGN5PVwiOFwiIHI9XCIyLjRcIiBmaWxsPVwiJHtpc0ZhbnRhc3kgPyBwYWwuZ2VtIDogZmlsbH1cIi8+XG4gICAgICAgICAgPGNpcmNsZSBjeD1cIjMxXCIgY3k9XCI5XCIgcj1cIjIuNFwiIGZpbGw9XCIke2lzRmFudGFzeSA/IHBhbC5nZW0gOiBmaWxsfVwiLz5cbiAgICAgICAgICA8Y2lyY2xlIGN4PVwiMzlcIiBjeT1cIjEyXCIgcj1cIjIuNFwiIGZpbGw9XCIke2lzRmFudGFzeSA/IHBhbC5nZW0gOiBmaWxsfVwiLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTSA5LDI2IEMgMTcuNSwyNC41IDMwLDI0LjUgMzYsMjYgTCAzOC41LDEzLjUgTCAzMSwyNSBMIDMwLjcsMTAuOSBMIDI1LjUsMjQuNSBMIDIyLjUsMTAgTCAxOS41LDI0LjUgTCAxNC4zLDEwLjkgTCAxNCwyNSBMIDYuNSwxMy41IEwgOSwyNiB6XCIvPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNIDksMjYgQyA5LDI4IDEwLjUsMjggMTEuNSwzMCBDIDEyLjUsMzEuNSAxMi41LDMxIDEyLDMzLjUgQyAxMC41LDM0LjUgMTAuNSwzNiAxMC41LDM2IEMgOSwzNy41IDExLDM4LjUgMTEsMzguNSBDIDE3LjUsMzkuNSAyNy41LDM5LjUgMzQsMzguNSBDIDM0LDM4LjUgMzYsMzcuNSAzNC41LDM2IEMgMzQuNSwzNiAzNC41LDM0LjUgMzMsMzMuNSBDIDMyLjUsMzEgMzIuNSwzMS41IDMzLjUsMzAgQyAzNC41LDI4IDM2LDI4IDM2LDI2IEMgMjcuNSwyNC41IDE3LjUsMjQuNSA5LDI2IHpcIi8+XG4gICAgICAgIDwvZz5cbiAgICAgICAgPHBhdGggZD1cIk0gMTEuNSwzMCBDIDE1LDI5IDMwLDI5IDMzLjUsMzAgTSAxMiwzMy41IEMgMTgsMzIuNSAyNywzMi41IDMzLDMzLjUgTSAxMSwzNi41IEMgMTcuNSwzNS41IDI3LjUsMzUuNSAzNCwzNi41XCJcbiAgICAgICAgICBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiR7cGFsLmRldGFpbH1cIiBzdHJva2Utd2lkdGg9XCIxLjJcIiBvcGFjaXR5PVwiMC44MlwiLz5cbiAgICAgICAgJHtjcmVzdE1hcmsoMjIuNSwgMzEuOCwgMi4yKX1cbiAgICAgIGA7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ2snOlxuICAgICAgYm9keSA9IGBcbiAgICAgICAgPGcgZmlsbD1cIiR7ZmlsbH1cIiBzdHJva2U9XCIke3BhbC5zdHJva2V9XCIgc3Ryb2tlLXdpZHRoPVwiJHtzd31cIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIj5cbiAgICAgICAgICA8cGF0aCBkPVwiTSAyMi41LDExLjYzIEwgMjIuNSw2XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIke2lzRmFudGFzeSA/IHBhbC5nZW0gOiBwYWwuc3Ryb2tlfVwiIHN0cm9rZS13aWR0aD1cIiR7aXNGYW50YXN5ID8gJzIuMScgOiBzd31cIi8+XG4gICAgICAgICAgPHBhdGggZD1cIk0gMjAsOCBMIDI1LDhcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiR7aXNGYW50YXN5ID8gcGFsLmdlbSA6IHBhbC5zdHJva2V9XCIgc3Ryb2tlLXdpZHRoPVwiJHtpc0ZhbnRhc3kgPyAnMi4xJyA6IHN3fVwiLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTSAyMi41LDI1IEMgMjIuNSwyNSAyNywxNy41IDI1LjUsMTQuNSBDIDI1LjUsMTQuNSAyNC41LDEyIDIyLjUsMTIgQyAyMC41LDEyIDE5LjUsMTQuNSAxOS41LDE0LjUgQyAxOCwxNy41IDIyLjUsMjUgMjIuNSwyNVwiLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTSAxMS41LDM3IEMgMTcsNDAuNSAyNyw0MC41IDMyLjUsMzcgTCAzMi41LDMwIEMgMzIuNSwzMCA0MS41LDI1LjUgMzguNSwxOS41IEMgMzQuNSwxMyAyNSwxNiAyMi41LDIzLjUgTCAyMi41LDI3IEwgMjIuNSwyMy41IEMgMTksMTYgOS41LDEzIDYuNSwxOS41IEMgMy41LDI1LjUgMTEuNSwyOS41IDExLjUsMjkuNSBMIDExLjUsMzcgelwiLz5cbiAgICAgICAgPC9nPlxuICAgICAgICA8cGF0aCBkPVwiTSAxMS41LDMwIEMgMTcsMjcgMjcsMjcgMzIuNSwzMCBNIDExLjUsMzMuNSBDIDE3LDMwLjUgMjcsMzAuNSAzMi41LDMzLjUgTSAxMS41LDM3IEMgMTcsMzQgMjcsMzQgMzIuNSwzN1wiXG4gICAgICAgICAgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIke3BhbC5kZXRhaWx9XCIgc3Ryb2tlLXdpZHRoPVwiMS4zXCIgb3BhY2l0eT1cIjAuODJcIi8+XG4gICAgICAgICR7Y3Jlc3RNYXJrKDIyLjUsIDE5LjUsIDIuMil9XG4gICAgICBgO1xuICAgICAgYnJlYWs7XG4gIH1cblxuICBjb25zdCBkZWZzID0gYDxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD1cIiR7Z3JhZElkfVwiIHgxPVwiMCVcIiB5MT1cIjAlXCIgeDI9XCIxMDAlXCIgeTI9XCIxMDAlXCI+PHN0b3Agb2Zmc2V0PVwiMCVcIiBzdG9wLWNvbG9yPVwiJHtwYWwuZ3JhZFRvcH1cIi8+PHN0b3Agb2Zmc2V0PVwiMTAwJVwiIHN0b3AtY29sb3I9XCIke3BhbC5ncmFkQm90fVwiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz5gO1xuICByZXR1cm4gYDxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHZpZXdCb3g9XCIwIDAgNDUgNDVcIiB3aWR0aD1cIjkwXCIgaGVpZ2h0PVwiOTBcIj4ke2RlZnN9JHtib2R5fTwvc3ZnPmA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRQaWVjZURhdGFVcmwodHlwZTogUGllY2VUeXBlLCBjb2xvcjogQ29sb3IsIHNldElkOiBQaWVjZVNldElkID0gJ2NsYXNzaWMnKTogc3RyaW5nIHtcbiAgY29uc3Qgc3ZnID0gYnVpbGRQaWVjZVN2Zyh0eXBlLCBjb2xvciwgc2V0SWQpO1xuICByZXR1cm4gYGRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCR7ZW5jb2RlVVJJQ29tcG9uZW50KHN2Zyl9YDtcbn1cblxuZXhwb3J0IGNsYXNzIFBpZWNlU3ByaXRlQmFuayB7XG4gIHByaXZhdGUgaW1hZ2VzOiBNYXA8c3RyaW5nLCBIVE1MSW1hZ2VFbGVtZW50PiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBsb2FkZWRTZXRzOiBTZXQ8UGllY2VTZXRJZD4gPSBuZXcgU2V0KCk7XG4gIGFjdGl2ZVNldDogUGllY2VTZXRJZCA9ICdjbGFzc2ljJztcblxuICBhc3luYyBsb2FkU2V0KHNldElkOiBQaWVjZVNldElkKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkU2V0cy5oYXMoc2V0SWQpKSByZXR1cm47XG4gICAgY29uc3QgdHlwZXM6IFBpZWNlVHlwZVtdID0gWydwJywgJ24nLCAnYicsICdyJywgJ3EnLCAnayddO1xuICAgIGNvbnN0IGNvbG9yczogQ29sb3JbXSA9IFsndycsICdiJ107XG4gICAgY29uc3QgcHJvbWlzZXM6IFByb21pc2U8dm9pZD5bXSA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBjIG9mIGNvbG9ycykge1xuICAgICAgZm9yIChjb25zdCB0IG9mIHR5cGVzKSB7XG4gICAgICAgIGNvbnN0IGtleSA9IGAke3NldElkfV8ke2N9JHt0fWA7XG4gICAgICAgIGNvbnN0IGltZyA9IG5ldyBJbWFnZSgpO1xuICAgICAgICBjb25zdCB1cmwgPSBnZXRQaWVjZURhdGFVcmwodCwgYywgc2V0SWQpO1xuICAgICAgICBjb25zdCBwID0gbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUpID0+IHtcbiAgICAgICAgICBpbWcub25sb2FkID0gKCkgPT4gcmVzb2x2ZSgpO1xuICAgICAgICAgIGltZy5vbmVycm9yID0gKCkgPT4gcmVzb2x2ZSgpO1xuICAgICAgICB9KTtcbiAgICAgICAgaW1nLnNyYyA9IHVybDtcbiAgICAgICAgdGhpcy5pbWFnZXMuc2V0KGtleSwgaW1nKTtcbiAgICAgICAgcHJvbWlzZXMucHVzaChwKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBhd2FpdCBQcm9taXNlLmFsbChwcm9taXNlcyk7XG4gICAgdGhpcy5sb2FkZWRTZXRzLmFkZChzZXRJZCk7XG4gIH1cblxuICBhc3luYyBsb2FkQWxsKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFBJRUNFX1NFVFMubWFwKChzKSA9PiB0aGlzLmxvYWRTZXQocy5pZCkpKTtcbiAgfVxuXG4gIHNldEFjdGl2ZVNldChzZXRJZDogUGllY2VTZXRJZCk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlU2V0ID0gc2V0SWQ7XG4gICAgaWYgKCF0aGlzLmxvYWRlZFNldHMuaGFzKHNldElkKSkge1xuICAgICAgdGhpcy5sb2FkU2V0KHNldElkKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICB9XG5cbiAgZ2V0KHR5cGU6IFBpZWNlVHlwZSwgY29sb3I6IENvbG9yKTogSFRNTEltYWdlRWxlbWVudCB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIChcbiAgICAgIHRoaXMuaW1hZ2VzLmdldChgJHt0aGlzLmFjdGl2ZVNldH1fJHtjb2xvcn0ke3R5cGV9YCkgPz9cbiAgICAgIHRoaXMuaW1hZ2VzLmdldChgY2xhc3NpY18ke2NvbG9yfSR7dHlwZX1gKVxuICAgICk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBldmFsdWF0ZU1vdmVRdWFsaXR5LCBmaW5kQmVzdE1vdmUsIGZpbmRIaW50TW92ZSwgZ2V0Q29tcHV0ZXJTdGFnZVByb2ZpbGUgfSBmcm9tICcuL2FpJztcbmltcG9ydCB7IGF1ZGlvLCB0eXBlIENvYWNoVm9pY2VLaW5kIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBCb2FyZFJlbmRlcmVyIH0gZnJvbSAnLi9ib2FyZCc7XG5pbXBvcnQgeyBDaGVzc0VuZ2luZSwgUElFQ0VfVkFMVUVTLCBhbGdUb1NxLCBtb3ZlVG9VY2kgfSBmcm9tICcuL2NoZXNzJztcbmltcG9ydCB7XG4gIERBSUxZX1JFV0FSRFMsXG4gIGNvbXB1dGVEYWlseVN0cmVhayxcbiAgZm9ybWF0RGlzcGxheURhdGUsXG4gIGdldERhaWx5UHV6emxlLFxuICBnZXRMb2NhbERhdGVLZXksXG4gIGlzRGFpbHlSZXdhcmRVbmxvY2tlZCxcbiAgcmVjb3JkRGFpbHlTb2x2ZSxcbn0gZnJvbSAnLi9kYWlseSc7XG5pbXBvcnQgeyBMRVNTT05TIH0gZnJvbSAnLi9sZXNzb25zJztcbmltcG9ydCB7IFBJRUNFX1NFVFMsIFBpZWNlU3ByaXRlQmFuaywgZ2V0UGllY2VEYXRhVXJsLCBpc1BpZWNlU2V0VW5sb2NrZWQgfSBmcm9tICcuL3BpZWNlcyc7XG5pbXBvcnQgeyBCT0FSRF9USEVNRVMsIERFRkFVTFRfUFJFRlMsIGlzQm9hcmRUaGVtZVVubG9ja2VkLCBsb2FkUHJlZnMsIHNhdmVQcmVmcyB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgUFVaWkxFUyB9IGZyb20gJy4vcHV6emxlcyc7XG5pbXBvcnQgdHlwZSB7XG4gIEF1dG9Cb3RTcGVlZCxcbiAgQm9hcmRUaGVtZUlkLFxuICBDb2xvcixcbiAgRGFpbHlSZXdhcmREZWYsXG4gIERpZmZpY3VsdHksXG4gIEdhbWVNb2RlLFxuICBMZXNzb25EZWYsXG4gIE1hdGNoU3RhdHNTdW1tYXJ5LFxuICBNb3ZlLFxuICBQaWVjZVNldElkLFxuICBQaWVjZVR5cGUsXG4gIFB1enpsZURlZixcbiAgU2F2ZWRQcmVmcyxcbiAgU2lkZUNob2ljZSxcbiAgU3RhZ2VUaWVyLFxuICBVSVRoZW1lLFxufSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgVU5JQ09ERV9DQVBUVVJFRDogUmVjb3JkPFBpZWNlVHlwZSwgc3RyaW5nPiA9IHtcbiAgcTogJ1x1MjY1QicsXG4gIHI6ICdcdTI2NUMnLFxuICBiOiAnXHUyNjVEJyxcbiAgbjogJ1x1MjY1RScsXG4gIHA6ICdcdTI2NUYnLFxuICBrOiAnXHUyNjVBJyxcbn07XG5cbmNvbnN0IFRJRVJfTEFCRUw6IFJlY29yZDxTdGFnZVRpZXIsIHN0cmluZz4gPSB7XG4gIDE6ICdFYXN5JyxcbiAgMjogJ01lZGl1bScsXG4gIDM6ICdIYXJkJyxcbiAgNDogJ01hc3RlcicsXG4gIDU6ICdHcmFuZG1hc3RlcicsXG59O1xuXG5jb25zdCBUSUVSX0NMQVNTOiBSZWNvcmQ8U3RhZ2VUaWVyLCBzdHJpbmc+ID0ge1xuICAxOiAnZWFzeScsXG4gIDI6ICdtZWRpdW0nLFxuICAzOiAnaGFyZCcsXG4gIDQ6ICdtYXN0ZXInLFxuICA1OiAnZ3JhbmRtYXN0ZXInLFxufTtcblxuY2xhc3MgUm95YWxUYWN0aWNzQXBwIHtcbiAgcHJpdmF0ZSBlbmdpbmUgPSBuZXcgQ2hlc3NFbmdpbmUoKTtcbiAgcHJpdmF0ZSBzcHJpdGVzID0gbmV3IFBpZWNlU3ByaXRlQmFuaygpO1xuICBwcml2YXRlIGJvYXJkITogQm9hcmRSZW5kZXJlcjtcblxuICBwcml2YXRlIHByZWZzOiBTYXZlZFByZWZzID0ge1xuICAgIC4uLkRFRkFVTFRfUFJFRlMsXG4gICAgc29sdmVkUHV6emxlczogW10sXG4gICAgY29tcGxldGVkTGVzc29uczogW10sXG4gICAgZGFpbHlTb2x2ZWREYXRlczogW10sXG4gICAgZGFpbHlDbGFpbWVkTWlsZXN0b25lczogW10sXG4gIH07XG4gIHByaXZhdGUgc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ2dhbWVvdmVyJyA9ICd0aXRsZSc7XG4gIHByaXZhdGUgbW9kZTogR2FtZU1vZGUgPSAnY29tcHV0ZXInO1xuICBwcml2YXRlIGh1bWFuU2lkZTogQ29sb3IgPSAndyc7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG5cbiAgLy8gQUkgdHVybiBzY2hlZHVsaW5nIChkcml2ZW4gYnkgYWNjdW11bGF0b3Igc28gd2luZG93LmdhbWUuc2ltKCkgd29ya3MgZGV0ZXJtaW5pc3RpY2FsbHkpXG4gIHByaXZhdGUgYWlQZW5kaW5nVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBlbmRpbmdQcm9tb3Rpb246IHsgZnJvbTogbnVtYmVyOyB0bzogbnVtYmVyOyBtb3ZlczogTW92ZVtdOyB2aWFEcmFnOiBib29sZWFuIH0gfCBudWxsID0gbnVsbDtcblxuICAvLyBBdXRvLUJvdCBzdGF0ZSAocGxheXMgYm90aCBXaGl0ZSAmIEJsYWNrIHRvIGZpbmlzaCB0aGUgbWF0Y2gpXG4gIHByaXZhdGUgYXV0b0JvdEVuYWJsZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhdXRvQm90U3BlZWQ6IEF1dG9Cb3RTcGVlZCA9IDU7XG4gIHByaXZhdGUgYXV0b0JvdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhdXRvQm90TmV4dE1hdGNoVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGF1dG9Cb3ROZXh0QWR2YW5jZVN0YWdlID0gZmFsc2U7XG5cbiAgLy8gUHV6emxlIHN0YXRlXG4gIHByaXZhdGUgY3VycmVudFB1enpsZTogUHV6emxlRGVmID0gUFVaWkxFU1swXTtcbiAgcHJpdmF0ZSBwdXp6bGVTdGVwID0gMDtcbiAgcHJpdmF0ZSBwdXp6bGVTb2x2ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwdXp6bGVNaXN0YWtlTWFkZSA9IGZhbHNlO1xuICBwcml2YXRlIHB1enpsZUVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHB1enpsZVJlcGx5VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIERhaWx5IFB1enpsZSBzdGF0ZVxuICBwcml2YXRlIGRhaWx5RGF0ZU92ZXJyaWRlOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjdXJyZW50RGFpbHlQdXp6bGU6IFB1enpsZURlZiA9IGdldERhaWx5UHV6emxlKGdldExvY2FsRGF0ZUtleSgpKTtcbiAgcHJpdmF0ZSBkYWlseVN0ZXAgPSAwO1xuICBwcml2YXRlIGRhaWx5U29sdmVkU2Vzc2lvbiA9IGZhbHNlO1xuICBwcml2YXRlIGRhaWx5TWlzdGFrZU1hZGUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkYWlseVJlcGx5VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBlbmRpbmdSZXdhcmRNb2RhbDogRGFpbHlSZXdhcmREZWYgfCBudWxsID0gbnVsbDtcblxuICAvLyBQb3N0LW1hdGNoIHN0YXRpc3RpY3MgbG9nIChmb3IgUGxheSB2cyBDb21wdXRlciAmIFBhc3MgJiBQbGF5KVxuICBwcml2YXRlIG1hdGNoTW92ZUxvZzogQXJyYXk8eyBjb2xvcjogQ29sb3I7IGFjY3VyYWN5OiBudW1iZXI7IGlzQmx1bmRlcjogYm9vbGVhbiB9PiA9IFtdO1xuICBwcml2YXRlIGxhc3RNYXRjaFN0YXRzOiBNYXRjaFN0YXRzU3VtbWFyeSB8IG51bGwgPSBudWxsO1xuXG4gIC8vIEFtYmllbnQgdGFibGV0b3Agd29vZCBjcmVhayBzY2hlZHVsZXIgKGluIHNlY29uZHMpXG4gIHByaXZhdGUgYW1iaWVudENyZWFrVGltZXIgPSAxNCArIE1hdGgucmFuZG9tKCkgKiAxMDtcblxuICAvLyBHdWlkZWQgTGVzc29ucyBzdGF0ZSAobmFycmF0ZWQgYnkgQ29hY2ggUXVpbGwpXG4gIHByaXZhdGUgY3VycmVudExlc3NvbjogTGVzc29uRGVmID0gTEVTU09OU1swXTtcbiAgcHJpdmF0ZSBsZXNzb25TdGVwSW5kZXggPSAwO1xuICBwcml2YXRlIGxlc3NvblN0ZXBEb25lID0gZmFsc2U7XG4gIHByaXZhdGUgbGVzc29uUmVwbHlUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcGVuZGluZ0xlc3NvblJlcGx5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjb2FjaFNwZWFrUmVzZXRUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdENvYWNoVm9pY2VVcmw6IHN0cmluZyB8IHVuZGVmaW5lZCA9IHVuZGVmaW5lZDtcbiAgcHJpdmF0ZSBsYXN0Q29hY2hTcGVlY2hUZXh0ID0gJyc7XG5cbiAgLy8gRnJhbWUgbG9vcFxuICBwcml2YXRlIGxhc3RSYWYgPSAwO1xuXG4gIC8vIERPTSByZWZlcmVuY2VzXG4gIHByaXZhdGUgZWxUaXRsZVNjcmVlbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1zY3JlZW4nKSE7XG4gIHByaXZhdGUgZWxHYW1lU2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtc2NyZWVuJykhO1xuICBwcml2YXRlIGVsQ2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvYXJkLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIGVsU2V0dGluZ3NNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZXR0aW5ncy1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbExlc3NvbnNNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZXNzb25zLW1vZGFsJykhO1xuICBwcml2YXRlIGVsRGFpbHlSZXdhcmRzTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFpbHktcmV3YXJkcy1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbFJld2FyZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jld2FyZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbFByb21vT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcm9tby1vdmVybGF5JykhO1xuICBwcml2YXRlIGVsUHJvbW9DaG9pY2VzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Byb21vLWNob2ljZXMnKSE7XG4gIHByaXZhdGUgZWxHYW1lb3Zlck92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItb3ZlcmxheScpITtcblxuICBwcml2YXRlIGdldFRvZGF5RGF0ZUtleSgpOiBzdHJpbmcge1xuICAgIHJldHVybiB0aGlzLmRhaWx5RGF0ZU92ZXJyaWRlID8/IGdldExvY2FsRGF0ZUtleSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoRGFpbHlTdHJlYWtGcm9tQ2FsZW5kYXIoKTogeyBjdXJyZW50OiBudW1iZXI7IGJlc3Q6IG51bWJlcjsgc29sdmVkVG9kYXk6IGJvb2xlYW4gfSB7XG4gICAgY29uc3QgdG9kYXlLZXkgPSB0aGlzLmdldFRvZGF5RGF0ZUtleSgpO1xuICAgIGNvbnN0IHN0YXRzID0gY29tcHV0ZURhaWx5U3RyZWFrKFxuICAgICAgdGhpcy5wcmVmcy5kYWlseVNvbHZlZERhdGVzLFxuICAgICAgdG9kYXlLZXksXG4gICAgICB0aGlzLnByZWZzLmRhaWx5QmVzdFN0cmVha1xuICAgICk7XG4gICAgdGhpcy5wcmVmcy5kYWlseVN0cmVhayA9IHN0YXRzLmN1cnJlbnQ7XG4gICAgdGhpcy5wcmVmcy5kYWlseUJlc3RTdHJlYWsgPSBzdGF0cy5iZXN0O1xuICAgIHJldHVybiBzdGF0cztcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgdGhpcy5zcHJpdGVzLmxvYWRBbGwoKSxcbiAgICAgIGRvY3VtZW50LmZvbnRzPy5yZWFkeT8uY2F0Y2goKCkgPT4ge30pID8/IFByb21pc2UucmVzb2x2ZSgpLFxuICAgIF0pO1xuXG4gICAgdGhpcy5wcmVmcyA9IGF3YWl0IGxvYWRQcmVmcygpO1xuICAgIHRoaXMucmVmcmVzaERhaWx5U3RyZWFrRnJvbUNhbGVuZGFyKCk7XG5cbiAgICBpZiAoXG4gICAgICAhaXNQaWVjZVNldFVubG9ja2VkKFxuICAgICAgICB0aGlzLnByZWZzLnBpZWNlU2V0LFxuICAgICAgICB0aGlzLnByZWZzLnNvbHZlZFB1enpsZXMubGVuZ3RoLFxuICAgICAgICB0aGlzLnByZWZzLmRhaWx5QmVzdFN0cmVhayxcbiAgICAgICAgdGhpcy5wcmVmcy5kYWlseUNsYWltZWRNaWxlc3RvbmVzXG4gICAgICApXG4gICAgKSB7XG4gICAgICB0aGlzLnByZWZzLnBpZWNlU2V0ID0gJ2NsYXNzaWMnO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICAhaXNCb2FyZFRoZW1lVW5sb2NrZWQoXG4gICAgICAgIHRoaXMucHJlZnMuYm9hcmRUaGVtZSxcbiAgICAgICAgdGhpcy5wcmVmcy5kYWlseUJlc3RTdHJlYWssXG4gICAgICAgIHRoaXMucHJlZnMuZGFpbHlDbGFpbWVkTWlsZXN0b25lc1xuICAgICAgKVxuICAgICkge1xuICAgICAgdGhpcy5wcmVmcy5ib2FyZFRoZW1lID0gJ3dvb2QnO1xuICAgIH1cblxuICAgIHRoaXMuc3ByaXRlcy5zZXRBY3RpdmVTZXQodGhpcy5wcmVmcy5waWVjZVNldCk7XG4gICAgdGhpcy5hcHBseVRoZW1lKHRoaXMucHJlZnMudGhlbWUpO1xuICAgIGF1ZGlvLnNldE11c2ljRW5hYmxlZCh0aGlzLnByZWZzLm11c2ljRW5hYmxlZCk7XG4gICAgYXVkaW8uc2V0U2Z4RW5hYmxlZCh0aGlzLnByZWZzLnNmeEVuYWJsZWQpO1xuICAgIGF1ZGlvLnNldFZvaWNlRW5hYmxlZCh0aGlzLnByZWZzLnZvaWNlRW5hYmxlZCk7XG4gICAgYXVkaW8uc2V0Vm9pY2VWb2x1bWUodGhpcy5wcmVmcy52b2ljZVZvbHVtZSk7XG4gICAgYXVkaW8ub25Wb2ljZVN0YXRlQ2hhbmdlKChzcGVha2luZykgPT4gdGhpcy5zeW5jQ29hY2hWb2ljZVVJKHNwZWFraW5nKSk7XG5cbiAgICB0aGlzLmJvYXJkID0gbmV3IEJvYXJkUmVuZGVyZXIodGhpcy5lbENhbnZhcywgdGhpcy5zcHJpdGVzLCB7XG4gICAgICBvblNlbGVjdE1vdmU6IChmcm9tLCB0bywgdmlhRHJhZykgPT4gdGhpcy5oYW5kbGVCb2FyZE1vdmVBdHRlbXB0KGZyb20sIHRvLCB2aWFEcmFnKSxcbiAgICAgIGdldExlZ2FsVGFyZ2V0czogKHNxKSA9PiB0aGlzLmVuZ2luZS5nZXRMZWdhbE1vdmVzRnJvbShzcSksXG4gICAgICBjYW5JbnRlcmFjdFdpdGhTcXVhcmU6IChzcSkgPT4gdGhpcy5jYW5IdW1hblNlbGVjdChzcSksXG4gICAgICBvblBpZWNlUGlja3VwOiAoKSA9PiBhdWRpby5wbGF5UGllY2VQaWNrdXAoKSxcbiAgICAgIG9uUGllY2VEcmFnU3F1YXJlOiAoKSA9PiBhdWRpby5wbGF5UGllY2VEcmFnU2xpZGUoKSxcbiAgICB9KTtcbiAgICB0aGlzLmJvYXJkLnRoZW1lSWQgPSB0aGlzLnByZWZzLmJvYXJkVGhlbWU7XG5cbiAgICB0aGlzLmJpbmRVSSgpO1xuICAgIHRoaXMucmVuZGVyQm9hcmRTd2F0Y2hlcygpO1xuICAgIHRoaXMuc3luY1NldHRpbmdzVUkoKTtcbiAgICB0aGlzLnN5bmNUaXRsZVVJKCk7XG4gICAgdGhpcy5leHBvc2VXaW5kb3dIYW5kbGUoKTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCAoKSA9PiB0aGlzLmxheW91dEJvYXJkKCkpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsICgpID0+IGF1ZGlvLnVubG9jaygpLCB7IG9uY2U6IHRydWUgfSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoKSA9PiBhdWRpby51bmxvY2soKSwgeyBvbmNlOiB0cnVlIH0pO1xuXG4gICAgLy8gQXV0by1zYXZlIHZpYSBwaWxsb3dmb3J0IHN0b3JhZ2UgaWYgYXZhaWxhYmxlXG4gICAgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U/Lm9uQXV0b1NhdmU/LigoKSA9PiAoeyBydGNfcHJlZnNfdjE6IHRoaXMucHJlZnMgfSksIHtcbiAgICAgIGludGVydmFsTXM6IDE1MDAwLFxuICAgIH0pO1xuXG4gICAgdGhpcy5sYXlvdXRCb2FyZCgpO1xuICAgIHRoaXMubGFzdFJhZiA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgodCkgPT4gdGhpcy5sb29wKHQpKTtcbiAgfVxuXG4gIHByaXZhdGUgbG9vcChub3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHJhd0R0ID0gKG5vdyAtIHRoaXMubGFzdFJhZikgLyAxMDAwO1xuICAgIHRoaXMubGFzdFJhZiA9IG5vdztcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKE1hdGgubWF4KHJhd0R0LCAwKSwgMC4xKTtcblxuICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgIHRoaXMuc3RlcChkdCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmJvYXJkLnJlbmRlcih0aGlzLmVuZ2luZSk7XG4gICAgfVxuXG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCh0KSA9PiB0aGlzLmxvb3AodCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmJvYXJkLnRpY2soZHQpO1xuXG4gICAgLy8gU3VidGxlIGFtYmllbnQgd29vZGVuIHRhYmxldG9wIGNyZWFrIGR1cmluZyBjYWxtIGFjdGl2ZSBwbGF5IChwYXVzZWQgYXQgNXgvMTB4IEF1dG8tQm90KVxuICAgIGlmIChcbiAgICAgIHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiZcbiAgICAgICEodGhpcy5hdXRvQm90RW5hYmxlZCAmJiB0aGlzLmF1dG9Cb3RTcGVlZCA+PSA1KVxuICAgICkge1xuICAgICAgdGhpcy5hbWJpZW50Q3JlYWtUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmFtYmllbnRDcmVha1RpbWVyIDw9IDApIHtcbiAgICAgICAgYXVkaW8ucGxheUFtYmllbnRXb29kQ3JlYWsoKTtcbiAgICAgICAgdGhpcy5hbWJpZW50Q3JlYWtUaW1lciA9IDE1ICsgTWF0aC5yYW5kb20oKSAqIDEzO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFB1enpsZSB0aW1lclxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMubW9kZSA9PT0gJ3B1enpsZScgJiYgIXRoaXMucHV6emxlU29sdmVkKSB7XG4gICAgICBjb25zdCBwcmV2U2VjID0gTWF0aC5mbG9vcih0aGlzLnB1enpsZUVsYXBzZWQpO1xuICAgICAgdGhpcy5wdXp6bGVFbGFwc2VkICs9IGR0O1xuICAgICAgaWYgKE1hdGguZmxvb3IodGhpcy5wdXp6bGVFbGFwc2VkKSAhPT0gcHJldlNlYykge1xuICAgICAgICB0aGlzLnVwZGF0ZVB1enpsZVRpbWVyVUkoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBdXRvLUJvdCBjb250aW51b3VzIGludGVyLW1hdGNoIGFkdmFuY2UgKHBsYXlzIG5leHQgc3RhZ2UvbWF0Y2ggYXV0b21hdGljYWxseSlcbiAgICBpZiAodGhpcy5hdXRvQm90RW5hYmxlZCAmJiB0aGlzLmF1dG9Cb3ROZXh0TWF0Y2hUaW1lciAhPT0gbnVsbCAmJiB0aGlzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5hdXRvQm90TmV4dE1hdGNoVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5hdXRvQm90TmV4dE1hdGNoVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmF1dG9Cb3ROZXh0TWF0Y2hUaW1lciA9IG51bGw7XG4gICAgICAgIHRoaXMuY29udGludWVBdXRvQm90TmV4dE1hdGNoKCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQXV0by1Cb3QgbW92ZSBzY2hlZHVsZXJcbiAgICBpZiAodGhpcy5hdXRvQm90RW5hYmxlZCAmJiB0aGlzLmF1dG9Cb3RUaW1lciAhPT0gbnVsbCAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmF1dG9Cb3RUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmF1dG9Cb3RUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuYXV0b0JvdFRpbWVyID0gbnVsbDtcbiAgICAgICAgdGhpcy5leGVjdXRlQXV0b0JvdE1vdmUoKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuYWlQZW5kaW5nVGltZXIgIT09IG51bGwgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgLy8gTm9ybWFsIFBsYXkgdnMgQ29tcHV0ZXIgQUkgbW92ZVxuICAgICAgdGhpcy5haVBlbmRpbmdUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmFpUGVuZGluZ1RpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5haVBlbmRpbmdUaW1lciA9IG51bGw7XG4gICAgICAgIHRoaXMuZXhlY3V0ZUFpTW92ZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIERlbGF5ZWQgcHV6emxlIG9wcG9uZW50IHJlcGx5XG4gICAgaWYgKHRoaXMucHV6emxlUmVwbHlUaW1lciAhPT0gbnVsbCAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnB1enpsZVJlcGx5VGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5wdXp6bGVSZXBseVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5wdXp6bGVSZXBseVRpbWVyID0gbnVsbDtcbiAgICAgICAgdGhpcy5leGVjdXRlUHV6emxlT3Bwb25lbnRSZXBseSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIERlbGF5ZWQgZGFpbHkgcHV6emxlIG9wcG9uZW50IHJlcGx5XG4gICAgaWYgKHRoaXMuZGFpbHlSZXBseVRpbWVyICE9PSBudWxsICYmIHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZGFpbHlSZXBseVRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuZGFpbHlSZXBseVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5kYWlseVJlcGx5VGltZXIgPSBudWxsO1xuICAgICAgICB0aGlzLmV4ZWN1dGVEYWlseU9wcG9uZW50UmVwbHkoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEZWxheWVkIGxlc3NvbiBvcHBvbmVudCByZXBseVxuICAgIGlmICh0aGlzLmxlc3NvblJlcGx5VGltZXIgIT09IG51bGwgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5sZXNzb25SZXBseVRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMubGVzc29uUmVwbHlUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMubGVzc29uUmVwbHlUaW1lciA9IG51bGw7XG4gICAgICAgIHRoaXMuZXhlY3V0ZUxlc3Nvbk9wcG9uZW50UmVwbHkoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnJlbnRTdGFnZUluZm8oKTogeyBzdGFnZTogbnVtYmVyOyB0aWVyOiBTdGFnZVRpZXIgfSB7XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ3B1enpsZScpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN0YWdlOiB0aGlzLnByZWZzLmN1cnJlbnRQdXp6bGVJbmRleCArIDEsXG4gICAgICAgIHRpZXI6IHRoaXMuY3VycmVudFB1enpsZS5kaWZmaWN1bHR5LFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2RhaWx5Jykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3RhZ2U6IHRoaXMuY3VycmVudERhaWx5UHV6emxlLmlkLFxuICAgICAgICB0aWVyOiB0aGlzLmN1cnJlbnREYWlseVB1enpsZS5kaWZmaWN1bHR5LFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2xlc3NvbicpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN0YWdlOiB0aGlzLnByZWZzLmN1cnJlbnRMZXNzb25JbmRleCArIDEsXG4gICAgICAgIHRpZXI6IHRoaXMuY3VycmVudExlc3Nvbi5kaWZmaWN1bHR5LFxuICAgICAgfTtcbiAgICB9XG4gICAgY29uc3QgcHJvZmlsZSA9IGdldENvbXB1dGVyU3RhZ2VQcm9maWxlKHRoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSk7XG4gICAgcmV0dXJuIHsgc3RhZ2U6IHByb2ZpbGUuc3RhZ2UsIHRpZXI6IHByb2ZpbGUudGllciB9O1xuICB9XG5cbiAgcHJpdmF0ZSBleHBvc2VXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3QgaW5mbyA9IHRoaXMuZ2V0Q3VycmVudFN0YWdlSW5mbygpO1xuICAgIGNvbnN0IGRhaWx5U3RhdHMgPSB0aGlzLnJlZnJlc2hEYWlseVN0cmVha0Zyb21DYWxlbmRhcigpO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgICAgbW9kZTogdGhpcy5tb2RlLFxuICAgICAgICBzY29yZTogdGhpcy5wcmVmcy5wdXp6bGVQb2ludHMsXG4gICAgICAgIGxpdmVzOiAxLFxuICAgICAgICB0dXJuOiB0aGlzLmVuZ2luZS50dXJuLFxuICAgICAgICBtb3ZlQ291bnQ6IHRoaXMuZW5naW5lLmhpc3RvcnkubGVuZ3RoLFxuICAgICAgICBzdGFnZTogaW5mby5zdGFnZSxcbiAgICAgICAgc3RhZ2VEaWZmaWN1bHR5OiBpbmZvLnRpZXIsXG4gICAgICAgIGNvbXB1dGVyU3RhZ2U6IHRoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSxcbiAgICAgICAgcHV6emxlSW5kZXg6IHRoaXMucHJlZnMuY3VycmVudFB1enpsZUluZGV4LFxuICAgICAgICBwdXp6bGVQb2ludHM6IHRoaXMucHJlZnMucHV6emxlUG9pbnRzLFxuICAgICAgICBzb2x2ZWRQdXp6bGVzQ291bnQ6IHRoaXMucHJlZnMuc29sdmVkUHV6emxlcy5sZW5ndGgsXG4gICAgICAgIHBpZWNlU2V0OiB0aGlzLnByZWZzLnBpZWNlU2V0LFxuICAgICAgICBib2FyZFRoZW1lOiB0aGlzLnByZWZzLmJvYXJkVGhlbWUsXG4gICAgICAgIGxlc3NvbkluZGV4OiB0aGlzLnByZWZzLmN1cnJlbnRMZXNzb25JbmRleCxcbiAgICAgICAgY29tcGxldGVkTGVzc29uczogdGhpcy5wcmVmcy5jb21wbGV0ZWRMZXNzb25zLmxlbmd0aCxcbiAgICAgICAgZGFpbHlEYXRlOiB0aGlzLmdldFRvZGF5RGF0ZUtleSgpLFxuICAgICAgICBkYWlseVNvbHZlZFRvZGF5OiBkYWlseVN0YXRzLnNvbHZlZFRvZGF5LFxuICAgICAgICBkYWlseVN0cmVhazogZGFpbHlTdGF0cy5jdXJyZW50LFxuICAgICAgICBkYWlseUJlc3RTdHJlYWs6IGRhaWx5U3RhdHMuYmVzdCxcbiAgICAgICAgZGFpbHlQdXp6bGVJZDogdGhpcy5jdXJyZW50RGFpbHlQdXp6bGUuaWQsXG4gICAgICAgIG1hdGNoU3RhdHM6IHRoaXMubGFzdE1hdGNoU3RhdHMsXG4gICAgICAgIHN0YXR1czogJ3BsYXlpbmcnLFxuICAgICAgICBhdXRvQm90RW5hYmxlZDogdGhpcy5hdXRvQm90RW5hYmxlZCxcbiAgICAgICAgYXV0b0JvdFNwZWVkOiB0aGlzLmF1dG9Cb3RTcGVlZCxcbiAgICAgICAgcGxheWVyOiB7IHg6IDAsIHk6IDAsIHNpZGU6IHRoaXMuaHVtYW5TaWRlIH0sXG4gICAgICB9LFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjAxNikpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgdGhpcy5zdGVwKGR0KTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICd0aXRsZScpIHtcbiAgICAgICAgICB0aGlzLmJvYXJkLnJlbmRlcih0aGlzLmVuZ2luZSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB9LFxuICAgICAgc3RhcnRNb2RlOiAobTogR2FtZU1vZGUpID0+IHRoaXMuc3RhcnRNb2RlKG0pLFxuICAgICAgc2V0VGhlbWU6ICh0OiBVSVRoZW1lKSA9PiB0aGlzLnNldFRoZW1lKHQpLFxuICAgICAgc2V0Qm9hcmRUaGVtZTogKGJ0OiBCb2FyZFRoZW1lSWQpID0+IHRoaXMuc2V0Qm9hcmRUaGVtZShidCksXG4gICAgICBzZXRQaWVjZVNldDogKHBzOiBQaWVjZVNldElkKSA9PiB0aGlzLnNldFBpZWNlU2V0KHBzKSxcbiAgICAgIHNldEF1dG9Cb3Q6IChlbmFibGVkOiBib29sZWFuLCBzcGVlZD86IEF1dG9Cb3RTcGVlZCkgPT4gdGhpcy5zZXRBdXRvQm90KGVuYWJsZWQsIHNwZWVkKSxcbiAgICAgIGxvYWRQdXp6bGU6IChpbmRleDogbnVtYmVyKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLm1vZGUgIT09ICdwdXp6bGUnIHx8IHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLnByZWZzLmN1cnJlbnRQdXp6bGVJbmRleCA9IGluZGV4O1xuICAgICAgICAgIHRoaXMuc3RhcnRNb2RlKCdwdXp6bGUnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmxvYWRQdXp6bGUoaW5kZXgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgbG9hZExlc3NvbjogKGluZGV4OiBudW1iZXIpID0+IHtcbiAgICAgICAgaWYgKHRoaXMubW9kZSAhPT0gJ2xlc3NvbicgfHwgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMucHJlZnMuY3VycmVudExlc3NvbkluZGV4ID0gaW5kZXg7XG4gICAgICAgICAgdGhpcy5zdGFydE1vZGUoJ2xlc3NvbicpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMubG9hZExlc3NvbihpbmRleCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBzZXREYWlseURhdGVPdmVycmlkZTogKGRhdGVLZXk6IHN0cmluZyB8IG51bGwpID0+IHtcbiAgICAgICAgdGhpcy5kYWlseURhdGVPdmVycmlkZSA9IGRhdGVLZXk7XG4gICAgICAgIHRoaXMucmVmcmVzaERhaWx5U3RyZWFrRnJvbUNhbGVuZGFyKCk7XG4gICAgICAgIHRoaXMuc3luY1RpdGxlVUkoKTtcbiAgICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ2RhaWx5JyAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5sb2FkRGFpbHlQdXp6bGUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmN1cnJlbnREYWlseVB1enpsZSA9IGdldERhaWx5UHV6emxlKHRoaXMuZ2V0VG9kYXlEYXRlS2V5KCkpO1xuICAgICAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwbGF5VWNpTW92ZTogKHVjaTogc3RyaW5nKTogYm9vbGVhbiA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHVjaS5sZW5ndGggPCA0KSByZXR1cm4gZmFsc2U7XG4gICAgICAgIGNvbnN0IGZyb20gPSBhbGdUb1NxKHVjaS5zbGljZSgwLCAyKSk7XG4gICAgICAgIGNvbnN0IHRvID0gYWxnVG9TcSh1Y2kuc2xpY2UoMiwgNCkpO1xuICAgICAgICBjb25zdCBwcm9tbyA9IHVjaS5sZW5ndGggPiA0ID8gKHVjaVs0XS50b0xvd2VyQ2FzZSgpIGFzIFBpZWNlVHlwZSkgOiB1bmRlZmluZWQ7XG4gICAgICAgIGNvbnN0IGxlZ2FsID0gdGhpcy5lbmdpbmUuZ2V0TGVnYWxNb3Zlc0Zyb20oZnJvbSkuZmluZChcbiAgICAgICAgICAobSkgPT4gbS50byA9PT0gdG8gJiYgKG0ucHJvbW90aW9uID8/IHVuZGVmaW5lZCkgPT09IHByb21vXG4gICAgICAgICk7XG4gICAgICAgIGlmICghbGVnYWwpIHJldHVybiBmYWxzZTtcbiAgICAgICAgdGhpcy5jb21taXRIdW1hbk1vdmUobGVnYWwsIGZhbHNlKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9LFxuICAgIH07XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1dpbmRvd1N0YXRlKCk6IHZvaWQge1xuICAgIGlmICghd2luZG93LmdhbWUpIHJldHVybjtcbiAgICBjb25zdCByZXMgPSB0aGlzLmVuZ2luZS5nZXRHYW1lUmVzdWx0KCk7XG4gICAgY29uc3QgaW5mbyA9IHRoaXMuZ2V0Q3VycmVudFN0YWdlSW5mbygpO1xuICAgIGNvbnN0IGRhaWx5U3RhdHMgPSB0aGlzLnJlZnJlc2hEYWlseVN0cmVha0Zyb21DYWxlbmRhcigpO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnNjcmVlbiA9IHRoaXMuc2NyZWVuO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLm1vZGUgPSB0aGlzLm1vZGU7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NvcmUgPSB0aGlzLnByZWZzLnB1enpsZVBvaW50cztcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS50dXJuID0gdGhpcy5lbmdpbmUudHVybjtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5tb3ZlQ291bnQgPSB0aGlzLmVuZ2luZS5oaXN0b3J5Lmxlbmd0aDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zdGFnZSA9IGluZm8uc3RhZ2U7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc3RhZ2VEaWZmaWN1bHR5ID0gaW5mby50aWVyO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmNvbXB1dGVyU3RhZ2UgPSB0aGlzLnByZWZzLmNvbXB1dGVyU3RhZ2U7XG4gICAgd2luZG93LmdhbWUuc3RhdGUucHV6emxlSW5kZXggPSB0aGlzLnByZWZzLmN1cnJlbnRQdXp6bGVJbmRleDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5wdXp6bGVQb2ludHMgPSB0aGlzLnByZWZzLnB1enpsZVBvaW50cztcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zb2x2ZWRQdXp6bGVzQ291bnQgPSB0aGlzLnByZWZzLnNvbHZlZFB1enpsZXMubGVuZ3RoO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnBpZWNlU2V0ID0gdGhpcy5wcmVmcy5waWVjZVNldDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5ib2FyZFRoZW1lID0gdGhpcy5wcmVmcy5ib2FyZFRoZW1lO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmxlc3NvbkluZGV4ID0gdGhpcy5wcmVmcy5jdXJyZW50TGVzc29uSW5kZXg7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuY29tcGxldGVkTGVzc29ucyA9IHRoaXMucHJlZnMuY29tcGxldGVkTGVzc29ucy5sZW5ndGg7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuZGFpbHlEYXRlID0gdGhpcy5nZXRUb2RheURhdGVLZXkoKTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5kYWlseVNvbHZlZFRvZGF5ID0gZGFpbHlTdGF0cy5zb2x2ZWRUb2RheTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5kYWlseVN0cmVhayA9IGRhaWx5U3RhdHMuY3VycmVudDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5kYWlseUJlc3RTdHJlYWsgPSBkYWlseVN0YXRzLmJlc3Q7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuZGFpbHlQdXp6bGVJZCA9IHRoaXMuY3VycmVudERhaWx5UHV6emxlLmlkO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLm1hdGNoU3RhdHMgPSB0aGlzLmxhc3RNYXRjaFN0YXRzO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnN0YXR1cyA9IHJlcy5zdGF0dXM7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuYXV0b0JvdEVuYWJsZWQgPSB0aGlzLmF1dG9Cb3RFbmFibGVkO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmF1dG9Cb3RTcGVlZCA9IHRoaXMuYXV0b0JvdFNwZWVkO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnBsYXllciA9IHsgeDogMCwgeTogMCwgc2lkZTogdGhpcy5odW1hblNpZGUgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0Qm9hcmQoKTogdm9pZCB7XG4gICAgY29uc3QgdncgPSB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCB2aCA9IHdpbmRvdy5pbm5lckhlaWdodDtcbiAgICBjb25zdCBpc1dpZGUgPSB2dyA+IDg0MCAmJiB2dyAvIHZoID4gMS4xMTtcblxuICAgIGxldCBtYXhXOiBudW1iZXI7XG4gICAgbGV0IG1heEg6IG51bWJlcjtcblxuICAgIGlmIChpc1dpZGUpIHtcbiAgICAgIG1heFcgPSB2dyAtIDMxMCAtIDY0O1xuICAgICAgbWF4SCA9IHZoIC0gMTk1O1xuICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ3B1enpsZScpIG1heEggLT0gNDg7XG4gICAgfSBlbHNlIHtcbiAgICAgIG1heFcgPSBNYXRoLm1pbih2dyAtIDI0LCA1MjApO1xuICAgICAgLy8gUmVzZXJ2ZSBzcGFjZSBmb3IgdG9wYmFyLCBiYW5uZXIvc3RyaXAsIHBsYXllciBiYXJzLCBhbmQgbW9iaWxlIGNvbnRyb2xzXG4gICAgICBjb25zdCBjaHJvbWVIID1cbiAgICAgICAgdGhpcy5tb2RlID09PSAnbGVzc29uJ1xuICAgICAgICAgID8gMjg2XG4gICAgICAgICAgOiB0aGlzLm1vZGUgPT09ICdkYWlseSdcbiAgICAgICAgICAgID8gMjc0XG4gICAgICAgICAgICA6IHRoaXMubW9kZSA9PT0gJ3B1enpsZSdcbiAgICAgICAgICAgICAgPyAyNThcbiAgICAgICAgICAgICAgOiAyOTI7XG4gICAgICBtYXhIID0gdmggLSBjaHJvbWVIO1xuICAgIH1cblxuICAgIGNvbnN0IHNpemUgPSBNYXRoLm1heCgyMjAsIE1hdGgubWluKG1heFcsIG1heEgsIDYwMCkpO1xuICAgIHRoaXMuYm9hcmQucmVzaXplKHNpemUpO1xuXG4gICAgLy8gTWF0Y2ggcGxheWVyIGJhcnMgJiBiYW5uZXJzIHdpZHRoIGNsZWFubHkgdG8gdGhlIGJvYXJkIHdpZHRoXG4gICAgY29uc3QgY29sID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmJvYXJkLWNvbHVtbicpIGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoY29sKSB7XG4gICAgICBjb2wuc3R5bGUud2lkdGggPSBgJHtzaXplICsgNH1weGA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmJvYXJkLnJlbmRlcih0aGlzLmVuZ2luZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kVUkoKTogdm9pZCB7XG4gICAgLy8gVGl0bGUgc2NyZWVuIGRpZmZpY3VsdHkgJiBzaWRlIHNlbGVjdG9yc1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJyNzZWctZGlmZmljdWx0eSAuc2VnLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICBjb25zdCB2YWwgPSAoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LnZhbCBhcyBEaWZmaWN1bHR5O1xuICAgICAgICB0aGlzLnByZWZzLmRpZmZpY3VsdHkgPSB2YWw7XG4gICAgICAgIHRoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSA9IHZhbCA9PT0gJ2JlZ2lubmVyJyA/IDEgOiB2YWwgPT09ICdpbnRlcm1lZGlhdGUnID8gMiA6IDM7XG4gICAgICAgIHNhdmVQcmVmcyh0aGlzLnByZWZzKTtcbiAgICAgICAgdGhpcy5zeW5jVGl0bGVVSSgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcjc2VnLXNpZGUgLnNlZy1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgY29uc3QgdmFsID0gKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC52YWwgYXMgU2lkZUNob2ljZTtcbiAgICAgICAgdGhpcy5wcmVmcy5zaWRlQ2hvaWNlID0gdmFsO1xuICAgICAgICBzYXZlUHJlZnModGhpcy5wcmVmcyk7XG4gICAgICAgIHRoaXMuc3luY1RpdGxlVUkoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gVGl0bGUgbW9kZSBidXR0b25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWNvbXB1dGVyJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc3RhcnRNb2RlKCdjb21wdXRlcicpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGFpbHktcHV6emxlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc3RhcnRNb2RlKCdkYWlseScpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGVzc29ucycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnN0YXJ0TW9kZSgnbGVzc29uJyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXNzLXBsYXknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zdGFydE1vZGUoJ3Bhc3NwbGF5Jyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wdXp6bGVzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc3RhcnRNb2RlKCdwdXp6bGUnKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW9wZW4tc2V0dGluZ3MnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuU2V0dGluZ3MoKTtcbiAgICB9KTtcblxuICAgIC8vIFRoZW1lICYgTXVzaWMgdG9nZ2xlcyAodGl0bGUgKyBnYW1lKVxuICAgIGNvbnN0IHRvZ2dsZVRoZW1lID0gKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2V0VGhlbWUodGhpcy5wcmVmcy50aGVtZSA9PT0gJ2RhcmsnID8gJ2xpZ2h0JyA6ICdkYXJrJyk7XG4gICAgfTtcbiAgICBjb25zdCB0b2dnbGVNdXNpYyA9ICgpID0+IHtcbiAgICAgIHRoaXMucHJlZnMubXVzaWNFbmFibGVkID0gIXRoaXMucHJlZnMubXVzaWNFbmFibGVkO1xuICAgICAgYXVkaW8uc2V0TXVzaWNFbmFibGVkKHRoaXMucHJlZnMubXVzaWNFbmFibGVkKTtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICBzYXZlUHJlZnModGhpcy5wcmVmcyk7XG4gICAgICB0aGlzLnN5bmNTZXR0aW5nc1VJKCk7XG4gICAgfTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtdGhlbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0b2dnbGVUaGVtZSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nYW1lLXRoZW1lJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdG9nZ2xlVGhlbWUpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdGl0bGUtbXVzaWMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0b2dnbGVNdXNpYyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nYW1lLW11c2ljJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdG9nZ2xlTXVzaWMpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2FtZS1zZXR0aW5ncycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5TZXR0aW5ncygpO1xuICAgIH0pO1xuXG4gICAgLy8gTmF2aWdhdGlvbiAmIGdhbWUgYWN0aW9uc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYmFjay1tZW51JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2hvd1RpdGxlKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nYW1lb3Zlci1tZW51JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2hvd1RpdGxlKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LXN0YWdlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSA9IE1hdGgubWluKDEwLCB0aGlzLnByZWZzLmNvbXB1dGVyU3RhZ2UgKyAxKTtcbiAgICAgIHNhdmVQcmVmcyh0aGlzLnByZWZzKTtcbiAgICAgIHRoaXMuc3RhcnRNb2RlKCdjb21wdXRlcicpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheS1hZ2FpbicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnN0YXJ0TW9kZSh0aGlzLm1vZGUpO1xuICAgIH0pO1xuXG4gICAgLy8gSGludCAvIFVuZG8gLyBGbGlwIC8gUmVzdGFydFxuICAgIGNvbnN0IGRvSGludCA9ICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnRyaWdnZXJIaW50KCk7XG4gICAgfTtcbiAgICBjb25zdCBkb1VuZG8gPSAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5oYW5kbGVVbmRvKCk7XG4gICAgfTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGludCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGRvSGludCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zaWRlLWhpbnQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBkb0hpbnQpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdW5kbycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGRvVW5kbyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zaWRlLXVuZG8nKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBkb1VuZG8pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zaWRlLWZsaXAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5ib2FyZC5mbGlwcGVkID0gIXRoaXMuYm9hcmQuZmxpcHBlZDtcbiAgICAgIHRoaXMudXBkYXRlUGxheWVyQmFycygpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2lkZS1yZXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc3RhcnRNb2RlKHRoaXMubW9kZSk7XG4gICAgfSk7XG5cbiAgICAvLyBBdXRvLUJvdCB0b2dnbGUgJiBzcGVlZCBjb250cm9scyAoZGVza3RvcCArIG1vYmlsZSlcbiAgICBjb25zdCB0b2dnbGVBdXRvQm90ID0gKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2V0QXV0b0JvdCghdGhpcy5hdXRvQm90RW5hYmxlZCk7XG4gICAgfTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNpZGUtYXV0b2JvdCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRvZ2dsZUF1dG9Cb3QpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbW9iaWxlLWF1dG9ib3QnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0b2dnbGVBdXRvQm90KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5hdXRvYm90LXNwZWVkcyAuc3BlZWQtYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgIGNvbnN0IHNwZWVkID0gTnVtYmVyKChidG4gYXMgSFRNTEVsZW1lbnQpLmRhdGFzZXQuc3BlZWQpIGFzIEF1dG9Cb3RTcGVlZDtcbiAgICAgICAgaWYgKHNwZWVkID09PSAxIHx8IHNwZWVkID09PSA1IHx8IHNwZWVkID09PSAxMCkge1xuICAgICAgICAgIC8vIFNlbGVjdGluZyBhIHNwZWVkIHVwZGF0ZXMgc3BlZWQgYW5kIGFjdGl2YXRlcyBBdXRvLUJvdCBpZiBub3QgYWxyZWFkeSBydW5uaW5nXG4gICAgICAgICAgdGhpcy5zZXRBdXRvQm90KHRydWUsIHNwZWVkKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBQdXp6bGUgY29udHJvbHNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXB1enpsZS1oaW50JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgZG9IaW50KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXB1enpsZS1uZXh0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuYWR2YW5jZVB1enpsZSgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcHV6emxlLXJldHJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMubG9hZFB1enpsZSh0aGlzLnByZWZzLmN1cnJlbnRQdXp6bGVJbmRleCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wdXp6bGUtc2tpcCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmFkdmFuY2VQdXp6bGUoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXB1enpsZS1za2lucycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5TZXR0aW5ncygpO1xuICAgIH0pO1xuXG4gICAgLy8gRGFpbHkgUHV6emxlIGNvbnRyb2xzXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kYWlseS1oaW50Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgZG9IaW50KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRhaWx5LXNpZGUtaGludCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGRvSGludCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kYWlseS1yZXRyeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmxvYWREYWlseVB1enpsZSgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGFpbHktcmV0cnktYmFyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMubG9hZERhaWx5UHV6emxlKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kYWlseS1jdXN0b21pc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuU2V0dGluZ3MoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRhaWx5LXJld2FyZHMtbW9iaWxlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMub3BlbkRhaWx5UmV3YXJkc01vZGFsKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1kYWlseS1yZXdhcmRzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VEYWlseVJld2FyZHNNb2RhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGFpbHktcmV3YXJkcy1kb25lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VEYWlseVJld2FyZHNNb2RhbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGFpbHktcmV3YXJkcy1jdXN0b21pc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZURhaWx5UmV3YXJkc01vZGFsKCk7XG4gICAgICB0aGlzLm9wZW5TZXR0aW5ncygpO1xuICAgIH0pO1xuICAgIHRoaXMuZWxEYWlseVJld2FyZHNNb2RhbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMuZWxEYWlseVJld2FyZHNNb2RhbCkgdGhpcy5jbG9zZURhaWx5UmV3YXJkc01vZGFsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBDZWxlYnJhdG9yeSBTdHJlYWsgUmV3YXJkIG1vZGFsIGNvbnRyb2xzXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXdhcmQtZXF1aXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgaWYgKHRoaXMucGVuZGluZ1Jld2FyZE1vZGFsKSB7XG4gICAgICAgIGlmICh0aGlzLnBlbmRpbmdSZXdhcmRNb2RhbC5raW5kID09PSAnYm9hcmQnKSB7XG4gICAgICAgICAgdGhpcy5zZXRCb2FyZFRoZW1lKHRoaXMucGVuZGluZ1Jld2FyZE1vZGFsLnRhcmdldElkIGFzIEJvYXJkVGhlbWVJZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zZXRQaWVjZVNldCh0aGlzLnBlbmRpbmdSZXdhcmRNb2RhbC50YXJnZXRJZCBhcyBQaWVjZVNldElkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5jbG9zZVJld2FyZE1vZGFsKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXdhcmQtY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZVJld2FyZE1vZGFsKCk7XG4gICAgfSk7XG4gICAgdGhpcy5lbFJld2FyZE1vZGFsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5lbFJld2FyZE1vZGFsKSB0aGlzLmNsb3NlUmV3YXJkTW9kYWwoKTtcbiAgICB9KTtcblxuICAgIC8vIEd1aWRlZCBMZXNzb25zIGNvbnRyb2xzXG4gICAgY29uc3QgZG9MZXNzb25UaXAgPSAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy50cmlnZ2VyTGVzc29uVGlwKCk7XG4gICAgfTtcbiAgICBjb25zdCBkb1ZvaWNlVG9nZ2xlID0gKCkgPT4ge1xuICAgICAgdGhpcy50b2dnbGVDb2FjaFZvaWNlUmVwbGF5KCk7XG4gICAgfTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlc3Nvbi10aXAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBkb0xlc3NvblRpcCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zaWRlLWxlc3Nvbi10aXAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBkb0xlc3NvblRpcCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zaWRlLWxlc3Nvbi12b2ljZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGRvVm9pY2VUb2dnbGUpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGVzc29uLXZvaWNlLW1vYmlsZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGRvVm9pY2VUb2dnbGUpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2lkZS1sZXNzb24tcmV0cnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5sb2FkTGVzc29uU3RlcCh0aGlzLmxlc3NvblN0ZXBJbmRleCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZXNzb24tbmV4dCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmFkdmFuY2VMZXNzb25TdGVwKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZXNzb24tbGlzdCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5MZXNzb25zTW9kYWwoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWxlc3NvbnMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZUxlc3NvbnNNb2RhbCgpO1xuICAgIH0pO1xuICAgIHRoaXMuZWxMZXNzb25zTW9kYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLmVsTGVzc29uc01vZGFsKSB0aGlzLmNsb3NlTGVzc29uc01vZGFsKCk7XG4gICAgfSk7XG5cbiAgICAvLyBTZXR0aW5ncyBtb2RhbCBjb250cm9sc1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJyNtb2RhbC10aGVtZS1zZWcgLnNlZy1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgY29uc3QgdCA9IChidG4gYXMgSFRNTEVsZW1lbnQpLmRhdGFzZXQudGhlbWUgYXMgVUlUaGVtZTtcbiAgICAgICAgdGhpcy5zZXRUaGVtZSh0KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgY29uc3QgY2hrVm9pY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hrLXZvaWNlJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgICBjb25zdCBybmdWb2ljZVZvbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdybmctdm9pY2Utdm9sJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgICBjb25zdCBjaGtNdXNpYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstbXVzaWMnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICAgIGNvbnN0IGNoa1NmeCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstc2Z4JykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgICBjb25zdCBjaGtBdXRvRmxpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstYXV0b2ZsaXAnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICAgIGNvbnN0IGNoa0F1dG9GbGlwU2lkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstYXV0b2ZsaXAtc2lkZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG5cbiAgICBjaGtWb2ljZS5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiB7XG4gICAgICB0aGlzLnByZWZzLnZvaWNlRW5hYmxlZCA9IGNoa1ZvaWNlLmNoZWNrZWQ7XG4gICAgICBhdWRpby5zZXRWb2ljZUVuYWJsZWQodGhpcy5wcmVmcy52b2ljZUVuYWJsZWQpO1xuICAgICAgc2F2ZVByZWZzKHRoaXMucHJlZnMpO1xuICAgICAgdGhpcy5zeW5jU2V0dGluZ3NVSSgpO1xuICAgIH0pO1xuICAgIHJuZ1ZvaWNlVm9sLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgY29uc3Qgdm9sID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgTnVtYmVyKHJuZ1ZvaWNlVm9sLnZhbHVlKSAvIDEwMCkpO1xuICAgICAgdGhpcy5wcmVmcy52b2ljZVZvbHVtZSA9IHZvbDtcbiAgICAgIGF1ZGlvLnNldFZvaWNlVm9sdW1lKHZvbCk7XG4gICAgICBzYXZlUHJlZnModGhpcy5wcmVmcyk7XG4gICAgfSk7XG4gICAgY2hrTXVzaWMuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5wcmVmcy5tdXNpY0VuYWJsZWQgPSBjaGtNdXNpYy5jaGVja2VkO1xuICAgICAgYXVkaW8uc2V0TXVzaWNFbmFibGVkKHRoaXMucHJlZnMubXVzaWNFbmFibGVkKTtcbiAgICAgIHNhdmVQcmVmcyh0aGlzLnByZWZzKTtcbiAgICAgIHRoaXMuc3luY1NldHRpbmdzVUkoKTtcbiAgICB9KTtcbiAgICBjaGtTZnguYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5wcmVmcy5zZnhFbmFibGVkID0gY2hrU2Z4LmNoZWNrZWQ7XG4gICAgICBhdWRpby5zZXRTZnhFbmFibGVkKHRoaXMucHJlZnMuc2Z4RW5hYmxlZCk7XG4gICAgICBzYXZlUHJlZnModGhpcy5wcmVmcyk7XG4gICAgfSk7XG4gICAgY29uc3Qgc3luY0F1dG9GbGlwID0gKHZhbDogYm9vbGVhbikgPT4ge1xuICAgICAgdGhpcy5wcmVmcy5hdXRvRmxpcCA9IHZhbDtcbiAgICAgIHNhdmVQcmVmcyh0aGlzLnByZWZzKTtcbiAgICAgIHRoaXMuc3luY1NldHRpbmdzVUkoKTtcbiAgICAgIGlmICh0aGlzLm1vZGUgPT09ICdwYXNzcGxheScgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICB0aGlzLmJvYXJkLmZsaXBwZWQgPSB2YWwgJiYgdGhpcy5lbmdpbmUudHVybiA9PT0gJ2InO1xuICAgICAgICB0aGlzLnVwZGF0ZVBsYXllckJhcnMoKTtcbiAgICAgIH1cbiAgICB9O1xuICAgIGNoa0F1dG9GbGlwLmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHN5bmNBdXRvRmxpcChjaGtBdXRvRmxpcC5jaGVja2VkKSk7XG4gICAgY2hrQXV0b0ZsaXBTaWRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHN5bmNBdXRvRmxpcChjaGtBdXRvRmxpcFNpZGUuY2hlY2tlZCkpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1zZXR0aW5ncycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlU2V0dGluZ3MoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNldHRpbmdzLWRvbmUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5jbG9zZVNldHRpbmdzKCk7XG4gICAgfSk7XG4gICAgdGhpcy5lbFNldHRpbmdzTW9kYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLmVsU2V0dGluZ3NNb2RhbCkgdGhpcy5jbG9zZVNldHRpbmdzKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNldFRoZW1lKHRoZW1lOiBVSVRoZW1lKTogdm9pZCB7XG4gICAgdGhpcy5wcmVmcy50aGVtZSA9IHRoZW1lO1xuICAgIHRoaXMuYXBwbHlUaGVtZSh0aGVtZSk7XG4gICAgc2F2ZVByZWZzKHRoaXMucHJlZnMpO1xuICAgIHRoaXMuc3luY1NldHRpbmdzVUkoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlUaGVtZSh0aGVtZTogVUlUaGVtZSk6IHZvaWQge1xuICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCB0aGVtZSk7XG4gIH1cblxuICBwcml2YXRlIHNldEJvYXJkVGhlbWUoaWQ6IEJvYXJkVGhlbWVJZCk6IHZvaWQge1xuICAgIGlmICghaXNCb2FyZFRoZW1lVW5sb2NrZWQoaWQsIHRoaXMucHJlZnMuZGFpbHlCZXN0U3RyZWFrLCB0aGlzLnByZWZzLmRhaWx5Q2xhaW1lZE1pbGVzdG9uZXMpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMucHJlZnMuYm9hcmRUaGVtZSA9IGlkO1xuICAgIHRoaXMuYm9hcmQudGhlbWVJZCA9IGlkO1xuICAgIHNhdmVQcmVmcyh0aGlzLnByZWZzKTtcbiAgICB0aGlzLnJlbmRlckJvYXJkU3dhdGNoZXMoKTtcbiAgICB0aGlzLnN5bmNTZXR0aW5nc1VJKCk7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmJvYXJkLnJlbmRlcih0aGlzLmVuZ2luZSk7XG4gICAgfVxuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckJvYXJkU3dhdGNoZXMoKTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyczogQXJyYXk8eyBlbDogSFRNTEVsZW1lbnQgfCBudWxsOyBjb21wYWN0OiBib29sZWFuIH0+ID0gW1xuICAgICAgeyBlbDogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtYm9hcmQtc3dhdGNoZXMnKSwgY29tcGFjdDogdHJ1ZSB9LFxuICAgICAgeyBlbDogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJvYXJkLXN3YXRjaGVzJyksIGNvbXBhY3Q6IGZhbHNlIH0sXG4gICAgXTtcbiAgICBjb25zdCB0aGVtZXMgPSBPYmplY3QudmFsdWVzKEJPQVJEX1RIRU1FUyk7XG5cbiAgICBmb3IgKGNvbnN0IHsgZWwsIGNvbXBhY3QgfSBvZiBjb250YWluZXJzKSB7XG4gICAgICBpZiAoIWVsKSBjb250aW51ZTtcbiAgICAgIGVsLmlubmVySFRNTCA9ICcnO1xuICAgICAgZm9yIChjb25zdCB0aGVtZSBvZiB0aGVtZXMpIHtcbiAgICAgICAgY29uc3QgdW5sb2NrZWQgPSBpc0JvYXJkVGhlbWVVbmxvY2tlZChcbiAgICAgICAgICB0aGVtZS5pZCxcbiAgICAgICAgICB0aGlzLnByZWZzLmRhaWx5QmVzdFN0cmVhayxcbiAgICAgICAgICB0aGlzLnByZWZzLmRhaWx5Q2xhaW1lZE1pbGVzdG9uZXNcbiAgICAgICAgKTtcbiAgICAgICAgY29uc3QgYWN0aXZlID0gdGhpcy5wcmVmcy5ib2FyZFRoZW1lID09PSB0aGVtZS5pZDtcbiAgICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgIGJ0bi5jbGFzc05hbWUgPSBgc3dhdGNoLWJ0biR7YWN0aXZlID8gJyBhY3RpdmUnIDogJyd9JHt1bmxvY2tlZCA/ICcnIDogJyBsb2NrZWQnfWA7XG4gICAgICAgIGJ0bi5kYXRhc2V0LmJvYXJkID0gdGhlbWUuaWQ7XG4gICAgICAgIGJ0bi5kaXNhYmxlZCA9ICF1bmxvY2tlZDtcbiAgICAgICAgYnRuLnRpdGxlID0gdW5sb2NrZWRcbiAgICAgICAgICA/IHRoZW1lLm5hbWVcbiAgICAgICAgICA6IGAke3RoZW1lLm5hbWV9IFx1MjAxNCBVbmxvY2sgd2l0aCBhICR7dGhlbWUudW5sb2NrRGFpbHlTdHJlYWt9LURheSBEYWlseSBTdHJlYWtgO1xuXG4gICAgICAgIGNvbnN0IHByZXZpZXcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIHByZXZpZXcuY2xhc3NOYW1lID0gYHN3YXRjaC1wcmV2aWV3ICR7dGhlbWUuaWR9YDtcblxuICAgICAgICBjb25zdCBsYWJlbFdyYXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIGxhYmVsV3JhcC5jbGFzc05hbWUgPSAnc3dhdGNoLWxhYmVsLXdyYXAnO1xuICAgICAgICBjb25zdCBuYW1lU3BhbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgY29uc3Qgc2hvcnROYW1lID1cbiAgICAgICAgICB0aGVtZS5pZCA9PT0gJ3dvb2QnXG4gICAgICAgICAgICA/ICdXb29kJ1xuICAgICAgICAgICAgOiB0aGVtZS5pZCA9PT0gJ2dyZWVuJ1xuICAgICAgICAgICAgICA/ICdHcmVlbidcbiAgICAgICAgICAgICAgOiB0aGVtZS5pZCA9PT0gJ29jZWFuJ1xuICAgICAgICAgICAgICAgID8gJ09jZWFuJ1xuICAgICAgICAgICAgICAgIDogdGhlbWUuaWQgPT09ICdyb3lhbF9hbWV0aHlzdCdcbiAgICAgICAgICAgICAgICAgID8gJ0FtZXRoeXN0J1xuICAgICAgICAgICAgICAgICAgOiB0aGVtZS5pZCA9PT0gJ2dpbGRlZF9tYXJibGUnXG4gICAgICAgICAgICAgICAgICAgID8gJ01hcmJsZSdcbiAgICAgICAgICAgICAgICAgICAgOiB0aGVtZS5uYW1lO1xuICAgICAgICBuYW1lU3Bhbi50ZXh0Q29udGVudCA9IGNvbXBhY3QgPyBzaG9ydE5hbWUgOiB0aGVtZS5uYW1lO1xuICAgICAgICBsYWJlbFdyYXAuYXBwZW5kQ2hpbGQobmFtZVNwYW4pO1xuXG4gICAgICAgIGlmICghdW5sb2NrZWQgJiYgdGhlbWUudW5sb2NrRGFpbHlTdHJlYWspIHtcbiAgICAgICAgICBjb25zdCBsb2NrSGludCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgICBsb2NrSGludC5jbGFzc05hbWUgPSAnc3dhdGNoLWxvY2staGludCc7XG4gICAgICAgICAgbG9ja0hpbnQudGV4dENvbnRlbnQgPSBgXHVEODNEXHVERDEyICR7dGhlbWUudW5sb2NrRGFpbHlTdHJlYWt9ZCBTdHJlYWtgO1xuICAgICAgICAgIGxhYmVsV3JhcC5hcHBlbmRDaGlsZChsb2NrSGludCk7XG4gICAgICAgIH1cblxuICAgICAgICBidG4uYXBwZW5kKHByZXZpZXcsIGxhYmVsV3JhcCk7XG4gICAgICAgIGlmICh1bmxvY2tlZCkge1xuICAgICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgICB0aGlzLnNldEJvYXJkVGhlbWUodGhlbWUuaWQpO1xuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGVsLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgc2V0UGllY2VTZXQoaWQ6IFBpZWNlU2V0SWQpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICAhaXNQaWVjZVNldFVubG9ja2VkKFxuICAgICAgICBpZCxcbiAgICAgICAgdGhpcy5wcmVmcy5zb2x2ZWRQdXp6bGVzLmxlbmd0aCxcbiAgICAgICAgdGhpcy5wcmVmcy5kYWlseUJlc3RTdHJlYWssXG4gICAgICAgIHRoaXMucHJlZnMuZGFpbHlDbGFpbWVkTWlsZXN0b25lc1xuICAgICAgKVxuICAgICkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnByZWZzLnBpZWNlU2V0ID0gaWQ7XG4gICAgdGhpcy5zcHJpdGVzLnNldEFjdGl2ZVNldChpZCk7XG4gICAgc2F2ZVByZWZzKHRoaXMucHJlZnMpO1xuICAgIHRoaXMucmVuZGVyUGllY2VTZXRDdXN0b21pc2VyKCk7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmJvYXJkLnJlbmRlcih0aGlzLmVuZ2luZSk7XG4gICAgfVxuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclBpZWNlU2V0Q3VzdG9taXNlcigpOiB2b2lkIHtcbiAgICBjb25zdCBncmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXBpZWNlc2V0LWdyaWQnKTtcbiAgICBpZiAoIWdyaWQpIHJldHVybjtcbiAgICBjb25zdCBzb2x2ZWRDb3VudCA9IHRoaXMucHJlZnMuc29sdmVkUHV6emxlcy5sZW5ndGg7XG4gICAgY29uc3QgcHJvZ0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXBpZWNlc2V0LXByb2dyZXNzJyk7XG4gICAgaWYgKHByb2dFbCkge1xuICAgICAgcHJvZ0VsLnRleHRDb250ZW50ID0gYCR7c29sdmVkQ291bnR9IC8gJHtQVVpaTEVTLmxlbmd0aH0gUHV6emxlcyBcdTAwQjcgXHVEODNEXHVERDI1ICR7dGhpcy5wcmVmcy5kYWlseUJlc3RTdHJlYWt9ZCBCZXN0YDtcbiAgICB9XG5cbiAgICBncmlkLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3Qgc2V0IG9mIFBJRUNFX1NFVFMpIHtcbiAgICAgIGNvbnN0IHVubG9ja2VkID0gaXNQaWVjZVNldFVubG9ja2VkKFxuICAgICAgICBzZXQuaWQsXG4gICAgICAgIHNvbHZlZENvdW50LFxuICAgICAgICB0aGlzLnByZWZzLmRhaWx5QmVzdFN0cmVhayxcbiAgICAgICAgdGhpcy5wcmVmcy5kYWlseUNsYWltZWRNaWxlc3RvbmVzXG4gICAgICApO1xuICAgICAgY29uc3QgZXF1aXBwZWQgPSB0aGlzLnByZWZzLnBpZWNlU2V0ID09PSBzZXQuaWQ7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgcGllY2VzZXQtY2FyZCR7ZXF1aXBwZWQgPyAnIGFjdGl2ZScgOiAnJ30ke3VubG9ja2VkID8gJycgOiAnIGxvY2tlZCd9YDtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uZGlzYWJsZWQgPSAhdW5sb2NrZWQ7XG5cbiAgICAgIGNvbnN0IHByZXZpZXcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBwcmV2aWV3LmNsYXNzTmFtZSA9ICdwaWVjZXNldC1wcmV2aWV3JztcbiAgICAgIGZvciAoY29uc3QgW3B0LCBjb2xdIG9mIFtcbiAgICAgICAgWydrJywgJ3cnXSxcbiAgICAgICAgWyduJywgJ3cnXSxcbiAgICAgICAgWydxJywgJ2InXSxcbiAgICAgIF0gYXMgW1BpZWNlVHlwZSwgQ29sb3JdW10pIHtcbiAgICAgICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgICAgIGltZy5zcmMgPSBnZXRQaWVjZURhdGFVcmwocHQsIGNvbCwgc2V0LmlkKTtcbiAgICAgICAgaW1nLmFsdCA9IGAke3NldC5uYW1lfSBwcmV2aWV3YDtcbiAgICAgICAgcHJldmlldy5hcHBlbmRDaGlsZChpbWcpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBpbmZvID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgaW5mby5jbGFzc05hbWUgPSAncGllY2VzZXQtaW5mbyc7XG4gICAgICBjb25zdCBuYW1lRWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBuYW1lRWwuY2xhc3NOYW1lID0gJ3BpZWNlc2V0LW5hbWUnO1xuICAgICAgbmFtZUVsLnRleHRDb250ZW50ID0gc2V0Lm5hbWU7XG4gICAgICBjb25zdCB0YWdFbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIHRhZ0VsLmNsYXNzTmFtZSA9ICdwaWVjZXNldC10YWcnO1xuICAgICAgdGFnRWwudGV4dENvbnRlbnQgPSBzZXQudGFnbGluZTtcbiAgICAgIGluZm8uYXBwZW5kKG5hbWVFbCwgdGFnRWwpO1xuXG4gICAgICBjb25zdCBzdGF0dXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBpZiAoZXF1aXBwZWQpIHtcbiAgICAgICAgc3RhdHVzLmNsYXNzTmFtZSA9ICdwaWVjZXNldC1zdGF0dXMgZXF1aXBwZWQnO1xuICAgICAgICBzdGF0dXMudGV4dENvbnRlbnQgPSAnXHUyNzEzIEVxdWlwcGVkJztcbiAgICAgIH0gZWxzZSBpZiAodW5sb2NrZWQpIHtcbiAgICAgICAgc3RhdHVzLmNsYXNzTmFtZSA9ICdwaWVjZXNldC1zdGF0dXMgZXF1aXAnO1xuICAgICAgICBzdGF0dXMudGV4dENvbnRlbnQgPSAnRXF1aXAnO1xuICAgICAgfSBlbHNlIGlmIChzZXQudW5sb2NrRGFpbHlTdHJlYWspIHtcbiAgICAgICAgc3RhdHVzLmNsYXNzTmFtZSA9ICdwaWVjZXNldC1zdGF0dXMgbG9ja2VkJztcbiAgICAgICAgc3RhdHVzLnRleHRDb250ZW50ID0gYFx1RDgzRFx1REQxMiAke3NldC51bmxvY2tEYWlseVN0cmVha30tRGF5IFN0cmVha2A7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdGF0dXMuY2xhc3NOYW1lID0gJ3BpZWNlc2V0LXN0YXR1cyBsb2NrZWQnO1xuICAgICAgICBzdGF0dXMudGV4dENvbnRlbnQgPSBgXHVEODNEXHVERDEyICR7c29sdmVkQ291bnR9LyR7c2V0LnVubG9ja1B1enpsZXN9IFB1enpsZXNgO1xuICAgICAgfVxuXG4gICAgICBidG4uYXBwZW5kKHByZXZpZXcsIGluZm8sIHN0YXR1cyk7XG4gICAgICBpZiAodW5sb2NrZWQpIHtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5zZXRQaWVjZVNldChzZXQuaWQpO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIGdyaWQuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9wZW5TZXR0aW5ncygpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlckJvYXJkU3dhdGNoZXMoKTtcbiAgICB0aGlzLnN5bmNTZXR0aW5nc1VJKCk7XG4gICAgdGhpcy5yZW5kZXJQaWVjZVNldEN1c3RvbWlzZXIoKTtcbiAgICB0aGlzLmVsU2V0dGluZ3NNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VTZXR0aW5ncygpOiB2b2lkIHtcbiAgICB0aGlzLmVsU2V0dGluZ3NNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgb3Blbkxlc3NvbnNNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlckxlc3Nvbkxpc3RzKCk7XG4gICAgdGhpcy5lbExlc3NvbnNNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VMZXNzb25zTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5lbExlc3NvbnNNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgb3BlbkRhaWx5UmV3YXJkc01vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMucmVuZGVyRGFpbHlSZXdhcmRzVUkoKTtcbiAgICB0aGlzLmVsRGFpbHlSZXdhcmRzTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlRGFpbHlSZXdhcmRzTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5lbERhaWx5UmV3YXJkc01vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93UmV3YXJkTW9kYWwocmV3YXJkOiBEYWlseVJld2FyZERlZik6IHZvaWQge1xuICAgIHRoaXMucGVuZGluZ1Jld2FyZE1vZGFsID0gcmV3YXJkO1xuICAgIGNvbnN0IGljb25FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXdhcmQtbW9kYWwtaWNvbicpO1xuICAgIGNvbnN0IGJhZGdlRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmV3YXJkLW1vZGFsLWJhZGdlJyk7XG4gICAgY29uc3QgdGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXdhcmQtbW9kYWwtdGl0bGUnKTtcbiAgICBjb25zdCBkZXNjRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmV3YXJkLW1vZGFsLWRlc2MnKTtcbiAgICBjb25zdCBwcmV2aWV3RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmV3YXJkLW1vZGFsLXByZXZpZXcnKTtcblxuICAgIGlmIChpY29uRWwpIGljb25FbC50ZXh0Q29udGVudCA9IHJld2FyZC5pY29uO1xuICAgIGlmIChiYWRnZUVsKSBiYWRnZUVsLnRleHRDb250ZW50ID0gYFx1RDgzRFx1REQyNSAke3Jld2FyZC5kYXlzfS1EYXkgU3RyZWFrIE1pbGVzdG9uZSFgO1xuICAgIGlmICh0aXRsZUVsKSB0aXRsZUVsLnRleHRDb250ZW50ID0gYCR7cmV3YXJkLnRpdGxlfSBVbmxvY2tlZCFgO1xuICAgIGlmIChkZXNjRWwpIHtcbiAgICAgIGRlc2NFbC50ZXh0Q29udGVudCA9XG4gICAgICAgIHJld2FyZC5raW5kID09PSAnYm9hcmQnXG4gICAgICAgICAgPyBgQ29hY2ggUXVpbGwgY29uZ3JhdHVsYXRlcyB5b3UhIFlvdVx1MjAxOXZlIHVubG9ja2VkIHRoZSBleGNsdXNpdmUgJHtyZXdhcmQudGl0bGV9IGJvYXJkIHRoZW1lIGluIEN1c3RvbWlzZS5gXG4gICAgICAgICAgOiBgQ29hY2ggUXVpbGwgY29uZ3JhdHVsYXRlcyB5b3UhIFlvdVx1MjAxOXZlIHVubG9ja2VkIHRoZSBleGNsdXNpdmUgJHtyZXdhcmQudGl0bGV9IGZhbnRhc3kgcGllY2Ugc2V0IGluIEN1c3RvbWlzZS5gO1xuICAgIH1cbiAgICBpZiAocHJldmlld0VsKSB7XG4gICAgICBwcmV2aWV3RWwuaW5uZXJIVE1MID0gJyc7XG4gICAgICBpZiAocmV3YXJkLmtpbmQgPT09ICdib2FyZCcpIHtcbiAgICAgICAgY29uc3Qgc3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIHN3LmNsYXNzTmFtZSA9IGBzd2F0Y2gtcHJldmlldyByZXdhcmQtYm9hcmQtcHJldmlldyAke3Jld2FyZC50YXJnZXRJZH1gO1xuICAgICAgICBwcmV2aWV3RWwuYXBwZW5kQ2hpbGQoc3cpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZm9yIChjb25zdCBbcHQsIGNvbF0gb2YgW1xuICAgICAgICAgIFsnaycsICd3J10sXG4gICAgICAgICAgWydxJywgJ3cnXSxcbiAgICAgICAgICBbJ24nLCAnYiddLFxuICAgICAgICBdIGFzIFtQaWVjZVR5cGUsIENvbG9yXVtdKSB7XG4gICAgICAgICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgICAgICAgaW1nLnNyYyA9IGdldFBpZWNlRGF0YVVybChwdCwgY29sLCByZXdhcmQudGFyZ2V0SWQgYXMgUGllY2VTZXRJZCk7XG4gICAgICAgICAgaW1nLmFsdCA9IGAke3Jld2FyZC50aXRsZX0gcHJldmlld2A7XG4gICAgICAgICAgcHJldmlld0VsLmFwcGVuZENoaWxkKGltZyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVsUmV3YXJkTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlUmV3YXJkTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5wZW5kaW5nUmV3YXJkTW9kYWwgPSBudWxsO1xuICAgIHRoaXMuZWxSZXdhcmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1RpdGxlVUkoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnI3NlZy1kaWZmaWN1bHR5IC5zZWctYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC52YWwgPT09IHRoaXMucHJlZnMuZGlmZmljdWx0eSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnI3NlZy1zaWRlIC5zZWctYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC52YWwgPT09IHRoaXMucHJlZnMuc2lkZUNob2ljZSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXB1enpsZXMtYmFkZ2UnKSEudGV4dENvbnRlbnQgPVxuICAgICAgYCR7dGhpcy5wcmVmcy5zb2x2ZWRQdXp6bGVzLmxlbmd0aH0gLyAke1BVWlpMRVMubGVuZ3RofSBQdXp6bGVzIFx1MDBCNyAke3RoaXMucHJlZnMuY29tcGxldGVkTGVzc29ucy5sZW5ndGh9IC8gJHtMRVNTT05TLmxlbmd0aH0gTGVzc29uc2A7XG4gICAgY29uc3QgY29tcFByb2ZpbGUgPSBnZXRDb21wdXRlclN0YWdlUHJvZmlsZSh0aGlzLnByZWZzLmNvbXB1dGVyU3RhZ2UpO1xuICAgIGNvbnN0IGNvbXBTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtY29tcHV0ZXItc3ViJyk7XG4gICAgaWYgKGNvbXBTdWIpIHtcbiAgICAgIGNvbXBTdWIudGV4dENvbnRlbnQgPSBgU3RhZ2UgJHtjb21wUHJvZmlsZS5zdGFnZX0gXHUwMEI3ICR7Y29tcFByb2ZpbGUubGFiZWx9ICgke2NvbXBQcm9maWxlLmVsb30pYDtcbiAgICB9XG5cbiAgICAvLyBEYWlseSBQdXp6bGUgY2FyZCBvbiBNYWluIE1lbnVcbiAgICBjb25zdCB0b2RheUtleSA9IHRoaXMuZ2V0VG9kYXlEYXRlS2V5KCk7XG4gICAgY29uc3QgZGFpbHlTdGF0cyA9IHRoaXMucmVmcmVzaERhaWx5U3RyZWFrRnJvbUNhbGVuZGFyKCk7XG4gICAgY29uc3Qgc3RhdHVzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtZGFpbHktc3RhdHVzJyk7XG4gICAgY29uc3Qgc3ViRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtZGFpbHktc3ViJyk7XG4gICAgaWYgKHN0YXR1c0VsKSB7XG4gICAgICBzdGF0dXNFbC50ZXh0Q29udGVudCA9IGRhaWx5U3RhdHMuc29sdmVkVG9kYXkgPyAnXHUyNzEzIFNvbHZlZCcgOiAnTmV3ISc7XG4gICAgICBzdGF0dXNFbC5jbGFzc0xpc3QudG9nZ2xlKCdzb2x2ZWQnLCBkYWlseVN0YXRzLnNvbHZlZFRvZGF5KTtcbiAgICB9XG4gICAgaWYgKHN1YkVsKSB7XG4gICAgICBjb25zdCBkYXlXb3JkID0gZGFpbHlTdGF0cy5jdXJyZW50ID09PSAxID8gJ0RheScgOiAnRGF5cyc7XG4gICAgICBzdWJFbC50ZXh0Q29udGVudCA9IGAke2Zvcm1hdERpc3BsYXlEYXRlKHRvZGF5S2V5KX0gXHUwMEI3IFx1RDgzRFx1REQyNSAke2RhaWx5U3RhdHMuY3VycmVudH0gJHtkYXlXb3JkfSBTdHJlYWsgXHUwMEI3IEJlc3QgJHtkYWlseVN0YXRzLmJlc3R9YDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNTZXR0aW5nc1VJKCk6IHZvaWQge1xuICAgIGNvbnN0IGlzRGFyayA9IHRoaXMucHJlZnMudGhlbWUgPT09ICdkYXJrJztcbiAgICBjb25zdCB0aGVtZUljb24gPSBpc0RhcmsgPyAnXHUyNjAwJyA6ICdcdUQ4M0NcdURGMTknO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS10aGVtZS1pY29uJykhLnRleHRDb250ZW50ID0gdGhlbWVJY29uO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2FtZS10aGVtZScpIS50ZXh0Q29udGVudCA9IHRoZW1lSWNvbjtcblxuICAgIGNvbnN0IGJ0blRpdGxlTXVzaWMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRpdGxlLW11c2ljJykhO1xuICAgIGNvbnN0IGJ0bkdhbWVNdXNpYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2FtZS1tdXNpYycpITtcbiAgICBidG5UaXRsZU11c2ljLmNsYXNzTGlzdC50b2dnbGUoJ211dGVkJywgIXRoaXMucHJlZnMubXVzaWNFbmFibGVkKTtcbiAgICBidG5HYW1lTXVzaWMuY2xhc3NMaXN0LnRvZ2dsZSgnbXV0ZWQnLCAhdGhpcy5wcmVmcy5tdXNpY0VuYWJsZWQpO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnI21vZGFsLXRoZW1lLXNlZyAuc2VnLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIChidG4gYXMgSFRNTEVsZW1lbnQpLmRhdGFzZXQudGhlbWUgPT09IHRoaXMucHJlZnMudGhlbWUpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5zd2F0Y2gtYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC5ib2FyZCA9PT0gdGhpcy5wcmVmcy5ib2FyZFRoZW1lKTtcbiAgICB9KTtcblxuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hrLXZvaWNlJykgYXMgSFRNTElucHV0RWxlbWVudCkuY2hlY2tlZCA9IHRoaXMucHJlZnMudm9pY2VFbmFibGVkO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm5nLXZvaWNlLXZvbCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlID0gU3RyaW5nKFxuICAgICAgTWF0aC5yb3VuZCh0aGlzLnByZWZzLnZvaWNlVm9sdW1lICogMTAwKVxuICAgICk7XG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstbXVzaWMnKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5jaGVja2VkID0gdGhpcy5wcmVmcy5tdXNpY0VuYWJsZWQ7XG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstc2Z4JykgYXMgSFRNTElucHV0RWxlbWVudCkuY2hlY2tlZCA9IHRoaXMucHJlZnMuc2Z4RW5hYmxlZDtcbiAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Noay1hdXRvZmxpcCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQgPSB0aGlzLnByZWZzLmF1dG9GbGlwO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hrLWF1dG9mbGlwLXNpZGUnKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5jaGVja2VkID0gdGhpcy5wcmVmcy5hdXRvRmxpcDtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3RpdGxlJztcbiAgICB0aGlzLnN0b3BBdXRvQm90KCk7XG4gICAgYXVkaW8uc3RvcENvYWNoU3BlZWNoKCk7XG4gICAgYXVkaW8uc3RvcENlbGVicmF0aW9uRmFuZmFyZSgpO1xuICAgIHRoaXMuYWlQZW5kaW5nVGltZXIgPSBudWxsO1xuICAgIHRoaXMucHV6emxlUmVwbHlUaW1lciA9IG51bGw7XG4gICAgdGhpcy5kYWlseVJlcGx5VGltZXIgPSBudWxsO1xuICAgIHRoaXMubGVzc29uUmVwbHlUaW1lciA9IG51bGw7XG4gICAgdGhpcy5wZW5kaW5nTGVzc29uUmVwbHkgPSBudWxsO1xuICAgIHRoaXMucGVuZGluZ1Byb21vdGlvbiA9IG51bGw7XG4gICAgdGhpcy5ib2FyZC5jbGVhckVmZmVjdHMoKTtcbiAgICB0aGlzLmJvYXJkLmNsZWFyR3VpZGVTcXVhcmVzKCk7XG4gICAgdGhpcy5lbFByb21vT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsR2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxMZXNzb25zTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbERhaWx5UmV3YXJkc01vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxSZXdhcmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsR2FtZVNjcmVlbi5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICB0aGlzLmVsVGl0bGVTY3JlZW4uY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgdGhpcy5zeW5jVGl0bGVVSSgpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBzdGFydE1vZGUobW9kZTogR2FtZU1vZGUsIG9wdHM/OiB7IHByZXNlcnZlQXV0b0JvdD86IGJvb2xlYW4gfSk6IHZvaWQge1xuICAgIHRoaXMubW9kZSA9IG1vZGU7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgY29uc3Qga2VlcEF1dG9Cb3QgPSBCb29sZWFuKG9wdHM/LnByZXNlcnZlQXV0b0JvdCAmJiB0aGlzLmF1dG9Cb3RFbmFibGVkICYmIChtb2RlID09PSAnY29tcHV0ZXInIHx8IG1vZGUgPT09ICdwYXNzcGxheScpKTtcbiAgICBpZiAoa2VlcEF1dG9Cb3QpIHtcbiAgICAgIHRoaXMuYXV0b0JvdE5leHRNYXRjaFRpbWVyID0gbnVsbDtcbiAgICAgIHRoaXMuYXV0b0JvdE5leHRBZHZhbmNlU3RhZ2UgPSBmYWxzZTtcbiAgICAgIHRoaXMuYXV0b0JvdFRpbWVyID0gTWF0aC5taW4oMC4xOCwgdGhpcy5nZXRBdXRvQm90SW50ZXJ2YWwoKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RvcEF1dG9Cb3QoKTtcbiAgICAgIGF1ZGlvLnN0b3BDZWxlYnJhdGlvbkZhbmZhcmUoKTtcbiAgICB9XG4gICAgYXVkaW8uc3RvcENvYWNoU3BlZWNoKCk7XG4gICAgdGhpcy5haVBlbmRpbmdUaW1lciA9IG51bGw7XG4gICAgdGhpcy5wdXp6bGVSZXBseVRpbWVyID0gbnVsbDtcbiAgICB0aGlzLmRhaWx5UmVwbHlUaW1lciA9IG51bGw7XG4gICAgdGhpcy5sZXNzb25SZXBseVRpbWVyID0gbnVsbDtcbiAgICB0aGlzLnBlbmRpbmdMZXNzb25SZXBseSA9IG51bGw7XG4gICAgdGhpcy5wZW5kaW5nUHJvbW90aW9uID0gbnVsbDtcbiAgICB0aGlzLm1hdGNoTW92ZUxvZyA9IFtdO1xuICAgIHRoaXMubGFzdE1hdGNoU3RhdHMgPSBudWxsO1xuICAgIHRoaXMuYm9hcmQuY2xlYXJFZmZlY3RzKCk7XG4gICAgdGhpcy5ib2FyZC5jbGVhckd1aWRlU3F1YXJlcygpO1xuICAgIHRoaXMuZWxQcm9tb092ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbEdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsTGVzc29uc01vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxEYWlseVJld2FyZHNNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsUmV3YXJkTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG5cbiAgICB0aGlzLmVsVGl0bGVTY3JlZW4uY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgdGhpcy5lbEdhbWVTY3JlZW4uY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG5cbiAgICBjb25zdCBpc1B1enpsZSA9IG1vZGUgPT09ICdwdXp6bGUnO1xuICAgIGNvbnN0IGlzRGFpbHkgPSBtb2RlID09PSAnZGFpbHknO1xuICAgIGNvbnN0IGlzTGVzc29uID0gbW9kZSA9PT0gJ2xlc3Nvbic7XG4gICAgY29uc3QgaXNTdGFuZGFyZCA9ICFpc1B1enpsZSAmJiAhaXNEYWlseSAmJiAhaXNMZXNzb247XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLWJhbm5lcicpIS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQdXp6bGUpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYWlseS1iYW5uZXInKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzRGFpbHkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZXNzb24tYmFubmVyJykhLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc0xlc3Nvbik7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vdmUtc3RyaXAtd3JhcCcpIS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNTdGFuZGFyZCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3F1aWNrLWFjdGlvbnMtc3RhbmRhcmQnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzU3RhbmRhcmQpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdxdWljay1hY3Rpb25zLXB1enpsZScpIS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQdXp6bGUpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdxdWljay1hY3Rpb25zLWRhaWx5JykhLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc0RhaWx5KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncXVpY2stYWN0aW9ucy1sZXNzb24nKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzTGVzc29uKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9iaWxlLWF1dG9ib3QtYmFyJykhLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1N0YW5kYXJkKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1zdGFuZGFyZC1ib3gnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzU3RhbmRhcmQpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLXB1enpsZS1ib3gnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUHV6emxlKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1kYWlseS1ib3gnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzRGFpbHkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWxlc3Nvbi1ib3gnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzTGVzc29uKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGFzc3BsYXktZmxpcC1yb3cnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgbW9kZSAhPT0gJ3Bhc3NwbGF5Jyk7XG5cbiAgICBpZiAobW9kZSA9PT0gJ2NvbXB1dGVyJykge1xuICAgICAgY29uc3QgY29tcFByb2ZpbGUgPSBnZXRDb21wdXRlclN0YWdlUHJvZmlsZSh0aGlzLnByZWZzLmNvbXB1dGVyU3RhZ2UpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtbW9kZS1zdWInKSEudGV4dENvbnRlbnQgPVxuICAgICAgICBgU3RhZ2UgJHtjb21wUHJvZmlsZS5zdGFnZX0gXHUwMEI3ICR7Y29tcFByb2ZpbGUubGFiZWx9ICgke2NvbXBQcm9maWxlLmVsb30pYDtcbiAgICAgIHRoaXMuaHVtYW5TaWRlID1cbiAgICAgICAgdGhpcy5wcmVmcy5zaWRlQ2hvaWNlID09PSAncmFuZG9tJ1xuICAgICAgICAgID8gTWF0aC5yYW5kb20oKSA8IDAuNVxuICAgICAgICAgICAgPyAndydcbiAgICAgICAgICAgIDogJ2InXG4gICAgICAgICAgOiB0aGlzLnByZWZzLnNpZGVDaG9pY2U7XG4gICAgICB0aGlzLmVuZ2luZS5sb2FkRmVuKCdybmJxa2Juci9wcHBwcHBwcC84LzgvOC84L1BQUFBQUFBQL1JOQlFLQk5SIHcgS1FrcSAtIDAgMScpO1xuICAgICAgdGhpcy5ib2FyZC5mbGlwcGVkID0gdGhpcy5odW1hblNpZGUgPT09ICdiJztcbiAgICAgIHRoaXMuYm9hcmQuY2xlYXJTZWxlY3Rpb24oKTtcbiAgICAgIHRoaXMuYm9hcmQuY2xlYXJIaW50KCk7XG4gICAgICB0aGlzLmJvYXJkLmxhc3RNb3ZlID0gbnVsbDtcbiAgICAgIHRoaXMudXBkYXRlQWxsR2FtZVVJKCk7XG4gICAgICBpZiAoIWtlZXBBdXRvQm90ICYmIHRoaXMuZW5naW5lLnR1cm4gIT09IHRoaXMuaHVtYW5TaWRlKSB7XG4gICAgICAgIHRoaXMuYWlQZW5kaW5nVGltZXIgPSAwLjQ1O1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAobW9kZSA9PT0gJ3Bhc3NwbGF5Jykge1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtbW9kZS1zdWInKSEudGV4dENvbnRlbnQgPSAnUGFzcyAmIFBsYXkgKDIgUGxheWVycyknO1xuICAgICAgdGhpcy5odW1hblNpZGUgPSAndyc7XG4gICAgICB0aGlzLmVuZ2luZS5sb2FkRmVuKCdybmJxa2Juci9wcHBwcHBwcC84LzgvOC84L1BQUFBQUFBQL1JOQlFLQk5SIHcgS1FrcSAtIDAgMScpO1xuICAgICAgdGhpcy5ib2FyZC5mbGlwcGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmJvYXJkLmNsZWFyU2VsZWN0aW9uKCk7XG4gICAgICB0aGlzLmJvYXJkLmNsZWFySGludCgpO1xuICAgICAgdGhpcy5ib2FyZC5sYXN0TW92ZSA9IG51bGw7XG4gICAgICB0aGlzLnVwZGF0ZUFsbEdhbWVVSSgpO1xuICAgIH0gZWxzZSBpZiAobW9kZSA9PT0gJ3B1enpsZScpIHtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLW1vZGUtc3ViJykhLnRleHRDb250ZW50ID0gJ0NoZXNzIFB1enpsZXMgXHUwMEI3IFByb2dyZXNzaXZlIFN0YWdlcyc7XG4gICAgICB0aGlzLmxvYWRQdXp6bGUodGhpcy5wcmVmcy5jdXJyZW50UHV6emxlSW5kZXgpO1xuICAgIH0gZWxzZSBpZiAobW9kZSA9PT0gJ2RhaWx5Jykge1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtbW9kZS1zdWInKSEudGV4dENvbnRlbnQgPSBgRGFpbHkgUHV6emxlIFx1MDBCNyAke2Zvcm1hdERpc3BsYXlEYXRlKHRoaXMuZ2V0VG9kYXlEYXRlS2V5KCkpfWA7XG4gICAgICB0aGlzLmxvYWREYWlseVB1enpsZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1tb2RlLXN1YicpIS50ZXh0Q29udGVudCA9ICdHdWlkZWQgTGVzc29ucyBcdTAwQjcgQ29hY2ggUXVpbGwnO1xuICAgICAgdGhpcy5sb2FkTGVzc29uKHRoaXMucHJlZnMuY3VycmVudExlc3NvbkluZGV4KTtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNBdXRvQm90VUkoKTtcbiAgICB0aGlzLmxheW91dEJvYXJkKCk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY2FuSHVtYW5TZWxlY3Qoc3E6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGVuZGluZ1Byb21vdGlvbiB8fCB0aGlzLmF1dG9Cb3RFbmFibGVkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcCA9IHRoaXMuZW5naW5lLmJvYXJkW3NxXTtcbiAgICBpZiAoIXAgfHwgcC5jb2xvciAhPT0gdGhpcy5lbmdpbmUudHVybikgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJykge1xuICAgICAgcmV0dXJuIHRoaXMuZW5naW5lLnR1cm4gPT09IHRoaXMuaHVtYW5TaWRlICYmIHRoaXMuYWlQZW5kaW5nVGltZXIgPT09IG51bGw7XG4gICAgfVxuICAgIGlmICh0aGlzLm1vZGUgPT09ICdwdXp6bGUnKSB7XG4gICAgICByZXR1cm4gIXRoaXMucHV6emxlU29sdmVkICYmIHRoaXMucHV6emxlUmVwbHlUaW1lciA9PT0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2RhaWx5Jykge1xuICAgICAgcmV0dXJuICF0aGlzLmRhaWx5U29sdmVkU2Vzc2lvbiAmJiB0aGlzLmRhaWx5UmVwbHlUaW1lciA9PT0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2xlc3NvbicpIHtcbiAgICAgIHJldHVybiAhdGhpcy5sZXNzb25TdGVwRG9uZSAmJiB0aGlzLmxlc3NvblJlcGx5VGltZXIgPT09IG51bGw7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVCb2FyZE1vdmVBdHRlbXB0KGZyb206IG51bWJlciwgdG86IG51bWJlciwgdmlhRHJhZzogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGxlZ2FsID0gdGhpcy5lbmdpbmUuZ2V0TGVnYWxNb3Zlc0Zyb20oZnJvbSkuZmlsdGVyKChtKSA9PiBtLnRvID09PSB0byk7XG4gICAgaWYgKGxlZ2FsLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgLy8gQ2hlY2sgaWYgcHJvbW90aW9uIGNob2ljZSBpcyBuZWVkZWRcbiAgICBpZiAobGVnYWwubGVuZ3RoID4gMSAmJiBsZWdhbFswXS5wcm9tb3Rpb24pIHtcbiAgICAgIHRoaXMuc2hvd1Byb21vdGlvbk92ZXJsYXkoZnJvbSwgdG8sIGxlZ2FsLCB2aWFEcmFnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmNvbW1pdEh1bWFuTW92ZShsZWdhbFswXSwgdmlhRHJhZyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dQcm9tb3Rpb25PdmVybGF5KGZyb206IG51bWJlciwgdG86IG51bWJlciwgbW92ZXM6IE1vdmVbXSwgdmlhRHJhZzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGVuZGluZ1Byb21vdGlvbiA9IHsgZnJvbSwgdG8sIG1vdmVzLCB2aWFEcmFnIH07XG4gICAgdGhpcy5lbFByb21vQ2hvaWNlcy5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCBjb2xvciA9IG1vdmVzWzBdLmNvbG9yO1xuICAgIGNvbnN0IG9yZGVyOiBQaWVjZVR5cGVbXSA9IFsncScsICdyJywgJ2InLCAnbiddO1xuXG4gICAgZm9yIChjb25zdCBwdCBvZiBvcmRlcikge1xuICAgICAgY29uc3QgbSA9IG1vdmVzLmZpbmQoKG12KSA9PiBtdi5wcm9tb3Rpb24gPT09IHB0KTtcbiAgICAgIGlmICghbSkgY29udGludWU7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAncHJvbW8tcGllY2UtYnRuJztcbiAgICAgIGJ0bi50aXRsZSA9IHB0ID09PSAncScgPyAnUXVlZW4nIDogcHQgPT09ICdyJyA/ICdSb29rJyA6IHB0ID09PSAnYicgPyAnQmlzaG9wJyA6ICdLbmlnaHQnO1xuICAgICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgICBpbWcuc3JjID0gZ2V0UGllY2VEYXRhVXJsKHB0LCBjb2xvciwgdGhpcy5wcmVmcy5waWVjZVNldCk7XG4gICAgICBpbWcuYWx0ID0gYnRuLnRpdGxlO1xuICAgICAgYnRuLmFwcGVuZENoaWxkKGltZyk7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZWxQcm9tb092ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMucGVuZGluZ1Byb21vdGlvbiA9IG51bGw7XG4gICAgICAgIHRoaXMuY29tbWl0SHVtYW5Nb3ZlKG0sIHZpYURyYWcpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmVsUHJvbW9DaG9pY2VzLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgdGhpcy5lbFByb21vT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjb3JkTWF0Y2hNb3ZlUXVhbGl0eShtb3ZlOiBNb3ZlLCBmYXN0TW9kZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubW9kZSAhPT0gJ2NvbXB1dGVyJyAmJiB0aGlzLm1vZGUgIT09ICdwYXNzcGxheScpIHJldHVybjtcbiAgICBjb25zdCBxdWFsaXR5ID0gZXZhbHVhdGVNb3ZlUXVhbGl0eSh0aGlzLmVuZ2luZSwgbW92ZSwgZmFzdE1vZGUpO1xuICAgIHRoaXMubWF0Y2hNb3ZlTG9nLnB1c2goe1xuICAgICAgY29sb3I6IG1vdmUuY29sb3IsXG4gICAgICBhY2N1cmFjeTogcXVhbGl0eS5hY2N1cmFjeSxcbiAgICAgIGlzQmx1bmRlcjogcXVhbGl0eS5pc0JsdW5kZXIsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVNYXRjaFN0YXRzKCk6IE1hdGNoU3RhdHNTdW1tYXJ5IHtcbiAgICBjb25zdCBtYXQgPSB0aGlzLmVuZ2luZS5nZXRNYXRlcmlhbEluZm8oKTtcbiAgICBjb25zdCBzdW1QdHMgPSAocGllY2VzOiBQaWVjZVR5cGVbXSk6IG51bWJlciA9PlxuICAgICAgcGllY2VzLnJlZHVjZSgoYWNjLCBwdCkgPT4gYWNjICsgKFBJRUNFX1ZBTFVFU1twdF0gPz8gMCksIDApO1xuXG4gICAgY29uc3QgYnVpbGRTaWRlID0gKGNvbG9yOiBDb2xvcikgPT4ge1xuICAgICAgY29uc3QgZW50cmllcyA9IHRoaXMubWF0Y2hNb3ZlTG9nLmZpbHRlcigoZSkgPT4gZS5jb2xvciA9PT0gY29sb3IpO1xuICAgICAgY29uc3QgbW92ZXMgPSBlbnRyaWVzLmxlbmd0aDtcbiAgICAgIGNvbnN0IGFjY3VyYWN5ID1cbiAgICAgICAgbW92ZXMgPiAwXG4gICAgICAgICAgPyBNYXRoLnJvdW5kKGVudHJpZXMucmVkdWNlKChhY2MsIGUpID0+IGFjYyArIGUuYWNjdXJhY3ksIDApIC8gbW92ZXMpXG4gICAgICAgICAgOiAxMDA7XG4gICAgICBjb25zdCBibHVuZGVycyA9IGVudHJpZXMuZmlsdGVyKChlKSA9PiBlLmlzQmx1bmRlcikubGVuZ3RoO1xuICAgICAgY29uc3QgY2FwdHVyZWRQaWVjZXMgPSBjb2xvciA9PT0gJ3cnID8gbWF0LmNhcHR1cmVkQnlXaGl0ZSA6IG1hdC5jYXB0dXJlZEJ5QmxhY2s7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBhY2N1cmFjeSxcbiAgICAgICAgYmx1bmRlcnMsXG4gICAgICAgIG1vdmVzLFxuICAgICAgICBjYXB0dXJlZFBpZWNlcyxcbiAgICAgICAgY2FwdHVyZWRQb2ludHM6IHN1bVB0cyhjYXB0dXJlZFBpZWNlcyksXG4gICAgICB9O1xuICAgIH07XG5cbiAgICByZXR1cm4ge1xuICAgICAgd2hpdGU6IGJ1aWxkU2lkZSgndycpLFxuICAgICAgYmxhY2s6IGJ1aWxkU2lkZSgnYicpLFxuICAgICAgdG90YWxQbGllczogdGhpcy5lbmdpbmUuaGlzdG9yeS5sZW5ndGgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUG9zdE1hdGNoU3RhdHMoc3RhdHM6IE1hdGNoU3RhdHNTdW1tYXJ5KTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9zdG1hdGNoLXN0YXRzJyk7XG4gICAgaWYgKCFlbCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgd0xhYmVsID1cbiAgICAgIHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJ1xuICAgICAgICA/IHRoaXMuaHVtYW5TaWRlID09PSAndydcbiAgICAgICAgICA/ICdcdTI2NTQgWW91J1xuICAgICAgICAgIDogJ1x1MjY1NCBDb21wdXRlcidcbiAgICAgICAgOiAnXHUyNjU0IFBsYXllciAxJztcbiAgICBjb25zdCBiTGFiZWwgPVxuICAgICAgdGhpcy5tb2RlID09PSAnY29tcHV0ZXInXG4gICAgICAgID8gdGhpcy5odW1hblNpZGUgPT09ICdiJ1xuICAgICAgICAgID8gJ1x1MjY1QSBZb3UnXG4gICAgICAgICAgOiAnXHUyNjVBIENvbXB1dGVyJ1xuICAgICAgICA6ICdcdTI2NUEgUGxheWVyIDInO1xuXG4gICAgY29uc3QgYWNjQ2xhc3MgPSAoYWNjOiBudW1iZXIpOiBzdHJpbmcgPT4gKGFjYyA+PSA4MCA/ICcnIDogYWNjID49IDU1ID8gJyBtaWQnIDogJyBsb3cnKTtcbiAgICBjb25zdCBjYXBHbHlwaHMgPSAocGllY2VzOiBQaWVjZVR5cGVbXSk6IHN0cmluZyA9PlxuICAgICAgcGllY2VzLmxlbmd0aCA+IDAgPyBwaWVjZXMuc2xpY2UoMCwgMTApLm1hcCgodCkgPT4gVU5JQ09ERV9DQVBUVVJFRFt0XSkuam9pbignJykgOiAnXHUyMDE0JztcblxuICAgIGVsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJwbS1jb2wtaGVhZGVyc1wiPlxuICAgICAgICA8c3Bhbj4ke3dMYWJlbH08L3NwYW4+XG4gICAgICAgIDxzcGFuPk1hdGNoIFN0YXRzPC9zcGFuPlxuICAgICAgICA8c3Bhbj4ke2JMYWJlbH08L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJwbS1yb3dcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBtLWFjYy1jZWxsXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJwbS12YWwgbGVmdFwiPiR7c3RhdHMud2hpdGUuYWNjdXJhY3l9JTwvc3Bhbj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicG0tYWNjLWJhclwiPjxkaXYgY2xhc3M9XCJwbS1hY2MtZmlsbCR7YWNjQ2xhc3Moc3RhdHMud2hpdGUuYWNjdXJhY3kpfVwiIHN0eWxlPVwid2lkdGg6JHtzdGF0cy53aGl0ZS5hY2N1cmFjeX0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8c3BhbiBjbGFzcz1cInBtLW1ldHJpYy1sYWJlbFwiPkFjY3VyYWN5PC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG0tYWNjLWNlbGwgcmlnaHRcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInBtLXZhbCByaWdodFwiPiR7c3RhdHMuYmxhY2suYWNjdXJhY3l9JTwvc3Bhbj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicG0tYWNjLWJhclwiPjxkaXYgY2xhc3M9XCJwbS1hY2MtZmlsbCR7YWNjQ2xhc3Moc3RhdHMuYmxhY2suYWNjdXJhY3kpfVwiIHN0eWxlPVwid2lkdGg6JHtzdGF0cy5ibGFjay5hY2N1cmFjeX0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicG0tcm93XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwbS12YWwgbGVmdFwiPlxuICAgICAgICAgICske3N0YXRzLndoaXRlLmNhcHR1cmVkUG9pbnRzfSBwdHNcbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInBtLWNhcHR1cmVkLWdseXBoc1wiPiR7Y2FwR2x5cGhzKHN0YXRzLndoaXRlLmNhcHR1cmVkUGllY2VzKX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8c3BhbiBjbGFzcz1cInBtLW1ldHJpYy1sYWJlbFwiPkNhcHR1cmVkPC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG0tdmFsIHJpZ2h0XCI+XG4gICAgICAgICAgKyR7c3RhdHMuYmxhY2suY2FwdHVyZWRQb2ludHN9IHB0c1xuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicG0tY2FwdHVyZWQtZ2x5cGhzXCI+JHtjYXBHbHlwaHMoc3RhdHMuYmxhY2suY2FwdHVyZWRQaWVjZXMpfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJwbS1yb3dcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBtLXZhbCBsZWZ0XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJwbS1ibHVuZGVyLWNoaXAgJHtzdGF0cy53aGl0ZS5ibHVuZGVycyA9PT0gMCA/ICdjbGVhbicgOiAnd2Fybid9XCI+JHtzdGF0cy53aGl0ZS5ibHVuZGVyc308L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8c3BhbiBjbGFzcz1cInBtLW1ldHJpYy1sYWJlbFwiPkJsdW5kZXJzPC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG0tdmFsIHJpZ2h0XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJwbS1ibHVuZGVyLWNoaXAgJHtzdGF0cy5ibGFjay5ibHVuZGVycyA9PT0gMCA/ICdjbGVhbicgOiAnd2Fybid9XCI+JHtzdGF0cy5ibGFjay5ibHVuZGVyc308L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tbWl0SHVtYW5Nb3ZlKG1vdmU6IE1vdmUsIHZpYURyYWc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tb2RlID09PSAncHV6emxlJykge1xuICAgICAgdGhpcy5oYW5kbGVQdXp6bGVNb3ZlKG1vdmUsIHZpYURyYWcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5tb2RlID09PSAnZGFpbHknKSB7XG4gICAgICB0aGlzLmhhbmRsZURhaWx5TW92ZShtb3ZlLCB2aWFEcmFnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2xlc3NvbicpIHtcbiAgICAgIHRoaXMuaGFuZGxlTGVzc29uTW92ZShtb3ZlLCB2aWFEcmFnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnJlY29yZE1hdGNoTW92ZVF1YWxpdHkobW92ZSwgZmFsc2UpO1xuICAgIGNvbnN0IHBsYXllZCA9IHRoaXMuZW5naW5lLm1ha2VNb3ZlKG1vdmUpO1xuICAgIHRoaXMuYm9hcmQuY2xlYXJIaW50KCk7XG4gICAgdGhpcy5ib2FyZC5sYXN0TW92ZSA9IHsgZnJvbTogcGxheWVkLmZyb20sIHRvOiBwbGF5ZWQudG8gfTtcbiAgICB0aGlzLmJvYXJkLnRyaWdnZXJNb3ZlQW5pbShwbGF5ZWQsIHsgc2tpcFNsaWRlOiB2aWFEcmFnLCBzcGVlZFNjYWxlOiAxIH0pO1xuICAgIHRoaXMucGxheU1vdmVTb3VuZChwbGF5ZWQpO1xuXG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ3Bhc3NwbGF5JyAmJiB0aGlzLnByZWZzLmF1dG9GbGlwKSB7XG4gICAgICB0aGlzLmJvYXJkLmZsaXBwZWQgPSB0aGlzLmVuZ2luZS50dXJuID09PSAnYic7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVBbGxHYW1lVUkoKTtcbiAgICBjb25zdCBlbmRlZCA9IHRoaXMuY2hlY2tHYW1lT3ZlcigpO1xuICAgIGlmICghZW5kZWQgJiYgdGhpcy5tb2RlID09PSAnY29tcHV0ZXInICYmIHRoaXMuZW5naW5lLnR1cm4gIT09IHRoaXMuaHVtYW5TaWRlKSB7XG4gICAgICB0aGlzLmFpUGVuZGluZ1RpbWVyID0gMC4zNjtcbiAgICB9XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZUFpTW92ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLm1vZGUgIT09ICdjb21wdXRlcicgfHwgdGhpcy5hdXRvQm90RW5hYmxlZCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmVuZ2luZS50dXJuID09PSB0aGlzLmh1bWFuU2lkZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgYmVzdCA9IGZpbmRCZXN0TW92ZSh0aGlzLmVuZ2luZSwgdGhpcy5wcmVmcy5kaWZmaWN1bHR5LCB7XG4gICAgICBzdGFnZTogdGhpcy5wcmVmcy5jb21wdXRlclN0YWdlLFxuICAgIH0pO1xuICAgIGlmICghYmVzdCkge1xuICAgICAgdGhpcy5jaGVja0dhbWVPdmVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5yZWNvcmRNYXRjaE1vdmVRdWFsaXR5KGJlc3QsIGZhbHNlKTtcbiAgICBjb25zdCBwbGF5ZWQgPSB0aGlzLmVuZ2luZS5tYWtlTW92ZShiZXN0KTtcbiAgICB0aGlzLmJvYXJkLmNsZWFySGludCgpO1xuICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSB7IGZyb206IHBsYXllZC5mcm9tLCB0bzogcGxheWVkLnRvIH07XG4gICAgdGhpcy5ib2FyZC50cmlnZ2VyTW92ZUFuaW0ocGxheWVkLCB7IHNwZWVkU2NhbGU6IDEgfSk7XG4gICAgdGhpcy5wbGF5TW92ZVNvdW5kKHBsYXllZCk7XG4gICAgdGhpcy51cGRhdGVBbGxHYW1lVUkoKTtcbiAgICB0aGlzLmNoZWNrR2FtZU92ZXIoKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gQVVUTy1CT1QgPT09PT09PT09PT09PT09PT09PT1cbiAgcHJpdmF0ZSBnZXRBdXRvQm90SW50ZXJ2YWwoKTogbnVtYmVyIHtcbiAgICBpZiAodGhpcy5hdXRvQm90U3BlZWQgPT09IDEwKSByZXR1cm4gMC4wNzU7IC8vIH43NW1zIHBlciBtb3ZlXG4gICAgaWYgKHRoaXMuYXV0b0JvdFNwZWVkID09PSA1KSByZXR1cm4gMC4xNzsgLy8gfjE3MG1zIHBlciBtb3ZlXG4gICAgcmV0dXJuIDAuNjU7IC8vIDF4IG5vcm1hbCBwYWNlXG4gIH1cblxuICBwcml2YXRlIGdldEF1dG9Cb3RBbmltRHVyYXRpb24oKTogbnVtYmVyIHtcbiAgICBpZiAodGhpcy5hdXRvQm90U3BlZWQgPT09IDEwKSByZXR1cm4gMC4wNDg7XG4gICAgaWYgKHRoaXMuYXV0b0JvdFNwZWVkID09PSA1KSByZXR1cm4gMC4wOTU7XG4gICAgcmV0dXJuIDAuMTc7XG4gIH1cblxuICBwcml2YXRlIGdldEF1dG9Cb3ROZXh0TWF0Y2hEZWxheSgpOiBudW1iZXIge1xuICAgIGlmICh0aGlzLmF1dG9Cb3RTcGVlZCA9PT0gMTApIHJldHVybiAwLjU1O1xuICAgIGlmICh0aGlzLmF1dG9Cb3RTcGVlZCA9PT0gNSkgcmV0dXJuIDAuOTU7XG4gICAgcmV0dXJuIDEuODtcbiAgfVxuXG4gIHByaXZhdGUgY29udGludWVBdXRvQm90TmV4dE1hdGNoKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hdXRvQm90RW5hYmxlZCB8fCAodGhpcy5tb2RlICE9PSAnY29tcHV0ZXInICYmIHRoaXMubW9kZSAhPT0gJ3Bhc3NwbGF5JykpIHJldHVybjtcbiAgICBpZiAodGhpcy5tb2RlID09PSAnY29tcHV0ZXInICYmIHRoaXMuYXV0b0JvdE5leHRBZHZhbmNlU3RhZ2UpIHtcbiAgICAgIHRoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSA9IE1hdGgubWluKDEwLCB0aGlzLnByZWZzLmNvbXB1dGVyU3RhZ2UgKyAxKTtcbiAgICAgIHNhdmVQcmVmcyh0aGlzLnByZWZzKTtcbiAgICB9XG4gICAgdGhpcy5hdXRvQm90TmV4dEFkdmFuY2VTdGFnZSA9IGZhbHNlO1xuICAgIHRoaXMuc3RhcnRNb2RlKHRoaXMubW9kZSwgeyBwcmVzZXJ2ZUF1dG9Cb3Q6IHRydWUgfSk7XG4gIH1cblxuICBzZXRBdXRvQm90KGVuYWJsZWQ6IGJvb2xlYW4sIHNwZWVkPzogQXV0b0JvdFNwZWVkKTogdm9pZCB7XG4gICAgaWYgKHNwZWVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHRoaXMuYXV0b0JvdFNwZWVkID0gc3BlZWQ7XG4gICAgfVxuXG4gICAgaWYgKFxuICAgICAgdGhpcy5tb2RlID09PSAncHV6emxlJyB8fFxuICAgICAgdGhpcy5tb2RlID09PSAnZGFpbHknIHx8XG4gICAgICB0aGlzLm1vZGUgPT09ICdsZXNzb24nIHx8XG4gICAgICAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyAmJiAhKHRoaXMuc2NyZWVuID09PSAnZ2FtZW92ZXInICYmICFlbmFibGVkKSlcbiAgICApIHtcbiAgICAgIHRoaXMuc3RvcEF1dG9Cb3QoKTtcbiAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5hdXRvQm90RW5hYmxlZCA9IGVuYWJsZWQ7XG5cbiAgICBpZiAoZW5hYmxlZCkge1xuICAgICAgdGhpcy5wZW5kaW5nUHJvbW90aW9uID0gbnVsbDtcbiAgICAgIHRoaXMuZWxQcm9tb092ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmJvYXJkLmNsZWFyU2VsZWN0aW9uKCk7XG4gICAgICB0aGlzLmJvYXJkLmNsZWFySGludCgpO1xuICAgICAgdGhpcy5haVBlbmRpbmdUaW1lciA9IG51bGw7XG4gICAgICB0aGlzLmF1dG9Cb3ROZXh0TWF0Y2hUaW1lciA9IG51bGw7XG5cbiAgICAgIGNvbnN0IGludGVydmFsID0gdGhpcy5nZXRBdXRvQm90SW50ZXJ2YWwoKTtcbiAgICAgIGlmICh0aGlzLmF1dG9Cb3RUaW1lciA9PT0gbnVsbCkge1xuICAgICAgICAvLyBTdGFydCBwcm9tcHRseSB3aGVuIHRvZ2dsZWQgb25cbiAgICAgICAgdGhpcy5hdXRvQm90VGltZXIgPSBNYXRoLm1pbigwLjA1LCBpbnRlcnZhbCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBJbW1lZGlhdGVseSB0aWdodGVuIHJlbWFpbmluZyBkZWxheSB3aGVuIHN3aXRjaGluZyB0byBhIGZhc3RlciBzcGVlZFxuICAgICAgICB0aGlzLmF1dG9Cb3RUaW1lciA9IE1hdGgubWluKHRoaXMuYXV0b0JvdFRpbWVyLCBpbnRlcnZhbCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYXV0b0JvdFRpbWVyID0gbnVsbDtcbiAgICAgIHRoaXMuYXV0b0JvdE5leHRNYXRjaFRpbWVyID0gbnVsbDtcbiAgICAgIHRoaXMuYXV0b0JvdE5leHRBZHZhbmNlU3RhZ2UgPSBmYWxzZTtcbiAgICAgIC8vIElmIHBhdXNlZCBvbiB0aGUgQ29tcHV0ZXIncyB0dXJuIGluIFBsYXkgdnMgQ29tcHV0ZXIsIGhhbmQgYmFjayB0byBub3JtYWwgQUlcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJyAmJiB0aGlzLmVuZ2luZS50dXJuICE9PSB0aGlzLmh1bWFuU2lkZSkge1xuICAgICAgICB0aGlzLmFpUGVuZGluZ1RpbWVyID0gMC4zNjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnN5bmNBdXRvQm90VUkoKTtcbiAgICB0aGlzLnVwZGF0ZVBsYXllckJhcnMoKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdG9wQXV0b0JvdCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1dG9Cb3RFbmFibGVkID0gZmFsc2U7XG4gICAgdGhpcy5hdXRvQm90VGltZXIgPSBudWxsO1xuICAgIHRoaXMuYXV0b0JvdE5leHRNYXRjaFRpbWVyID0gbnVsbDtcbiAgICB0aGlzLmF1dG9Cb3ROZXh0QWR2YW5jZVN0YWdlID0gZmFsc2U7XG4gICAgdGhpcy5zeW5jQXV0b0JvdFVJKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNBdXRvQm90VUkoKTogdm9pZCB7XG4gICAgY29uc3QgcnVubmluZyA9IHRoaXMuYXV0b0JvdEVuYWJsZWQ7XG4gICAgY29uc3QgbGFiZWxUZXh0ID0gcnVubmluZyA/ICdTdG9wIEJvdCcgOiAnQXV0by1Cb3QnO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBbJ2J0bi1zaWRlLWF1dG9ib3QnLCAnYnRuLW1vYmlsZS1hdXRvYm90J10pIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTtcbiAgICAgIGlmICghYnRuKSBjb250aW51ZTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBydW5uaW5nKTtcbiAgICAgIGJ0bi5zZXRBdHRyaWJ1dGUoJ2FyaWEtcHJlc3NlZCcsIFN0cmluZyhydW5uaW5nKSk7XG4gICAgICBjb25zdCBsYWJlbCA9IGJ0bi5xdWVyeVNlbGVjdG9yKCcuYXV0b2JvdC1sYWJlbCcpO1xuICAgICAgaWYgKGxhYmVsKSBsYWJlbC50ZXh0Q29udGVudCA9IGxhYmVsVGV4dDtcbiAgICB9XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1hdXRvYm90LWJveCcpPy5jbGFzc0xpc3QudG9nZ2xlKCdydW5uaW5nJywgcnVubmluZyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vYmlsZS1hdXRvYm90LWJhcicpPy5jbGFzc0xpc3QudG9nZ2xlKCdydW5uaW5nJywgcnVubmluZyk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuYXV0b2JvdC1zcGVlZHMgLnNwZWVkLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgY29uc3Qgc3AgPSBOdW1iZXIoKGJ0biBhcyBIVE1MRWxlbWVudCkuZGF0YXNldC5zcGVlZCk7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3AgPT09IHRoaXMuYXV0b0JvdFNwZWVkKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZUF1dG9Cb3RNb3ZlKCk6IHZvaWQge1xuICAgIGlmIChcbiAgICAgICF0aGlzLmF1dG9Cb3RFbmFibGVkIHx8XG4gICAgICB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8XG4gICAgICB0aGlzLm1vZGUgPT09ICdwdXp6bGUnIHx8XG4gICAgICB0aGlzLm1vZGUgPT09ICdkYWlseScgfHxcbiAgICAgIHRoaXMubW9kZSA9PT0gJ2xlc3NvbidcbiAgICApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBiYXNlRGlmZjogRGlmZmljdWx0eSA9IHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJyA/IHRoaXMucHJlZnMuZGlmZmljdWx0eSA6ICdpbnRlcm1lZGlhdGUnO1xuICAgIGNvbnN0IHN0YWdlT3B0ID0gdGhpcy5tb2RlID09PSAnY29tcHV0ZXInID8gdGhpcy5wcmVmcy5jb21wdXRlclN0YWdlIDogMjtcbiAgICBjb25zdCBzZWFyY2hPcHRzID1cbiAgICAgIHRoaXMuYXV0b0JvdFNwZWVkID09PSAxMFxuICAgICAgICA/IHsgbWF4RGVwdGg6IDIsIG1heFF1aWVzY2VuY2U6IDEsIHN0YWdlOiBzdGFnZU9wdCB9XG4gICAgICAgIDogdGhpcy5hdXRvQm90U3BlZWQgPT09IDVcbiAgICAgICAgICA/IHsgbWF4RGVwdGg6IDIsIG1heFF1aWVzY2VuY2U6IDIsIHN0YWdlOiBzdGFnZU9wdCB9XG4gICAgICAgICAgOiB7IHN0YWdlOiBzdGFnZU9wdCB9O1xuXG4gICAgY29uc3QgYmVzdCA9IGZpbmRCZXN0TW92ZSh0aGlzLmVuZ2luZSwgYmFzZURpZmYsIHNlYXJjaE9wdHMpO1xuICAgIGlmICghYmVzdCkge1xuICAgICAgdGhpcy5jaGVja0dhbWVPdmVyKCk7XG4gICAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMucmVjb3JkTWF0Y2hNb3ZlUXVhbGl0eShiZXN0LCB0aGlzLmF1dG9Cb3RTcGVlZCA+PSA1KTtcbiAgICBjb25zdCBwbGF5ZWQgPSB0aGlzLmVuZ2luZS5tYWtlTW92ZShiZXN0KTtcbiAgICB0aGlzLmJvYXJkLmNsZWFySGludCgpO1xuICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSB7IGZyb206IHBsYXllZC5mcm9tLCB0bzogcGxheWVkLnRvIH07XG4gICAgdGhpcy5ib2FyZC50cmlnZ2VyTW92ZUFuaW0ocGxheWVkLCB7XG4gICAgICBkdXJhdGlvbjogdGhpcy5nZXRBdXRvQm90QW5pbUR1cmF0aW9uKCksXG4gICAgICBzcGVlZFNjYWxlOiB0aGlzLmF1dG9Cb3RTcGVlZCxcbiAgICB9KTtcbiAgICB0aGlzLnBsYXlNb3ZlU291bmQocGxheWVkKTtcbiAgICB0aGlzLnVwZGF0ZUFsbEdhbWVVSSgpO1xuXG4gICAgY29uc3QgZW5kZWQgPSB0aGlzLmNoZWNrR2FtZU92ZXIoKTtcbiAgICBpZiAoIWVuZGVkICYmIHRoaXMuYXV0b0JvdEVuYWJsZWQpIHtcbiAgICAgIHRoaXMuYXV0b0JvdFRpbWVyID0gdGhpcy5nZXRBdXRvQm90SW50ZXJ2YWwoKTtcbiAgICB9XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheU1vdmVTb3VuZChtb3ZlOiBNb3ZlKTogdm9pZCB7XG4gICAgY29uc3QgcmVzID0gdGhpcy5lbmdpbmUuZ2V0R2FtZVJlc3VsdCgpO1xuICAgIGNvbnN0IHNwZWVkU2NhbGU6IDEgfCA1IHwgMTAgPSB0aGlzLmF1dG9Cb3RFbmFibGVkID8gdGhpcy5hdXRvQm90U3BlZWQgOiAxO1xuXG4gICAgLy8gVGFjdGlsZSBoYXJkd29vZCBwaWVjZSBwbGFjZW1lbnQgY2xhY2sgKGF1dG9tYXRpY2FsbHkgdG9uZWQgZG93biBhdCA1eC8xMHggQXV0by1Cb3Qgc3BlZWRzKVxuICAgIGF1ZGlvLnBsYXlQaWVjZVBsYWNlKHtcbiAgICAgIHNwZWVkU2NhbGUsXG4gICAgICBpc0NhcHR1cmU6IEJvb2xlYW4obW92ZS5jYXB0dXJlZCB8fCBtb3ZlLmlzRW5QYXNzYW50KSxcbiAgICB9KTtcblxuICAgIGlmIChtb3ZlLmNhcHR1cmVkID09PSAncScgfHwgbW92ZS5jYXB0dXJlZCA9PT0gJ3InKSB7XG4gICAgICBhdWRpby5wbGF5TWFqb3JDYXB0dXJlSW1wYWN0KG1vdmUuY2FwdHVyZWQsIHNwZWVkU2NhbGUpO1xuICAgIH1cblxuICAgIGlmIChyZXMuc3RhdHVzID09PSAnY2hlY2ttYXRlJykge1xuICAgICAgY29uc3QgaXNIaWdoUmFua0NvbXB1dGVyV2luID1cbiAgICAgICAgdGhpcy5tb2RlID09PSAnY29tcHV0ZXInICYmXG4gICAgICAgIHJlcy53aW5uZXIgPT09IHRoaXMuaHVtYW5TaWRlICYmXG4gICAgICAgIHRoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSA+PSAzO1xuICAgICAgaWYgKGlzSGlnaFJhbmtDb21wdXRlcldpbikge1xuICAgICAgICBhdWRpby5wbGF5Q2VsZWJyYXRpb25GYW5mYXJlKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhdWRpby5wbGF5U2Z4KCd2aWN0b3J5Jyk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc2Z4T3B0cyA9IHRoaXMuYXV0b0JvdEVuYWJsZWRcbiAgICAgID8gdGhpcy5hdXRvQm90U3BlZWQgPT09IDEwXG4gICAgICAgID8geyB0aHJvdHRsZU1zOiAxODAsIHZvbHVtZVNjYWxlOiAwLjQ1IH1cbiAgICAgICAgOiB0aGlzLmF1dG9Cb3RTcGVlZCA9PT0gNVxuICAgICAgICAgID8geyB0aHJvdHRsZU1zOiAxNDAsIHZvbHVtZVNjYWxlOiAwLjY1IH1cbiAgICAgICAgICA6IHVuZGVmaW5lZFxuICAgICAgOiB1bmRlZmluZWQ7XG5cbiAgICBpZiAodGhpcy5lbmdpbmUuaXNJbkNoZWNrKHRoaXMuZW5naW5lLnR1cm4pKSB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjaGVjaycsIHNmeE9wdHMpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAobW92ZS5pc0Nhc3RsZUtpbmdzaWRlIHx8IG1vdmUuaXNDYXN0bGVRdWVlbnNpZGUpIHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ2Nhc3RsZScsIHNmeE9wdHMpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAobW92ZS5jYXB0dXJlZCB8fCBtb3ZlLmlzRW5QYXNzYW50KSB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdjYXB0dXJlJywgc2Z4T3B0cyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGF1ZGlvLnBsYXlTZngoJ21vdmUnLCBzZnhPcHRzKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tHYW1lT3ZlcigpOiBib29sZWFuIHtcbiAgICBjb25zdCByZXMgPSB0aGlzLmVuZ2luZS5nZXRHYW1lUmVzdWx0KCk7XG4gICAgaWYgKHJlcy5zdGF0dXMgPT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3Qga2VlcENvbnRpbnVvdXNBdXRvQm90ID1cbiAgICAgIHRoaXMuYXV0b0JvdEVuYWJsZWQgJiYgKHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJyB8fCB0aGlzLm1vZGUgPT09ICdwYXNzcGxheScpO1xuICAgIGlmIChrZWVwQ29udGludW91c0F1dG9Cb3QpIHtcbiAgICAgIHRoaXMuYXV0b0JvdFRpbWVyID0gbnVsbDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdG9wQXV0b0JvdCgpO1xuICAgIH1cbiAgICB0aGlzLmFpUGVuZGluZ1RpbWVyID0gbnVsbDtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgY29uc3QgdGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci10aXRsZScpITtcbiAgICBjb25zdCBkZXNjRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItZGVzYycpITtcbiAgICBjb25zdCBpY29uRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItaWNvbicpITtcbiAgICBjb25zdCBuZXh0U3RhZ2VCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW5leHQtc3RhZ2UnKSE7XG4gICAgY29uc3QgcGxheUFnYWluQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykhO1xuICAgIGxldCBzaG93TmV4dFN0YWdlID0gZmFsc2U7XG5cbiAgICBpZiAocmVzLnN0YXR1cyA9PT0gJ2NoZWNrbWF0ZScpIHtcbiAgICAgIGNvbnN0IHdpbm5lck5hbWUgPSByZXMud2lubmVyID09PSAndycgPyAnV2hpdGUnIDogJ0JsYWNrJztcbiAgICAgIGljb25FbC50ZXh0Q29udGVudCA9IHJlcy53aW5uZXIgPT09ICd3JyA/ICdcdTI2NTQnIDogJ1x1MjY1QSc7XG4gICAgICB0aXRsZUVsLnRleHRDb250ZW50ID0gJ0NoZWNrbWF0ZSEnO1xuICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJykge1xuICAgICAgICBjb25zdCBjdXJQcm9maWxlID0gZ2V0Q29tcHV0ZXJTdGFnZVByb2ZpbGUodGhpcy5wcmVmcy5jb21wdXRlclN0YWdlKTtcbiAgICAgICAgaWYgKHJlcy53aW5uZXIgPT09IHRoaXMuaHVtYW5TaWRlKSB7XG4gICAgICAgICAgY29uc3QgbmV4dFByb2ZpbGUgPSBnZXRDb21wdXRlclN0YWdlUHJvZmlsZShNYXRoLm1pbigxMCwgdGhpcy5wcmVmcy5jb21wdXRlclN0YWdlICsgMSkpO1xuICAgICAgICAgIGlmICh0aGlzLnByZWZzLmNvbXB1dGVyU3RhZ2UgPCAxMCkge1xuICAgICAgICAgICAgc2hvd05leHRTdGFnZSA9IHRydWU7XG4gICAgICAgICAgICBkZXNjRWwudGV4dENvbnRlbnQgPSBgQnJpbGxpYW50IHBsYXkhIFN0YWdlICR7Y3VyUHJvZmlsZS5zdGFnZX0gY2xlYXJlZCBcdTIwMTQgU3RhZ2UgJHtuZXh0UHJvZmlsZS5zdGFnZX0gKCR7bmV4dFByb2ZpbGUubGFiZWx9LCAke25leHRQcm9maWxlLmVsb30pIGF3YWl0cyFgO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBkZXNjRWwudGV4dENvbnRlbnQgPSBgR3JhbmRtYXN0ZXIgdmljdG9yeSEgWW91IGNvbnF1ZXJlZCBTdGFnZSAke2N1clByb2ZpbGUuc3RhZ2V9IGFzICR7d2lubmVyTmFtZX0uYDtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZGVzY0VsLnRleHRDb250ZW50ID0gYFN0YWdlICR7Y3VyUHJvZmlsZS5zdGFnZX0gQ29tcHV0ZXIgd2lucyBhcyAke3dpbm5lck5hbWV9LiBGYW5jeSBhIHJlbWF0Y2g/YDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZGVzY0VsLnRleHRDb250ZW50ID0gYCR7d2lubmVyTmFtZX0gd2lucyBieSBjaGVja21hdGUhYDtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHJlcy5zdGF0dXMgPT09ICdzdGFsZW1hdGUnKSB7XG4gICAgICBpY29uRWwudGV4dENvbnRlbnQgPSAnXHUwMEJEJztcbiAgICAgIHRpdGxlRWwudGV4dENvbnRlbnQgPSAnU3RhbGVtYXRlJztcbiAgICAgIGRlc2NFbC50ZXh0Q29udGVudCA9ICdUaGUgbWF0Y2ggZW5kcyBpbiBhIGRyYXcgXHUyMDE0IG5vIGxlZ2FsIG1vdmVzIHJlbWFpbi4nO1xuICAgIH0gZWxzZSB7XG4gICAgICBpY29uRWwudGV4dENvbnRlbnQgPSAnXHUwMEJEJztcbiAgICAgIHRpdGxlRWwudGV4dENvbnRlbnQgPSAnRHJhdyc7XG4gICAgICBjb25zdCByZWFzb25NYXAgPSB7XG4gICAgICAgIGluc3VmZmljaWVudDogJ0RyYXcgYnkgaW5zdWZmaWNpZW50IG1hdGluZyBtYXRlcmlhbC4nLFxuICAgICAgICAnZmlmdHktbW92ZSc6ICdEcmF3IGJ5IHRoZSA1MC1tb3ZlIHJ1bGUuJyxcbiAgICAgICAgcmVwZXRpdGlvbjogJ0RyYXcgYnkgdGhyZWVmb2xkIHJlcGV0aXRpb24uJyxcbiAgICAgIH07XG4gICAgICBkZXNjRWwudGV4dENvbnRlbnQgPSByZWFzb25NYXBbcmVzLnJlYXNvbl07XG4gICAgfVxuXG4gICAgaWYgKGtlZXBDb250aW51b3VzQXV0b0JvdCkge1xuICAgICAgY29uc3Qgc2hvdWxkQWR2YW5jZSA9XG4gICAgICAgIHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJyAmJlxuICAgICAgICByZXMuc3RhdHVzID09PSAnY2hlY2ttYXRlJyAmJlxuICAgICAgICByZXMud2lubmVyID09PSB0aGlzLmh1bWFuU2lkZSAmJlxuICAgICAgICB0aGlzLnByZWZzLmNvbXB1dGVyU3RhZ2UgPCAxMDtcbiAgICAgIHRoaXMuYXV0b0JvdE5leHRBZHZhbmNlU3RhZ2UgPSBzaG91bGRBZHZhbmNlO1xuICAgICAgdGhpcy5hdXRvQm90TmV4dE1hdGNoVGltZXIgPSB0aGlzLmdldEF1dG9Cb3ROZXh0TWF0Y2hEZWxheSgpO1xuICAgICAgZGVzY0VsLnRleHRDb250ZW50ICs9IHNob3VsZEFkdmFuY2VcbiAgICAgICAgPyBgIEF1dG8tQm90IGFkdmFuY2luZyB0byBTdGFnZSAke3RoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSArIDF9XHUyMDI2YFxuICAgICAgICA6ICcgQXV0by1Cb3Qgc3RhcnRpbmcgbmV4dCBtYXRjaFx1MjAyNic7XG4gICAgfVxuXG4gICAgLy8gQ29tcHV0ZSAmIGRpc3BsYXkgUG9zdC1NYXRjaCBTdGF0aXN0aWNzIGZvciBQbGF5IHZzIENvbXB1dGVyICYgUGFzcyAmIFBsYXlcbiAgICBpZiAodGhpcy5tb2RlID09PSAnY29tcHV0ZXInIHx8IHRoaXMubW9kZSA9PT0gJ3Bhc3NwbGF5Jykge1xuICAgICAgdGhpcy5sYXN0TWF0Y2hTdGF0cyA9IHRoaXMuY29tcHV0ZU1hdGNoU3RhdHMoKTtcbiAgICAgIHRoaXMucmVuZGVyUG9zdE1hdGNoU3RhdHModGhpcy5sYXN0TWF0Y2hTdGF0cyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubGFzdE1hdGNoU3RhdHMgPSBudWxsO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Bvc3RtYXRjaC1zdGF0cycpPy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICBuZXh0U3RhZ2VCdG4uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNob3dOZXh0U3RhZ2UpO1xuICAgIHBsYXlBZ2FpbkJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdwcmltYXJ5JywgIXNob3dOZXh0U3RhZ2UpO1xuICAgIHRoaXMuZWxHYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy51cGRhdGVQbGF5ZXJCYXJzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlVW5kbygpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICB0aGlzLm1vZGUgPT09ICdwdXp6bGUnIHx8XG4gICAgICB0aGlzLm1vZGUgPT09ICdkYWlseScgfHxcbiAgICAgIHRoaXMubW9kZSA9PT0gJ2xlc3NvbicgfHxcbiAgICAgIHRoaXMuZW5naW5lLmhpc3RvcnkubGVuZ3RoID09PSAwXG4gICAgKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5zdG9wQXV0b0JvdCgpO1xuICAgIHRoaXMuYWlQZW5kaW5nVGltZXIgPSBudWxsO1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLmxhc3RNYXRjaFN0YXRzID0gbnVsbDtcbiAgICAgIHRoaXMuZWxHYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2NvbXB1dGVyJykge1xuICAgICAgLy8gVW5kbyBiYWNrIHRvIGh1bWFuJ3MgdHVyblxuICAgICAgaWYgKHRoaXMuZW5naW5lLnVuZG9Nb3ZlKCkpIHRoaXMubWF0Y2hNb3ZlTG9nLnBvcCgpO1xuICAgICAgaWYgKHRoaXMuZW5naW5lLnR1cm4gIT09IHRoaXMuaHVtYW5TaWRlICYmIHRoaXMuZW5naW5lLmhpc3RvcnkubGVuZ3RoID4gMCkge1xuICAgICAgICBpZiAodGhpcy5lbmdpbmUudW5kb01vdmUoKSkgdGhpcy5tYXRjaE1vdmVMb2cucG9wKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS51bmRvTW92ZSgpKSB0aGlzLm1hdGNoTW92ZUxvZy5wb3AoKTtcbiAgICAgIGlmICh0aGlzLnByZWZzLmF1dG9GbGlwKSB7XG4gICAgICAgIHRoaXMuYm9hcmQuZmxpcHBlZCA9IHRoaXMuZW5naW5lLnR1cm4gPT09ICdiJztcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmJvYXJkLmNsZWFyU2VsZWN0aW9uKCk7XG4gICAgdGhpcy5ib2FyZC5jbGVhckhpbnQoKTtcbiAgICB0aGlzLmJvYXJkLmNsZWFyRWZmZWN0cygpO1xuICAgIGNvbnN0IGxhc3QgPSB0aGlzLmVuZ2luZS5nZXRMYXN0TW92ZSgpO1xuICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSBsYXN0ID8geyBmcm9tOiBsYXN0LmZyb20sIHRvOiBsYXN0LnRvIH0gOiBudWxsO1xuICAgIHRoaXMudXBkYXRlQWxsR2FtZVVJKCk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckhpbnQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hdXRvQm90RW5hYmxlZCkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2xlc3NvbicpIHtcbiAgICAgIHRoaXMudHJpZ2dlckxlc3NvblRpcCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1vZGUgPT09ICdwdXp6bGUnKSB7XG4gICAgICBpZiAodGhpcy5wdXp6bGVTb2x2ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGV4cGVjdGVkVWNpID0gdGhpcy5jdXJyZW50UHV6emxlLnNvbHV0aW9uW3RoaXMucHV6emxlU3RlcF07XG4gICAgICBpZiAoIWV4cGVjdGVkVWNpKSByZXR1cm47XG4gICAgICBjb25zdCBmcm9tID0gYWxnVG9TcShleHBlY3RlZFVjaS5zbGljZSgwLCAyKSk7XG4gICAgICBjb25zdCB0byA9IGFsZ1RvU3EoZXhwZWN0ZWRVY2kuc2xpY2UoMiwgNCkpO1xuICAgICAgdGhpcy5ib2FyZC5zZXRIaW50KGZyb20sIHRvKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLXB1enpsZS1oaW50JykhLnRleHRDb250ZW50ID0gdGhpcy5jdXJyZW50UHV6emxlLmhpbnRUZXh0O1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1vZGUgPT09ICdkYWlseScpIHtcbiAgICAgIGlmICh0aGlzLmRhaWx5U29sdmVkU2Vzc2lvbikgcmV0dXJuO1xuICAgICAgY29uc3QgZXhwZWN0ZWRVY2kgPSB0aGlzLmN1cnJlbnREYWlseVB1enpsZS5zb2x1dGlvblt0aGlzLmRhaWx5U3RlcF07XG4gICAgICBpZiAoIWV4cGVjdGVkVWNpKSByZXR1cm47XG4gICAgICBjb25zdCBmcm9tID0gYWxnVG9TcShleHBlY3RlZFVjaS5zbGljZSgwLCAyKSk7XG4gICAgICBjb25zdCB0byA9IGFsZ1RvU3EoZXhwZWN0ZWRVY2kuc2xpY2UoMiwgNCkpO1xuICAgICAgdGhpcy5ib2FyZC5zZXRIaW50KGZyb20sIHRvKTtcbiAgICAgIGNvbnN0IGhpbnRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWRhaWx5LWhpbnQnKTtcbiAgICAgIGlmIChoaW50RWwpIGhpbnRFbC50ZXh0Q29udGVudCA9IHRoaXMuY3VycmVudERhaWx5UHV6emxlLmhpbnRUZXh0O1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm1vZGUgPT09ICdjb21wdXRlcicgJiYgdGhpcy5lbmdpbmUudHVybiAhPT0gdGhpcy5odW1hblNpZGUpIHJldHVybjtcbiAgICBjb25zdCBoaW50ID0gZmluZEhpbnRNb3ZlKHRoaXMuZW5naW5lKTtcbiAgICBpZiAoaGludCkge1xuICAgICAgdGhpcy5ib2FyZC5zZXRIaW50KGhpbnQuZnJvbSwgaGludC50byk7XG4gICAgfVxuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gREFJTFkgUFVaWkxFIE1PREUgPT09PT09PT09PT09PT09PT09PT1cbiAgcHJpdmF0ZSBsb2FkRGFpbHlQdXp6bGUoKTogdm9pZCB7XG4gICAgY29uc3QgdG9kYXlLZXkgPSB0aGlzLmdldFRvZGF5RGF0ZUtleSgpO1xuICAgIGNvbnN0IGRhaWx5U3RhdHMgPSB0aGlzLnJlZnJlc2hEYWlseVN0cmVha0Zyb21DYWxlbmRhcigpO1xuICAgIHRoaXMuY3VycmVudERhaWx5UHV6emxlID0gZ2V0RGFpbHlQdXp6bGUodG9kYXlLZXkpO1xuICAgIHRoaXMuZGFpbHlTdGVwID0gMDtcbiAgICB0aGlzLmRhaWx5U29sdmVkU2Vzc2lvbiA9IGZhbHNlO1xuICAgIHRoaXMuZGFpbHlNaXN0YWtlTWFkZSA9IGZhbHNlO1xuICAgIHRoaXMuZGFpbHlSZXBseVRpbWVyID0gbnVsbDtcblxuICAgIHRoaXMuZW5naW5lLmxvYWRGZW4odGhpcy5jdXJyZW50RGFpbHlQdXp6bGUuZmVuKTtcbiAgICB0aGlzLmh1bWFuU2lkZSA9IHRoaXMuZW5naW5lLnR1cm47XG4gICAgdGhpcy5ib2FyZC5mbGlwcGVkID0gdGhpcy5odW1hblNpZGUgPT09ICdiJztcbiAgICB0aGlzLmJvYXJkLmNsZWFyU2VsZWN0aW9uKCk7XG4gICAgdGhpcy5ib2FyZC5jbGVhckhpbnQoKTtcbiAgICB0aGlzLmJvYXJkLmNsZWFyRWZmZWN0cygpO1xuICAgIHRoaXMuYm9hcmQuY2xlYXJHdWlkZVNxdWFyZXMoKTtcblxuICAgIGlmICh0aGlzLmN1cnJlbnREYWlseVB1enpsZS5sYXN0TW92ZSkge1xuICAgICAgY29uc3QgbG0gPSB0aGlzLmN1cnJlbnREYWlseVB1enpsZS5sYXN0TW92ZTtcbiAgICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSB7XG4gICAgICAgIGZyb206IGFsZ1RvU3EobG0uc2xpY2UoMCwgMikpLFxuICAgICAgICB0bzogYWxnVG9TcShsbS5zbGljZSgyLCA0KSksXG4gICAgICB9O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJvYXJkLmxhc3RNb3ZlID0gbnVsbDtcbiAgICB9XG5cbiAgICBjb25zdCBkaXNwbGF5RGF0ZSA9IGZvcm1hdERpc3BsYXlEYXRlKHRvZGF5S2V5KTtcbiAgICBjb25zdCB0aWVyTGFiZWwgPSBUSUVSX0xBQkVMW3RoaXMuY3VycmVudERhaWx5UHV6emxlLmRpZmZpY3VsdHldO1xuICAgIGNvbnN0IHRpZXJDbGFzcyA9IFRJRVJfQ0xBU1NbdGhpcy5jdXJyZW50RGFpbHlQdXp6bGUuZGlmZmljdWx0eV07XG4gICAgY29uc3QgcmF0aW5nVGV4dCA9IGAke3RpZXJMYWJlbH0gXHUwMEI3ICR7dGhpcy5jdXJyZW50RGFpbHlQdXp6bGUucmF0aW5nfWA7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1tb2RlLXN1YicpIS50ZXh0Q29udGVudCA9IGBEYWlseSBQdXp6bGUgXHUwMEI3ICR7ZGlzcGxheURhdGV9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFpbHktZGF0ZS1waWxsJykhLnRleHRDb250ZW50ID0gYFx1RDgzRFx1RENDNSAke2Rpc3BsYXlEYXRlfWA7XG4gICAgY29uc3QgZGlmZkJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhaWx5LWRpZmYtYmFkZ2UnKSE7XG4gICAgZGlmZkJhZGdlLnRleHRDb250ZW50ID0gcmF0aW5nVGV4dDtcbiAgICBkaWZmQmFkZ2UuY2xhc3NOYW1lID0gYGRpZmYtYmFkZ2UgJHt0aWVyQ2xhc3N9IGNvbXBhY3RgO1xuXG4gICAgY29uc3Qgc29sdmVkQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFpbHktc29sdmVkLWJhZGdlJykhO1xuICAgIHNvbHZlZEJhZGdlLnRleHRDb250ZW50ID0gZGFpbHlTdGF0cy5zb2x2ZWRUb2RheSA/ICdcdTI3MTMgU29sdmVkJyA6ICdVbnNvbHZlZCc7XG4gICAgc29sdmVkQmFkZ2UuY2xhc3NMaXN0LnRvZ2dsZSgnc29sdmVkJywgZGFpbHlTdGF0cy5zb2x2ZWRUb2RheSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1kYWlseS10aXRsZScpIS50ZXh0Q29udGVudCA9IHRoaXMuY3VycmVudERhaWx5UHV6emxlLnRpdGxlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWRhaWx5LWNhdCcpIS50ZXh0Q29udGVudCA9IHRoaXMuY3VycmVudERhaWx5UHV6emxlLmNhdGVnb3J5O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWRhaWx5LWRhdGUnKSEudGV4dENvbnRlbnQgPSBgXHVEODNEXHVEQ0M1ICR7ZGlzcGxheURhdGV9YDtcbiAgICBjb25zdCBzaWRlUmF0aW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtZGFpbHktcmF0aW5nJykhO1xuICAgIHNpZGVSYXRpbmcudGV4dENvbnRlbnQgPSByYXRpbmdUZXh0O1xuICAgIHNpZGVSYXRpbmcuY2xhc3NOYW1lID0gYGRpZmYtYmFkZ2UgJHt0aWVyQ2xhc3N9IGNvbXBhY3RgO1xuXG4gICAgY29uc3QgaGludEJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWRhaWx5LWhpbnQnKSE7XG4gICAgaGludEJveC50ZXh0Q29udGVudCA9IGRhaWx5U3RhdHMuc29sdmVkVG9kYXlcbiAgICAgID8gYFRvZGF5XHUyMDE5cyBEYWlseSBQdXp6bGUgaXMgYWxyZWFkeSBzb2x2ZWQhIFJlcGxheSBpdCBhbnl0aW1lIGZvciBwcmFjdGljZSAoJHt0aGlzLmh1bWFuU2lkZSA9PT0gJ3cnID8gJ1doaXRlJyA6ICdCbGFjayd9IHRvIG1vdmUpLmBcbiAgICAgIDogYCR7dGhpcy5odW1hblNpZGUgPT09ICd3JyA/ICdXaGl0ZScgOiAnQmxhY2snfSB0byBtb3ZlLiBTb2x2ZSB0b2RheVx1MjAxOXMgdGFjdGljYWwgY2hhbGxlbmdlIHRvIGdyb3cgeW91ciBEYWlseSBTdHJlYWshYDtcblxuICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFpbHktZmVlZGJhY2stcGlsbCcpITtcbiAgICBwaWxsLnRleHRDb250ZW50ID0gZGFpbHlTdGF0cy5zb2x2ZWRUb2RheSA/ICdSZXBsYXkgTW9kZScgOiAnWW91ciBtb3ZlISc7XG4gICAgcGlsbC5jbGFzc05hbWUgPSBkYWlseVN0YXRzLnNvbHZlZFRvZGF5ID8gJ2ZlZWRiYWNrLXBpbGwgc29sdmVkJyA6ICdmZWVkYmFjay1waWxsIHJlYWR5JztcblxuICAgIHRoaXMucmVuZGVyRGFpbHlSZXdhcmRzVUkoKTtcbiAgICB0aGlzLnVwZGF0ZVBsYXllckJhcnMoKTtcbiAgICB0aGlzLnN5bmNUaXRsZVVJKCk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGFpbHlSZXdhcmRzVUkoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhdHMgPSB0aGlzLnJlZnJlc2hEYWlseVN0cmVha0Zyb21DYWxlbmRhcigpO1xuICAgIGNvbnN0IGN1ckxhYmVsID0gYFx1RDgzRFx1REQyNSAke3N0YXRzLmN1cnJlbnR9ICR7c3RhdHMuY3VycmVudCA9PT0gMSA/ICdEYXknIDogJ0RheXMnfSBTdHJlYWtgO1xuICAgIGNvbnN0IGJlc3RMYWJlbCA9IGBCZXN0OiAke3N0YXRzLmJlc3R9ICR7c3RhdHMuYmVzdCA9PT0gMSA/ICdEYXknIDogJ0RheXMnfWA7XG5cbiAgICBjb25zdCBiYW5uZXJTdHJlYWsgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFpbHktc3RyZWFrLWJhbm5lcicpO1xuICAgIGNvbnN0IGJhbm5lckJlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFpbHktYmVzdC1iYW5uZXInKTtcbiAgICBjb25zdCBzaWRlU3RyZWFrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtZGFpbHktc3RyZWFrJyk7XG4gICAgY29uc3Qgc2lkZUJlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1kYWlseS1iZXN0Jyk7XG4gICAgY29uc3QgbW9kYWxTdHJlYWsgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtZGFpbHktc3RyZWFrJyk7XG4gICAgY29uc3QgbW9kYWxCZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWRhaWx5LWJlc3QnKTtcblxuICAgIGlmIChiYW5uZXJTdHJlYWspIGJhbm5lclN0cmVhay50ZXh0Q29udGVudCA9IGN1ckxhYmVsO1xuICAgIGlmIChiYW5uZXJCZXN0KSBiYW5uZXJCZXN0LnRleHRDb250ZW50ID0gYmVzdExhYmVsO1xuICAgIGlmIChzaWRlU3RyZWFrKSBzaWRlU3RyZWFrLnRleHRDb250ZW50ID0gYFx1RDgzRFx1REQyNSAke3N0YXRzLmN1cnJlbnR9ICR7c3RhdHMuY3VycmVudCA9PT0gMSA/ICdEYXknIDogJ0RheXMnfWA7XG4gICAgaWYgKHNpZGVCZXN0KSBzaWRlQmVzdC50ZXh0Q29udGVudCA9IGBcdUQ4M0NcdURGQzYgJHtzdGF0cy5iZXN0fSAke3N0YXRzLmJlc3QgPT09IDEgPyAnRGF5JyA6ICdEYXlzJ31gO1xuICAgIGlmIChtb2RhbFN0cmVhaykgbW9kYWxTdHJlYWsudGV4dENvbnRlbnQgPSBgXHVEODNEXHVERDI1ICR7c3RhdHMuY3VycmVudH0gJHtzdGF0cy5jdXJyZW50ID09PSAxID8gJ0RheScgOiAnRGF5cyd9YDtcbiAgICBpZiAobW9kYWxCZXN0KSBtb2RhbEJlc3QudGV4dENvbnRlbnQgPSBgXHVEODNDXHVERkM2ICR7c3RhdHMuYmVzdH0gJHtzdGF0cy5iZXN0ID09PSAxID8gJ0RheScgOiAnRGF5cyd9YDtcblxuICAgIGNvbnN0IG5leHRMb2NrZWQgPSBEQUlMWV9SRVdBUkRTLmZpbmQoXG4gICAgICAocikgPT4gIWlzRGFpbHlSZXdhcmRVbmxvY2tlZChyLCBzdGF0cy5iZXN0LCB0aGlzLnByZWZzLmRhaWx5Q2xhaW1lZE1pbGVzdG9uZXMpXG4gICAgKTtcbiAgICBjb25zdCBuZXh0TGFiZWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYWlseS1yZXdhcmQtbmV4dC1sYWJlbCcpO1xuICAgIGNvbnN0IG5leHRDb3VudEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhaWx5LXJld2FyZC1uZXh0LWNvdW50Jyk7XG4gICAgY29uc3QgZmlsbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhaWx5LXJld2FyZC1maWxsJyk7XG4gICAgY29uc3QgbWluaUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhaWx5LW5leHQtcmV3YXJkLW1pbmknKTtcblxuICAgIGlmIChuZXh0TG9ja2VkKSB7XG4gICAgICBjb25zdCBwcm9ncmVzcyA9IE1hdGgubWluKG5leHRMb2NrZWQuZGF5cywgTWF0aC5tYXgoc3RhdHMuY3VycmVudCwgc3RhdHMuYmVzdCkpO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKChwcm9ncmVzcyAvIG5leHRMb2NrZWQuZGF5cykgKiAxMDApKTtcbiAgICAgIGlmIChuZXh0TGFiZWxFbCkgbmV4dExhYmVsRWwudGV4dENvbnRlbnQgPSBgTmV4dDogJHtuZXh0TG9ja2VkLnRpdGxlfWA7XG4gICAgICBpZiAobmV4dENvdW50RWwpIG5leHRDb3VudEVsLnRleHRDb250ZW50ID0gYCR7cHJvZ3Jlc3N9IC8gJHtuZXh0TG9ja2VkLmRheXN9ZGA7XG4gICAgICBpZiAoZmlsbEVsKSBmaWxsRWwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgICBpZiAobWluaUVsKSBtaW5pRWwudGV4dENvbnRlbnQgPSBgTmV4dDogJHtuZXh0TG9ja2VkLmRheXN9ZCAke25leHRMb2NrZWQudGl0bGV9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKG5leHRMYWJlbEVsKSBuZXh0TGFiZWxFbC50ZXh0Q29udGVudCA9ICdBbGwgU3RyZWFrIFJld2FyZHMgVW5sb2NrZWQhJztcbiAgICAgIGlmIChuZXh0Q291bnRFbCkgbmV4dENvdW50RWwudGV4dENvbnRlbnQgPSBgJHtEQUlMWV9SRVdBUkRTLmxlbmd0aH0gLyAke0RBSUxZX1JFV0FSRFMubGVuZ3RofWA7XG4gICAgICBpZiAoZmlsbEVsKSBmaWxsRWwuc3R5bGUud2lkdGggPSAnMTAwJSc7XG4gICAgICBpZiAobWluaUVsKSBtaW5pRWwudGV4dENvbnRlbnQgPSAnQWxsIFJld2FyZHMgVW5sb2NrZWQgXHUyNjA1JztcbiAgICB9XG5cbiAgICBjb25zdCBsaXN0RWxzID0gW1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtZGFpbHktcmV3YXJkcy1saXN0JyksXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtZGFpbHktcmV3YXJkcy1saXN0JyksXG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgY29udGFpbmVyIG9mIGxpc3RFbHMpIHtcbiAgICAgIGlmICghY29udGFpbmVyKSBjb250aW51ZTtcbiAgICAgIGNvbnRhaW5lci5pbm5lckhUTUwgPSAnJztcbiAgICAgIGZvciAoY29uc3QgcmV3YXJkIG9mIERBSUxZX1JFV0FSRFMpIHtcbiAgICAgICAgY29uc3QgdW5sb2NrZWQgPSBpc0RhaWx5UmV3YXJkVW5sb2NrZWQoXG4gICAgICAgICAgcmV3YXJkLFxuICAgICAgICAgIHN0YXRzLmJlc3QsXG4gICAgICAgICAgdGhpcy5wcmVmcy5kYWlseUNsYWltZWRNaWxlc3RvbmVzXG4gICAgICAgICk7XG4gICAgICAgIGNvbnN0IGVxdWlwcGVkID1cbiAgICAgICAgICByZXdhcmQua2luZCA9PT0gJ2JvYXJkJ1xuICAgICAgICAgICAgPyB0aGlzLnByZWZzLmJvYXJkVGhlbWUgPT09IHJld2FyZC50YXJnZXRJZFxuICAgICAgICAgICAgOiB0aGlzLnByZWZzLnBpZWNlU2V0ID09PSByZXdhcmQudGFyZ2V0SWQ7XG5cbiAgICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHJvdy5jbGFzc05hbWUgPSBgZGFpbHktcmV3YXJkLXJvdyR7dW5sb2NrZWQgPyAnIHVubG9ja2VkJyA6ICcnfWA7XG5cbiAgICAgICAgY29uc3QgaW5mbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBpbmZvLmNsYXNzTmFtZSA9ICdkYWlseS1yZXdhcmQtaW5mbyc7XG4gICAgICAgIGNvbnN0IGljb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIGljb24uY2xhc3NOYW1lID0gJ2RhaWx5LXJld2FyZC1pY29uJztcbiAgICAgICAgaWNvbi50ZXh0Q29udGVudCA9IHJld2FyZC5pY29uO1xuXG4gICAgICAgIGNvbnN0IHRleHRzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHRleHRzLmNsYXNzTmFtZSA9ICdkYWlseS1yZXdhcmQtdGV4dHMnO1xuICAgICAgICBjb25zdCBuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBuYW1lLmNsYXNzTmFtZSA9ICdkYWlseS1yZXdhcmQtbmFtZSc7XG4gICAgICAgIG5hbWUudGV4dENvbnRlbnQgPSBgJHtyZXdhcmQuZGF5c30tRGF5IFx1MDBCNyAke3Jld2FyZC50aXRsZX1gO1xuICAgICAgICBjb25zdCBzdWIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIHN1Yi5jbGFzc05hbWUgPSAnZGFpbHktcmV3YXJkLXN1Yic7XG4gICAgICAgIHN1Yi50ZXh0Q29udGVudCA9IHJld2FyZC5raW5kID09PSAnYm9hcmQnID8gJ0JvYXJkIFRoZW1lJyA6ICdGYW50YXN5IFBpZWNlIFNldCc7XG4gICAgICAgIHRleHRzLmFwcGVuZChuYW1lLCBzdWIpO1xuICAgICAgICBpbmZvLmFwcGVuZChpY29uLCB0ZXh0cyk7XG4gICAgICAgIHJvdy5hcHBlbmRDaGlsZChpbmZvKTtcblxuICAgICAgICBpZiAodW5sb2NrZWQpIHtcbiAgICAgICAgICBpZiAoZXF1aXBwZWQpIHtcbiAgICAgICAgICAgIGNvbnN0IHRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgICAgIHRhZy5jbGFzc05hbWUgPSAnZGFpbHktcmV3YXJkLXRhZyB1bmxvY2tlZCc7XG4gICAgICAgICAgICB0YWcudGV4dENvbnRlbnQgPSAnXHUyNzEzIEVxdWlwcGVkJztcbiAgICAgICAgICAgIHJvdy5hcHBlbmRDaGlsZCh0YWcpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBlcXVpcEJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICAgICAgZXF1aXBCdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgICAgICAgZXF1aXBCdG4uY2xhc3NOYW1lID0gJ2RhaWx5LXJld2FyZC1lcXVpcC1idG4nO1xuICAgICAgICAgICAgZXF1aXBCdG4udGV4dENvbnRlbnQgPSAnRXF1aXAnO1xuICAgICAgICAgICAgZXF1aXBCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgICAgIGlmIChyZXdhcmQua2luZCA9PT0gJ2JvYXJkJykge1xuICAgICAgICAgICAgICAgIHRoaXMuc2V0Qm9hcmRUaGVtZShyZXdhcmQudGFyZ2V0SWQgYXMgQm9hcmRUaGVtZUlkKTtcbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNldFBpZWNlU2V0KHJld2FyZC50YXJnZXRJZCBhcyBQaWVjZVNldElkKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB0aGlzLnJlbmRlckRhaWx5UmV3YXJkc1VJKCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHJvdy5hcHBlbmRDaGlsZChlcXVpcEJ0bik7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IHRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgICB0YWcuY2xhc3NOYW1lID0gJ2RhaWx5LXJld2FyZC10YWcnO1xuICAgICAgICAgIHRhZy50ZXh0Q29udGVudCA9IGBcdUQ4M0RcdUREMTIgJHtNYXRoLm1pbihzdGF0cy5iZXN0LCByZXdhcmQuZGF5cyl9LyR7cmV3YXJkLmRheXN9ZGA7XG4gICAgICAgICAgcm93LmFwcGVuZENoaWxkKHRhZyk7XG4gICAgICAgIH1cblxuICAgICAgICBjb250YWluZXIuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZURhaWx5TW92ZShtb3ZlOiBNb3ZlLCB2aWFEcmFnOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgZXhwZWN0ZWRVY2kgPSB0aGlzLmN1cnJlbnREYWlseVB1enpsZS5zb2x1dGlvblt0aGlzLmRhaWx5U3RlcF07XG4gICAgY29uc3QgcGxheWVkVWNpID0gbW92ZVRvVWNpKG1vdmUpO1xuXG4gICAgY29uc3QgdGVzdENsb25lID0gdGhpcy5lbmdpbmUuY2xvbmUoKTtcbiAgICB0ZXN0Q2xvbmUubWFrZU1vdmUobW92ZSk7XG4gICAgY29uc3QgaXNEaXJlY3RNYXRlID1cbiAgICAgIHRoaXMuZGFpbHlTdGVwID09PSB0aGlzLmN1cnJlbnREYWlseVB1enpsZS5zb2x1dGlvbi5sZW5ndGggLSAxICYmXG4gICAgICB0ZXN0Q2xvbmUuZ2V0R2FtZVJlc3VsdCgpLnN0YXR1cyA9PT0gJ2NoZWNrbWF0ZSc7XG5cbiAgICBpZiAocGxheWVkVWNpID09PSBleHBlY3RlZFVjaSB8fCBpc0RpcmVjdE1hdGUpIHtcbiAgICAgIGNvbnN0IHBsYXllZCA9IHRoaXMuZW5naW5lLm1ha2VNb3ZlKG1vdmUpO1xuICAgICAgdGhpcy5ib2FyZC5jbGVhckhpbnQoKTtcbiAgICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSB7IGZyb206IHBsYXllZC5mcm9tLCB0bzogcGxheWVkLnRvIH07XG4gICAgICB0aGlzLmJvYXJkLnRyaWdnZXJNb3ZlQW5pbShwbGF5ZWQsIHsgc2tpcFNsaWRlOiB2aWFEcmFnLCBzcGVlZFNjYWxlOiAxIH0pO1xuICAgICAgdGhpcy5kYWlseVN0ZXArKztcblxuICAgICAgaWYgKHRoaXMuZGFpbHlTdGVwID49IHRoaXMuY3VycmVudERhaWx5UHV6emxlLnNvbHV0aW9uLmxlbmd0aCkge1xuICAgICAgICB0aGlzLmRhaWx5U29sdmVkU2Vzc2lvbiA9IHRydWU7XG4gICAgICAgIGNvbnN0IHRvZGF5S2V5ID0gdGhpcy5nZXRUb2RheURhdGVLZXkoKTtcbiAgICAgICAgY29uc3QgcmVzdWx0ID0gcmVjb3JkRGFpbHlTb2x2ZSh0aGlzLnByZWZzLCB0b2RheUtleSk7XG4gICAgICAgIGlmICghcmVzdWx0LmFscmVhZHlTb2x2ZWQpIHtcbiAgICAgICAgICBjb25zdCBlYXJuZWQgPSB0aGlzLmRhaWx5TWlzdGFrZU1hZGVcbiAgICAgICAgICAgID8gTWF0aC5yb3VuZCh0aGlzLmN1cnJlbnREYWlseVB1enpsZS5wb2ludHMgKiAwLjcpXG4gICAgICAgICAgICA6IHRoaXMuY3VycmVudERhaWx5UHV6emxlLnBvaW50cztcbiAgICAgICAgICB0aGlzLnByZWZzLnB1enpsZVBvaW50cyArPSBlYXJuZWQ7XG4gICAgICAgIH1cbiAgICAgICAgc2F2ZVByZWZzKHRoaXMucHJlZnMpO1xuXG4gICAgICAgIGlmIChyZXN1bHQubmV3bHlVbmxvY2tlZFJld2FyZHMubGVuZ3RoID4gMCB8fCAhcmVzdWx0LmFscmVhZHlTb2x2ZWQpIHtcbiAgICAgICAgICBhdWRpby5wbGF5Q2VsZWJyYXRpb25GYW5mYXJlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYXVkaW8ucGxheVNmeCgndmljdG9yeScpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgcGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYWlseS1mZWVkYmFjay1waWxsJykhO1xuICAgICAgICBwaWxsLnRleHRDb250ZW50ID1cbiAgICAgICAgICByZXN1bHQubmV3bHlVbmxvY2tlZFJld2FyZHMubGVuZ3RoID4gMFxuICAgICAgICAgICAgPyAnUmV3YXJkIFVubG9ja2VkISBcdTI2MDUnXG4gICAgICAgICAgICA6IGBTb2x2ZWQhIFx1RDgzRFx1REQyNSAke3Jlc3VsdC5uZXdTdHJlYWt9ZGA7XG4gICAgICAgIHBpbGwuY2xhc3NOYW1lID0gJ2ZlZWRiYWNrLXBpbGwgc29sdmVkJztcblxuICAgICAgICBjb25zdCBzb2x2ZWRCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYWlseS1zb2x2ZWQtYmFkZ2UnKSE7XG4gICAgICAgIHNvbHZlZEJhZGdlLnRleHRDb250ZW50ID0gJ1x1MjcxMyBTb2x2ZWQnO1xuICAgICAgICBzb2x2ZWRCYWRnZS5jbGFzc0xpc3QuYWRkKCdzb2x2ZWQnKTtcblxuICAgICAgICBjb25zdCBoaW50RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1kYWlseS1oaW50JykhO1xuICAgICAgICBoaW50RWwudGV4dENvbnRlbnQgPVxuICAgICAgICAgIHJlc3VsdC5uZXdseVVubG9ja2VkUmV3YXJkcy5sZW5ndGggPiAwXG4gICAgICAgICAgICA/IGBcdTI2MDUgTWlsZXN0b25lIHJlYWNoZWQhICR7cmVzdWx0Lm5ld2x5VW5sb2NrZWRSZXdhcmRzWzBdLnRpdGxlfSBpcyBub3cgdW5sb2NrZWQgaW4gQ3VzdG9taXNlIWBcbiAgICAgICAgICAgIDogYFNwbGVuZGlkISBUb2RheVx1MjAxOXMgRGFpbHkgUHV6emxlIHNvbHZlZCBcdTIwMTQgXHVEODNEXHVERDI1ICR7cmVzdWx0Lm5ld1N0cmVha30gJHtyZXN1bHQubmV3U3RyZWFrID09PSAxID8gJ0RheScgOiAnRGF5cyd9IFN0cmVhayFgO1xuXG4gICAgICAgIHRoaXMucmVuZGVyQm9hcmRTd2F0Y2hlcygpO1xuICAgICAgICB0aGlzLnJlbmRlckRhaWx5UmV3YXJkc1VJKCk7XG4gICAgICAgIHRoaXMuc3luY1RpdGxlVUkoKTtcblxuICAgICAgICBpZiAocmVzdWx0Lm5ld2x5VW5sb2NrZWRSZXdhcmRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICB0aGlzLnNob3dSZXdhcmRNb2RhbChyZXN1bHQubmV3bHlVbmxvY2tlZFJld2FyZHNbMF0pO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnBsYXlNb3ZlU291bmQocGxheWVkKTtcbiAgICAgICAgY29uc3QgcGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYWlseS1mZWVkYmFjay1waWxsJykhO1xuICAgICAgICBwaWxsLnRleHRDb250ZW50ID0gJ0dvb2QgbW92ZSEnO1xuICAgICAgICBwaWxsLmNsYXNzTmFtZSA9ICdmZWVkYmFjay1waWxsIHJlYWR5JztcbiAgICAgICAgdGhpcy5kYWlseVJlcGx5VGltZXIgPSAwLjQ7XG4gICAgICB9XG5cbiAgICAgIHRoaXMudXBkYXRlUGxheWVyQmFycygpO1xuICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kYWlseU1pc3Rha2VNYWRlID0gdHJ1ZTtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ3dyb25nJyk7XG4gICAgICB0aGlzLmJvYXJkLmZsYXNoV3JvbmcobW92ZS50byk7XG4gICAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhaWx5LWZlZWRiYWNrLXBpbGwnKSE7XG4gICAgICBwaWxsLnRleHRDb250ZW50ID0gJ1RyeSBhZ2FpbiEnO1xuICAgICAgcGlsbC5jbGFzc05hbWUgPSAnZmVlZGJhY2stcGlsbCB3cm9uZyc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBleGVjdXRlRGFpbHlPcHBvbmVudFJlcGx5KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLm1vZGUgIT09ICdkYWlseScgfHwgdGhpcy5kYWlseVNvbHZlZFNlc3Npb24pIHJldHVybjtcbiAgICBjb25zdCByZXBseVVjaSA9IHRoaXMuY3VycmVudERhaWx5UHV6emxlLnNvbHV0aW9uW3RoaXMuZGFpbHlTdGVwXTtcbiAgICBpZiAoIXJlcGx5VWNpKSByZXR1cm47XG4gICAgY29uc3QgcGxheWVkID0gdGhpcy5lbmdpbmUubWFrZVVjaU1vdmUocmVwbHlVY2kpO1xuICAgIGlmIChwbGF5ZWQpIHtcbiAgICAgIHRoaXMuZGFpbHlTdGVwKys7XG4gICAgICB0aGlzLmJvYXJkLmxhc3RNb3ZlID0geyBmcm9tOiBwbGF5ZWQuZnJvbSwgdG86IHBsYXllZC50byB9O1xuICAgICAgdGhpcy5ib2FyZC50cmlnZ2VyTW92ZUFuaW0ocGxheWVkLCB7IHNwZWVkU2NhbGU6IDEgfSk7XG4gICAgICB0aGlzLnBsYXlNb3ZlU291bmQocGxheWVkKTtcbiAgICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGFpbHktZmVlZGJhY2stcGlsbCcpITtcbiAgICAgIHBpbGwudGV4dENvbnRlbnQgPSAnWW91ciBtb3ZlISc7XG4gICAgICBwaWxsLmNsYXNzTmFtZSA9ICdmZWVkYmFjay1waWxsIHJlYWR5JztcbiAgICAgIHRoaXMudXBkYXRlUGxheWVyQmFycygpO1xuICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBQVVpaTEUgTU9ERSA9PT09PT09PT09PT09PT09PT09PVxuICBwcml2YXRlIGxvYWRQdXp6bGUoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9ICgoaW5kZXggJSBQVVpaTEVTLmxlbmd0aCkgKyBQVVpaTEVTLmxlbmd0aCkgJSBQVVpaTEVTLmxlbmd0aDtcbiAgICB0aGlzLnByZWZzLmN1cnJlbnRQdXp6bGVJbmRleCA9IGlkeDtcbiAgICBzYXZlUHJlZnModGhpcy5wcmVmcyk7XG5cbiAgICB0aGlzLmN1cnJlbnRQdXp6bGUgPSBQVVpaTEVTW2lkeF07XG4gICAgdGhpcy5wdXp6bGVTdGVwID0gMDtcbiAgICB0aGlzLnB1enpsZVNvbHZlZCA9IGZhbHNlO1xuICAgIHRoaXMucHV6emxlTWlzdGFrZU1hZGUgPSBmYWxzZTtcbiAgICB0aGlzLnB1enpsZUVsYXBzZWQgPSAwO1xuICAgIHRoaXMucHV6emxlUmVwbHlUaW1lciA9IG51bGw7XG5cbiAgICB0aGlzLmVuZ2luZS5sb2FkRmVuKHRoaXMuY3VycmVudFB1enpsZS5mZW4pO1xuICAgIHRoaXMuaHVtYW5TaWRlID0gdGhpcy5lbmdpbmUudHVybjtcbiAgICB0aGlzLmJvYXJkLmZsaXBwZWQgPSB0aGlzLmh1bWFuU2lkZSA9PT0gJ2InO1xuICAgIHRoaXMuYm9hcmQuY2xlYXJTZWxlY3Rpb24oKTtcbiAgICB0aGlzLmJvYXJkLmNsZWFySGludCgpO1xuICAgIHRoaXMuYm9hcmQuY2xlYXJFZmZlY3RzKCk7XG4gICAgdGhpcy5ib2FyZC5jbGVhckd1aWRlU3F1YXJlcygpO1xuXG4gICAgaWYgKHRoaXMuY3VycmVudFB1enpsZS5sYXN0TW92ZSkge1xuICAgICAgY29uc3QgbG0gPSB0aGlzLmN1cnJlbnRQdXp6bGUubGFzdE1vdmU7XG4gICAgICB0aGlzLmJvYXJkLmxhc3RNb3ZlID0ge1xuICAgICAgICBmcm9tOiBhbGdUb1NxKGxtLnNsaWNlKDAsIDIpKSxcbiAgICAgICAgdG86IGFsZ1RvU3EobG0uc2xpY2UoMiwgNCkpLFxuICAgICAgfTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ib2FyZC5sYXN0TW92ZSA9IG51bGw7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHB1enpsZSBIVUQgKFN0YWdlLCBSYXRpbmcgJiBwcm9ncmVzc2l2ZSBEaWZmaWN1bHR5IHRpZXIpXG4gICAgY29uc3QgdGllckxhYmVsID0gVElFUl9MQUJFTFt0aGlzLmN1cnJlbnRQdXp6bGUuZGlmZmljdWx0eV07XG4gICAgY29uc3QgdGllckNsYXNzID0gVElFUl9DTEFTU1t0aGlzLmN1cnJlbnRQdXp6bGUuZGlmZmljdWx0eV07XG4gICAgY29uc3QgcmF0aW5nVGV4dCA9IGAke3RpZXJMYWJlbH0gXHUwMEI3ICR7dGhpcy5jdXJyZW50UHV6emxlLnJhdGluZ31gO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3B1enpsZS1wb2ludHMtdmFsJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMucHJlZnMucHV6emxlUG9pbnRzKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLW51bS12YWwnKSEudGV4dENvbnRlbnQgPSBgJHtpZHggKyAxfSAvICR7UFVaWkxFUy5sZW5ndGh9YDtcbiAgICBjb25zdCBkaWZmQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLWRpZmYtYmFkZ2UnKSE7XG4gICAgZGlmZkJhZGdlLnRleHRDb250ZW50ID0gcmF0aW5nVGV4dDtcbiAgICBkaWZmQmFkZ2UuY2xhc3NOYW1lID0gYGRpZmYtYmFkZ2UgJHt0aWVyQ2xhc3N9YDtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLXB1enpsZS10aXRsZScpIS50ZXh0Q29udGVudCA9IHRoaXMuY3VycmVudFB1enpsZS50aXRsZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1wdXp6bGUtY2F0JykhLnRleHRDb250ZW50ID0gdGhpcy5jdXJyZW50UHV6emxlLmNhdGVnb3J5O1xuICAgIGNvbnN0IHNpZGVTdGFnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLXB1enpsZS1zdGFnZScpO1xuICAgIGlmIChzaWRlU3RhZ2UpIHNpZGVTdGFnZS50ZXh0Q29udGVudCA9IGBTdGFnZSAke2lkeCArIDF9IC8gJHtQVVpaTEVTLmxlbmd0aH1gO1xuICAgIGNvbnN0IHNpZGVSYXRpbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1wdXp6bGUtcmF0aW5nJyk7XG4gICAgaWYgKHNpZGVSYXRpbmcpIHtcbiAgICAgIHNpZGVSYXRpbmcudGV4dENvbnRlbnQgPSByYXRpbmdUZXh0O1xuICAgICAgc2lkZVJhdGluZy5jbGFzc05hbWUgPSBgZGlmZi1iYWRnZSAke3RpZXJDbGFzc30gY29tcGFjdGA7XG4gICAgfVxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLXB1enpsZS1oaW50JykhLnRleHRDb250ZW50ID1cbiAgICAgIGAke3RoaXMuaHVtYW5TaWRlID09PSAndycgPyAnV2hpdGUnIDogJ0JsYWNrJ30gdG8gbW92ZS4gRmluZCB0aGUgYmVzdCB0YWN0aWNhbCBjb250aW51YXRpb24hYDtcblxuICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLWZlZWRiYWNrLXBpbGwnKSE7XG4gICAgcGlsbC50ZXh0Q29udGVudCA9ICdZb3VyIG1vdmUhJztcbiAgICBwaWxsLmNsYXNzTmFtZSA9ICdmZWVkYmFjay1waWxsIHJlYWR5JztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXB1enpsZS1uZXh0JykhLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuXG4gICAgdGhpcy51cGRhdGVQdXp6bGVUaW1lclVJKCk7XG4gICAgdGhpcy51cGRhdGVQdXp6bGVVbmxvY2tVSSgpO1xuICAgIHRoaXMudXBkYXRlUGxheWVyQmFycygpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVB1enpsZVVubG9ja1VJKCk6IHZvaWQge1xuICAgIGNvbnN0IGxhYmVsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLXVubG9jay1sYWJlbCcpO1xuICAgIGNvbnN0IGNvdW50RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLXVubG9jay1jb3VudCcpO1xuICAgIGNvbnN0IGZpbGxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtdW5sb2NrLWZpbGwnKTtcbiAgICBpZiAoIWxhYmVsRWwgfHwgIWNvdW50RWwgfHwgIWZpbGxFbCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgc29sdmVkID0gdGhpcy5wcmVmcy5zb2x2ZWRQdXp6bGVzLmxlbmd0aDtcbiAgICBjb25zdCBuZXh0TG9ja2VkID0gUElFQ0VfU0VUUy5maW5kKChzKSA9PiBzb2x2ZWQgPCBzLnVubG9ja1B1enpsZXMpO1xuICAgIGlmIChuZXh0TG9ja2VkKSB7XG4gICAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKHNvbHZlZCAvIG5leHRMb2NrZWQudW5sb2NrUHV6emxlcykgKiAxMDApKTtcbiAgICAgIGxhYmVsRWwudGV4dENvbnRlbnQgPSBgTmV4dCBTa2luOiAke25leHRMb2NrZWQubmFtZX1gO1xuICAgICAgY291bnRFbC50ZXh0Q29udGVudCA9IGAke3NvbHZlZH0gLyAke25leHRMb2NrZWQudW5sb2NrUHV6emxlc31gO1xuICAgICAgZmlsbEVsLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuICAgIH0gZWxzZSB7XG4gICAgICBsYWJlbEVsLnRleHRDb250ZW50ID0gJ0FsbCBGYW50YXN5IFBpZWNlIFNldHMgVW5sb2NrZWQhJztcbiAgICAgIGNvdW50RWwudGV4dENvbnRlbnQgPSBgJHtQSUVDRV9TRVRTLmxlbmd0aH0gLyAke1BJRUNFX1NFVFMubGVuZ3RofWA7XG4gICAgICBmaWxsRWwuc3R5bGUud2lkdGggPSAnMTAwJSc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVQdXp6bGVNb3ZlKG1vdmU6IE1vdmUsIHZpYURyYWc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBleHBlY3RlZFVjaSA9IHRoaXMuY3VycmVudFB1enpsZS5zb2x1dGlvblt0aGlzLnB1enpsZVN0ZXBdO1xuICAgIGNvbnN0IHBsYXllZFVjaSA9IG1vdmVUb1VjaShtb3ZlKTtcblxuICAgIC8vIEFsc28gYWNjZXB0IGFueSBhbHRlcm5hdGl2ZSBpbW1lZGlhdGUgY2hlY2ttYXRlIGlmIHB1enpsZSBlbmRzIGluIG1hdGVcbiAgICBjb25zdCB0ZXN0Q2xvbmUgPSB0aGlzLmVuZ2luZS5jbG9uZSgpO1xuICAgIHRlc3RDbG9uZS5tYWtlTW92ZShtb3ZlKTtcbiAgICBjb25zdCBpc0RpcmVjdE1hdGUgPVxuICAgICAgdGhpcy5wdXp6bGVTdGVwID09PSB0aGlzLmN1cnJlbnRQdXp6bGUuc29sdXRpb24ubGVuZ3RoIC0gMSAmJlxuICAgICAgdGVzdENsb25lLmdldEdhbWVSZXN1bHQoKS5zdGF0dXMgPT09ICdjaGVja21hdGUnO1xuXG4gICAgaWYgKHBsYXllZFVjaSA9PT0gZXhwZWN0ZWRVY2kgfHwgaXNEaXJlY3RNYXRlKSB7XG4gICAgICBjb25zdCBwbGF5ZWQgPSB0aGlzLmVuZ2luZS5tYWtlTW92ZShtb3ZlKTtcbiAgICAgIHRoaXMuYm9hcmQuY2xlYXJIaW50KCk7XG4gICAgICB0aGlzLmJvYXJkLmxhc3RNb3ZlID0geyBmcm9tOiBwbGF5ZWQuZnJvbSwgdG86IHBsYXllZC50byB9O1xuICAgICAgdGhpcy5ib2FyZC50cmlnZ2VyTW92ZUFuaW0ocGxheWVkLCB7IHNraXBTbGlkZTogdmlhRHJhZywgc3BlZWRTY2FsZTogMSB9KTtcbiAgICAgIHRoaXMucHV6emxlU3RlcCsrO1xuXG4gICAgICBpZiAodGhpcy5wdXp6bGVTdGVwID49IHRoaXMuY3VycmVudFB1enpsZS5zb2x1dGlvbi5sZW5ndGgpIHtcbiAgICAgICAgLy8gUHV6emxlIFNvbHZlZCFcbiAgICAgICAgdGhpcy5wdXp6bGVTb2x2ZWQgPSB0cnVlO1xuICAgICAgICBpZiAodGhpcy5jdXJyZW50UHV6emxlLmRpZmZpY3VsdHkgPj0gNCB8fCB0aGlzLmN1cnJlbnRQdXp6bGUucmF0aW5nID49IDE2MDApIHtcbiAgICAgICAgICBhdWRpby5wbGF5Q2VsZWJyYXRpb25GYW5mYXJlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYXVkaW8ucGxheVNmeCgndmljdG9yeScpO1xuICAgICAgICB9XG4gICAgICAgIGxldCBuZXdseVVubG9ja2VkTmFtZTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gICAgICAgIGlmICghdGhpcy5wcmVmcy5zb2x2ZWRQdXp6bGVzLmluY2x1ZGVzKHRoaXMuY3VycmVudFB1enpsZS5pZCkpIHtcbiAgICAgICAgICBjb25zdCBwcmV2Q291bnQgPSB0aGlzLnByZWZzLnNvbHZlZFB1enpsZXMubGVuZ3RoO1xuICAgICAgICAgIHRoaXMucHJlZnMuc29sdmVkUHV6emxlcy5wdXNoKHRoaXMuY3VycmVudFB1enpsZS5pZCk7XG4gICAgICAgICAgY29uc3QgbmV3Q291bnQgPSB0aGlzLnByZWZzLnNvbHZlZFB1enpsZXMubGVuZ3RoO1xuICAgICAgICAgIGNvbnN0IHVubG9ja2VkU2V0ID0gUElFQ0VfU0VUUy5maW5kKFxuICAgICAgICAgICAgKHMpID0+IHMudW5sb2NrUHV6emxlcyA+IHByZXZDb3VudCAmJiBzLnVubG9ja1B1enpsZXMgPD0gbmV3Q291bnRcbiAgICAgICAgICApO1xuICAgICAgICAgIGlmICh1bmxvY2tlZFNldCkge1xuICAgICAgICAgICAgbmV3bHlVbmxvY2tlZE5hbWUgPSB1bmxvY2tlZFNldC5uYW1lO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBlYXJuZWQgPSB0aGlzLnB1enpsZU1pc3Rha2VNYWRlXG4gICAgICAgICAgICA/IE1hdGgucm91bmQodGhpcy5jdXJyZW50UHV6emxlLnBvaW50cyAqIDAuNilcbiAgICAgICAgICAgIDogdGhpcy5jdXJyZW50UHV6emxlLnBvaW50cztcbiAgICAgICAgICB0aGlzLnByZWZzLnB1enpsZVBvaW50cyArPSBlYXJuZWQ7XG4gICAgICAgICAgc2F2ZVByZWZzKHRoaXMucHJlZnMpO1xuICAgICAgICB9XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtcG9pbnRzLXZhbCcpIS50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnByZWZzLnB1enpsZVBvaW50cyk7XG4gICAgICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLWZlZWRiYWNrLXBpbGwnKSE7XG4gICAgICAgIHBpbGwudGV4dENvbnRlbnQgPSBuZXdseVVubG9ja2VkTmFtZSA/ICdTa2luIFVubG9ja2VkISBcdTI2MDUnIDogJ1NvbHZlZCEgXHUyNjA1JztcbiAgICAgICAgcGlsbC5jbGFzc05hbWUgPSAnZmVlZGJhY2stcGlsbCBzb2x2ZWQnO1xuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXB1enpsZS1uZXh0JykhLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1wdXp6bGUtaGludCcpIS50ZXh0Q29udGVudCA9IG5ld2x5VW5sb2NrZWROYW1lXG4gICAgICAgICAgPyBgXHUyNjA1IE5ldyBGYW50YXN5IFBpZWNlIFNldCB1bmxvY2tlZDogJHtuZXdseVVubG9ja2VkTmFtZX0hIE9wZW4gdGhlIFBpZWNlIFNldCBDdXN0b21pc2VyIHRvIGVxdWlwIGl0LmBcbiAgICAgICAgICA6IGBTcGxlbmRpZCEgXCIke3RoaXMuY3VycmVudFB1enpsZS50aXRsZX1cIiBzb2x2ZWQgY2xlYW5seS5gO1xuICAgICAgICB0aGlzLnVwZGF0ZVB1enpsZVVubG9ja1VJKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnBsYXlNb3ZlU291bmQocGxheWVkKTtcbiAgICAgICAgY29uc3QgcGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtZmVlZGJhY2stcGlsbCcpITtcbiAgICAgICAgcGlsbC50ZXh0Q29udGVudCA9ICdHb29kIG1vdmUhJztcbiAgICAgICAgcGlsbC5jbGFzc05hbWUgPSAnZmVlZGJhY2stcGlsbCByZWFkeSc7XG4gICAgICAgIHRoaXMucHV6emxlUmVwbHlUaW1lciA9IDAuNDtcbiAgICAgIH1cblxuICAgICAgdGhpcy51cGRhdGVQbGF5ZXJCYXJzKCk7XG4gICAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBXcm9uZyBtb3ZlIGZlZWRiYWNrXG4gICAgICB0aGlzLnB1enpsZU1pc3Rha2VNYWRlID0gdHJ1ZTtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ3dyb25nJyk7XG4gICAgICB0aGlzLmJvYXJkLmZsYXNoV3JvbmcobW92ZS50byk7XG4gICAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3B1enpsZS1mZWVkYmFjay1waWxsJykhO1xuICAgICAgcGlsbC50ZXh0Q29udGVudCA9ICdUcnkgYWdhaW4hJztcbiAgICAgIHBpbGwuY2xhc3NOYW1lID0gJ2ZlZWRiYWNrLXBpbGwgd3JvbmcnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZVB1enpsZU9wcG9uZW50UmVwbHkoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubW9kZSAhPT0gJ3B1enpsZScgfHwgdGhpcy5wdXp6bGVTb2x2ZWQpIHJldHVybjtcbiAgICBjb25zdCByZXBseVVjaSA9IHRoaXMuY3VycmVudFB1enpsZS5zb2x1dGlvblt0aGlzLnB1enpsZVN0ZXBdO1xuICAgIGlmICghcmVwbHlVY2kpIHJldHVybjtcbiAgICBjb25zdCBwbGF5ZWQgPSB0aGlzLmVuZ2luZS5tYWtlVWNpTW92ZShyZXBseVVjaSk7XG4gICAgaWYgKHBsYXllZCkge1xuICAgICAgdGhpcy5wdXp6bGVTdGVwKys7XG4gICAgICB0aGlzLmJvYXJkLmxhc3RNb3ZlID0geyBmcm9tOiBwbGF5ZWQuZnJvbSwgdG86IHBsYXllZC50byB9O1xuICAgICAgdGhpcy5ib2FyZC50cmlnZ2VyTW92ZUFuaW0ocGxheWVkLCB7IHNwZWVkU2NhbGU6IDEgfSk7XG4gICAgICB0aGlzLnBsYXlNb3ZlU291bmQocGxheWVkKTtcbiAgICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLWZlZWRiYWNrLXBpbGwnKSE7XG4gICAgICBwaWxsLnRleHRDb250ZW50ID0gJ1lvdXIgbW92ZSEnO1xuICAgICAgcGlsbC5jbGFzc05hbWUgPSAnZmVlZGJhY2stcGlsbCByZWFkeSc7XG4gICAgICB0aGlzLnVwZGF0ZVBsYXllckJhcnMoKTtcbiAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlUHV6emxlKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZFB1enpsZSgodGhpcy5wcmVmcy5jdXJyZW50UHV6emxlSW5kZXggKyAxKSAlIFBVWlpMRVMubGVuZ3RoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUHV6emxlVGltZXJVSSgpOiB2b2lkIHtcbiAgICBjb25zdCB0b3RhbCA9IE1hdGguZmxvb3IodGhpcy5wdXp6bGVFbGFwc2VkKTtcbiAgICBjb25zdCBtaW5zID0gU3RyaW5nKE1hdGguZmxvb3IodG90YWwgLyA2MCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgY29uc3Qgc2VjcyA9IFN0cmluZyh0b3RhbCAlIDYwKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtdGltZXItdmFsJykhLnRleHRDb250ZW50ID0gYCR7bWluc306JHtzZWNzfWA7XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBHVUlERUQgTEVTU09OUyBNT0RFIChDT0FDSCBRVUlMTCkgPT09PT09PT09PT09PT09PT09PT1cbiAgcHJpdmF0ZSBsb2FkTGVzc29uKGluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBpZHggPSAoKGluZGV4ICUgTEVTU09OUy5sZW5ndGgpICsgTEVTU09OUy5sZW5ndGgpICUgTEVTU09OUy5sZW5ndGg7XG4gICAgdGhpcy5wcmVmcy5jdXJyZW50TGVzc29uSW5kZXggPSBpZHg7XG4gICAgc2F2ZVByZWZzKHRoaXMucHJlZnMpO1xuXG4gICAgdGhpcy5jdXJyZW50TGVzc29uID0gTEVTU09OU1tpZHhdO1xuICAgIHRoaXMubGVzc29uU3RlcEluZGV4ID0gMDtcbiAgICB0aGlzLmxvYWRMZXNzb25TdGVwKDAsIHRydWUpO1xuICAgIHRoaXMucmVuZGVyTGVzc29uTGlzdHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgbG9hZExlc3NvblN0ZXAoc3RlcElkeDogbnVtYmVyLCBpc0xlc3NvbkludHJvID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gdGhpcy5jdXJyZW50TGVzc29uLnN0ZXBzW3N0ZXBJZHhdO1xuICAgIGlmICghc3RlcCkgcmV0dXJuO1xuXG4gICAgYXVkaW8uc3RvcENvYWNoU3BlZWNoKCk7XG4gICAgdGhpcy5sZXNzb25TdGVwSW5kZXggPSBzdGVwSWR4O1xuICAgIHRoaXMubGVzc29uU3RlcERvbmUgPSBmYWxzZTtcbiAgICB0aGlzLmxlc3NvblJlcGx5VGltZXIgPSBudWxsO1xuICAgIHRoaXMucGVuZGluZ0xlc3NvblJlcGx5ID0gbnVsbDtcbiAgICB0aGlzLmJvYXJkLmNsZWFyU2VsZWN0aW9uKCk7XG4gICAgdGhpcy5ib2FyZC5jbGVhckhpbnQoKTtcbiAgICB0aGlzLmJvYXJkLmNsZWFyRWZmZWN0cygpO1xuXG4gICAgLy8gSWYgdGhpcyBzdGVwIHByb3ZpZGVzIGEgRkVOLCBsb2FkIGl0OyBvdGhlcndpc2Uga2VlcCB0aGUgYm9hcmQgZnJvbSB0aGUgcHJldmlvdXMgc3RlcFxuICAgIC8vIChvciByZXBsYXkgZnJvbSB0aGUgbGF0ZXN0IHByaW9yIEZFTiBpZiB0aGUgdXNlciBjbGlja2VkIFJldHJ5IG9uIGEgY29udGludWF0aW9uIHN0ZXApXG4gICAgaWYgKHN0ZXAuZmVuKSB7XG4gICAgICB0aGlzLmVuZ2luZS5sb2FkRmVuKHN0ZXAuZmVuKTtcbiAgICAgIGlmIChzdGVwLmxhc3RNb3ZlKSB7XG4gICAgICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSB7XG4gICAgICAgICAgZnJvbTogYWxnVG9TcShzdGVwLmxhc3RNb3ZlLnNsaWNlKDAsIDIpKSxcbiAgICAgICAgICB0bzogYWxnVG9TcShzdGVwLmxhc3RNb3ZlLnNsaWNlKDIsIDQpKSxcbiAgICAgICAgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSBudWxsO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoc3RlcElkeCA+IDApIHtcbiAgICAgIC8vIFJlYnVpbGQgY29udGludWF0aW9uIHBvc2l0aW9uIGNsZWFubHkgaW4gY2FzZSB0aGUgdXNlciByZXRyaWVkIHRoaXMgc3RlcFxuICAgICAgbGV0IGJhc2VJZHggPSBzdGVwSWR4IC0gMTtcbiAgICAgIHdoaWxlIChiYXNlSWR4ID4gMCAmJiAhdGhpcy5jdXJyZW50TGVzc29uLnN0ZXBzW2Jhc2VJZHhdLmZlbikge1xuICAgICAgICBiYXNlSWR4LS07XG4gICAgICB9XG4gICAgICBjb25zdCBiYXNlU3RlcCA9IHRoaXMuY3VycmVudExlc3Nvbi5zdGVwc1tiYXNlSWR4XTtcbiAgICAgIGlmIChiYXNlU3RlcC5mZW4pIHtcbiAgICAgICAgdGhpcy5lbmdpbmUubG9hZEZlbihiYXNlU3RlcC5mZW4pO1xuICAgICAgICBsZXQgbGFzdFBsYXllZDogTW92ZSB8IG51bGwgPSBudWxsO1xuICAgICAgICBmb3IgKGxldCBpID0gYmFzZUlkeDsgaSA8IHN0ZXBJZHg7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHByZXZTdGVwID0gdGhpcy5jdXJyZW50TGVzc29uLnN0ZXBzW2ldO1xuICAgICAgICAgIGlmIChwcmV2U3RlcC5hY2NlcHRlZE1vdmVzPy5bMF0pIHtcbiAgICAgICAgICAgIGxhc3RQbGF5ZWQgPSB0aGlzLmVuZ2luZS5tYWtlVWNpTW92ZShwcmV2U3RlcC5hY2NlcHRlZE1vdmVzWzBdKSA/PyBsYXN0UGxheWVkO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAocHJldlN0ZXAub3Bwb25lbnRSZXBseSkge1xuICAgICAgICAgICAgbGFzdFBsYXllZCA9IHRoaXMuZW5naW5lLm1ha2VVY2lNb3ZlKHByZXZTdGVwLm9wcG9uZW50UmVwbHkpID8/IGxhc3RQbGF5ZWQ7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSBsYXN0UGxheWVkID8geyBmcm9tOiBsYXN0UGxheWVkLmZyb20sIHRvOiBsYXN0UGxheWVkLnRvIH0gOiBudWxsO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuaHVtYW5TaWRlID0gdGhpcy5lbmdpbmUudHVybjtcbiAgICB0aGlzLmJvYXJkLmZsaXBwZWQgPSB0aGlzLmh1bWFuU2lkZSA9PT0gJ2InO1xuICAgIHRoaXMuYm9hcmQuc2V0R3VpZGVTcXVhcmVzKChzdGVwLmhpZ2hsaWdodFNxdWFyZXMgPz8gW10pLm1hcCgoYWxnKSA9PiBhbGdUb1NxKGFsZykpKTtcblxuICAgIC8vIFVwZGF0ZSBDb2FjaCBRdWlsbCBVSSAobW9iaWxlIGJhbm5lciArIGRlc2t0b3AgcGFuZWwpXG4gICAgY29uc3QgbGVzc29uTnVtID0gdGhpcy5wcmVmcy5jdXJyZW50TGVzc29uSW5kZXggKyAxO1xuICAgIGNvbnN0IHRvdGFsU3RlcHMgPSB0aGlzLmN1cnJlbnRMZXNzb24uc3RlcHMubGVuZ3RoO1xuICAgIGNvbnN0IHRpZXJMYWJlbCA9IFRJRVJfTEFCRUxbdGhpcy5jdXJyZW50TGVzc29uLmRpZmZpY3VsdHldO1xuICAgIGNvbnN0IHRpZXJDbGFzcyA9IFRJRVJfQ0xBU1NbdGhpcy5jdXJyZW50TGVzc29uLmRpZmZpY3VsdHldO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlc3Nvbi1iYW5uZXItc3RlcCcpIS50ZXh0Q29udGVudCA9XG4gICAgICBgU3RhZ2UgJHtsZXNzb25OdW19LyR7TEVTU09OUy5sZW5ndGh9IFx1MDBCNyAke3N0ZXBJZHggKyAxfS8ke3RvdGFsU3RlcHN9YDtcbiAgICBjb25zdCBtb2JpbGVEaWZmID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlc3Nvbi1iYW5uZXItZGlmZicpO1xuICAgIGlmIChtb2JpbGVEaWZmKSB7XG4gICAgICBtb2JpbGVEaWZmLnRleHRDb250ZW50ID0gdGllckxhYmVsO1xuICAgICAgbW9iaWxlRGlmZi5jbGFzc05hbWUgPSBgZGlmZi1iYWRnZSAke3RpZXJDbGFzc30gY29tcGFjdGA7XG4gICAgfVxuICAgIGNvbnN0IHNpZGVEaWZmID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtbGVzc29uLWRpZmYnKTtcbiAgICBpZiAoc2lkZURpZmYpIHtcbiAgICAgIHNpZGVEaWZmLnRleHRDb250ZW50ID0gdGllckxhYmVsO1xuICAgICAgc2lkZURpZmYuY2xhc3NOYW1lID0gYGRpZmYtYmFkZ2UgJHt0aWVyQ2xhc3N9IGNvbXBhY3RgO1xuICAgIH1cblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWxlc3Nvbi10aXRsZScpIS50ZXh0Q29udGVudCA9IHRoaXMuY3VycmVudExlc3Nvbi50aXRsZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1sZXNzb24tY2F0JykhLnRleHRDb250ZW50ID0gdGhpcy5jdXJyZW50TGVzc29uLmNhdGVnb3J5O1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWxlc3Nvbi1wcm9ncmVzcycpIS50ZXh0Q29udGVudCA9XG4gICAgICBgJHt0aGlzLnByZWZzLmNvbXBsZXRlZExlc3NvbnMubGVuZ3RofSAvICR7TEVTU09OUy5sZW5ndGh9IERvbmVgO1xuXG4gICAgdGhpcy5zZXRDb2FjaFNwZWVjaChcbiAgICAgIHN0ZXAuY29hY2hUZXh0LFxuICAgICAgJ25ldXRyYWwnLFxuICAgICAgaXNMZXNzb25JbnRybyA/ICdpbnRybycgOiAndGlwJyxcbiAgICAgIHN0ZXAudm9pY2VMaW5lXG4gICAgKTtcbiAgICB0aGlzLnJlbmRlckxlc3NvblN0ZXBEb3RzKCk7XG5cbiAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlc3Nvbi1mZWVkYmFjay1waWxsJykhO1xuICAgIHBpbGwudGV4dENvbnRlbnQgPSAnWW91ciBtb3ZlISc7XG4gICAgcGlsbC5jbGFzc05hbWUgPSAnZmVlZGJhY2stcGlsbCByZWFkeSc7XG5cbiAgICBjb25zdCBuZXh0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZXNzb24tbmV4dCcpITtcbiAgICBuZXh0QnRuLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIG5leHRCdG4udGV4dENvbnRlbnQgPSBzdGVwSWR4IDwgdG90YWxTdGVwcyAtIDEgPyAnTmV4dCBTdGVwIFx1MjE5MicgOiAnTmV4dCBTdGFnZSBcdTIxOTInO1xuXG4gICAgdGhpcy51cGRhdGVQbGF5ZXJCYXJzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTGVzc29uTW92ZShtb3ZlOiBNb3ZlLCB2aWFEcmFnOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcCA9IHRoaXMuY3VycmVudExlc3Nvbi5zdGVwc1t0aGlzLmxlc3NvblN0ZXBJbmRleF07XG4gICAgaWYgKCFzdGVwIHx8IHRoaXMubGVzc29uU3RlcERvbmUpIHJldHVybjtcblxuICAgIGNvbnN0IHBsYXllZFVjaSA9IG1vdmVUb1VjaShtb3ZlKTtcbiAgICBjb25zdCBhY2NlcHRlZCA9IHN0ZXAuYWNjZXB0ZWRNb3ZlcyA/PyBbXTtcblxuICAgIC8vIEFsc28gYWNjZXB0IGFueSBkaXJlY3QgY2hlY2ttYXRlIG9uIENoZWNrbWF0ZSBvciBmaW5hbC1zdGVwIEFkdmFuY2VkIFRhY3RpY3MgbGVzc29uc1xuICAgIGNvbnN0IHRlc3RDbG9uZSA9IHRoaXMuZW5naW5lLmNsb25lKCk7XG4gICAgdGVzdENsb25lLm1ha2VNb3ZlKG1vdmUpO1xuICAgIGNvbnN0IGlzRGlyZWN0TWF0ZSA9XG4gICAgICAodGhpcy5jdXJyZW50TGVzc29uLmNhdGVnb3J5ID09PSAnQ2hlY2ttYXRlJyB8fFxuICAgICAgICB0aGlzLmN1cnJlbnRMZXNzb24uY2F0ZWdvcnkgPT09ICdBZHZhbmNlZCBUYWN0aWNzJykgJiZcbiAgICAgIHRoaXMubGVzc29uU3RlcEluZGV4ID09PSB0aGlzLmN1cnJlbnRMZXNzb24uc3RlcHMubGVuZ3RoIC0gMSAmJlxuICAgICAgdGVzdENsb25lLmdldEdhbWVSZXN1bHQoKS5zdGF0dXMgPT09ICdjaGVja21hdGUnO1xuXG4gICAgaWYgKGFjY2VwdGVkLmluY2x1ZGVzKHBsYXllZFVjaSkgfHwgaXNEaXJlY3RNYXRlKSB7XG4gICAgICBjb25zdCBwbGF5ZWQgPSB0aGlzLmVuZ2luZS5tYWtlTW92ZShtb3ZlKTtcbiAgICAgIHRoaXMuYm9hcmQuY2xlYXJIaW50KCk7XG4gICAgICB0aGlzLmJvYXJkLmNsZWFyR3VpZGVTcXVhcmVzKCk7XG4gICAgICB0aGlzLmJvYXJkLmxhc3RNb3ZlID0geyBmcm9tOiBwbGF5ZWQuZnJvbSwgdG86IHBsYXllZC50byB9O1xuICAgICAgdGhpcy5ib2FyZC50cmlnZ2VyTW92ZUFuaW0ocGxheWVkLCB7IHNraXBTbGlkZTogdmlhRHJhZywgc3BlZWRTY2FsZTogMSB9KTtcblxuICAgICAgY29uc3QgaGFzTW9yZVN0ZXBzID0gdGhpcy5sZXNzb25TdGVwSW5kZXggPCB0aGlzLmN1cnJlbnRMZXNzb24uc3RlcHMubGVuZ3RoIC0gMTtcblxuICAgICAgaWYgKHN0ZXAub3Bwb25lbnRSZXBseSAmJiBoYXNNb3JlU3RlcHMpIHtcbiAgICAgICAgLy8gUGxheSBvcHBvbmVudCByZXBseSBhZnRlciBhIHNob3J0IHBhdXNlLCB0aGVuIGFkdmFuY2Ugc21vb3RobHkgdG8gbmV4dCBzdGVwXG4gICAgICAgIHRoaXMucGxheU1vdmVTb3VuZChwbGF5ZWQpO1xuICAgICAgICB0aGlzLmxlc3NvblN0ZXBEb25lID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5wZW5kaW5nTGVzc29uUmVwbHkgPSBzdGVwLm9wcG9uZW50UmVwbHk7XG4gICAgICAgIHRoaXMubGVzc29uUmVwbHlUaW1lciA9IDAuNDU7XG4gICAgICAgIHRoaXMuc2V0Q29hY2hTcGVlY2goc3RlcC5zdWNjZXNzVGV4dCwgJ3N1Y2Nlc3MnLCAnc3VjY2VzcycsIHVuZGVmaW5lZCwgZmFsc2UpO1xuICAgICAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlc3Nvbi1mZWVkYmFjay1waWxsJykhO1xuICAgICAgICBwaWxsLnRleHRDb250ZW50ID0gJ1NwbGVuZGlkISc7XG4gICAgICAgIHBpbGwuY2xhc3NOYW1lID0gJ2ZlZWRiYWNrLXBpbGwgc29sdmVkJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubGVzc29uU3RlcERvbmUgPSB0cnVlO1xuICAgICAgICBpZiAoIWhhc01vcmVTdGVwcykge1xuICAgICAgICAgIGF1ZGlvLnBsYXlTZngoJ3ZpY3RvcnknKTtcbiAgICAgICAgICBpZiAoIXRoaXMucHJlZnMuY29tcGxldGVkTGVzc29ucy5pbmNsdWRlcyh0aGlzLmN1cnJlbnRMZXNzb24uaWQpKSB7XG4gICAgICAgICAgICB0aGlzLnByZWZzLmNvbXBsZXRlZExlc3NvbnMucHVzaCh0aGlzLmN1cnJlbnRMZXNzb24uaWQpO1xuICAgICAgICAgICAgc2F2ZVByZWZzKHRoaXMucHJlZnMpO1xuICAgICAgICAgICAgdGhpcy5yZW5kZXJMZXNzb25MaXN0cygpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1sZXNzb24tcHJvZ3Jlc3MnKSEudGV4dENvbnRlbnQgPVxuICAgICAgICAgICAgYCR7dGhpcy5wcmVmcy5jb21wbGV0ZWRMZXNzb25zLmxlbmd0aH0gLyAke0xFU1NPTlMubGVuZ3RofSBEb25lYDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnBsYXlNb3ZlU291bmQocGxheWVkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuc2V0Q29hY2hTcGVlY2goXG4gICAgICAgICAgc3RlcC5zdWNjZXNzVGV4dCxcbiAgICAgICAgICAnc3VjY2VzcycsXG4gICAgICAgICAgJ3N1Y2Nlc3MnLFxuICAgICAgICAgICFoYXNNb3JlU3RlcHMgPyAnYXNzZXRzL2F1ZGlvL3ZvaWNlL2NvYWNoX3ByYWlzZS5tcDMnIDogdW5kZWZpbmVkXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMucmVuZGVyTGVzc29uU3RlcERvdHMoKTtcblxuICAgICAgICBjb25zdCBwaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlc3Nvbi1mZWVkYmFjay1waWxsJykhO1xuICAgICAgICBwaWxsLnRleHRDb250ZW50ID0gaGFzTW9yZVN0ZXBzID8gJ1dlbGwgZG9uZSEnIDogJ1N0YWdlIENvbXBsZXRlISBcdTI2MDUnO1xuICAgICAgICBwaWxsLmNsYXNzTmFtZSA9ICdmZWVkYmFjay1waWxsIHNvbHZlZCc7XG5cbiAgICAgICAgY29uc3QgbmV4dEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGVzc29uLW5leHQnKSE7XG4gICAgICAgIG5leHRCdG4udGV4dENvbnRlbnQgPSBoYXNNb3JlU3RlcHMgPyAnTmV4dCBTdGVwIFx1MjE5MicgOiAnTmV4dCBTdGFnZSBcdTIxOTInO1xuICAgICAgICBuZXh0QnRuLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnVwZGF0ZVBsYXllckJhcnMoKTtcbiAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoJ3dyb25nJyk7XG4gICAgICB0aGlzLmJvYXJkLmZsYXNoV3JvbmcobW92ZS50byk7XG4gICAgICB0aGlzLnNldENvYWNoU3BlZWNoKFxuICAgICAgICBzdGVwLndyb25nVGV4dCA/PyAnSGF2ZSBhbm90aGVyIGdvISBUYXAgXHUyMDFDVGlwXHUyMDFEIGlmIHlvdVx1MjAxOWQgbGlrZSBhIGNsdWUuJyxcbiAgICAgICAgJ3dyb25nJyxcbiAgICAgICAgJ251ZGdlJyxcbiAgICAgICAgJ2Fzc2V0cy9hdWRpby92b2ljZS9jb2FjaF9udWRnZS5tcDMnXG4gICAgICApO1xuICAgICAgY29uc3QgcGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZXNzb24tZmVlZGJhY2stcGlsbCcpITtcbiAgICAgIHBpbGwudGV4dENvbnRlbnQgPSAnVHJ5IGFnYWluISc7XG4gICAgICBwaWxsLmNsYXNzTmFtZSA9ICdmZWVkYmFjay1waWxsIHdyb25nJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGV4ZWN1dGVMZXNzb25PcHBvbmVudFJlcGx5KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLm1vZGUgIT09ICdsZXNzb24nIHx8ICF0aGlzLnBlbmRpbmdMZXNzb25SZXBseSkgcmV0dXJuO1xuICAgIGNvbnN0IHJlcGx5VWNpID0gdGhpcy5wZW5kaW5nTGVzc29uUmVwbHk7XG4gICAgdGhpcy5wZW5kaW5nTGVzc29uUmVwbHkgPSBudWxsO1xuXG4gICAgY29uc3QgcGxheWVkID0gdGhpcy5lbmdpbmUubWFrZVVjaU1vdmUocmVwbHlVY2kpO1xuICAgIGlmIChwbGF5ZWQpIHtcbiAgICAgIHRoaXMuYm9hcmQubGFzdE1vdmUgPSB7IGZyb206IHBsYXllZC5mcm9tLCB0bzogcGxheWVkLnRvIH07XG4gICAgICB0aGlzLmJvYXJkLnRyaWdnZXJNb3ZlQW5pbShwbGF5ZWQsIHsgc3BlZWRTY2FsZTogMSB9KTtcbiAgICAgIHRoaXMucGxheU1vdmVTb3VuZChwbGF5ZWQpO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2Ugc2VhbWxlc3NseSBpbnRvIHRoZSBjb250aW51YXRpb24gc3RlcCBvbiB0aGUgc2FtZSBib2FyZFxuICAgIGNvbnN0IG5leHRJZHggPSB0aGlzLmxlc3NvblN0ZXBJbmRleCArIDE7XG4gICAgY29uc3QgbmV4dFN0ZXAgPSB0aGlzLmN1cnJlbnRMZXNzb24uc3RlcHNbbmV4dElkeF07XG4gICAgaWYgKG5leHRTdGVwKSB7XG4gICAgICB0aGlzLmxlc3NvblN0ZXBJbmRleCA9IG5leHRJZHg7XG4gICAgICB0aGlzLmxlc3NvblN0ZXBEb25lID0gZmFsc2U7XG4gICAgICB0aGlzLmJvYXJkLnNldEd1aWRlU3F1YXJlcygobmV4dFN0ZXAuaGlnaGxpZ2h0U3F1YXJlcyA/PyBbXSkubWFwKChhbGcpID0+IGFsZ1RvU3EoYWxnKSkpO1xuXG4gICAgICBjb25zdCBsZXNzb25OdW0gPSB0aGlzLnByZWZzLmN1cnJlbnRMZXNzb25JbmRleCArIDE7XG4gICAgICBjb25zdCB0b3RhbFN0ZXBzID0gdGhpcy5jdXJyZW50TGVzc29uLnN0ZXBzLmxlbmd0aDtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZXNzb24tYmFubmVyLXN0ZXAnKSEudGV4dENvbnRlbnQgPVxuICAgICAgICBgU3RhZ2UgJHtsZXNzb25OdW19LyR7TEVTU09OUy5sZW5ndGh9IFx1MDBCNyAke25leHRJZHggKyAxfS8ke3RvdGFsU3RlcHN9YDtcblxuICAgICAgdGhpcy5zZXRDb2FjaFNwZWVjaChuZXh0U3RlcC5jb2FjaFRleHQsICduZXV0cmFsJywgJ3RpcCcsIG5leHRTdGVwLnZvaWNlTGluZSk7XG4gICAgICB0aGlzLnJlbmRlckxlc3NvblN0ZXBEb3RzKCk7XG5cbiAgICAgIGNvbnN0IHBpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVzc29uLWZlZWRiYWNrLXBpbGwnKSE7XG4gICAgICBwaWxsLnRleHRDb250ZW50ID0gJ1lvdXIgbW92ZSEnO1xuICAgICAgcGlsbC5jbGFzc05hbWUgPSAnZmVlZGJhY2stcGlsbCByZWFkeSc7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVQbGF5ZXJCYXJzKCk7XG4gICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZUxlc3NvblN0ZXAoKTogdm9pZCB7XG4gICAgYXVkaW8uc3RvcENvYWNoU3BlZWNoKCk7XG4gICAgaWYgKHRoaXMubGVzc29uU3RlcEluZGV4IDwgdGhpcy5jdXJyZW50TGVzc29uLnN0ZXBzLmxlbmd0aCAtIDEpIHtcbiAgICAgIHRoaXMubG9hZExlc3NvblN0ZXAodGhpcy5sZXNzb25TdGVwSW5kZXggKyAxLCBmYWxzZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubG9hZExlc3NvbigodGhpcy5wcmVmcy5jdXJyZW50TGVzc29uSW5kZXggKyAxKSAlIExFU1NPTlMubGVuZ3RoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJMZXNzb25UaXAoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubW9kZSAhPT0gJ2xlc3NvbicgfHwgdGhpcy5sZXNzb25TdGVwRG9uZSkgcmV0dXJuO1xuICAgIGNvbnN0IHN0ZXAgPSB0aGlzLmN1cnJlbnRMZXNzb24uc3RlcHNbdGhpcy5sZXNzb25TdGVwSW5kZXhdO1xuICAgIGlmICghc3RlcCkgcmV0dXJuO1xuICAgIHRoaXMuc2V0Q29hY2hTcGVlY2goYFRpcDogJHtzdGVwLnRpcFRleHR9YCwgJ25ldXRyYWwnLCAndGlwJyk7XG4gICAgY29uc3QgZmlyc3RBY2NlcHRlZCA9IHN0ZXAuYWNjZXB0ZWRNb3Zlcz8uWzBdO1xuICAgIGlmIChmaXJzdEFjY2VwdGVkKSB7XG4gICAgICB0aGlzLmJvYXJkLnNldEhpbnQoYWxnVG9TcShmaXJzdEFjY2VwdGVkLnNsaWNlKDAsIDIpKSwgYWxnVG9TcShmaXJzdEFjY2VwdGVkLnNsaWNlKDIsIDQpKSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0b2dnbGVDb2FjaFZvaWNlUmVwbGF5KCk6IHZvaWQge1xuICAgIGlmIChhdWRpby5pc0NvYWNoU3BlYWtpbmcoKSkge1xuICAgICAgYXVkaW8uc3RvcENvYWNoU3BlZWNoKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghdGhpcy5wcmVmcy52b2ljZUVuYWJsZWQpIHtcbiAgICAgIHRoaXMucHJlZnMudm9pY2VFbmFibGVkID0gdHJ1ZTtcbiAgICAgIGF1ZGlvLnNldFZvaWNlRW5hYmxlZCh0cnVlKTtcbiAgICAgIHNhdmVQcmVmcyh0aGlzLnByZWZzKTtcbiAgICAgIHRoaXMuc3luY1NldHRpbmdzVUkoKTtcbiAgICB9XG4gICAgYXVkaW8uc3BlYWtDb2FjaExpbmUodGhpcy5sYXN0Q29hY2hWb2ljZVVybCwgdGhpcy5sYXN0Q29hY2hTcGVlY2hUZXh0KTtcbiAgICB0aGlzLnB1bHNlQ29hY2hBdmF0YXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0NvYWNoVm9pY2VVSShzcGVha2luZzogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHNpZGVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNpZGUtbGVzc29uLXZvaWNlJyk7XG4gICAgY29uc3QgbW9iQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZXNzb24tdm9pY2UtbW9iaWxlJyk7XG4gICAgaWYgKHNpZGVCdG4pIHtcbiAgICAgIHNpZGVCdG4udGV4dENvbnRlbnQgPSBzcGVha2luZyA/ICdcdTIzRjkgU3RvcCBWb2ljZScgOiAnXHVEODNEXHVERDBBIFJlcGxheSBWb2ljZSc7XG4gICAgICBzaWRlQnRuLmNsYXNzTGlzdC50b2dnbGUoJ3NwZWFraW5nJywgc3BlYWtpbmcpO1xuICAgIH1cbiAgICBpZiAobW9iQnRuKSB7XG4gICAgICBtb2JCdG4udGV4dENvbnRlbnQgPSBzcGVha2luZyA/ICdcdTIzRjknIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgICBtb2JCdG4uY2xhc3NMaXN0LnRvZ2dsZSgnc3BlYWtpbmcnLCBzcGVha2luZyk7XG4gICAgfVxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2JpbGUtY29hY2gtYXZhdGFyJyk/LmNsYXNzTGlzdC50b2dnbGUoJ3ZvaWNlLWFjdGl2ZScsIHNwZWFraW5nKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1jb2FjaC1hdmF0YXInKT8uY2xhc3NMaXN0LnRvZ2dsZSgndm9pY2UtYWN0aXZlJywgc3BlYWtpbmcpO1xuICB9XG5cbiAgcHJpdmF0ZSBwdWxzZUNvYWNoQXZhdGFyKCk6IHZvaWQge1xuICAgIGNvbnN0IGF2YXRhcnMgPSBbXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9iaWxlLWNvYWNoLWF2YXRhcicpLFxuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtY29hY2gtYXZhdGFyJyksXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGVsIG9mIGF2YXRhcnMpIHtcbiAgICAgIGlmICghZWwpIGNvbnRpbnVlO1xuICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZSgnc3BlYWtpbmcnKTtcbiAgICAgIC8vIEZvcmNlIHJlZmxvdyBzbyBjb25zZWN1dGl2ZSBjaGltZXMgcmUtdHJpZ2dlciB0aGUgcHVsc2VcbiAgICAgIHZvaWQgZWwub2Zmc2V0V2lkdGg7XG4gICAgICBlbC5jbGFzc0xpc3QuYWRkKCdzcGVha2luZycpO1xuICAgIH1cbiAgICBpZiAodGhpcy5jb2FjaFNwZWFrUmVzZXRUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmNvYWNoU3BlYWtSZXNldFRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy5jb2FjaFNwZWFrUmVzZXRUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGZvciAoY29uc3QgZWwgb2YgYXZhdGFycykge1xuICAgICAgICBlbD8uY2xhc3NMaXN0LnJlbW92ZSgnc3BlYWtpbmcnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuY29hY2hTcGVha1Jlc2V0VGltZXIgPSBudWxsO1xuICAgIH0sIDYyMCk7XG4gIH1cblxuICBwcml2YXRlIHNldENvYWNoU3BlZWNoKFxuICAgIHRleHQ6IHN0cmluZyxcbiAgICB0b25lOiAnbmV1dHJhbCcgfCAnc3VjY2VzcycgfCAnd3JvbmcnLFxuICAgIHZvaWNlS2luZD86IENvYWNoVm9pY2VLaW5kLFxuICAgIHZvaWNlVXJsPzogc3RyaW5nLFxuICAgIHNwZWFrID0gdHJ1ZVxuICApOiB2b2lkIHtcbiAgICBjb25zdCBtb2JpbGVTcGVlY2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVzc29uLWJhbm5lci1zcGVlY2gnKSE7XG4gICAgY29uc3Qgc2lkZVNwZWVjaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWNvYWNoLXNwZWVjaCcpITtcbiAgICBtb2JpbGVTcGVlY2gudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHNpZGVTcGVlY2gudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHNpZGVTcGVlY2guY2xhc3NMaXN0LnJlbW92ZSgnc3VjY2VzcycsICd3cm9uZycpO1xuICAgIGlmICh0b25lICE9PSAnbmV1dHJhbCcpIHtcbiAgICAgIHNpZGVTcGVlY2guY2xhc3NMaXN0LmFkZCh0b25lKTtcbiAgICB9XG4gICAgdGhpcy5sYXN0Q29hY2hWb2ljZVVybCA9IHZvaWNlVXJsO1xuICAgIHRoaXMubGFzdENvYWNoU3BlZWNoVGV4dCA9IHRleHQ7XG4gICAgaWYgKHZvaWNlS2luZCkge1xuICAgICAgYXVkaW8ucGxheUNvYWNoVm9pY2Uodm9pY2VLaW5kKTtcbiAgICAgIHRoaXMucHVsc2VDb2FjaEF2YXRhcigpO1xuICAgIH1cbiAgICBpZiAoc3BlYWspIHtcbiAgICAgIGF1ZGlvLnNwZWFrQ29hY2hMaW5lKHZvaWNlVXJsLCB0ZXh0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxlc3NvblN0ZXBEb3RzKCk6IHZvaWQge1xuICAgIGNvbnN0IHdyYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1sZXNzb24tZG90cycpITtcbiAgICB3cmFwLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IHRvdGFsID0gdGhpcy5jdXJyZW50TGVzc29uLnN0ZXBzLmxlbmd0aDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRvdGFsOyBpKyspIHtcbiAgICAgIGNvbnN0IGRvdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIGNvbnN0IGlzRG9uZSA9IGkgPCB0aGlzLmxlc3NvblN0ZXBJbmRleCB8fCAoaSA9PT0gdGhpcy5sZXNzb25TdGVwSW5kZXggJiYgdGhpcy5sZXNzb25TdGVwRG9uZSk7XG4gICAgICBjb25zdCBpc0N1cnJlbnQgPSBpID09PSB0aGlzLmxlc3NvblN0ZXBJbmRleCAmJiAhdGhpcy5sZXNzb25TdGVwRG9uZTtcbiAgICAgIGRvdC5jbGFzc05hbWUgPSBgc3RlcC1kb3Qke2lzRG9uZSA/ICcgZG9uZScgOiBpc0N1cnJlbnQgPyAnIGN1cnJlbnQnIDogJyd9YDtcbiAgICAgIHdyYXAuYXBwZW5kQ2hpbGQoZG90KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckxlc3Nvbkxpc3RzKCk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lcnMgPSBbXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2lkZS1sZXNzb24tbGlzdCcpISxcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1sZXNzb24tbGlzdCcpISxcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCBjb250YWluZXIgb2YgY29udGFpbmVycykge1xuICAgICAgY29udGFpbmVyLmlubmVySFRNTCA9ICcnO1xuICAgICAgTEVTU09OUy5mb3JFYWNoKChsZXNzb24sIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBkb25lID0gdGhpcy5wcmVmcy5jb21wbGV0ZWRMZXNzb25zLmluY2x1ZGVzKGxlc3Nvbi5pZCk7XG4gICAgICAgIGNvbnN0IGFjdGl2ZSA9IGlkeCA9PT0gdGhpcy5wcmVmcy5jdXJyZW50TGVzc29uSW5kZXg7XG4gICAgICAgIGNvbnN0IHRpZXJMYWJlbCA9IFRJRVJfTEFCRUxbbGVzc29uLmRpZmZpY3VsdHldO1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9IGBsZXNzb24tbGlzdC1pdGVtJHtkb25lID8gJyBjb21wbGV0ZWQnIDogJyd9JHthY3RpdmUgPyAnIGFjdGl2ZScgOiAnJ31gO1xuICAgICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGVzc29uLWl0ZW0tc3RhdHVzXCI+JHtkb25lID8gJ1x1MjcxMycgOiBpZHggKyAxfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImxlc3Nvbi1pdGVtLWluZm9cIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGVzc29uLWl0ZW0tdGl0bGVcIj4ke2xlc3Nvbi50aXRsZX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxlc3Nvbi1pdGVtLWNhdFwiPlN0YWdlICR7aWR4ICsgMX0gXHUwMEI3ICR7dGllckxhYmVsfSBcdTAwQjcgJHtsZXNzb24uY2F0ZWdvcnl9PC9zcGFuPlxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgYDtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIGF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgICAgdGhpcy5jbG9zZUxlc3NvbnNNb2RhbCgpO1xuICAgICAgICAgIHRoaXMubG9hZExlc3NvbihpZHgpO1xuICAgICAgICB9KTtcbiAgICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBIVUQgUkVOREVSSU5HID09PT09PT09PT09PT09PT09PT09XG4gIHByaXZhdGUgdXBkYXRlQWxsR2FtZVVJKCk6IHZvaWQge1xuICAgIHRoaXMudXBkYXRlUGxheWVyQmFycygpO1xuICAgIHRoaXMudXBkYXRlTW92ZUhpc3RvcnlVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQbGF5ZXJCYXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IHRvcENvbG9yOiBDb2xvciA9IHRoaXMuYm9hcmQuZmxpcHBlZCA/ICd3JyA6ICdiJztcbiAgICBjb25zdCBib3R0b21Db2xvcjogQ29sb3IgPSB0aGlzLmJvYXJkLmZsaXBwZWQgPyAnYicgOiAndyc7XG4gICAgY29uc3QgbWF0ID0gdGhpcy5lbmdpbmUuZ2V0TWF0ZXJpYWxJbmZvKCk7XG5cbiAgICBjb25zdCBnZXROYW1lID0gKGM6IENvbG9yKTogc3RyaW5nID0+IHtcbiAgICAgIGlmICh0aGlzLm1vZGUgPT09ICdjb21wdXRlcicpIHtcbiAgICAgICAgY29uc3QgcHJvZmlsZSA9IGdldENvbXB1dGVyU3RhZ2VQcm9maWxlKHRoaXMucHJlZnMuY29tcHV0ZXJTdGFnZSk7XG4gICAgICAgIHJldHVybiBjID09PSB0aGlzLmh1bWFuU2lkZVxuICAgICAgICAgID8gYFlvdSAoJHtjID09PSAndycgPyAnV2hpdGUnIDogJ0JsYWNrJ30pYFxuICAgICAgICAgIDogYENvbXB1dGVyIFx1MDBCNyBTdGFnZSAke3Byb2ZpbGUuc3RhZ2V9ICgke3Byb2ZpbGUubGFiZWx9KWA7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5tb2RlID09PSAncHV6emxlJykge1xuICAgICAgICByZXR1cm4gYyA9PT0gdGhpcy5odW1hblNpZGVcbiAgICAgICAgICA/IGBZb3UgKCR7YyA9PT0gJ3cnID8gJ1doaXRlJyA6ICdCbGFjayd9KWBcbiAgICAgICAgICA6IGBTdGFnZSAke3RoaXMucHJlZnMuY3VycmVudFB1enpsZUluZGV4ICsgMX0gT3Bwb25lbnRgO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ2RhaWx5Jykge1xuICAgICAgICByZXR1cm4gYyA9PT0gdGhpcy5odW1hblNpZGVcbiAgICAgICAgICA/IGBZb3UgKCR7YyA9PT0gJ3cnID8gJ1doaXRlJyA6ICdCbGFjayd9KWBcbiAgICAgICAgICA6IGBEYWlseSBDaGFsbGVuZ2UgT3Bwb25lbnRgO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ2xlc3NvbicpIHtcbiAgICAgICAgcmV0dXJuIGMgPT09IHRoaXMuaHVtYW5TaWRlXG4gICAgICAgICAgPyBgWW91ICgke2MgPT09ICd3JyA/ICdXaGl0ZScgOiAnQmxhY2snfSlgXG4gICAgICAgICAgOiBgQ29hY2ggUXVpbGxgO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGMgPT09ICd3JyA/ICdQbGF5ZXIgMSAoV2hpdGUpJyA6ICdQbGF5ZXIgMiAoQmxhY2spJztcbiAgICB9O1xuXG4gICAgY29uc3QgdG9wQ2FwID0gdG9wQ29sb3IgPT09ICd3JyA/IG1hdC5jYXB0dXJlZEJ5V2hpdGUgOiBtYXQuY2FwdHVyZWRCeUJsYWNrO1xuICAgIGNvbnN0IGJvdENhcCA9IGJvdHRvbUNvbG9yID09PSAndycgPyBtYXQuY2FwdHVyZWRCeVdoaXRlIDogbWF0LmNhcHR1cmVkQnlCbGFjaztcbiAgICBjb25zdCB0b3BBZHYgPSB0b3BDb2xvciA9PT0gJ3cnID8gbWF0LndoaXRlQWR2IDogbWF0LmJsYWNrQWR2O1xuICAgIGNvbnN0IGJvdEFkdiA9IGJvdHRvbUNvbG9yID09PSAndycgPyBtYXQud2hpdGVBZHYgOiBtYXQuYmxhY2tBZHY7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWF2YXRhcicpIS50ZXh0Q29udGVudCA9XG4gICAgICB0aGlzLm1vZGUgPT09ICdsZXNzb24nICYmIHRvcENvbG9yICE9PSB0aGlzLmh1bWFuU2lkZSA/ICdcdUQ4M0VcdUREODknIDogdG9wQ29sb3IgPT09ICd3JyA/ICdcdTI2NTQnIDogJ1x1MjY1QSc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1hdmF0YXInKSEudGV4dENvbnRlbnQgPSBib3R0b21Db2xvciA9PT0gJ3cnID8gJ1x1MjY1NCcgOiAnXHUyNjVBJztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLW5hbWUnKSEudGV4dENvbnRlbnQgPSBnZXROYW1lKHRvcENvbG9yKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLW5hbWUnKSEudGV4dENvbnRlbnQgPSBnZXROYW1lKGJvdHRvbUNvbG9yKTtcblxuICAgIGlmICh0aGlzLm1vZGUgPT09ICdwdXp6bGUnIHx8IHRoaXMubW9kZSA9PT0gJ2RhaWx5JyB8fCB0aGlzLm1vZGUgPT09ICdsZXNzb24nKSB7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWNhcHR1cmVkJykhLnRleHRDb250ZW50ID0gJyc7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWNhcHR1cmVkJykhLnRleHRDb250ZW50ID0gJyc7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLW1hdGVyaWFsJykhLnRleHRDb250ZW50ID0gJyc7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLW1hdGVyaWFsJykhLnRleHRDb250ZW50ID0gJyc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtY2FwdHVyZWQnKSEudGV4dENvbnRlbnQgPSB0b3BDYXAubWFwKCh0KSA9PiBVTklDT0RFX0NBUFRVUkVEW3RdKS5qb2luKCcnKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3R0b20tY2FwdHVyZWQnKSEudGV4dENvbnRlbnQgPSBib3RDYXAubWFwKCh0KSA9PiBVTklDT0RFX0NBUFRVUkVEW3RdKS5qb2luKCcnKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtbWF0ZXJpYWwnKSEudGV4dENvbnRlbnQgPSB0b3BBZHYgPiAwID8gYCske3RvcEFkdn1gIDogJyc7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLW1hdGVyaWFsJykhLnRleHRDb250ZW50ID0gYm90QWR2ID4gMCA/IGArJHtib3RBZHZ9YCA6ICcnO1xuICAgIH1cblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtdHVybi1kb3QnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGhpcy5lbmdpbmUudHVybiA9PT0gdG9wQ29sb3IpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3R0b20tdHVybi1kb3QnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGhpcy5lbmdpbmUudHVybiA9PT0gYm90dG9tQ29sb3IpO1xuXG4gICAgY29uc3Qgc3RhdHVzUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3Atc3RhdHVzLXBpbGwnKSE7XG4gICAgaWYgKHRoaXMuZW5naW5lLmlzSW5DaGVjayh0aGlzLmVuZ2luZS50dXJuKSkge1xuICAgICAgc3RhdHVzUGlsbC50ZXh0Q29udGVudCA9ICdDaGVjayEnO1xuICAgIH0gZWxzZSBpZiAodGhpcy5hdXRvQm90RW5hYmxlZCkge1xuICAgICAgc3RhdHVzUGlsbC50ZXh0Q29udGVudCA9IGBBdXRvLUJvdCAke3RoaXMuYXV0b0JvdFNwZWVkfXhgO1xuICAgIH0gZWxzZSBpZiAodGhpcy5haVBlbmRpbmdUaW1lciAhPT0gbnVsbCkge1xuICAgICAgc3RhdHVzUGlsbC50ZXh0Q29udGVudCA9ICdUaGlua2luZ1x1MjAyNic7XG4gICAgfSBlbHNlIGlmICh0aGlzLm1vZGUgPT09ICdsZXNzb24nKSB7XG4gICAgICBzdGF0dXNQaWxsLnRleHRDb250ZW50ID0gdGhpcy5jdXJyZW50TGVzc29uLmNhdGVnb3J5O1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb2RlID09PSAnZGFpbHknKSB7XG4gICAgICBzdGF0dXNQaWxsLnRleHRDb250ZW50ID0gdGhpcy5jdXJyZW50RGFpbHlQdXp6bGUuY2F0ZWdvcnk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0YXR1c1BpbGwudGV4dENvbnRlbnQgPSAnJztcbiAgICB9XG5cbiAgICBjb25zdCBzaWRlVHVybkxhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpZGUtdHVybi1sYWJlbCcpITtcbiAgICBzaWRlVHVybkxhYmVsLnRleHRDb250ZW50ID1cbiAgICAgIHRoaXMuZW5naW5lLnR1cm4gPT09ICd3JyA/ICdXaGl0ZSB0byBtb3ZlJyA6ICdCbGFjayB0byBtb3ZlJztcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTW92ZUhpc3RvcnlVSSgpOiB2b2lkIHtcbiAgICBjb25zdCBtb3ZlcyA9IHRoaXMuZW5naW5lLmhpc3RvcnkubWFwKChoKSA9PiBoLm1vdmUpO1xuXG4gICAgLy8gMS4gTW9iaWxlIGhvcml6b250YWwgc3RyaXBcbiAgICBjb25zdCBzdHJpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb3ZlLXN0cmlwJykhO1xuICAgIHN0cmlwLmlubmVySFRNTCA9ICcnO1xuICAgIGlmIChtb3Zlcy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBzcGFuLmNsYXNzTmFtZSA9ICdtb3ZlLW51bSc7XG4gICAgICBzcGFuLnRleHRDb250ZW50ID0gJ01ha2UgeW91ciBvcGVuaW5nIG1vdmVcdTIwMjYnO1xuICAgICAgc3RyaXAuYXBwZW5kQ2hpbGQoc3Bhbik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbW92ZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKGkgJSAyID09PSAwKSB7XG4gICAgICAgICAgY29uc3QgbnVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICAgIG51bS5jbGFzc05hbWUgPSAnbW92ZS1udW0nO1xuICAgICAgICAgIG51bS50ZXh0Q29udGVudCA9IGAke01hdGguZmxvb3IoaSAvIDIpICsgMX0uYDtcbiAgICAgICAgICBzdHJpcC5hcHBlbmRDaGlsZChudW0pO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGNoaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIGNoaXAuY2xhc3NOYW1lID0gYG1vdmUtY2hpcCR7aSA9PT0gbW92ZXMubGVuZ3RoIC0gMSA/ICcgbGF0ZXN0JyA6ICcnfWA7XG4gICAgICAgIGNoaXAudGV4dENvbnRlbnQgPSBtb3Zlc1tpXS5zYW4gPz8gbW92ZVRvVWNpKG1vdmVzW2ldKTtcbiAgICAgICAgc3RyaXAuYXBwZW5kQ2hpbGQoY2hpcCk7XG4gICAgICB9XG4gICAgICBzdHJpcC5zY3JvbGxMZWZ0ID0gc3RyaXAuc2Nyb2xsV2lkdGg7XG4gICAgfVxuXG4gICAgLy8gMi4gRGVza3RvcCBtb3ZlIHRhYmxlXG4gICAgY29uc3QgdGFibGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW92ZS1saXN0LXRhYmxlJykhO1xuICAgIHRhYmxlLmlubmVySFRNTCA9ICcnO1xuICAgIGlmIChtb3Zlcy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IGhpbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGhpbnQuY2xhc3NOYW1lID0gJ2VtcHR5LW1vdmVzLWhpbnQnO1xuICAgICAgaGludC50ZXh0Q29udGVudCA9ICdNb3ZlcyB3aWxsIGFwcGVhciBoZXJlIGluIGFsZ2VicmFpYyBub3RhdGlvbi4nO1xuICAgICAgdGFibGUuYXBwZW5kQ2hpbGQoaGludCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbW92ZXMubGVuZ3RoOyBpICs9IDIpIHtcbiAgICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgIHJvdy5jbGFzc05hbWUgPSAnbW92ZS1wYWlyLXJvdyc7XG5cbiAgICAgICAgY29uc3QgbnVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBudW0uY2xhc3NOYW1lID0gJ21vdmUtcGFpci1udW0nO1xuICAgICAgICBudW0udGV4dENvbnRlbnQgPSBgJHtNYXRoLmZsb29yKGkgLyAyKSArIDF9LmA7XG5cbiAgICAgICAgY29uc3Qgd0NlbGwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICAgIHdDZWxsLmNsYXNzTmFtZSA9IGBtb3ZlLWNlbGwke2kgPT09IG1vdmVzLmxlbmd0aCAtIDEgPyAnIGxhdGVzdCcgOiAnJ31gO1xuICAgICAgICB3Q2VsbC50ZXh0Q29udGVudCA9IG1vdmVzW2ldLnNhbiA/PyBtb3ZlVG9VY2kobW92ZXNbaV0pO1xuXG4gICAgICAgIGNvbnN0IGJDZWxsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBiQ2VsbC5jbGFzc05hbWUgPSBgbW92ZS1jZWxsJHtpICsgMSA9PT0gbW92ZXMubGVuZ3RoIC0gMSA/ICcgbGF0ZXN0JyA6ICcnfWA7XG4gICAgICAgIGJDZWxsLnRleHRDb250ZW50ID0gbW92ZXNbaSArIDFdID8gbW92ZXNbaSArIDFdLnNhbiA/PyBtb3ZlVG9VY2kobW92ZXNbaSArIDFdKSA6ICcnO1xuXG4gICAgICAgIHJvdy5hcHBlbmQobnVtLCB3Q2VsbCwgYkNlbGwpO1xuICAgICAgICB0YWJsZS5hcHBlbmRDaGlsZChyb3cpO1xuICAgICAgfVxuICAgICAgdGFibGUuc2Nyb2xsVG9wID0gdGFibGUuc2Nyb2xsSGVpZ2h0O1xuICAgIH1cbiAgfVxufVxuXG5jb25zdCBhcHAgPSBuZXcgUm95YWxUYWN0aWNzQXBwKCk7XG5hcHAuaW5pdCgpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7QUFHQSxNQUFNLFVBQXFDO0FBQUEsSUFDekMsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLEVBQ0w7QUFHQSxNQUFNLFdBQVc7QUFBQSxJQUNmO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUc7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFBSTtBQUFBLElBQUs7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBRztBQUFBLElBQUc7QUFBQSxJQUFNO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUFLO0FBQUEsSUFBSztBQUFBLElBQzVCO0FBQUEsSUFBRztBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFBSTtBQUFBLElBQUs7QUFBQSxJQUFJO0FBQUEsSUFBSztBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLEVBQzlCO0FBRUEsTUFBTSxhQUFhO0FBQUEsSUFDakI7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFDNUI7QUFBQSxJQUFJO0FBQUEsSUFBTTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUFJO0FBQUEsSUFDNUI7QUFBQSxJQUFNO0FBQUEsSUFBRztBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUs7QUFBQSxJQUFFO0FBQUEsSUFDNUI7QUFBQSxJQUFNO0FBQUEsSUFBRztBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUs7QUFBQSxJQUFFO0FBQUEsSUFDNUI7QUFBQSxJQUFNO0FBQUEsSUFBRztBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUs7QUFBQSxJQUFFO0FBQUEsSUFDNUI7QUFBQSxJQUFNO0FBQUEsSUFBRztBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUs7QUFBQSxJQUFFO0FBQUEsSUFDNUI7QUFBQSxJQUFJO0FBQUEsSUFBTTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUFJO0FBQUEsSUFDNUI7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsRUFDOUI7QUFFQSxNQUFNLGFBQWE7QUFBQSxJQUNqQjtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBRztBQUFBLElBQUk7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBRztBQUFBLElBQUk7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFHO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSztBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQUs7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUc7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxFQUM5QjtBQUVBLE1BQU0sV0FBVztBQUFBLElBQ2Y7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFDNUI7QUFBQSxJQUFHO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFLO0FBQUEsSUFDN0I7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFDNUI7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFDNUI7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFDNUI7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFDNUI7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFDM0I7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsRUFDOUI7QUFFQSxNQUFNLFlBQVk7QUFBQSxJQUNoQjtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSztBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUMzQjtBQUFBLElBQUs7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUc7QUFBQSxJQUMzQjtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUc7QUFBQSxJQUM3QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUU7QUFBQSxJQUM1QjtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSztBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxFQUM5QjtBQUVBLE1BQU0sZUFBZTtBQUFBLElBQ25CO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQzNCO0FBQUEsSUFBSTtBQUFBLElBQUs7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFHO0FBQUEsSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFLO0FBQUEsSUFBSTtBQUFBLElBQUc7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLEVBQy9CO0FBRUEsTUFBTSxlQUFlO0FBQUEsSUFDbkI7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFDNUI7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQU07QUFBQSxJQUFJO0FBQUEsSUFBRTtBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFDNUI7QUFBQSxJQUFJO0FBQUEsSUFBSztBQUFBLElBQUk7QUFBQSxJQUFJO0FBQUEsSUFBSTtBQUFBLElBQUc7QUFBQSxJQUFJO0FBQUEsSUFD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QUNWLFlBQVk7QUFBQSxNQUNaLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxNQUNSLEtBQUs7QUFBQSxNQUNMLFVBQVUsQ0FBQyxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ2pDLFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLE1BQ1IsS0FBSztBQUFBLE1BQ0wsVUFBVSxDQUFDLFFBQVEsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ2pELFVBQVU7QUFBQSxJQUNaO0FBQUE7QUFBQSxJQUdBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixLQUFLO0FBQUEsTUFDTCxVQUFVLENBQUMsUUFBUSxRQUFRLFFBQVEsUUFBUSxNQUFNO0FBQUEsTUFDakQsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixLQUFLO0FBQUEsTUFDTCxVQUFVLENBQUMsUUFBUSxRQUFRLFFBQVEsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ2pFLFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLE1BQ1IsS0FBSztBQUFBLE1BQ0wsVUFBVSxDQUFDLFFBQVEsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ2pELFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLE1BQ1IsS0FBSztBQUFBLE1BQ0wsVUFBVSxDQUFDLFFBQVEsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ2pELFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLE1BQ1IsS0FBSztBQUFBLE1BQ0wsVUFBVSxDQUFDLFNBQVMsUUFBUSxNQUFNO0FBQUEsTUFDbEMsVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixLQUFLO0FBQUEsTUFDTCxVQUFVLENBQUMsUUFBUSxRQUFRLFFBQVEsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ2pFLFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLE1BQ1IsS0FBSztBQUFBLE1BQ0wsVUFBVSxDQUFDLFFBQVEsUUFBUSxTQUFTLFFBQVEsTUFBTTtBQUFBLE1BQ2xELFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLE1BQ1IsS0FBSztBQUFBLE1BQ0wsVUFBVSxDQUFDLFFBQVEsUUFBUSxRQUFRLFFBQVEsTUFBTTtBQUFBLE1BQ2pELFVBQVU7QUFBQSxJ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RSxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixRQUFRO0FBQUEsVUFDUixLQUFLO0FBQUEsVUFDTCxNQUFNO0FBQUEsUUFDUixJQUNBO0FBQUEsVUFDRSxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixRQUFRO0FBQUEsVUFDUixLQUFLO0FBQUEsVUFDTCxNQUFNO0FBQUEsUUFDUjtBQUFBLE1BRU4sS0FBSztBQUNILGVBQU8sTUFDSDtBQUFBLFVBQ0UsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsUUFBUTtBQUFBLFVBQ1IsUUFBUTtBQUFBLFVBQ1IsS0FBSztBQUFBLFVBQ0wsTUFBTTtBQUFBLFFBQ1IsSUFDQTtBQUFBLFVBQ0UsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsUUFBUTtBQUFBLFVBQ1IsUUFBUTtBQUFBLFVBQ1IsS0FBSztBQUFBLFVBQ0wsTUFBTTtBQUFBLFFBQ1I7QUFBQSxNQUVOLEtBQUs7QUFDSCxlQUFPLE1BQ0g7QUFBQSxVQUNFLFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxVQUNSLFFBQVE7QUFBQSxVQUNSLEtBQUs7QUFBQSxVQUNMLE1BQU07QUFBQSxRQUNSLElBQ0E7QUFBQSxVQUNFLFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxVQUNSLFFBQVE7QUFBQSxVQUNSLEtBQUs7QUFBQSxVQUNMLE1BQU07QUFBQSxRQUNSO0FBQUEsTUFFTixLQUFLO0FBQ0gsZUFBTyxNQUNIO0FBQUEsVUFDRSxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixRQUFRO0FBQUEsVUFDUixLQUFLO0FBQUEsVUFDTCxNQUFNO0FBQUEsUUFDUixJQUNBO0FBQUEsVUFDRSxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixRQUFRO0FBQUEsVUFDUixLQUFLO0FBQUEsVUFDTCxNQUFNO0FBQUEsUUFDUjtBQUFBLE1BRU4sS0FBSztBQUNILGVBQU8sTUFDSDtBQUFBLFVBQ0UsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsUUFBUTtBQUFBLFVBQ1IsUUFBUTtBQUFBLFVBQ1IsS0FBSztBQUFBLFVBQ0wsTUFBTTtBQUFBLFFBQ1IsSUFDQTtBQUFBLFVBQ0UsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsU0FBUztBQUFBLFVBQ1QsUUFBUTtBQUFBLFVBQ1IsUUFBUTtBQUFBLFVBQ1IsS0FBSztBQUFBLFVBQ0wsTUFBTTtBQUFBLFFBQ1I7QUFBQSxNQUVOLEtBQUs7QUFDSCxlQUFPLE1BQ0g7QUFBQSxVQUNFLFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxVQUNSLFFBQVE7QUFBQSxVQUNSLEtBQUs7QUFBQSxVQUNMLE1BQU07QUFBQSxRQUNSLElBQ0E7QUFBQSxVQUNFLFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxVQUNSLFFBQVE7QUFBQSxVQUNSLEtBQUs7QUFBQSxVQUNMLE1BQU07QUFBQSxRQUNSO0FBQUEsTUFFTixLQUFLO0FBQ0gsZUFBTyxNQUNIO0FBQUEsVUFDRSxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixRQUFRO0FBQUEsVUFDUixLQUFLO0FBQUEsVUFDTCxNQUFNO0FBQUEsUUFDUixJQUNBO0FBQUEsVUFDRSxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixRQUFRO0FBQUEsVUFDUixLQUFLO0FBQUEsVUFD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Q0wsaUJBQVMsSUFBSSxHQUFHLElBQUksTUFBTSxRQUFRLEtBQUs7QUFDckMsY0FBSSxJQUFJLE1BQU0sR0FBRztBQUNmLGtCQUFNLE1BQU0sU0FBUyxjQUFjLE1BQU07QUFDekMsZ0JBQUksWUFBWTtBQUNoQixnQkFBSSxjQUFjLEdBQUcsS0FBSyxNQUFNLElBQUksQ0FBQyxJQUFJLENBQUM7QUFDMUMsa0JBQU0sWUFBWSxHQUFHO0FBQUEsVUFDdkI7QUFDQSxnQkFBTSxPQUFPLFNBQVMsY0FBYyxNQUFNO0FBQzFDLGVBQUssWUFBWSxZQUFZLE1BQU0sTUFBTSxTQUFTLElBQUksWUFBWSxFQUFFO0FBQ3BFLGVBQUssY0FBYyxNQUFNLENBQUMsRUFBRSxPQUFPLFVBQVUsTUFBTSxDQUFDLENBQUM7QUFDckQsZ0JBQU0sWUFBWSxJQUFJO0FBQUEsUUFDeEI7QUFDQSxjQUFNLGFBQWEsTUFBTTtBQUFBLE1BQzNCO0FBR0EsWUFBTSxRQUFRLFNBQVMsZUFBZSxpQkFBaUI7QUFDdkQsWUFBTSxZQUFZO0FBQ2xCLFVBQUksTUFBTSxXQUFXLEdBQUc7QUFDdEIsY0FBTSxPQUFPLFNBQVMsY0FBYyxLQUFLO0FBQ3pDLGFBQUssWUFBWTtBQUNqQixhQUFLLGNBQWM7QUFDbkIsY0FBTSxZQUFZLElBQUk7QUFBQSxNQUN4QixPQUFPO0FBQ0wsaUJBQVMsSUFBSSxHQUFHLElBQUksTUFBTSxRQUFRLEtBQUssR0FBRztBQUN4QyxnQkFBTSxNQUFNLFNBQVMsY0FBYyxLQUFLO0FBQ3hDLGNBQUksWUFBWTtBQUVoQixnQkFBTSxNQUFNLFNBQVMsY0FBYyxNQUFNO0FBQ3pDLGNBQUksWUFBWTtBQUNoQixjQUFJLGNBQWMsR0FBRyxLQUFLLE1BQU0sSUFBSSxDQUFDLElBQUksQ0FBQztBQUUxQyxnQkFBTSxRQUFRLFNBQVMsY0FBYyxNQUFNO0FBQzNDLGdCQUFNLFlBQVksWUFBWSxNQUFNLE1BQU0sU0FBUyxJQUFJLFlBQVksRUFBRTtBQUNyRSxnQkFBTSxjQUFjLE1BQU0sQ0FBQyxFQUFFLE9BQU8sVUFBVSxNQUFNLENBQUMsQ0FBQztBQUV0RCxnQkFBTSxRQUFRLFNBQVMsY0FBYyxNQUFNO0FBQzNDLGdCQUFNLFlBQVksWUFBWSxJQUFJLE1BQU0sTUFBTSxTQUFTLElBQUksWUFBWSxFQUFFO0FBQ3pFLGdCQUFNLGNBQWMsTUFBTSxJQUFJLENBQUMsSUFBSSxNQUFNLElBQUksQ0FBQyxFQUFFLE9BQU8sVUFBVSxNQUFNLElBQUksQ0FBQyxDQUFDLElBQUk7QUFFakYsY0FBSSxPQUFPLEtBQUssT0FBTyxLQUFLO0FBQzVCLGdCQUFNLFlBQVksR0FBRztBQUFBLFFBQ3ZCO0FBQ0EsY0FBTSxZQUFZLE1BQU07QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsTUFBTSxNQUFNLElBQUksZ0JBQWdCO0FBQ2hDLE1BQUksS0FBSzsiLAogICJuYW1lcyI6IFsiYXVkaW8iLCAibiJdCn0K
