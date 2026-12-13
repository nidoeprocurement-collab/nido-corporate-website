/**
 * Reusable anchor navigation helpers for cross-route hash scrolling.
 * Accounts for the sticky header height (96px desktop, 76px mobile <= 700px)
 * and respects prefers-reduced-motion.
 */

export function normalizeHash(hash: string): string {
  if (!hash) return '';
  return hash.startsWith('#') ? hash : `#${hash}`;
}

export function getStickyHeaderOffset(): number {
  if (typeof window === 'undefined') return 96;
  return window.innerWidth <= 700 ? 76 : 96;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToAnchor(hash: string): boolean {
  if (typeof document === 'undefined') return false;
  const normalized = normalizeHash(hash);
  const id = normalized.slice(1);
  if (!id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  const headerOffset = getStickyHeaderOffset();
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

  window.scrollTo({ top, behavior });
  return true;
}
