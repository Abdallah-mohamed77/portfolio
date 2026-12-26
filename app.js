const menu = document.querySelector('#menu');
const linkedin = document.createElement('a');
linkedin.href = 'https://www.linkedin.com/in/abdallah-muhamed';
linkedin.target = '_blank';
linkedin.rel = 'noopener noreferrer';
linkedin.setAttribute('aria-label', 'LinkedIn');
linkedin.title = 'LinkedIn';
linkedin.className = 'linkedin-icon';
linkedin.textContent = 'in';
document.querySelector('.social').append(linkedin);
const nav = document.querySelector('#links');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === button));
    document.querySelectorAll('[data-tags]').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && !card.dataset.tags.split(' ').includes(button.dataset.filter);
    });
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
const topLink = document.querySelector('.top');
window.addEventListener('scroll', () => topLink.classList.toggle('visible', window.scrollY > 450), {passive:true});
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      nav.querySelectorAll('a').forEach(link => link.classList.toggle('current', link.hash === '#' + entry.target.id));
    }
  });
}, {rootMargin:'-20% 0px -55% 0px'});
document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
document.querySelectorAll('.duties').forEach(list => {
  const items = Array.from(list.children);
  if (items.length <= 3) return;
  const details = document.createElement('details');
  details.className = 'more-duties';
  const summary = document.createElement('summary');
  summary.textContent = 'More responsibilities (' + (items.length - 3) + ')';
  const remaining = document.createElement('ul');
  remaining.className = 'duties';
  items.slice(3).forEach(item => remaining.append(item));
  details.append(summary, remaining);
  list.after(details);
});
document.querySelector('.project-grid').insertAdjacentHTML('beforeend', `
  <article class="card project" data-tags="dashboard">
    <div class="art"><svg viewBox="0 0 480 180" role="img" aria-label="Printer monitoring site map illustration">
      <rect width="480" height="180" fill="#0c1727"/>
      <g fill="#162d40" stroke="#35546f" stroke-dasharray="5 3">
        <rect x="20" y="23" width="128" height="57" rx="5"/><rect x="162" y="23" width="148" height="57" rx="5"/><rect x="324" y="23" width="136" height="57" rx="5"/>
        <rect x="45" y="98" width="179" height="60" rx="5"/><rect x="242" y="98" width="197" height="60" rx="5"/>
      </g>
      <g font-size="9" fill="#9bb3d0" font-family="Arial"><text x="30" y="37">OFFICE</text><text x="172" y="37">PRODUCTION</text><text x="334" y="37">WORKSHOP</text><text x="55" y="112">LOGISTICS</text><text x="252" y="112">SITE MAP</text></g>
      <g stroke="#0c1727" stroke-width="3"><circle cx="54" cy="57" r="10" fill="#34d058"/><circle cx="91" cy="57" r="10" fill="#34d058"/>
      <circle cx="195" cy="57" r="10" fill="#ffab2e"/><circle cx="235" cy="57" r="10" fill="#34d058"/><circle cx="280" cy="57" r="10" fill="#ff4f4f"/>
      <circle cx="363" cy="57" r="10" fill="#34d058"/><circle cx="408" cy="57" r="10" fill="#8591a5"/><circle cx="93" cy="137" r="10" fill="#34d058"/>
      <circle cx="143" cy="137" r="10" fill="#ffab2e"/><circle cx="288" cy="137" r="10" fill="#34d058"/><circle cx="338" cy="137" r="10" fill="#34d058"/><circle cx="389" cy="137" r="10" fill="#34d058"/></g>
    </svg></div>
    <div class="project-body"><h3>Printer Monitoring Dashboard</h3>
    <p>Interactive dashboard for tracking printer availability, toner levels, page counts and device events across site zones. Includes a searchable inventory and a visual site map.</p>
    <div class="tags"><span>Python</span><span>HTML</span><span>JavaScript</span><span>Monitoring</span></div>
    <a class="button primary demo-link" href="printer-demo/index.html">Explore Demo ↗</a></div>
  </article>`);
