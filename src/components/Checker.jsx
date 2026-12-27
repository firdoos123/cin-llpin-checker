
function Checker({
  input,
  setInput,
  onValidate,
  onClear,
  onLoadSample,
  message
}) {
  const entryCount = input
    .split("\n")
    .filter((line) => line.trim() !== "").length;

  return (
    <section className="checker-card" id="checker">
      <div className="section-heading">
        <div>
          <span className="eyebrow">IDENTIFIER VALIDATION</span>
          <h2>Check your identifiers</h2>
          <p>
            Paste your CINs and LLPINs below.
            Each identifier should be on a separate line.
          </p>
        </div>

        <div className="secure-label">
          <span className="secure-dot"></span>
          Simple & reliable
        </div>
      </div>

      <label htmlFor="identifier-input" className="input-label">
        Enter CIN / LLPIN
      </label>

      <textarea
        id="identifier-input"
        className="identifier-input"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder={`Paste your identifiers here...

Example:
U12345JK2020PTC123456
ABC-1234
XYZ5678`}
        spellCheck="false"
      />

      <div className="input-footer">
        <span>One identifier per line</span>
        <span className="entry-count">
          {entryCount} {entryCount === 1 ? "entry" : "entries"}
        </span>
      </div>

      <div className="input-hint">
        <span className="hint-icon">i</span>
        <span>
          CIN: 21 characters · LLPIN: 3 letters + 4 digits
        </span>
      </div>

      <div className="action-buttons">
        <button
          className="validate-button"
          onClick={onValidate}
          disabled={entryCount === 0}
        >
          Validate identifiers <span>→</span>
        </button>

        <button
          className="clear-button"
          onClick={onClear}
          disabled={input.length === 0}
        >
          Clear
        </button>

        <button
          className="sample-button"
          onClick={onLoadSample}
          type="button"
        >
          Try sample data
        </button>
      </div>

      {message && (
        <div className="interface-message" role="status">
          {message}
        </div>
      )}
    </section>
  );
}

export default Checker;
