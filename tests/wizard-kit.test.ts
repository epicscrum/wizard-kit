import { describe, expect, it } from "vitest";
import {
  CONDUCTOR_FRAME_CLASS,
  isValidEmailFormat,
  resolveFieldWash,
  washFromValue,
} from "../src/index";

describe("@epicscrum/wizard-kit", () => {
  it("resolves Red/Grey/Green/Drift washes deterministically", () => {
    expect(resolveFieldWash({ value: "", required: true })).toBe("invalid");
    expect(resolveFieldWash({ value: "", required: false })).toBe("optional");
    expect(resolveFieldWash({ value: "Acme", required: true })).toBe("valid");
    expect(resolveFieldWash({ value: "Acme", drift: true })).toBe("drift");
    expect(resolveFieldWash({ value: "bad", isValid: isValidEmailFormat })).toBe("invalid");
    expect(washFromValue("a@b.co", { required: true, isValid: isValidEmailFormat })).toBe("valid");
  });

  it("exports conductor frame constant", () => {
    expect(CONDUCTOR_FRAME_CLASS).toContain("md:min-h-0");
  });
});
