document.querySelectorAll('[data-walkthrough]').forEach(player => {
  const rows = Array.from(player.querySelectorAll('li'));
  const button = player.querySelector('[data-play]');
  const status = player.querySelector('[data-status]');
  let timer, index = 0;
  function stop() {
    clearInterval(timer);
    timer = undefined;
  }
  function show() {
    rows.forEach((row,i) => row.toggleAttribute('data-active', i === index));
    status.textContent = (index + 1) + ' / ' + rows.length + ' · ' + rows[index].querySelector('small').textContent;
  }
  button.addEventListener('click', () => {
    if (timer) {
      stop();
      button.textContent = 'Resume';
      return;
    }
    if (button.textContent !== 'Resume') index = 0;
    show();
    button.textContent = 'Pause';
    timer = setInterval(() => {
      if (index + 1 === rows.length) {
        stop();
        button.textContent = 'Replay';
      } else {
        index++;
        show();
      }
    }, 2000);
  });
});
