export default function initCodeRain(container: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:0.06;';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d')!;
  ctx.font = '14px "JetBrains Mono", monospace';

  let w = window.innerWidth;
  let h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;

  const fontSize = 14;
  let cols = Math.floor(w / fontSize);
  const drops: number[] = new Array(cols).fill(1);
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@%&*[]{}<>/\\|~';

  function draw() {
    ctx.fillStyle = 'rgba(5, 4, 1, 0.05)';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < cols; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const opacity = Math.random() * 0.5 + 0.5;
      ctx.fillStyle = `rgba(255, 87, 20, ${opacity})`;
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > h && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  const intervalId = setInterval(draw, 33);

  function onResize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    const newCols = Math.floor(w / fontSize);
    if (newCols > cols) {
      for (let i = cols; i < newCols; i++) {
        drops[i] = 1;
      }
    }
    cols = newCols;
  }

  window.addEventListener('resize', onResize);

  return function cleanup() {
    clearInterval(intervalId);
    window.removeEventListener('resize', onResize);
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
  };
}
