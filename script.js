const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.classList.remove('open');
  mobileMenu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('menu-open');
}));

const quotes = [...document.querySelectorAll('.quote')];
const people = [...document.querySelectorAll('.person')];
let currentQuote = 0;
function setQuote(index) {
  currentQuote = (index + quotes.length) % quotes.length;
  quotes.forEach((quote, i) => quote.classList.toggle('active', i === currentQuote));
  people.forEach((person, i) => person.classList.toggle('active', i === currentQuote));
  const count = document.querySelector('.test-count');
  count.innerHTML = `<b>${String(currentQuote + 1).padStart(2, '0')}</b> / 03`;
}
document.querySelector('.test-prev').addEventListener('click', () => setQuote(currentQuote - 1));
document.querySelector('.test-next').addEventListener('click', () => setQuote(currentQuote + 1));
people.forEach(person => person.addEventListener('click', () => setQuote(Number(person.dataset.slide))));

document.querySelectorAll('.plan-switch').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.plan-switch.active')?.classList.remove('active');
  button.classList.add('active');
}));

document.querySelector('.contact-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.form-note').classList.add('show');
  event.currentTarget.reset();
});

const sectionLinks = [...document.querySelectorAll('.main-nav a')];
const targets = sectionLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sectionLinks.forEach(link => link.classList.toggle('nav-active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
targets.forEach(target => navObserver.observe(target));
