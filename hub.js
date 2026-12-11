// Shows one screen at a time: the hub, or the chosen game. play.js picks the game.
(() => {
  const show = inGame => {
    document.body.classList.toggle('in-game', inGame);
    window.scrollTo(0, 0);
  };
  document.getElementById('games').addEventListener('click', event => {
    if (event.target.closest('[data-game]')) show(true);
  });
  document.getElementById('back-to-hub').addEventListener('click', () => {
    document.getElementById('return-menu').click();
    show(false);
  });
})();
