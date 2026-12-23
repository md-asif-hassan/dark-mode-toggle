/* Dark Mode Toggle | Author: Md. Asif Hassan */

// DOM elements
const body = document.body;
const btn = document.querySelector('.btn');
const icon = document.querySelector('.btn__icon');

// Save theme preference
function store(value) {
  localStorage.setItem('darkmode', value);
}

// Apply theme to UI
function applyTheme(isDark) {
  body.classList.toggle('darkmode', isDark);

  icon.classList.remove('fa-sun', 'fa-moon');
  icon.classList.add(isDark ? 'fa-moon' : 'fa-sun');
}

// Load saved theme or system preference
function loadTheme() {
  const saved = localStorage.getItem('darkmode');

  if (saved === null) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark);
    store(prefersDark);
  } else {
    applyTheme(saved === 'true');
  }
}

// Initialize theme on page load
loadTheme();

// Toggle theme
function toggleTheme() {
  const isDark = !body.classList.contains('darkmode');

  applyTheme(isDark);
  store(isDark);

  // Animation effect
  icon.classList.add('animated');
  setTimeout(() => icon.classList.remove('animated'), 500);
}

// Toggle theme on click
btn.addEventListener('click', toggleTheme);

// Toggle theme on keyboard
btn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleTheme();
  }
});