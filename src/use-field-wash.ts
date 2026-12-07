"use client";

import { useFormContext, useWatch, type FieldValues } from "react-hook-form";
import { resolveFieldWash } from "./field-wash.js";
import type { FieldValidationWash } from "./types.js";

export const isValidEmailFormat = (v: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export interface WashOptions {
  required?: boolean;
  isValid?: (value: string) => boolean;
}

export function useFieldWash<T extends FieldValues>(): (
  key: keyof T & string,
  opts?: WashOptions
) => { validationWash: FieldValidationWash } {
  const {
    control,
    formState: { touchedFields, submitCount },
  } = useFormContext<T>();
  const values = useWatch({ control }) as Record<string, unknown>;

  return (key, opts = {}) => {
    const raw = values?.[key];
    return {
      validationWash: resolveFieldWash({
        value: raw == null ? "" : String(raw),
        required: opts.required,
        touched:
          Boolean((touchedFields as Record<string, unknown>)[key]) ||
          submitCount > 0,
        isValid: opts.isValid,
      }),
    };
  };
}
