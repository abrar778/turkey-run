// Turkey Run — the sound. Everything is generated with WebAudio: gobbles,
// whooshes, chimes, thuds and a light farm tune. No audio files.
// One job: what the turkey's escape sounds like.

export class TurkeyAudio {
  constructor() {
    this.context = null;
    this.master = null;
    this.musicGain = null;
    this.muted = false;
    this.started = false;
    this.musicTimer = null;
    this.musicStep = 0;
  }

  // Browsers only let audio start after a gesture; call this from one.
  ensure() {
    if (this.started) {
      if (this.context && this.context.state === 'suspended') this.context.resume();
      return;
    }
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      this.context = ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.5;
      this.master.connect(ctx.destination);
      this.musicGain = ctx.createGain();
      this.musicGain.gain.value = 0.16;
      this.musicGain.connect(this.master);
      this.started = true;
      this.startMusic();
    } catch {
      // No audio on this machine; the game plays silent.
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.5;
  }

  // A short oscillator blip with a pitch slide.
  blip(type, from, to, duration, volume, when = 0) {
    if (!this.context) return;
    const ctx = this.context;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t + duration);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  // Filtered noise burst (whoosh / thud / rustle).
  noise(duration, volume, filterFreq, type = 'bandpass', when = 0) {
    if (!this.context) return;
    const ctx = this.context;
    const t = ctx.currentTime + when;
    const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start(t);
    source.stop(t + duration);
  }

  gobble() {
    // Gobble-gobble: four quick low square blips, falling.
    this.blip('square', 320, 180, 0.09, 0.22);
    this.blip('square', 300, 170, 0.09, 0.22, 0.1);
    this.blip('square', 260, 150, 0.09, 0.2, 0.2);
    this.blip('square', 220, 120, 0.14, 0.2, 0.3);
  }

  jump() {
    this.noise(0.18, 0.25, 900);
    this.blip('sine', 300, 620, 0.16, 0.12);
  }

  land() {
    this.noise(0.1, 0.3, 240, 'lowpass');
  }

  dash() {
    this.noise(0.28, 0.3, 1600);
  }

  collect(golden = false) {
    this.blip('sine', golden ? 880 : 660, golden ? 880 : 660, 0.09, 0.22);
    this.blip('sine', golden ? 1320 : 990, golden ? 1320 : 990, 0.14, 0.2, 0.08);
  }

  hit() {
    this.blip('sawtooth', 180, 60, 0.3, 0.3);
    this.noise(0.2, 0.35, 300, 'lowpass');
  }

  stumble() {
    this.blip('square', 200, 90, 0.18, 0.18);
  }

  spotted() {
    // The farmer shouts: a short rising bark.
    this.blip('square', 140, 320, 0.16, 0.25);
    this.blip('square', 160, 340, 0.14, 0.22, 0.14);
  }

  caught() {
    // Descending sting.
    const notes = [392, 330, 262, 196];
    notes.forEach((n, i) => this.blip('triangle', n, n, 0.28, 0.28, i * 0.22));
    this.noise(0.4, 0.2, 200, 'lowpass', 0.1);
  }

  escaped() {
    // Rising fanfare.
    const notes = [262, 330, 392, 523, 659];
    notes.forEach((n, i) => this.blip('triangle', n, n, 0.22, 0.26, i * 0.11));
    this.blip('triangle', 784, 784, 0.5, 0.26, 0.58);
  }

  click() {
    this.blip('sine', 700, 700, 0.06, 0.18);
  }

  // A light farm tune: pentatonic plucks over a soft bass, generated live.
  startMusic() {
    if (!this.context || this.musicTimer) return;
    const scale = [262, 294, 330, 392, 440, 523, 587];
    const bass = [131, 98, 110, 131];
    this.musicTimer = window.setInterval(() => {
      if (!this.context || this.muted) return;
      const step = this.musicStep;
      this.musicStep += 1;
      // Pluck a note on most beats, rest on some.
      if (step % 2 === 0 && Math.random() < 0.8) {
        const note = scale[Math.floor(Math.random() * scale.length)];
        this.pluck(note);
      }
      // Bass on the bar.
      if (step % 8 === 0) {
        this.pluck(bass[Math.floor(step / 8) % bass.length], 0.5, 0.5);
      }
    }, 240);
  }

  pluck(freq, duration = 0.28, volume = 0.5) {
    if (!this.context || !this.musicGain) return;
    const ctx = this.context;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume * 0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  stopMusic() {
    if (this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}
