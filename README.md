# @epicscrum/wizard-kit

Multi-step wizard contracts, a Red/Grey/Green field-wash validation state machine, a
`react-hook-form` wash hook, and focus-management helpers for multi-step form wizards
built with React 18/19 and `react-hook-form`.

This package is intentionally small and dependency-light: it has no runtime
dependencies of its own, and everything it exports is plain TypeScript (types,
pure functions, and one hook) that works with any React 18+ or 19+ app, including
Next.js client components.

## Who this is for

- **Human developers** building multi-step wizards (onboarding flows, multi-page
  forms, staged submissions) who want a shared contract for step components and a
  consistent way to express field validation state.
- **AI coding agents** working in a repo that depends on this package — the API
  catalog below is exhaustive and derived directly from `src/`, so it can be used
  as ground truth without needing to open `node_modules`.

## Installation

Install with an exact version pin (no caret/tilde range) so upgrades are explicit:

```sh
npm install --save-exact @epicscrum/wizard-kit
```

### Peer dependencies

This package declares its React, `react-hook-form`, and `lucide-react` dependencies
as `peerDependencies` rather than bundling them — your app's existing copies are
used instead of pulling in a second one. Install whichever of these your app
doesn't already have:

| Peer dependency  | Required version |
| ---------------- | ----------------- |
| `react`           | `>=18.0.0`         |
| `react-hook-form` | `>=7.0.0`          |
| `lucide-react`    | `>=0.300.0`        |

`react` and `react-hook-form` are required for every export. `lucide-react` is
only required because `StepContract.icon` is typed as `LucideIcon`; you don't need
it at runtime unless you render that icon type.

## API catalog

Everything below is exported from the package root (`@epicscrum/wizard-kit`). A
`./package.json` subpath export is also available for tooling that needs to read
this package's manifest (e.g. `import pkg from "@epicscrum/wizard-kit/package.json" with { type: "json" }`).

### Wizard contracts (types)

- **`FieldValidationWash`** — `"valid" | "invalid" | "optional" | "drift"`. The
  four states a field's visual "wash" (border/background treatment) can be in.
- **`StepComponentProps<TMaster>`** — props every wizard step component receives:
  - `masterData: TMaster` — the full in-progress record for the wizard.
  - `onSliceUpdate: (slice: Partial<TMaster>) => void` — merge a partial update
    into `masterData`.
  - `onValidateStep: () => Promise<unknown>` — validate the current step; resolve
    or reject per the step's own validation rules.
- **`StepContract`** — describes one step in a wizard:
  - `id: number`
  - `label: string`
  - `icon: LucideIcon`
  - `component: React.ComponentType<StepComponentProps<Record<string, unknown>>>`
- **`UnifiedWizardBlueprint<TJurisdiction extends string = string>`** — the full
  wizard definition:
  - `jurisdiction: TJurisdiction`
  - `totalSteps: number`
  - `steps: readonly StepContract[]`
  - `hasStagingPreview?: boolean`
- **`UnifiedWizardConductorProps<TJurisdiction extends string = string>`** — props
  for a component that drives navigation/submission across a blueprint's steps:
  `blueprint`, `currentStep`, `isProcessing`, `isDirty`, `onNavigateToStep`,
  `onForward`, `onBackward`, `onQuickSave?`, `onPreview?`, `onFinalise?`,
  `terminalLabel?`, `isPreviewActive`, `setIsPreviewActive`,
  `StagingPreviewComponent?`, `children`.

### Field-wash state machine

- **`resolveFieldWash(input: FieldWashInput): FieldValidationWash`** — the core
  state-resolution function. `FieldWashInput` is `{ value, required?, touched?,
  isValid?, drift?, error? }`. Precedence: an `error` always yields `"invalid"`;
  otherwise `drift` yields `"drift"`; otherwise an empty trimmed value yields
  `"invalid"` if `required` else `"optional"`; otherwise a failing `isValid`
  check yields `"invalid"`; otherwise `"valid"`.
- **`washFromValue(value: unknown, opts?: Pick<FieldWashInput, "required" | "isValid" | "error">): FieldValidationWash`** —
  convenience wrapper around `resolveFieldWash` for a raw value outside of
  `react-hook-form` (coerces `null`/`undefined` to `""` and everything else via
  `String(value)`).

### `useFieldWash` hook

- **`useFieldWash<T extends FieldValues>(): (key: keyof T & string, opts?: WashOptions) => { validationWash: FieldValidationWash }`**
  — must be called inside a `react-hook-form` `FormProvider`. Returns a lookup
  function: call it with a field name (and optional `{ required?, isValid? }`)
  to get that field's current `validationWash`, reactively watching the field's
  value via `useWatch` and its touched/submitted state via `formState`.
- **`isValidEmailFormat(v: string): boolean`** — a basic email format check,
  exported for use as an `isValid` option with either `useFieldWash` or
  `washFromValue`.
- **`WashOptions`** — `{ required?: boolean; isValid?: (value: string) => boolean }`.

### Focus management

- **`focusFirstInvalid(root?: ParentNode | null): boolean`** — finds the first
  element marked `data-field-invalid="true"` inside `root` (defaults to
  `document`), focuses the first focusable control within it, and scrolls it
  into view. Returns `true` if a control was found and focused. Safe to call in
  non-browser environments (returns `false` if `document` is unavailable).
- **`focusFirstInvalidSoon(root?: ParentNode | null, delayMs?: number): void`** —
  defers to `focusFirstInvalid` via `setTimeout`, for use right after a failed
  submit triggers error rendering. No-ops outside a browser (`typeof window === "undefined"`).

### Style constants

- **`CONDUCTOR_FRAME_CLASS: string`** — Tailwind utility classes for the outer
  frame of a wizard conductor component.
- **`FIELD_BARE_INPUT: string`** — Tailwind utility classes for a borderless,
  transparent input treatment used alongside the field-wash styling.

## Verification

Run these from the package root to verify a change before publishing:

```sh
npm run typecheck
npm test
npm run build
npm run smoke
```

`npm run prepublishOnly` runs all four in sequence and is invoked automatically
by `npm publish`.

## Choosing this package

See the EpicScrum [package selection guide](https://github.com/epicscrum/EpicScrum/blob/main/docs/package-selection-guide.md)
for guidance on when to depend on `@epicscrum/wizard-kit` versus other
`@epicscrum/*` packages.
