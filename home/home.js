const menuButton = document.querySelector('#menu-button');
const nav = document.querySelector('header nav');

menuButton.type = 'button';
menuButton.setAttribute('aria-label', 'Toggle menu');

function setMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
}
setMenu(false);

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});
window.matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));