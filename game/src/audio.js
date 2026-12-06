// Every sound in the game, synthesised with WebAudio: no audio files, no network.
// The engine is created lazily on the first user gesture, so browsers that block
// audio before interaction never throw; M toggles mute.
export function createSoundEngine() {
  let context = null;
  let muted = false;

  function ensureContext() {
    if (context === null) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      try {
        context = new AudioContext();
      } catch {
        return null;
      }
    }
    if (context.state === 'suspended') {
      try {
        void context.resume();
      } catch {
        // Audio stays off; the game plays on silently.
      }
    }
    return context;
  }

  /** One oscillator note: a short blip with a quick decay. */
  function tone(frequency, duration, type, volume, delay = 0, slideTo = null) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slideTo !== null) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  }

  function unlock() {
    tone(520, 0.09, 'square', 0.08);
    tone(780, 0.12, 'square', 0.08, 0.09);
  }

  function meow() {
    tone(620, 0.28, 'sine', 0.12, 0, 880);
    tone(520, 0.22, 'sine', 0.08, 0.18, 700);
  }

  function chime() {
    tone(880, 0.18, 'sine', 0.1);
    tone(1174, 0.22, 'sine', 0.1, 0.1);
  }

  function wrong() {
    tone(220, 0.16, 'triangle', 0.09);
    tone(180, 0.2, 'triangle', 0.09, 0.1);
  }

  function step() {
    tone(300, 0.05, 'triangle', 0.03);
  }

  function win() {
    const notes = [523, 659, 784, 1046, 1318];
    notes.forEach((frequency, index) => tone(frequency, 0.35, 'sine', 0.11, index * 0.13));
    tone(262, 0.8, 'triangle', 0.06, 0.1);
  }

  function click() {
    tone(440, 0.06, 'square', 0.05);
  }

  return {
    unlock,
    meow,
    chime,
    wrong,
    step,
    win,
    click,
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
  };
}
