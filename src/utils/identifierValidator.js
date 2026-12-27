
import { validateCIN } from "./cinValidator";
import { validateLLPIN } from "./llpinValidator";

export function validateIdentifier(input) {
  const cleanedInput = input.trim().toUpperCase();

  // Identify LLPIN-style inputs by their length or hyphen.
  const compactInput = cleanedInput.replace(/\s+/g, "");

  const isLLPIN =
    cleanedInput.includes("-") || compactInput.length <= 8;

  if (isLLPIN) {
    return validateLLPIN(cleanedInput);
  }

  return validateCIN(cleanedInput);
}
