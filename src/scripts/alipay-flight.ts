export function createAlipayFlight(root: HTMLElement) {
  const plane = root.querySelector<SVGGElement>('.motion-plane')!;
  const trail = [...root.querySelectorAll<SVGPathElement>('.flight-trail path')];
  // Curve cubiche raccordate anche alla chiusura del giro in Italia.
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', [
    'M338.7 74.9',
    'C287 69 207 31 163.9 78', // Stati Uniti
    'C154 89 151 100 158 113', // Messico
    'C175 145 185 228 219 221', // Argentina
    'C280 208 325 98 408 112', // Emirati Arabi
    'C483 125 518 235 537 207', // Australia
    'C551 186 541 151 521 129', // Filippine
    'C509 116 482 107 487 93', // Cina
    'C493 76 536 108 537 89', // Giappone
    'C538 70 502 63 478 66', // Mongolia
    'C430 72 390.4 80.8 338.7 74.9Z', // Italia
  ].join(' '));
  const length = path.getTotalLength();
  const point = (distance: number) => path.getPointAtLength((distance + length) % length);
  const speed = 51; // Unità della tavola al secondo, indipendenti dalla frequenza dei fotogrammi.
  return (time: number, still: boolean) => {
    const at = still ? 0 : (time * speed) % length;
    const q = point(at);
    const a = point(at - 4);
    const b = point(at + 4);
    const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + 90;
    const scale = Math.min(1.65, Math.max(.85, 640 / root.clientWidth));
    plane.setAttribute('transform', `translate(${q.x} ${q.y}) rotate(${angle}) scale(${scale})`);
    trail.forEach((dash, i) => {
      const end = at - 11 * scale - i * 7;
      const from = point(end - 3);
      const to = point(end);
      dash.setAttribute('d', `M${from.x},${from.y}L${to.x},${to.y}`);
    });
  };
}
