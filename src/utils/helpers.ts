export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const getScrollBehavior = (): ScrollBehavior => {
  return prefersReducedMotion() ? 'auto' : 'smooth';
};

export const scrollToSection = (target: string) => {
  const id = target.startsWith('#') ? target.slice(1) : target;
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: getScrollBehavior() });
  }
};

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
};
