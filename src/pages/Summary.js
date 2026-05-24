import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import ReactMarkdown from "react-markdown";
import API_URL from '../config';

function Summary() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { token } = useAuth();

  const handleSubmit = async () => {
    if (!text) return;
    setLoading(true);
    setError("");
    setSummary("");
    try {
      const res = await axios.post(
        `${API_URL}/api/ai/summary`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setSummary(res.data.summary);
    } catch (err) {
      setError("Failed to generate summary. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{ paddingTop: "40px" }}>
      <h2 style={{ marginBottom: "20px", color: "#6c63ff" }}>
        📝 Generate Summary
      </h2>
      <textarea
        placeholder="Paste your topic or notes here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleSubmit} disabled={loading || !text}>
        {loading ? "Generating..." : "Generate Summary"}
      </button>
      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">⏳ AI is thinking...</p>}
      {/* {summary && (
        <div className="card" style={{ marginTop: '25px', whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
          {summary}
        </div>
      )} */}
      {summary && (
        <div className="card" style={{ marginTop: "25px", lineHeight: "1.7" }}>
          <ReactMarkdown>{summary}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

export default Summary;
