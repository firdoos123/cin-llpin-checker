
export function validateLLPIN(originalInput) {
  const errors = [];

  // Remove surrounding spaces and convert to uppercase.
  const cleanedInput = originalInput.trim().toUpperCase();

  // Accept either AAA-1234 or AAA1234.
  const isValid = /^[A-Z]{3}-?\d{4}$/.test(cleanedInput);

  // Standard display format.
  const normalisedInput = cleanedInput.replace("-", "");
  const formattedLLPIN =
    normalisedInput.length === 7
      ? `${normalisedInput.slice(0, 3)}-${normalisedInput.slice(3)}`
      : cleanedInput;

  if (!isValid) {
    errors.push({
      field: "LLPIN format",
      positions: "1-7",
      actual: cleanedInput || "(missing)",
      expected: "3 uppercase letters followed by 4 digits",
      message:
        "LLPIN must contain three letters followed by four digits. Example: ABC-1234 or ABC1234."
    });
  }

  return {
    originalInput,
    normalisedInput: formattedLLPIN,
    type: "LLP",
    isValid,
    status: isValid ? "Valid format" : "Invalid",
    errors,
    warnings: []
  };
}
