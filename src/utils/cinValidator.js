
const CURRENT_YEAR = new Date().getFullYear();

// State and known registration jurisdiction codes.
// Unknown codes are warnings, not automatic format failures.
const jurisdictionCodes = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",

  // Known ROC office codes, not state names
  PN: "Pune ROC",
  TZ: "Coimbatore ROC"
};

// Commonly documented CIN company type codes.
const companyTypes = {
  FLC: "Foreign company - public limited",
  FTC: "Foreign company - private limited",
  GAP: "Guarantee and association company - public",
  GAT: "Guarantee and association company - private",
  GOI: "Union Government company",
  NPL: "Section 25 / not-for-profit company",
  PLC: "Public Limited Indian Non-Government Company",
  PTC: "Private Limited Indian Non-Government Company",
  SGC: "State Government Company",
  ULL: "Unlimited liability company - public",
  ULT: "Unlimited liability company - private"
};

export function validateCIN(originalInput) {
  const errors = [];
  const warnings = [];

  // Normalise input
  const cin = originalInput
    .trim()
    .replace(/\s+/g, "")
    .toUpperCase();

  // Helper to add detailed errors
  function addError(field, positions, actual, expected, message) {
    errors.push({
      field,
      positions,
      actual: actual || "(missing)",
      expected,
      message
    });
  }

  // Check total length
  if (cin.length !== 21) {
    addError(
      "CIN length",
      "1-21",
      `${cin.length} characters`,
      "Exactly 21 characters",
      `CIN must contain exactly 21 characters. Received ${cin.length}.`
    );
  }

  // Position 1: Listing status
  const listingStatus = cin.charAt(0);

  if (!["L", "U"].includes(listingStatus)) {
    addError(
      "Listing status",
      "1",
      listingStatus,
      "L or U",
      `CIN must start with L (Listed) or U (Unlisted). Found "${listingStatus || "(missing)"}".`
    );
  }

  // Positions 2-6: Industry code
  const industryCode = cin.slice(1, 6);

  if (!/^\d{5}$/.test(industryCode)) {
    addError(
      "Industry code",
      "2-6",
      industryCode,
      "Exactly 5 digits",
      `Positions 2-6 must contain five digits. Found "${industryCode || "(missing)"}".`
    );
  }

  // Positions 7-8: Jurisdiction code
  const jurisdictionCode = cin.slice(6, 8);

  if (!/^[A-Z]{2}$/.test(jurisdictionCode)) {
    addError(
      "Jurisdiction code",
      "7-8",
      jurisdictionCode,
      "Exactly 2 letters",
      `Positions 7-8 must contain two letters. Found "${jurisdictionCode || "(missing)"}".`
    );
  } else if (!jurisdictionCodes[jurisdictionCode]) {
    warnings.push(
      `Jurisdiction code "${jurisdictionCode}" is not in the current FileSure reference list.`
    );
  }

  // Positions 9-12: Incorporation year
  const yearText = cin.slice(8, 12);
  const incorporationYear = /^\d{4}$/.test(yearText)
    ? Number(yearText)
    : null;

  if (!/^\d{4}$/.test(yearText)) {
    addError(
      "Incorporation year",
      "9-12",
      yearText,
      "Exactly 4 digits",
      `Positions 9-12 must contain four digits. Found "${yearText || "(missing)"}".`
    );
  } else if (incorporationYear > CURRENT_YEAR) {
    addError(
      "Incorporation year",
      "9-12",
      yearText,
      `A year not later than ${CURRENT_YEAR}`,
      `Incorporation year cannot be in the future. Found "${yearText}".`
    );
  }

  // Positions 13-15: Company type
  const companyTypeCode = cin.slice(12, 15);

  if (!/^[A-Z]{3}$/.test(companyTypeCode)) {
    addError(
      "Company type",
      "13-15",
      companyTypeCode,
      "Exactly 3 letters",
      `Positions 13-15 must contain three letters. Found "${companyTypeCode || "(missing)"}".`
    );
  } else if (!companyTypes[companyTypeCode]) {
    warnings.push(
      `Company type code "${companyTypeCode}" is not in the current FileSure reference list.`
    );
  }

  // Positions 16-21: ROC registration number
  const rocNumber = cin.slice(15, 21);

  if (!/^\d{6}$/.test(rocNumber)) {
    addError(
      "ROC registration number",
      "16-21",
      rocNumber,
      "Exactly 6 digits",
      `Positions 16-21 must contain six digits. Found "${rocNumber || "(missing)"}".`
    );
  }

  // Return all extracted information
  return {
    originalInput,
    normalisedInput: cin,
    type: "Company",
    isValid: errors.length === 0,
    status: errors.length === 0 ? "Valid format" : "Invalid",
    listingStatus:
      listingStatus === "L"
        ? "Listed"
        : listingStatus === "U"
          ? "Unlisted"
          : "Not identified",
    industryCode:
      /^\d{5}$/.test(industryCode) ? industryCode : null,
    jurisdictionCode:
      /^[A-Z]{2}$/.test(jurisdictionCode)
        ? jurisdictionCode
        : null,
    state:
      jurisdictionCodes[jurisdictionCode] || "Not recognised",
    incorporationYear,
    companyTypeCode:
      /^[A-Z]{3}$/.test(companyTypeCode)
        ? companyTypeCode
        : null,
    companyType:
      companyTypes[companyTypeCode] || "Not recognised",
    rocNumber: /^\d{6}$/.test(rocNumber) ? rocNumber : null,
    errors,
    warnings
  };
}
