// Posición del brillo que leen .backdrop y .spotlight en globals.css.
export function setGlow(el: HTMLElement, x: number, y: number) {
  el.style.setProperty("--glow-x", `${x}px`);
  el.style.setProperty("--glow-y", `${y}px`);
}

export function trackPointer(e: { currentTarget: HTMLElement; clientX: number; clientY: number }) {
  const rect = e.currentTarget.getBoundingClientRect();
  setGlow(e.currentTarget, e.clientX - rect.left, e.clientY - rect.top);
}
