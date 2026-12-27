
import { useState } from "react";

function Results({ results }) {
  const [filter, setFilter] = useState("all");
  const [copyMessage, setCopyMessage] = useState("");

  if (results.length === 0) {
    return (
      <section className="results-section">
        <div className="results-heading">
          <div>
            <span className="eyebrow">YOUR RESULTS</span>
            <h2>Validation results</h2>
            <p>Your checked identifiers will appear here.</p>
          </div>
        </div>

        <div className="empty-results">
          <div className="empty-icon">✓</div>
          <h3>Ready when you are</h3>
          <p>
            Enter your CINs or LLPINs above and select
            Validate identifiers to get started.
          </p>
        </div>
      </section>
    );
  }

  const validCount = results.filter(
    (item) => item.isValid
  ).length;

  const invalidCount = results.length - validCount;

  const cinCount = results.filter(
    (item) => item.type === "Company"
  ).length;

  const llpinCount = results.filter(
    (item) => item.type === "LLP"
  ).length;

  const filteredResults = results.filter((item) => {
    if (filter === "valid") return item.isValid;
    if (filter === "invalid") return !item.isValid;
    return true;
  });

  function downloadCSV() {
    const headers = [
      "Original Input",
      "Normalised Identifier",
      "Type",
      "Status",
      "Listing Status",
      "Jurisdiction",
      "Incorporation Year",
      "Company Type Code",
      "Company Type",
      "ROC Number",
      "Errors",
      "Warnings"
    ];

    const rows = results.map((item) => [
      item.originalInput,
      item.normalisedInput,
      item.type,
      item.status,
      item.listingStatus || "",
      item.state || "",
      item.incorporationYear || "",
      item.companyTypeCode || "",
      item.companyType || "",
      item.rocNumber || "",
      item.errors.map((error) => error.message).join(" | "),
      (item.warnings || []).join(" | ")
    ]);

    function escapeCSV(value) {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    }

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(","))
    ].join("\n");

    // Add a UTF-8 BOM to improve Excel compatibility.
    const blob = new Blob(
      ["\uFEFF", csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "filesure-validation-results.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  function copyResults() {
    const summary = results.map((item) => {
      const errorText = item.errors.length
        ? item.errors.map((error) => error.message).join("; ")
        : "None";

      const warningText = item.warnings?.length
        ? item.warnings.join("; ")
        : "None";

      return [
        `Identifier: ${item.normalisedInput}`,
        `Type: ${item.type}`,
        `Status: ${item.status}`,
        `Errors: ${errorText}`,
        `Warnings: ${warningText}`
      ].join("\n");
    }).join("\n\n");

    const textToCopy = [
      "FileSure - Validation Results",
      `Total: ${results.length}`,
      `Valid format: ${validCount}`,
      `Invalid format: ${invalidCount}`,
      "",
      summary
    ].join("\n");

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(textToCopy)
        .then(() => setCopyMessage("Results copied successfully."))
        .catch(() => setCopyMessage("Unable to copy. Please try again."));
    } else {
      setCopyMessage("Clipboard is unavailable in this browser.");
    }
  }

  return (
    <section className="results-section">
      <div className="results-heading">
        <div>
          <span className="eyebrow">YOUR RESULTS</span>
          <h2>Validation results</h2>
          <p>Review, filter and export your checked identifiers.</p>
        </div>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <span>Total identifiers</span>
          <h3>{results.length}</h3>
        </div>

        <div className="summary-card success-card">
          <span>Valid format</span>
          <h3>{validCount}</h3>
        </div>

        <div className="summary-card error-card">
          <span>Invalid format</span>
          <h3>{invalidCount}</h3>
        </div>
      </div>

      <div className="results-toolbar">
        <div className="results-counts">
          <span>{cinCount} CIN</span>
          <span>{llpinCount} LLPIN</span>
        </div>

        <div className="export-actions">
          <button
            className="secondary-action"
            onClick={copyResults}
            type="button"
          >
            Copy results
          </button>

          <button
            className="primary-action"
            onClick={downloadCSV}
            type="button"
          >
            ↓ Download CSV
          </button>
        </div>
      </div>

      {copyMessage && (
        <p className="copy-message" role="status">
          {copyMessage}
        </p>
      )}

      <div className="filter-toolbar">
        <span>Filter results:</span>

        <div className="filter-buttons">
          <button
            className={filter === "all" ? "filter-active" : ""}
            onClick={() => setFilter("all")}
            type="button"
          >
            All ({results.length})
          </button>

          <button
            className={filter === "valid" ? "filter-active" : ""}
            onClick={() => setFilter("valid")}
            type="button"
          >
            Valid ({validCount})
          </button>

          <button
            className={filter === "invalid" ? "filter-active" : ""}
            onClick={() => setFilter("invalid")}
            type="button"
          >
            Invalid ({invalidCount})
          </button>
        </div>
      </div>

      <div className="results-list">
        {filteredResults.length === 0 ? (
          <div className="no-filter-results">
            No identifiers match this filter.
          </div>
        ) : (
          filteredResults.map((item, index) => (
            <div className="result-card" key={`${item.originalInput}-${index}`}>
              <div className="result-top">
                <div>
                  <span className="result-type">
                    {item.type === "Company" ? "CIN" : "LLPIN"}
                  </span>

                  <h3 className="result-identifier">
                    {item.normalisedInput}
                  </h3>
                </div>

                <span
                  className={
                    item.isValid
                      ? "status-badge valid-badge"
                      : "status-badge invalid-badge"
                  }
                >
                  {item.status}
                </span>
              </div>

              {item.type === "Company" && (
                <div className="result-details">
                  <div>
                    <span>Listing status</span>
                    <strong>{item.listingStatus}</strong>
                  </div>

                  <div>
                    <span>Jurisdiction</span>
                    <strong>{item.state}</strong>
                  </div>

                  <div>
                    <span>Incorporation year</span>
                    <strong>
                      {item.incorporationYear || "Not identified"}
                    </strong>
                  </div>

                  <div>
                    <span>Company type</span>
                    <strong>{item.companyType}</strong>
                  </div>

                  <div>
                    <span>ROC number</span>
                    <strong>{item.rocNumber || "Not identified"}</strong>
                  </div>
                </div>
              )}

              {item.type === "LLP" && item.isValid && (
                <div className="llpin-details">
                  <span>Identifier structure</span>
                  <strong>3 letters + 4 digits</strong>
                </div>
              )}

              {item.errors.length > 0 && (
                <div className="error-details">
                  <strong>Validation errors</strong>

                  {item.errors.map((error, errorIndex) => (
                    <div className="error-item" key={errorIndex}>
                      <strong>{error.field}</strong>
                      <p>{error.message}</p>
                      <small>
                        Position: {error.positions} | Actual: {error.actual} |
                        Expected: {error.expected}
                      </small>
                    </div>
                  ))}
                </div>
              )}

              {item.warnings?.length > 0 && (
                <div className="warning-details">
                  <strong>Warnings</strong>

                  {item.warnings.map((warning, warningIndex) => (
                    <p key={warningIndex}>{warning}</p>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <p className="results-disclaimer">
        FileSure checks identifier structure and format. These results
        do not confirm the existence, authenticity or current status
        of an entity in MCA records.
      </p>
    </section>
  );
}

export default Results;
