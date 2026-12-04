// Theme toggle (choice yaad rakhta hai)
const root = document.documentElement;
const themeBtn = document.getElementById('theme');

function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀' : '☾';
  try { localStorage.setItem('theme', t); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeBtn.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

// Mobile menu
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');

menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  }
});

// Project filter
const filterBtns = document.querySelectorAll('.filters button');
const projects = document.querySelectorAll('.project');

filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.setAttribute('aria-pressed', b === btn));
  projects.forEach(p => {
    p.hidden = btn.dataset.filter !== 'all' && p.dataset.cat !== btn.dataset.filter;
  });
}));

// Skill bars scroll karne par fill hote hain
const bars = document.querySelectorAll('.bar i');
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.style.width = en.target.dataset.w;
      io.unobserve(en.target);
    }
  });
}, { threshold: .4 });
bars.forEach(b => io.observe(b));

// Contact form: check karke email app khol deta hai
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('status');

form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const name = d.get('name').trim();
  const email = d.get('email').trim();
  const msg = d.get('message').trim();

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
    statusEl.textContent = 'Please fill in your name, a valid email, and a message.';
    return;
  }

  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(msg + '\n\n' + name + ' (' + email + ')');
  location.href = 'mailto:you@example.com?subject=' + subject + '&body=' + body;
  statusEl.textContent = 'Opening your email app…';
  form.reset();
});

// Footer ka saal
document.getElementById('year').textContent = new Date().getFullYear();