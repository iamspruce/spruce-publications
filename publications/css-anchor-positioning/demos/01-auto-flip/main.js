const stage = document.getElementById('stage');
const pin = document.getElementById('pin');

let dragging = false;

pin.addEventListener('pointerdown', (e) => {
  dragging = true;
  pin.setPointerCapture(e.pointerId);
});

window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const rect = stage.getBoundingClientRect();
  const x = Math.min(rect.width - 54, Math.max(54, e.clientX - rect.left));
  const y = Math.min(rect.height - 24, Math.max(24, e.clientY - rect.top));
  pin.style.left = `${x}px`;
  pin.style.top = `${y}px`;
});

window.addEventListener('pointerup', () => {
  dragging = false;
});
