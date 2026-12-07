/* carbomint retro interface sounds — synthesised 8-bit UI clicks */
(() => {
  'use strict';

  const toggle = document.getElementById('siteSoundToggle');
  if (!toggle) return;

  const label = toggle.querySelector('.sound-label');
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const STORAGE_KEY = 'carbomint-interface-sound';
  let soundEnabled = true;
  let audioContext = null;
  let lastCueAt = 0;
  let clickNumber = 0;

  try {
    soundEnabled = localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch (_) {
    // Sound still works for this page if storage is unavailable.
  }

  function updateToggle() {
    toggle.setAttribute('aria-pressed', String(soundEnabled));
    toggle.setAttribute('aria-label', soundEnabled ? 'Turn interface sounds off' : 'Turn interface sounds on');
    if (label) label.textContent = soundEnabled ? 'SOUND: ON' : 'SOUND: OFF';
  }

  function playClick() {
    if (!soundEnabled || !AudioContextClass) return;

    const nowMs = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    if (nowMs - lastCueAt < 75) return;
    lastCueAt = nowMs;

    try {
      if (!audioContext) audioContext = new AudioContextClass();
      if (audioContext.state === 'suspended') audioContext.resume();

      const start = audioContext.currentTime;
      const pitches = [920, 760, 1040, 840];
      const pitch = pitches[clickNumber % pitches.length];
      clickNumber += 1;

      // Main square-wave tick: quick upward snap, then a short downward fall.
      const main = audioContext.createOscillator();
      const mainGain = audioContext.createGain();
      main.type = 'square';
      main.frequency.setValueAtTime(pitch, start);
      main.frequency.exponentialRampToValueAtTime(pitch * 0.62, start + 0.052);
      mainGain.gain.setValueAtTime(0.0001, start);
      mainGain.gain.exponentialRampToValueAtTime(0.028, start + 0.003);
      mainGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.066);
      main.connect(mainGain);
      mainGain.connect(audioContext.destination);
      main.start(start);
      main.stop(start + 0.07);

      // Tiny low square pulse underneath gives the click a tactile console feel.
      const body = audioContext.createOscillator();
      const bodyGain = audioContext.createGain();
      body.type = 'square';
      body.frequency.setValueAtTime(245, start);
      body.frequency.exponentialRampToValueAtTime(145, start + 0.025);
      bodyGain.gain.setValueAtTime(0.0001, start);
      bodyGain.gain.exponentialRampToValueAtTime(0.009, start + 0.002);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.032);
      body.connect(bodyGain);
      bodyGain.connect(audioContext.destination);
      body.start(start);
      body.stop(start + 0.035);
    } catch (_) {
      // Unsupported or blocked Web Audio simply means a silent interface.
    }
  }

  toggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    updateToggle();
    try {
      localStorage.setItem(STORAGE_KEY, soundEnabled ? 'on' : 'off');
    } catch (_) {
      // Keep the current-page preference even when storage is blocked.
    }
    if (soundEnabled) playClick();
  });

  // Pointer-down starts the sound before a link navigates away.
  document.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    const control = event.target.closest('a[href], button, input[type="button"], input[type="submit"], [role="button"]');
    if (!control || control === toggle || control.hasAttribute('disabled')) return;
    playClick();
  }, true);

  // Keyboard activation has no pointer-down event.
  document.addEventListener('click', event => {
    if (event.detail !== 0) return;
    const control = event.target.closest('a[href], button, input[type="button"], input[type="submit"], [role="button"]');
    if (!control || control === toggle || control.hasAttribute('disabled')) return;
    playClick();
  }, true);

  updateToggle();
})();
