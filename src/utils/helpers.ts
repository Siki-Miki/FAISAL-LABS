export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const getScrollBehavior = (): ScrollBehavior => {
  return prefersReducedMotion() ? 'auto' : 'smooth';
};

export const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  }
};
