/**
 * Minimal consent state for analytics/measurement cookies.
 *
 * Shape is intentionally a flat enum today (`accepted | rejected | null`) — if
 * we add categories later (marketing, profiling…), the public API can switch
 * to `{ analytics: 'accepted', marketing: 'rejected' }` without callers caring
 * beyond a `hasAnalyticsConsent()` predicate.
 */

const STORAGE_KEY = 'lumina-consent-v1';
const EVENT_NAME = 'lumina:consent-change';

export type ConsentState = 'accepted' | 'rejected' | null;

export interface ConsentChangeDetail {
  state: ConsentState;
}

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

export function getConsent(): ConsentState {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'accepted' || raw === 'rejected') return raw;
    return null;
  } catch {
    return null;
  }
}

export function setConsent(state: Exclude<ConsentState, null>): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(STORAGE_KEY, state);
  } catch {
    // Storage unavailable (private mode quota, etc.) — emit the event anyway
    // so the current page reacts; the choice just won't survive a reload.
  }
  emit(state);
}

export function clearConsent(): void {
  if (!isBrowser()) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* see setConsent */
  }
  emit(null);
}

export function hasAnalyticsConsent(): boolean {
  return getConsent() === 'accepted';
}

export function onConsentChange(handler: (state: ConsentState) => void): () => void {
  if (!isBrowser()) return () => {};
  const listener = (e: Event) => {
    const detail = (e as CustomEvent<ConsentChangeDetail>).detail;
    handler(detail?.state ?? null);
  };
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}

function emit(state: ConsentState): void {
  if (!isBrowser()) return;
  window.dispatchEvent(
    new CustomEvent<ConsentChangeDetail>(EVENT_NAME, { detail: { state } }),
  );
}
