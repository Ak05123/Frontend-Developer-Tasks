// ── Navbar scroll effect ─────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── FAQ accordion ────────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    // Toggle clicked
    if (!isOpen) item.classList.add('open');
  });
});

// ── Row scroll arrows ────────────────────────────────────
document.querySelectorAll('.row-arrow').forEach(btn => {
  btn.addEventListener('click', () => {
    const row = document.getElementById(btn.dataset.target);
    const scrollAmount = row.clientWidth * 0.75;
    row.scrollBy({ left: btn.classList.contains('left') ? -scrollAmount : scrollAmount, behavior: 'smooth' });
  });
});

// ── Show/hide arrows based on scroll position ────────────
document.querySelectorAll('.card-row').forEach(row => {
  const wrap = row.closest('.row-wrap');
  const leftArrow  = wrap.querySelector('.row-arrow.left');
  const rightArrow = wrap.querySelector('.row-arrow.right');

  const update = () => {
    leftArrow.style.opacity  = row.scrollLeft > 10 ? '1' : '0.3';
    rightArrow.style.opacity = row.scrollLeft < row.scrollWidth - row.clientWidth - 10 ? '1' : '0.3';
  };
  row.addEventListener('scroll', update);
  update();
});
