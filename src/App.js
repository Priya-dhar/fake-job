import React, { useState } from "react";
import "./App.css";

function App() {

  const [jobText, setJobText] = useState("");
  const [result, setResult] = useState("");

  const fakeKeywords = [
    "registration fee",
    "earn money fast",
    "whatsapp only",
    "no interview",
    "pay to join"
  ];

  const checkJob = () => {

    const lowerText = jobText.toLowerCase();

    const isFake = fakeKeywords.some(keyword =>
      lowerText.includes(keyword)
    );

    if (isFake) {
      setResult("⚠️ High Risk: This job may be FAKE");
    } else {
      setResult("✅ Low Risk: Job looks legitimate");
    }
  };

  return (
    <div className="app">

      <nav className="navbar">
        <h2>FakeJobAI 🔍</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#tips">Tips</a>
        </div>
      </nav>

      <section id="home" className="hero">

        <h1>Detect Fake Job Offers Instantly</h1>

        <p>
          Our AI-powered detector helps job seekers identify suspicious job postings.
        </p>

        <div className="scanner-card">

          <textarea
            placeholder="Paste job description here..."
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
          />

          <button onClick={checkJob}>
            Analyze Job
          </button>

          {result && <div className="result">{result}</div>}

        </div>

      </section>

      <section id="features" className="features">

        <h2>Why Use FakeJobAI?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🔍 Smart Detection</h3>
            <p>Detect suspicious keywords commonly used in scams.</p>
          </div>

          <div className="feature-card">
            <h3>⚡ Instant Analysis</h3>
            <p>Get scam analysis results in seconds.</p>
          </div>

          <div className="feature-card">
            <h3>🛡 Job Seeker Safety</h3>
            <p>Avoid losing money to fake recruiters.</p>
          </div>

        </div>

      </section>

      <section id="tips" className="features">

        <h2>Job Scam Safety Tips</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>❌ Never Pay Fees</h3>
            <p>Legitimate companies never ask for registration fees.</p>
          </div>

          <div className="feature-card">
            <h3>📧 Check Email Domain</h3>
            <p>Real recruiters use official company emails.</p>
          </div>

          <div className="feature-card">
            <h3>🔎 Verify Company</h3>
            <p>Search company reviews before applying.</p>
          </div>

        </div>

      </section>

      <footer>
        <p>© 2026 FakeJobAI — Stay Safe From Job Scams</p>
      </footer>

    </div>
  );
}

export default App;