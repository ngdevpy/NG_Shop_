// NG SHOP - Configuración centralizada
// Cambiá el número solamente acá si la tienda utiliza otro WhatsApp.
document.documentElement.classList.add('motion-ready');
const WHATSAPP = '595994167238';

document.querySelectorAll('a[data-message]').forEach(link => {
  const mensaje = link.dataset.message || 'Hola NG SHOP';
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Animaciones livianas, respetando la opción de movimiento reducido.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -24px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
}
