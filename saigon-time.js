/* Switch the city postcard between morning, afternoon and dusk lighting. */
(() => {
  'use strict';
  const buttons = [...document.querySelectorAll('[data-city-time]')];
  const label = document.getElementById('sgTimeLabel');
  if (!buttons.length) return;

  const captions = {
    morning: '07:00 / THE CITY WAKES UP',
    afternoon: '15:00 / THE AFTERNOON FREQUENCY',
    dusk: '18:20 / THE EVENING FREQUENCY'
  };

  function setTime(time) {
    if (!captions[time]) return;
    document.body.dataset.cityTime = time;
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.cityTime === time));
    });
    if (label) label.textContent = captions[time];
  }

  buttons.forEach(button => button.addEventListener('click', () => setTime(button.dataset.cityTime)));
})();
