/** Shared, local-only decorative motion. Static content is useful without JavaScript. */
export function initProductMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x: number) => Math.max(0, Math.min(1, x));
  const ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const scenes = [...document.querySelectorAll<HTMLElement>('[data-product-motion]:not([data-motion-ready])')].map(root => {
    root.dataset.motionReady = 'true';
    const kind = root.dataset.productMotion!;
    const path = root.querySelector<SVGPathElement>('.motion-route');
    const scene = { root, kind, path, length: 0, visible: false, time: 0 };
    const resize = () => {
      if (kind === 'transfer' && path) {
        const w = root.clientWidth;
        path.setAttribute('d', `M ${w * .14 + 30} 75 C ${w * .4} 27, ${w * .6} 123, ${w * .86 - 30} 75`);
      }
      if (path?.getAttribute('d')) scene.length = path.getTotalLength();
      paint(scene, reduced.matches || !scene.visible);
    };
    if (path) { new ResizeObserver(resize).observe(root); resize(); }
    return scene;
  });
  if (!scenes.length) return;
  let frame = 0;
  let previous = 0;
  const active = (scene: typeof scenes[number]) => scene.visible && !reduced.matches && !document.hidden;
  function paint(scene: typeof scenes[number], still = false) {
    const { root, kind, path, length } = scene;
    const p = still ? .45 : scene.time / (kind === 'transfer' ? 10 : 12) % 1;
    const element = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
    if (kind === 'transfer' && path && length) {
      const q = path.getPointAtLength(length * ease((p - .1) / .75));
      const euro = element('.motion-euro');
      euro.style.left = '0'; euro.style.top = '0';
      euro.style.transform = `translate(${q.x}px,${q.y}px)`;
      euro.style.opacity = String(still ? 1 : clamp(Math.min((p - .04) / .1, (.96 - p) / .1)) * .92);
    }
    if (kind === 'world' && path && length) {
      const at = length * ease((p - .03) / .77);
      const q = path.getPointAtLength(at), next = path.getPointAtLength(Math.min(length, at + 1)), prev = path.getPointAtLength(Math.max(0, at - 1));
      const plane = element<SVGGElement>('.motion-plane');
      const scale = 640 / Math.max(root.clientWidth, 240);
      plane.setAttribute('transform', `translate(${q.x} ${q.y}) rotate(${Math.atan2(next.y - prev.y, next.x - prev.x) * 180 / Math.PI + 90}) scale(${scale})`);
      plane.style.opacity = String(still ? 1 : 1 - ease((p - .84) / .12));
    }
    if (kind === 'profile') {
      const q = still ? 1 : ease((p - .04) / .32) * (1 - ease((p - .89) / .1));
      for (const [i, selector] of ['.motion-profile-head', '.motion-profile-body'].entries()) {
        const line = element<SVGGeometryElement>(selector);
        line.style.strokeDasharray = '1'; line.style.strokeDashoffset = String(1 - clamp(q * 1.35 - i * .2));
      }
      element<SVGElement>('.motion-profile-finish').style.opacity = String(still ? 1 : ease((p - .4) / .1) * (1 - ease((p - .89) / .1)));
    }
    if (kind === 'saving') {
      const q = still ? 0 : ease((p - .06) / .28), coin = element('.motion-coin');
      coin.style.transform = `translateY(${q * 63}px) scaleX(${1 - .72 * ease((q - .65) / .35)}) rotate(${-10 * (1 - q)}deg)`;
      coin.style.opacity = String(still ? 1 : ease((p - .01) / .05) * (1 - ease((p - .31) / .05)));
    }
    if (kind === 'safe') {
      const close = still ? 1 : ease((p - .37) / .18), reset = still ? 0 : ease((p - .9) / .1);
      element('.motion-safe-door').style.transform = `rotateY(${-105 * (1 - close + reset)}deg)`;
      element('.motion-safe-handle').style.transform = `rotate(${ease((p - .57) / .12) * (1 - reset) * 90}deg)`;
      root.querySelectorAll<HTMLElement>('.motion-banknote').forEach((note, i) => {
        const q = ease((p - .04 - i * .065) / .18);
        note.style.transform = `translateX(${(1 - q) * 83}px) translateY(${i * 3}px) rotate(${-9 + i * 7}deg)`;
        note.style.opacity = String(still ? 0 : ease((p - .01 - i * .065) / .06) * (1 - ease((p - .41) / .1)));
      });
    }
    if (kind === 'card') {
      const q = still ? 0 : ease((p - .05) / .18) * (1 - ease((p - .44) / .21));
      element('.motion-card-moving').style.transform = `translate(${8 * q}px,${-18 * q}px) rotate(${-7 * q}deg) scale(${1 + .12 * q})`;
      element('.motion-card-glow').style.opacity = String(q * .7);
    }
  }
  function tick(now: number) {
    // Match the preference immediately, even when its change event is delayed.
    if (reduced.matches) { update(); return; }
    const dt = previous ? Math.min((now - previous) / 1000, .1) : 0;
    previous = now;
    for (const scene of scenes) if (active(scene)) { scene.time += dt; paint(scene); }
    frame = scenes.some(active) ? requestAnimationFrame(tick) : 0;
    if (!frame) previous = 0;
  }
  function update() {
    for (const scene of scenes) {
      scene.root.dataset.playing = String(active(scene));
      if (reduced.matches) paint(scene, true);
    }
    if (scenes.some(active) && !frame) frame = requestAnimationFrame(tick);
    else if (!scenes.some(active) && frame) { cancelAnimationFrame(frame); frame = 0; previous = 0; }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const scene = scenes.find(s => s.root === entry.target);
      if (scene) scene.visible = entry.isIntersecting;
    }
    update();
  }, { threshold: .15 });
  for (const scene of scenes) { paint(scene, true); observer.observe(scene.root); }
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
}
