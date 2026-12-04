const button = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
const narrowScreen = window.matchMedia('(max-width: 46rem)');

function setMenu(open, returnFocus = false) {
  nav.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', String(open));
  if (returnFocus) button.focus();
}

function syncMenu() {
  button.hidden = !narrowScreen.matches;
  setMenu(false);
}

document.documentElement.classList.add('has-menu');
syncMenu();
narrowScreen.addEventListener('change', syncMenu);
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    setMenu(false, true);
  }
});
document.querySelector('.site-header').addEventListener('click', (event) => {
  const anchor = event.target.closest('a');
  if (!anchor || !narrowScreen.matches || button.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  const target = document.getElementById(anchor.hash.slice(1));
  if (target) {
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header') && button.getAttribute('aria-expanded') === 'true') setMenu(false);
});
