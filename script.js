// Helper: prefers-reduced-motion
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle with localStorage
(function themeToggle(){
  const btn = document.getElementById('theme-toggle');
  if(!btn) return;
  const apply = mode => {
    document.documentElement.dataset.theme = mode;
    btn.querySelector('.toggle-icon').textContent = mode === 'dark' ? '☾' : '☀';
  };
  const saved = localStorage.getItem('theme');
  const init = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  apply(init);
  btn.addEventListener('click', () => {
    const next = (document.documentElement.dataset.theme === 'dark') ? 'light' : 'dark';
    apply(next);
    localStorage.setItem('theme', next);
  });
})();

// Subtle tilt on cards based on pointer
(function tiltCards(){
  if (reduceMotion) return;
  const cards = document.querySelectorAll('.tilt');
  const strength = 6;
  cards.forEach(card => {
    let raf = null;
    function onMove(e){
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = (y - .5) * strength;
      const ry = (x - .5) * -strength;
      if(raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `translateY(-2px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
    }
    function reset(){
      if(raf) cancelAnimationFrame(raf);
      card.style.transform = '';
    }
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', reset);
  });
})();

// Keep previously shared section links working.
if (window.location.pathname === '/') {
  const section = window.location.hash.slice(1);
  const sections = ['about', 'projects', 'personal-projects', 'career', 'current-goals', 'contact'];
  if (sections.includes(section)) window.location.replace(`/${section}/`);
}
