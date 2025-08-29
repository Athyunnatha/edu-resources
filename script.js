// 🌙 Dark Mode Toggle
const toggleButton = document.createElement('button');
toggleButton.textContent = '🌙 Toggle Dark Mode';
toggleButton.className = 'dark-toggle';
document.body.appendChild(toggleButton);

toggleButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// 🔔 Toast Notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

document.querySelectorAll('.card a').forEach(link => {
  link.addEventListener('click', () => {
    showToast('Opening resource...');
  });
});

// 🎯 Scroll Animation
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

cards.forEach(card => {
  card.classList.add('hidden');
  observer.observe(card);
});