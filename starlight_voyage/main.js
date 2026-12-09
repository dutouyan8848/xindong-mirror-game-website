const nav = document.getElementById('nav');
const toggle = document.querySelector('.menu-toggle');
const links = [...nav.querySelectorAll('a')];

function setMenuOpen(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenuOpen(false)));

const regions = links
  .filter(link => link.hash && link.getAttribute('href').startsWith('#'))
  .map(link => ({ link, target: document.getElementById(link.hash.slice(1)) }))
  .filter(region => region.target);

if (regions.length) {
  const header = document.querySelector('.header');
  const rewardsCard = document.querySelector('[data-scroll-rewards]');
  const mobile = window.matchMedia('(max-width: 800px)');
  const rewards = regions.find(region => region.target.id === 'rewards');
  let scheduled = false;
  let current;

  function updateActiveLink() {
    scheduled = false;
    const readingLine = header.getBoundingClientRect().bottom + Math.min(80, window.innerHeight * 0.12);
    let active = regions[0].link;

    for (const { link, target } of regions) {
      if (target.getBoundingClientRect().top <= readingLine) active = link;
    }

    if (mobile.matches && rewardsCard.getBoundingClientRect().top <= readingLine) {
      active = rewards.link;
    }
    if (active === current) return;

    current = active;
    for (const { link } of regions) {
      link.classList.toggle('active', link === active);
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateActiveLink);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  mobile.addEventListener('change', scheduleUpdate);
  const layout = new ResizeObserver(scheduleUpdate);
  layout.observe(header);
  layout.observe(document.querySelector('main'));
  updateActiveLink();
}

document.getElementById('year').textContent = new Date().getFullYear();
