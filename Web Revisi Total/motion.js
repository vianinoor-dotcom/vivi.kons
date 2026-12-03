/* Animasi muncul untuk halaman selain beranda. Beranda punya animasi sendiri di script.js. */
(() => {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const main = document.querySelector('main');
  if (!main || main.querySelector('.hero')) return;
  const sections = [...main.querySelectorAll(':scope > section')].filter((el) => !el.hidden);
  if (!('IntersectionObserver' in window)) return; // tanpa observer, biarkan semuanya terlihat
  sections.forEach((el) => el.classList.add('motion-reveal'));
  // threshold 0: bagian yang sangat panjang (lebih tinggi dari layar) tetap pasti muncul.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  sections.forEach((el) => observer.observe(el));
  // Jaga-jaga: bila tautan #anchor melompat, atau observer terlambat, tampilkan semuanya.
  const tampilkanSemua = () => sections.forEach((el) => el.classList.add('is-visible'));
  setTimeout(tampilkanSemua, 4000);
  addEventListener('hashchange', tampilkanSemua);
})();
