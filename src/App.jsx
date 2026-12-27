
import { useState } from "react";

import Header from "./components/Header";
import Checker from "./components/Checker";
import Results from "./components/Results";

import { validateIdentifier } from "./utils/identifierValidator";
import "./styles/App.css";

function App() {
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [results, setResults] = useState([]);

  function handleValidate() {
    const lines = input
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "");

    if (lines.length === 0) {
      setResults([]);
      setMessage("Please enter at least one identifier.");
      return;
    }

    const validationResults = lines.map((line) =>
      validateIdentifier(line)
    );

    setResults(validationResults);

    const validCount = validationResults.filter(
      (result) => result.isValid
    ).length;

    const invalidCount = validationResults.length - validCount;

    const cinCount = validationResults.filter(
      (result) => result.type === "Company"
    ).length;

    const llpinCount = validationResults.filter(
      (result) => result.type === "LLP"
    ).length;

    setMessage(
      `Checked ${validationResults.length} identifiers: ${validCount} valid format, ${invalidCount} invalid. CIN: ${cinCount}, LLPIN: ${llpinCount}.`
    );
  }

  function handleClear() {
    setInput("");
    setMessage("");
    setResults([]);
  }

  function handleLoadSample() {
    setInput(
      [
        "L85110KA1981PLC013115",
        "U12345JK2020PTC123456",
        "A12345JK2020PTC123456",
        "ABC-1234",
        "XYZ5678",
        "AB-1234"
      ].join("\n")
    );

    setMessage("");
    setResults([]);
  }

  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <section className="hero" id="about">
          <div className="hero-badge">
            <span className="hero-dot"></span>
            SMART IDENTIFIER CHECKER
          </div>

          <h1>
            Company identification,
            <span> made simple.</span>
          </h1>

          <p>
            Validate Corporate Identification Numbers (CIN)
            and Limited Liability Partnership Identification
            Numbers (LLPIN) with clarity and confidence.
          </p>
        </section>

        <Checker
          input={input}
          setInput={setInput}
          onValidate={handleValidate}
          onClear={handleClear}
          onLoadSample={handleLoadSample}
          message={message}
        />

        <Results results={results} />
      </main>

      <footer className="footer" id="footer">
        <div className="footer-content">
          <span>© 2026 FileSure</span>
          <span>CIN & LLPIN Checker</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
