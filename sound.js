const Sound = (() => {
  let audioCtx = null;
  let settings = Storage.getSettings();

  function ctx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', vol = 0.3) {
    if (!settings.soundEnabled) return;
    try {
      const c = ctx();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = vol * settings.soundVolume;
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + duration);
    } catch {}
  }

  function click() { playTone(800, 0.08, 'sine', 0.2); }
  function move() { playTone(440, 0.1, 'triangle', 0.25); }

  function win() {
    [523, 659, 784, 1047].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.3, 'sine', 0.35), i * 120);
    });
  }

  function draw() {
    playTone(330, 0.15, 'square', 0.2);
    setTimeout(() => playTone(262, 0.3, 'square', 0.15), 150);
  }

  function lose() {
    [400, 300, 200].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.25, 'sawtooth', 0.15), i * 150);
    });
  }

  function achievement() {
    [880, 1100, 1320, 1760].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.15, 'sine', 0.25), i * 80);
    });
  }

  function buttonClick() { playTone(600, 0.05, 'sine', 0.15); }

  function reload() {
    settings = Storage.getSettings();
  }

  function getContext() { return audioCtx; }

  return { click, move, win, draw, lose, achievement, buttonClick, reload, getContext };
})();
