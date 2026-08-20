const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('menu-open');
    menuButton.setAttribute('aria-expanded', nav.classList.contains('menu-open'));
  });
}

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();