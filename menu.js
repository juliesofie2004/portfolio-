const frame = document.querySelector('.mobile-frame');
const menu = document.querySelector('#mobilmenu');
const opener = document.querySelector('[data-menu-open]');
const closer = menu.querySelector('[data-menu-close]');

function fitMobileFrame() {
    const scale = Math.min(1, document.documentElement.clientWidth / 402);
    frame.style.setProperty('--mobile-scale', scale);
}

function setMenuOpen(open) {
    menu.hidden = !open;
    opener.setAttribute('aria-expanded', String(open));
    (open ? closer : opener).focus();
}

fitMobileFrame();
window.addEventListener('resize', fitMobileFrame);
opener.addEventListener('click', () => setMenuOpen(true));
closer.addEventListener('click', () => setMenuOpen(false));

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
        setMenuOpen(false);
    }
});
