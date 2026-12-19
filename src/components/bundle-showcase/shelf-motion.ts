/** Measure the file previews before Lit replaces their content. */
export function measureFiles(root: ParentNode) {
  const positions = new Map<string, number>();
  root.querySelectorAll<HTMLElement>('[data-file]').forEach(file => {
    const rect = file.getBoundingClientRect();
    positions.set(file.dataset.file!, rect.left + rect.width / 2);
  });
  return positions;
}

export function pullFile(root: ParentNode, previous: Map<string, number>) {
  const cover = root.querySelector<HTMLElement>('.active-cover-wrap');
  if (!cover || !previous.size || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cover.getAnimations().forEach(animation => animation.cancel());
  const current = measureFiles(root);
  const center = current.get(cover.dataset.file!)!;
  const dx = (previous.get(cover.dataset.file!) ?? center) - center;
  const side = Math.sign(dx) || 1;
  cover.animate([
    { opacity: .48, transform: `translate3d(${dx * .72}px, 12px,-60px) rotateY(${side * 32}deg) rotate(${side * 7}deg) scale(.78)` },
    { opacity: 1, transform: `translate3d(${dx * .36}px, -8px, 24px) rotateY(${side * 12}deg) rotate(${side * 4}deg) scale(.96)`, offset: .42 },
    { transform: 'translate(0,0) rotate(0deg) scale(1)' },
  ], { duration: 440, easing: 'cubic-bezier(.32,0,.2,1)' });

  root.querySelectorAll<HTMLElement>('.file-preview-btn').forEach(file => {
    const id = file.dataset.file!;
    const x = current.get(id)!;
    const offset = (previous.get(id) ?? x) - x;
    if (Math.abs(offset) > cover.offsetWidth * 2) return;
    if (offset) file.animate([
      { translate: `${offset}px` }, { translate: '0px' },
    ], { duration: 360, easing: 'cubic-bezier(.16,1,.3,1)' });
  });
}
