// MOBILE NAV

const toggle = document.querySelector('.toggle');
const nav = document.querySelectorAll('.nav-links-list a');
const hero = document.querySelector('.hero-content');

const openMenu = () => {
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close Menu');
    document.body.classList.add('menu-open');
    hero.classList.toggle('.hidden');
}

const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open Menu');
    document.body.classList.remove('menu-open');
}

toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
    } else {
        openMenu();
    }
})


nav.forEach(link => {
    link.addEventListener('click', closeMenu)
})

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (toggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            toggle.focus();
        }
    }
})

const media = window.matchMedia('(max-width: 48rem)');

media.addEventListener('change', (event) => {
    if (!event.matches) {
        closeMenu();
    }
})