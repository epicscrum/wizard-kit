/**
 * EPIC-ONBOARD-010 | Focus the first invalid control after a failed Save / Next (browser helper)
 * FILEPATH: src/components/unified-wizard/shared/focus-first-invalid.helpers.ts
 *
 * `<Field>` marks its surface with `data-field-invalid="true"` while it shows an error. After the
 * errors have rendered, this moves keyboard focus to the first such control so the owner lands on
 * the red field and its inline message and why-tooltip.
 */

const CONTROL_SELECTOR =
  'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), button[role="combobox"]:not([disabled]), button:not([disabled])';

/** Focuses the first invalid control inside `root`; returns whether one was found. */
export function focusFirstInvalid(
  root: ParentNode | null | undefined = typeof document === "undefined"
    ? null
    : document
): boolean {
  const surface = root?.querySelector<HTMLElement>(
    '[data-field-invalid="true"]'
  );
  const control = surface?.querySelector<HTMLElement>(CONTROL_SELECTOR);
  if (!control) return false;
  control.focus({ preventScroll: false });
  control.scrollIntoView?.({ block: "center", behavior: "smooth" });
  return true;
}

/** Waits for the error state to render, then focuses the first invalid control. */
export function focusFirstInvalidSoon(
  root?: ParentNode | null,
  delayMs = 0
): void {
  if (typeof window === "undefined") return;
  window.setTimeout(() => focusFirstInvalid(root), delayMs);
}
