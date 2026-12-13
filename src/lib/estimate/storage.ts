import { sanitizeState, type WizardState } from "./wizard";

const KEY = "shatably:estimate-draft:v1";

/** Browser-only helpers. Storage can be unavailable (private mode, blocked), so every call is guarded. */
export function loadDraft(): WizardState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? sanitizeState(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function saveDraft(state: WizardState): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore: the form still works without persistence */
  }
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
