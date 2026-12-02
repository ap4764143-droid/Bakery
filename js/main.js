// The Butter & Bloom — shared interactions across all pages.
const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

// Simple demo basket stored in this browser only.
function getBasket() {
  try { return JSON.parse(localStorage.getItem('butterBloomBasket') || '[]'); }
  catch { return []; }
}
document.querySelectorAll('[data-add]').forEach(button => {
  button.addEventListener('click', () => {
    const basket = getBasket();
    const name = button.dataset.add;
    const price = Number(button.dataset.price);
    const existing = basket.find(item => item.name === name);
    if (existing) existing.quantity += 1;
    else basket.push({ name, price, quantity: 1 });
    localStorage.setItem('butterBloomBasket', JSON.stringify(basket));
    showToast(`${name} added to your basket ♡`);
    button.classList.add('added');
    setTimeout(() => button.classList.remove('added'), 500);
  });
});

// Menu category filters
const filterButtons = document.querySelectorAll('[data-filter]');
const menuItems = document.querySelectorAll('.menu-item[data-category]');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    menuItems.forEach(item => {
      item.hidden = category !== 'all' && item.dataset.category !== category;
    });
  });
});

// Demo enquiry/newsletter forms. Connect to a form service or backend for real submissions.
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.reportValidity()) {
      showToast('You’re on the list. Thanks for stopping by! ♡');
      form.reset();
    }
  });
});
document.querySelectorAll('.contact-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.reportValidity()) {
      showToast('Thanks for your note! Connect a form service to receive enquiries.');
      form.reset();
    }
  });
});
