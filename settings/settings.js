const menuButton = document.getElementById('menu-button');
const nav = document.querySelector('nav');
const mobileQuery = window.matchMedia('(max-width: 767px)');

nav.id = 'main-nav';
menuButton.after(nav);
menuButton.type = 'button';
menuButton.setAttribute('aria-controls', nav.id);

function setMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
setMenu(false);

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

document.addEventListener('click', (event) => {
    const insideButton = menuButton.contains(event.target);
    const insideNav = nav.contains(event.target);
    if (event.target.closest('nav a') || (!insideButton && !insideNav)) setMenu(false);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menuButton.focus();
    }
});

mobileQuery.addEventListener('change', () => setMenu(false));