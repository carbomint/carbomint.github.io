/* Tiny hidden route to the Ho Chi Minh City postcard. */
(() => {
  'use strict';
  const trigger = document.getElementById('citySecretKey');
  const panel = document.getElementById('citySignal');
  const close = document.getElementById('citySignalClose');
  if (!trigger || !panel) return;

  let taps = 0;
  let tapTimer = null;
  let typed = '';

  function reveal() {
    if (!panel.hidden) return;
    panel.hidden = false;
    panel.classList.add('is-awake');
    const link = panel.querySelector('a');
    if (link) link.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', () => {
    taps += 1;
    trigger.classList.toggle('is-pinged');
    window.clearTimeout(tapTimer);
    tapTimer = window.setTimeout(() => { taps = 0; }, 2300);
    if (taps >= 5) {
      taps = 0;
      reveal();
    }
  });

  if (close) close.addEventListener('click', () => {
    panel.hidden = true;
    panel.classList.remove('is-awake');
    trigger.focus();
  });

  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName))) return;
    if (!/^[a-z]$/i.test(event.key)) return;
    typed = (typed + event.key.toLowerCase()).slice(-6);
    if (typed === 'saigon') {
      typed = '';
      reveal();
    }
    if (event.key === 'Escape' && !panel.hidden) {
      panel.hidden = true;
      panel.classList.remove('is-awake');
    }
  });
})();
