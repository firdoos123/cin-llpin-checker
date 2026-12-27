
import { describe, it, expect } from "vitest";
import { validateIdentifier } from "./identifierValidator";

describe("FileSure Identifier Validator", () => {
  it("should accept a correctly structured CIN", () => {
    const result = validateIdentifier(
      "L85110KA1981PLC013115"
    );

    expect(result.isValid).toBe(true);
    expect(result.type).toBe("Company");
  });

  it("should reject an incorrect CIN listing character", () => {
    const result = validateIdentifier(
      "A12345JK2020PTC123456"
    );

    expect(result.isValid).toBe(false);
  });

  it("should accept a correctly structured LLPIN", () => {
    const result = validateIdentifier("ABC-1234");

    expect(result.isValid).toBe(true);
    expect(result.type).toBe("LLP");
  });

  it("should accept an LLPIN without a hyphen", () => {
    const result = validateIdentifier("XYZ5678");

    expect(result.isValid).toBe(true);
    expect(result.normalisedInput).toBe("XYZ-5678");
  });

  it("should normalise lowercase LLPIN input", () => {
    const result = validateIdentifier("abc-1234");

    expect(result.isValid).toBe(true);
    expect(result.normalisedInput).toBe("ABC-1234");
  });

  it("should reject an incorrectly structured LLPIN", () => {
    const result = validateIdentifier("AB-1234");

    expect(result.isValid).toBe(false);
  });

  it("should reject a future incorporation year", () => {
    const result = validateIdentifier(
      "L85110KA2099PLC013115"
    );

    expect(result.isValid).toBe(false);
  });
});
