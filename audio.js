// =============================================
// THE PHILOSOPHER'S FORGE — AUDIO ENGINE
// Procedural music & SFX via Web Audio API
// =============================================

// --- Musical scales (frequencies in Hz) ---
const SCALE_MINOR = [130.81, 146.83, 155.56, 174.61, 196.00, 207.65, 233.08, 261.63]; // C minor
const SCALE_PENTATONIC = [110, 130.81, 146.83, 164.81, 196, 220, 261.63, 293.66, 329.63, 392, 440]; // Am pentatonic
const SCALE_MAJOR = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25]; // C major

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.initialized = false;
    this.muted = false;

    // Music state
    this.currentMusicType = null;
    this.droneOscs = [];
    this.droneGains = [];
    this.arpTimer = null;
    this.arpIndex = 0;
    this.bassTimer = null;
    this.bassIndex = 0;

    // Ambient noise
    this.noiseSource = null;
    this.noiseGain = null;
    this.noiseFilter = null;

    // Fire ambience
    this.fireNoiseSource = null;
    this.fireNoiseGain = null;
    this.fireNoiseFilter = null;
    this.fireCrackleTimer = null;

    // Game intensity
    this.intensity = 0;

    // Reverb
    this.convolver = null;
  }

  // =============================================
  // INITIALIZATION
  // =============================================
  init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();

      // Master gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.ctx.destination);

      // Music bus
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.75;
      this.musicGain.connect(this.masterGain);

      // SFX bus
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.8;
      this.sfxGain.connect(this.masterGain);

      // Create reverb
      this._createReverb();

      this.initialized = true;
      console.log('🔊 Audio Engine initialized');
    } catch (e) {
      console.warn('Audio not supported:', e);
    }
  }

  // =============================================
  // MUTE CONTROL
  // =============================================
  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime, 0.1);
    }
    return this.muted;
  }

  setMuted(val) {
    this.muted = val;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(val ? 0 : 0.85, this.ctx.currentTime, 0.1);
    }
  }

  // =============================================
  // REVERB (Impulse response generated)
  // =============================================
  _createReverb() {
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 2.5; // 2.5 second reverb
    const impulse = this.ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Exponential decay with some diffusion
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.5) * 0.5;
      }
    }

    this.convolver = this.ctx.createConvolver();
    this.convolver.buffer = impulse;
    this.convolver.connect(this.musicGain);
  }

  // =============================================
  // NOISE BUFFER GENERATOR
  // =============================================
  _createNoiseBuffer(duration = 2) {
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // =============================================
  // PLAY A SINGLE NOTE
  // =============================================
  _playNote(freq, duration, startTime, {
    type = 'sine',
    gain = 0.15,
    attack = 0.05,
    decay = 0.3,
    sustain = 0.3,
    release = 0.5,
    filterFreq = 2000,
    pan = 0,
    destination = null,
    detune = 0
  } = {}) {
    if (!this.ctx) return;
    const now = startTime || this.ctx.currentTime;
    const dest = destination || this.musicGain;

    // Oscillator
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;

    // Gain envelope
    const gainNode = this.ctx.createGain();
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(gain, now + attack);
    gainNode.gain.linearRampToValueAtTime(gain * sustain, now + attack + decay);
    gainNode.gain.linearRampToValueAtTime(0, now + duration);

    // Filter
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = 1;

    // Panner
    const panner = this.ctx.createStereoPanner();
    panner.pan.value = pan;

    // Connect chain
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(panner);
    panner.connect(dest);

    // Also send to reverb
    if (this.convolver) {
      const reverbSend = this.ctx.createGain();
      reverbSend.gain.value = 0.3;
      gainNode.connect(reverbSend);
      reverbSend.connect(this.convolver);
    }

    osc.start(now);
    osc.stop(now + duration + 0.1);

    return osc;
  }

  // =============================================
  // DRONE SYSTEM
  // =============================================
  _startDrone(frequencies, { volume = 0.18, types = ['sine'], filterFreq = 800 } = {}) {
    this._stopDrone();

    frequencies.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = types[i % types.length];
      osc.frequency.value = freq;

      // Subtle vibrato
      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.3 + Math.random() * 0.5;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 2 + Math.random() * 2;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 2);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = filterFreq;
      filter.Q.value = 0.5;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);

      // Send to reverb
      if (this.convolver) {
        const reverbSend = this.ctx.createGain();
        reverbSend.gain.value = 0.2;
        gain.connect(reverbSend);
        reverbSend.connect(this.convolver);
      }

      osc.start();
      this.droneOscs.push(osc, lfo);
      this.droneGains.push(gain);
    });
  }

  _stopDrone(fadeTime = 1.5) {
    const now = this.ctx ? this.ctx.currentTime : 0;
    this.droneGains.forEach(g => {
      g.gain.linearRampToValueAtTime(0, now + fadeTime);
    });
    setTimeout(() => {
      this.droneOscs.forEach(o => { try { o.stop(); } catch(e) {} });
      this.droneOscs = [];
      this.droneGains = [];
    }, fadeTime * 1000 + 100);
  }

  // =============================================
  // AMBIENT NOISE LAYER
  // =============================================
  _startAmbientNoise(filterFreq = 400, volume = 0.03) {
    this._stopAmbientNoise();

    const buffer = this._createNoiseBuffer(4);
    this.noiseSource = this.ctx.createBufferSource();
    this.noiseSource.buffer = buffer;
    this.noiseSource.loop = true;

    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseFilter.type = 'lowpass';
    this.noiseFilter.frequency.value = filterFreq;
    this.noiseFilter.Q.value = 1;

    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.noiseGain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 2);

    this.noiseSource.connect(this.noiseFilter);
    this.noiseFilter.connect(this.noiseGain);
    this.noiseGain.connect(this.musicGain);

    this.noiseSource.start();
  }

  _stopAmbientNoise(fadeTime = 1) {
    if (this.noiseGain) {
      this.noiseGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + fadeTime);
      setTimeout(() => {
        try { this.noiseSource.stop(); } catch(e) {}
        this.noiseSource = null;
      }, fadeTime * 1000 + 100);
    }
  }

  // =============================================
  // ARPEGGIO SYSTEM
  // =============================================
  _startArpeggio(notes, interval, params = {}) {
    this._stopArpeggio();
    this.arpIndex = 0;

    const playNext = () => {
      if (!this.ctx || this.muted) return;
      const note = notes[this.arpIndex % notes.length];
      const pan = (Math.random() - 0.5) * 0.8;

      this._playNote(note.freq, note.duration || 1.5, this.ctx.currentTime, {
        type: note.type || 'sine',
        gain: note.gain || 0.15,
        attack: 0.05,
        decay: 0.3,
        sustain: 0.35,
        release: 0.6,
        filterFreq: note.filter || 2500,
        pan,
        ...params
      });

      // Always play a harmonic for richness
      this._playNote(note.freq * 2, (note.duration || 1.5) * 0.5, this.ctx.currentTime + 0.03, {
        type: 'sine',
        gain: (note.gain || 0.15) * 0.35,
        attack: 0.08,
        decay: 0.25,
        sustain: 0.15,
        release: 0.4,
        filterFreq: 4000,
        pan: -pan
      });

      // Occasional octave below for depth
      if (Math.random() > 0.65) {
        this._playNote(note.freq * 0.5, (note.duration || 1.5) * 0.7, this.ctx.currentTime + 0.02, {
          type: 'triangle',
          gain: (note.gain || 0.15) * 0.25,
          attack: 0.1,
          decay: 0.3,
          sustain: 0.2,
          release: 0.5,
          filterFreq: 1200,
          pan: pan * 0.5
        });
      }

      this.arpIndex++;
    };

    playNext(); // Play first immediately
    this.arpTimer = setInterval(playNext, interval);
  }

  _stopArpeggio() {
    if (this.arpTimer) {
      clearInterval(this.arpTimer);
      this.arpTimer = null;
    }
  }

  // =============================================
  // FIRE AMBIENCE
  // =============================================
  _startFireAmbience() {
    this._stopFireAmbience();

    // Continuous fire noise
    const buffer = this._createNoiseBuffer(3);
    this.fireNoiseSource = this.ctx.createBufferSource();
    this.fireNoiseSource.buffer = buffer;
    this.fireNoiseSource.loop = true;

    this.fireNoiseFilter = this.ctx.createBiquadFilter();
    this.fireNoiseFilter.type = 'bandpass';
    this.fireNoiseFilter.frequency.value = 600;
    this.fireNoiseFilter.Q.value = 0.8;

    // LFO for filter modulation (fire flicker)
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 3 + Math.random() * 5;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 200;
    lfo.connect(lfoGain);
    lfoGain.connect(this.fireNoiseFilter.frequency);
    lfo.start();

    this.fireNoiseGain = this.ctx.createGain();
    this.fireNoiseGain.gain.value = 0;

    this.fireNoiseSource.connect(this.fireNoiseFilter);
    this.fireNoiseFilter.connect(this.fireNoiseGain);
    this.fireNoiseGain.connect(this.sfxGain);

    this.fireNoiseSource.start();

    // Crackle layer — random pops
    this.fireCrackleTimer = setInterval(() => {
      if (this.intensity > 0.1) {
        this._playCrackle();
      }
    }, 150 + Math.random() * 300);
  }

  _stopFireAmbience() {
    if (this.fireNoiseGain) {
      this.fireNoiseGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);
      setTimeout(() => {
        try { this.fireNoiseSource.stop(); } catch(e) {}
        this.fireNoiseSource = null;
      }, 600);
    }
    if (this.fireCrackleTimer) {
      clearInterval(this.fireCrackleTimer);
      this.fireCrackleTimer = null;
    }
  }

  _playCrackle() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const duration = 0.02 + Math.random() * 0.05;

    const buffer = this._createNoiseBuffer(duration);
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.03 * this.intensity, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 2000 + Math.random() * 4000;

    const pan = this.ctx.createStereoPanner();
    pan.pan.value = (Math.random() - 0.5) * 0.6;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(pan);
    pan.connect(this.sfxGain);

    source.start(now);
    source.stop(now + duration + 0.01);
  }

  setFireIntensity(value) {
    this.intensity = value;
    if (this.fireNoiseGain) {
      this.fireNoiseGain.gain.setTargetAtTime(
        value * 0.06,
        this.ctx.currentTime,
        0.1
      );
    }
    if (this.fireNoiseFilter) {
      this.fireNoiseFilter.frequency.setTargetAtTime(
        400 + value * 1200,
        this.ctx.currentTime,
        0.1
      );
    }
  }

  // =============================================
  // MUSIC PRESETS
  // =============================================
  startMusic(type) {
    if (!this.ctx) return;
    if (this.currentMusicType === type) return;

    this.stopMusic();
    this.currentMusicType = type;

    switch (type) {
      case 'intro':
        this._playIntroMusic();
        break;
      case 'select':
        this._playSelectMusic();
        break;
      case 'game':
        this._playGameMusic();
        break;
      case 'result':
        this._playResultMusic();
        break;
    }
  }

  stopMusic() {
    this.currentMusicType = null;
    this._stopArpeggio();
    this._stopBass();
    this._stopDrone();
    this._stopAmbientNoise();
    this._stopFireAmbience();
  }

  // --- BASS LINE SYSTEM ---
  _startBass(notes, interval) {
    this._stopBass();
    this.bassIndex = 0;

    const playBass = () => {
      if (!this.ctx || this.muted) return;
      const note = notes[this.bassIndex % notes.length];
      this._playNote(note.freq, note.duration || 1.2, this.ctx.currentTime, {
        type: 'sine',
        gain: note.gain || 0.2,
        attack: 0.05,
        decay: 0.4,
        sustain: 0.3,
        release: 0.3,
        filterFreq: note.filter || 500,
        pan: 0
      });
      // Sub bass layer
      this._playNote(note.freq * 0.5, (note.duration || 1.2) * 0.8, this.ctx.currentTime, {
        type: 'sine',
        gain: (note.gain || 0.2) * 0.4,
        attack: 0.08,
        decay: 0.3,
        sustain: 0.2,
        release: 0.3,
        filterFreq: 300,
        pan: 0
      });
      this.bassIndex++;
    };

    playBass();
    this.bassTimer = setInterval(playBass, interval);
  }

  _stopBass() {
    if (this.bassTimer) {
      clearInterval(this.bassTimer);
      this.bassTimer = null;
    }
  }

  // --- INTRO: Deep, mysterious, atmospheric ---
  _playIntroMusic() {
    // Rich drone in A
    this._startDrone([55, 82.41, 110, 165], {
      volume: 0.14,
      types: ['sine', 'sine', 'triangle', 'sine'],
      filterFreq: 900
    });

    // Ambient texture
    this._startAmbientNoise(450, 0.035);

    // Pentatonic melody - mystical forge theme
    const notes = [
      { freq: 220, duration: 2.0, gain: 0.14, filter: 2500 },
      { freq: 261.63, duration: 1.5, gain: 0.12, filter: 2200 },
      { freq: 329.63, duration: 2.0, gain: 0.14, filter: 2800 },
      { freq: 293.66, duration: 1.5, gain: 0.12, filter: 2200 },
      { freq: 392, duration: 2.5, gain: 0.15, filter: 3000, type: 'triangle' },
      { freq: 329.63, duration: 1.5, gain: 0.12, filter: 2500 },
      { freq: 220, duration: 2.0, gain: 0.14, filter: 2200 },
      { freq: 196, duration: 2.5, gain: 0.13, filter: 2000 },
      { freq: 164.81, duration: 1.5, gain: 0.11, filter: 1800 },
      { freq: 220, duration: 2.0, gain: 0.14, filter: 2500, type: 'triangle' },
    ];
    this._startArpeggio(notes, 2000);

    // Bass line
    const bass = [
      { freq: 55, duration: 2.5, gain: 0.18, filter: 400 },
      { freq: 55, duration: 2.5, gain: 0.16, filter: 350 },
      { freq: 73.42, duration: 2.5, gain: 0.18, filter: 400 },
      { freq: 55, duration: 2.5, gain: 0.16, filter: 350 },
    ];
    this._startBass(bass, 4000);
  }

  // --- SELECT: Lighter, curious, exploratory ---
  _playSelectMusic() {
    this._startDrone([82.41, 110, 164.81, 220], {
      volume: 0.1,
      types: ['sine', 'triangle', 'sine', 'sine'],
      filterFreq: 1200
    });

    this._startAmbientNoise(600, 0.025);

    // Playful, curious melody
    const notes = [
      { freq: 329.63, duration: 1.0, gain: 0.14, filter: 3000 },
      { freq: 392, duration: 0.8, gain: 0.12, filter: 3000 },
      { freq: 440, duration: 1.2, gain: 0.15, filter: 3500 },
      { freq: 392, duration: 0.8, gain: 0.12, filter: 3000 },
      { freq: 523.25, duration: 1.5, gain: 0.15, filter: 3500, type: 'triangle' },
      { freq: 440, duration: 0.8, gain: 0.12, filter: 3000 },
      { freq: 392, duration: 1.0, gain: 0.14, filter: 3000 },
      { freq: 329.63, duration: 1.2, gain: 0.14, filter: 2800 },
      { freq: 293.66, duration: 1.0, gain: 0.12, filter: 2500 },
      { freq: 261.63, duration: 1.5, gain: 0.14, filter: 2500, type: 'triangle' },
      { freq: 329.63, duration: 0.8, gain: 0.12, filter: 2800 },
      { freq: 440, duration: 1.0, gain: 0.14, filter: 3000 },
    ];
    this._startArpeggio(notes, 1200);

    // Walking bass
    const bass = [
      { freq: 82.41, duration: 1.5, gain: 0.16, filter: 500 },
      { freq: 110, duration: 1.5, gain: 0.16, filter: 500 },
      { freq: 98, duration: 1.5, gain: 0.15, filter: 450 },
      { freq: 82.41, duration: 1.5, gain: 0.16, filter: 500 },
    ];
    this._startBass(bass, 2400);
  }

  // --- GAME: Dark, tense, builds with intensity ---
  _playGameMusic() {
    this._startDrone([55, 73.42, 110, 146.83], {
      volume: 0.12,
      types: ['sine', 'sawtooth', 'sine', 'triangle'],
      filterFreq: 700
    });

    this._startAmbientNoise(400, 0.04);
    this._startFireAmbience();

    // Dark, intense forge melody
    const notes = [
      { freq: 146.83, duration: 1.5, gain: 0.13, filter: 1200 },
      { freq: 164.81, duration: 1.2, gain: 0.11, filter: 1000 },
      { freq: 196, duration: 1.8, gain: 0.14, filter: 1400 },
      { freq: 164.81, duration: 1.2, gain: 0.11, filter: 1000 },
      { freq: 220, duration: 2.0, gain: 0.15, filter: 1600, type: 'triangle' },
      { freq: 196, duration: 1.2, gain: 0.12, filter: 1200 },
      { freq: 146.83, duration: 1.5, gain: 0.13, filter: 1200 },
      { freq: 130.81, duration: 2.0, gain: 0.14, filter: 1000 },
      { freq: 110, duration: 1.5, gain: 0.12, filter: 900, type: 'triangle' },
      { freq: 130.81, duration: 1.2, gain: 0.11, filter: 1000 },
    ];
    this._startArpeggio(notes, 1800);

    // Deep pulsing bass
    const bass = [
      { freq: 55, duration: 2.0, gain: 0.22, filter: 400 },
      { freq: 55, duration: 1.5, gain: 0.18, filter: 350 },
      { freq: 73.42, duration: 2.0, gain: 0.22, filter: 400 },
      { freq: 65.41, duration: 1.5, gain: 0.2, filter: 380 },
    ];
    this._startBass(bass, 3000);
  }

  // --- RESULT: Bright, triumphant, resolved ---
  _playResultMusic() {
    // Bright major key drone
    this._startDrone([130.81, 164.81, 196, 261.63], {
      volume: 0.12,
      types: ['sine', 'sine', 'triangle', 'sine'],
      filterFreq: 1800
    });

    this._startAmbientNoise(1000, 0.02);

    // Triumphant ascending melody
    const notes = [
      { freq: 261.63, duration: 1.2, gain: 0.16, filter: 3500 },
      { freq: 329.63, duration: 1.0, gain: 0.14, filter: 3500 },
      { freq: 392, duration: 1.5, gain: 0.16, filter: 4000 },
      { freq: 523.25, duration: 1.8, gain: 0.17, filter: 4000, type: 'triangle' },
      { freq: 440, duration: 1.0, gain: 0.14, filter: 3500 },
      { freq: 523.25, duration: 1.2, gain: 0.16, filter: 4000 },
      { freq: 392, duration: 1.5, gain: 0.15, filter: 3500, type: 'triangle' },
      { freq: 329.63, duration: 1.2, gain: 0.14, filter: 3000 },
      { freq: 261.63, duration: 1.8, gain: 0.16, filter: 3000 },
      { freq: 293.66, duration: 1.0, gain: 0.13, filter: 3000 },
    ];
    this._startArpeggio(notes, 1500);

    // Resolved bass
    const bass = [
      { freq: 130.81, duration: 2.0, gain: 0.18, filter: 600 },
      { freq: 110, duration: 1.5, gain: 0.16, filter: 500 },
      { freq: 98, duration: 2.0, gain: 0.18, filter: 550 },
      { freq: 130.81, duration: 1.5, gain: 0.16, filter: 600 },
    ];
    this._startBass(bass, 3000);

    // Play a one-time success chord progression
    this._playSuccessChord();
  }

  _playSuccessChord() {
    const now = this.ctx.currentTime;
    // Full C major chord — loud and clear
    [261.63, 329.63, 392, 523.25].forEach((freq, i) => {
      this._playNote(freq, 4, now + 0.05 * i, {
        type: 'sine',
        gain: 0.15,
        attack: 0.2,
        decay: 0.8,
        sustain: 0.5,
        release: 2.0,
        filterFreq: 3500,
        pan: (i - 1.5) * 0.25
      });
    });
    // Sub bass root
    this._playNote(65.41, 4, now + 0.1, {
      type: 'sine',
      gain: 0.12,
      attack: 0.3,
      decay: 1.0,
      sustain: 0.3,
      release: 2.0,
      filterFreq: 400
    });
    // High shimmer
    this._playNote(1046.5, 3, now + 0.3, {
      type: 'triangle',
      gain: 0.06,
      attack: 0.5,
      decay: 1.0,
      sustain: 0.2,
      release: 1.5,
      filterFreq: 5000
    });
  }

  // =============================================
  // SOUND EFFECTS — HORROR EDITION
  // =============================================

  // --- UI Click: Dark metallic clank ---
  playClick() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Main metallic hit
    const osc = this.ctx.createOscillator();
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.15);
    osc.type = 'square';

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 400;
    filter.Q.value = 8;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);

    // Noise click layer
    const buf = this._createNoiseBuffer(0.05);
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.06, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    const nFilter = this.ctx.createBiquadFilter();
    nFilter.type = 'highpass';
    nFilter.frequency.value = 3000;
    noise.connect(nFilter);
    nFilter.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now);
    noise.stop(now + 0.06);
  }

  // --- Card Hover: Ghostly whisper ---
  playHover() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Detuned eerie tone
    const osc1 = this.ctx.createOscillator();
    osc1.frequency.value = 320;
    osc1.type = 'sine';
    osc1.detune.value = -15;

    const osc2 = this.ctx.createOscillator();
    osc2.frequency.value = 323; // slight dissonance
    osc2.type = 'sine';
    osc2.detune.value = 12;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    if (this.convolver) {
      const rev = this.ctx.createGain();
      rev.gain.value = 0.5;
      gain.connect(rev);
      rev.connect(this.convolver);
    }

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.25);
    osc2.stop(now + 0.25);
  }

  // --- Temperature Tick: Unsettling pulse ---
  playTempTick(temp, maxTemp) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const ratio = temp / maxTemp;

    // Low dark tick that becomes more dissonant as temp rises
    const osc = this.ctx.createOscillator();
    osc.frequency.value = 80 + ratio * 200;
    osc.type = ratio > 0.7 ? 'sawtooth' : 'square';
    osc.detune.value = ratio * 40 * (Math.random() > 0.5 ? 1 : -1);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.05 + ratio * 0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600 + ratio * 1500;
    filter.Q.value = 3 + ratio * 8;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.1);

    // At high temps, add a ghostly overtone
    if (ratio > 0.6) {
      const ghost = this.ctx.createOscillator();
      ghost.frequency.value = 666 + ratio * 200; // tritone area
      ghost.type = 'sine';
      ghost.detune.value = -30;
      const gGain = this.ctx.createGain();
      gGain.gain.setValueAtTime(0.02 * ratio, now);
      gGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      ghost.connect(gGain);
      gGain.connect(this.sfxGain);
      ghost.start(now);
      ghost.stop(now + 0.18);
    }
  }

  // --- Nodal Point Reached: Horror stinger ---
  playNodalReached() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Dissonant tritone stinger (the "devil's interval")
    const freqs = [185, 261.63, 370]; // F-C-F# tritone cluster
    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = i < 2 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(freq * 0.5, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.15);
      osc.detune.value = (i - 1) * 15;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.08);
      gain.gain.setValueAtTime(0.14, now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now);
      filter.frequency.exponentialRampToValueAtTime(3000, now + 0.2);
      filter.frequency.exponentialRampToValueAtTime(500, now + 1.0);
      filter.Q.value = 5;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      if (this.convolver) {
        const rev = this.ctx.createGain();
        rev.gain.value = 0.6;
        gain.connect(rev);
        rev.connect(this.convolver);
      }

      osc.start(now);
      osc.stop(now + 1.3);
    });

    // Deep sub boom
    const sub = this.ctx.createOscillator();
    sub.frequency.setValueAtTime(40, now);
    sub.frequency.exponentialRampToValueAtTime(20, now + 0.8);
    sub.type = 'sine';
    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.25, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    sub.connect(subGain);
    subGain.connect(this.sfxGain);
    sub.start(now);
    sub.stop(now + 1.1);

    // Creepy noise burst
    const nBuf = this._createNoiseBuffer(0.8);
    const nSrc = this.ctx.createBufferSource();
    nSrc.buffer = nBuf;
    const nFilter = this.ctx.createBiquadFilter();
    nFilter.type = 'bandpass';
    nFilter.frequency.value = 2500;
    nFilter.Q.value = 3;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0, now);
    nGain.gain.linearRampToValueAtTime(0.08, now + 0.05);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    nSrc.connect(nFilter);
    nFilter.connect(nGain);
    nGain.connect(this.sfxGain);
    nSrc.start(now);
    nSrc.stop(now + 0.7);
  }

  // --- Transformation Sequence: TERRIFYING multi-stage ---
  playTransformation() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // === Stage 1: Demonic rising sweep (0.0s - 1.2s) ===
    const sweep = this.ctx.createOscillator();
    sweep.type = 'sawtooth';
    sweep.frequency.setValueAtTime(40, now);
    sweep.frequency.exponentialRampToValueAtTime(800, now + 0.8);
    sweep.frequency.exponentialRampToValueAtTime(2500, now + 1.2);

    const sweep2 = this.ctx.createOscillator();
    sweep2.type = 'square';
    sweep2.frequency.setValueAtTime(42, now); // detuned
    sweep2.frequency.exponentialRampToValueAtTime(803, now + 0.8);
    sweep2.frequency.exponentialRampToValueAtTime(2510, now + 1.2);

    const sweepFilter = this.ctx.createBiquadFilter();
    sweepFilter.type = 'lowpass';
    sweepFilter.frequency.setValueAtTime(150, now);
    sweepFilter.frequency.exponentialRampToValueAtTime(5000, now + 1.0);
    sweepFilter.Q.value = 8;

    const sweepGain = this.ctx.createGain();
    sweepGain.gain.setValueAtTime(0.03, now);
    sweepGain.gain.linearRampToValueAtTime(0.18, now + 0.9);
    sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

    sweep.connect(sweepFilter);
    sweep2.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(this.sfxGain);
    sweep.start(now);
    sweep2.start(now);
    sweep.stop(now + 1.5);
    sweep2.stop(now + 1.5);

    // === Stage 2: Massive impact + sub drop (0.9s - 2.0s) ===
    const impact = this.ctx.createOscillator();
    impact.type = 'sine';
    impact.frequency.setValueAtTime(100, now + 0.9);
    impact.frequency.exponentialRampToValueAtTime(18, now + 2.0);

    const impactGain = this.ctx.createGain();
    impactGain.gain.setValueAtTime(0, now);
    impactGain.gain.setValueAtTime(0.35, now + 0.9);
    impactGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

    impact.connect(impactGain);
    impactGain.connect(this.sfxGain);
    impact.start(now + 0.9);
    impact.stop(now + 2.6);

    // === Stage 3: Screaming noise explosion (0.9s - 2.2s) ===
    const noiseBuf = this._createNoiseBuffer(2);
    const noiseNode = this.ctx.createBufferSource();
    noiseNode.buffer = noiseBuf;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(4000, now + 0.9);
    noiseFilter.frequency.exponentialRampToValueAtTime(800, now + 2.0);
    noiseFilter.Q.value = 2;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.setValueAtTime(0.2, now + 0.9);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

    noiseNode.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.sfxGain);

    if (this.convolver) {
      const rev = this.ctx.createGain();
      rev.gain.value = 0.7;
      noiseGain.connect(rev);
      rev.connect(this.convolver);
    }

    noiseNode.start(now + 0.9);
    noiseNode.stop(now + 3.0);

    // === Stage 4: Dissonant horror chord (1.0s - 3.0s) ===
    // Tritone + minor second cluster = maximum creepiness
    const horrorFreqs = [185, 261.63, 277.18, 370, 554.37]; // F-C-C#-F#-C#
    horrorFreqs.forEach((freq, i) => {
      const delay = 1.0 + i * 0.06;
      this._playNote(freq, 2.5, now + delay, {
        type: i % 2 === 0 ? 'sawtooth' : 'sine',
        gain: 0.05,
        attack: 0.02,
        decay: 0.8,
        sustain: 0.15,
        release: 1.5,
        filterFreq: 2000 + i * 500,
        pan: (i - 2) * 0.3,
        detune: (Math.random() - 0.5) * 30,
        destination: this.sfxGain
      });
    });

    // === Stage 5: Eerie bell resolution (1.8s - 3.5s) ===
    [130.81, 185, 261.63].forEach((freq, i) => {
      this._playNote(freq, 2.5, now + 1.8 + i * 0.1, {
        type: 'triangle',
        gain: 0.07,
        attack: 0.01,
        decay: 1.2,
        sustain: 0.08,
        release: 1.5,
        filterFreq: 2500,
        pan: (i - 1) * 0.5,
        destination: this.sfxGain
      });
    });

    // === Stage 6: Ghostly reverse-ish tail (2.0s - 4.0s) ===
    const ghostOsc = this.ctx.createOscillator();
    ghostOsc.type = 'sine';
    ghostOsc.frequency.value = 220;
    ghostOsc.detune.value = -50;
    const ghostGain = this.ctx.createGain();
    ghostGain.gain.setValueAtTime(0, now + 2.0);
    ghostGain.gain.linearRampToValueAtTime(0.06, now + 2.8);
    ghostGain.gain.exponentialRampToValueAtTime(0.001, now + 4.0);
    ghostOsc.connect(ghostGain);
    ghostGain.connect(this.sfxGain);
    if (this.convolver) {
      const rev2 = this.ctx.createGain();
      rev2.gain.value = 0.8;
      ghostGain.connect(rev2);
      rev2.connect(this.convolver);
    }
    ghostOsc.start(now + 2.0);
    ghostOsc.stop(now + 4.2);
  }

  // --- Success Chime: Eerie minor key ---
  playSuccess() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Minor key ascending (Am: A-C-E-A)
    const notes = [220, 261.63, 329.63, 440, 523.25];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = -8; // slightly flat = eerie

      const gain = this.ctx.createGain();
      const start = now + i * 0.15;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.09, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1.8);

      const pan = this.ctx.createStereoPanner();
      pan.pan.value = (i - 2) * 0.3;

      osc.connect(gain);
      gain.connect(pan);
      pan.connect(this.sfxGain);

      if (this.convolver) {
        const rev = this.ctx.createGain();
        rev.gain.value = 0.5;
        gain.connect(rev);
        rev.connect(this.convolver);
      }

      osc.start(start);
      osc.stop(start + 2.0);
    });
  }

  // --- Warning pulse: Heartbeat ---
  playWarningPulse() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Double-beat heartbeat thump
    [0, 0.15].forEach(delay => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(50, now + delay);
      osc.frequency.exponentialRampToValueAtTime(30, now + delay + 0.2);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.2, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.25);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + delay);
      osc.stop(now + delay + 0.3);
    });
  }

  // --- Whoosh: Dark ominous sweep ---
  playWhoosh() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const buffer = this._createNoiseBuffer(0.6);
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(2000, now + 0.2);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.5);
    filter.Q.value = 3;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    const pan = this.ctx.createStereoPanner();
    pan.pan.setValueAtTime(-0.7, now);
    pan.pan.linearRampToValueAtTime(0.7, now + 0.5);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(pan);
    pan.connect(this.sfxGain);

    if (this.convolver) {
      const rev = this.ctx.createGain();
      rev.gain.value = 0.4;
      gain.connect(rev);
      rev.connect(this.convolver);
    }

    source.start(now);
    source.stop(now + 0.6);

    // Dark undertone
    const dark = this.ctx.createOscillator();
    dark.type = 'sine';
    dark.frequency.setValueAtTime(80, now);
    dark.frequency.exponentialRampToValueAtTime(40, now + 0.4);
    const darkGain = this.ctx.createGain();
    darkGain.gain.setValueAtTime(0.04, now);
    darkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    dark.connect(darkGain);
    darkGain.connect(this.sfxGain);
    dark.start(now);
    dark.stop(now + 0.5);
  }
}
