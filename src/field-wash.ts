import type { FieldValidationWash } from "./types.js";

export interface FieldWashInput {
  value: string | null | undefined;
  required?: boolean;
  touched?: boolean;
  isValid?: (value: string) => boolean;
  drift?: boolean;
  error?: string;
}

export function washFromValue(
  value: unknown,
  opts: Pick<FieldWashInput, "required" | "isValid" | "error"> = {}
): FieldValidationWash {
  return resolveFieldWash({
    value: value == null ? "" : String(value),
    ...opts,
  });
}

export function resolveFieldWash(input: FieldWashInput): FieldValidationWash {
  if (input.error) return "invalid";
  if (input.drift) return "drift";
  const value = (input.value ?? "").trim();
  if (value === "") return input.required ? "invalid" : "optional";
  if (input.isValid && !input.isValid(value)) return "invalid";
  return "valid";
}
