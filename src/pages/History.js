import React, { useState, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../context/AuthContext";
import API_URL from '../config';

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const { token } = useAuth();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/ai/history`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setHistory(res.data.history);
      } catch (err) {
        console.error("Failed to fetch history");
      }
      setLoading(false);
    };
    fetchHistory();
  }, [token]);

  const getEmoji = (type) => {
    if (type === "summary") return "📝";
    if (type === "quiz") return "❓";
    return "🃏";
  };

  const toggleExpand = (i) => {
    setExpanded({ ...expanded, [i]: !expanded[i] });
  };

  const handleDelete = async (id, i) => {
    try {
      await axios.delete(`${API_URL}/api/ai/history/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(history.filter((_, index) => index !== i));
    } catch (err) {
      console.error("Failed to delete");
    }
  };

  const handleClearAll = async () => {
  if (!window.confirm('Are you sure you want to delete all history?')) return;
  try {
    await axios.delete(`${API_URL}/api/ai/history`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setHistory([]);
  } catch (err) {
    console.error('Failed to clear history');
  }
};

  const renderOutput = (item) => {
    if (item.type === "summary") {
      return (
        <div
          style={{
            marginTop: "15px",
            borderTop: "1px solid #2a2a4a",
            paddingTop: "15px",
          }}
        >
          <ReactMarkdown>{item.output}</ReactMarkdown>
        </div>
      );
    }

    if (item.type === "quiz") {
      return (
        <div
          style={{
            marginTop: "15px",
            borderTop: "1px solid #2a2a4a",
            paddingTop: "15px",
          }}
        >
          {item.output.map((q, i) => (
            <div key={i} style={{ marginBottom: "15px" }}>
              <p style={{ fontWeight: "bold", marginBottom: "8px" }}>
                {i + 1}. {q.question}
              </p>
              {q.options.map((opt, j) => (
                <div
                  key={j}
                  style={{
                    padding: "8px 12px",
                    margin: "4px 0",
                    borderRadius: "6px",
                    background: opt === q.answer ? "#1a4a1a" : "#0f0f2a",
                    border: `1px solid ${opt === q.answer ? "#4caf50" : "#333"}`,
                    fontSize: "14px",
                  }}
                >
                  {opt} {opt === q.answer ? "✅" : ""}
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    }

    if (item.type === "flashcards") {
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
            marginTop: "15px",
            borderTop: "1px solid #2a2a4a",
            paddingTop: "15px",
          }}
        >
          {item.output.map((card, i) => (
            <div
              key={i}
              style={{
                background: "#0f0f2a",
                border: "1px solid #2a2a4a",
                borderRadius: "8px",
                padding: "12px",
                fontSize: "14px",
              }}
            >
              <p
                style={{
                  color: "#6c63ff",
                  fontWeight: "bold",
                  marginBottom: "6px",
                }}
              >
                {card.term}
              </p>
              <p style={{ color: "#aaa" }}>{card.definition}</p>
            </div>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="container" style={{ paddingTop: "40px" }}>
      {/* <h2 style={{ color: "#6c63ff", marginBottom: "25px" }}>📚 My History</h2> */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
  <h2 style={{ color: '#6c63ff' }}>📚 My History</h2>
  {history.length > 0 && (
    <button
      onClick={handleClearAll}
      style={{
        padding: '8px 18px',
        background: 'transparent',
        border: '1px solid #f44336',
        color: '#f44336',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px'
      }}
    >
      🗑️ Clear All
    </button>
  )}
</div>
      {loading && <p className="loading">Loading history...</p>}
      {!loading && history.length === 0 && (
        <p style={{ color: "#aaa" }}>
          No history yet. Generate something first!
        </p>
      )}
      {history.map((item, i) => (
        <div key={i} className="card" style={{ marginBottom: "15px" }}>
          {/* <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#6c63ff', fontWeight: 'bold' }}>
              {getEmoji(item.type)} {item.type.toUpperCase()}
            </span>
            <span style={{ color: '#666', fontSize: '13px' }}>
              {new Date(item.createdAt).toLocaleDateString()}
            </span>
          </div> */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ color: "#6c63ff", fontWeight: "bold" }}>
              {getEmoji(item.type)} {item.type.toUpperCase()}
            </span>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={{ color: "#666", fontSize: "13px" }}>
                {new Date(item.createdAt).toLocaleDateString()}
              </span>
              <button
                onClick={() => handleDelete(item._id, i)}
                style={{
                  padding: "4px 12px",
                  background: "transparent",
                  border: "1px solid #f44336",
                  color: "#f44336",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          <p style={{ color: "#aaa", fontSize: "14px", margin: "10px 0" }}>
            <strong style={{ color: "#fff" }}>Topic:</strong>{" "}
            {item.input.substring(0, 100)}
            {item.input.length > 100 ? "..." : ""}
          </p>

          <button
            onClick={() => toggleExpand(i)}
            style={{
              padding: "6px 16px",
              background: "transparent",
              border: "1px solid #6c63ff",
              color: "#6c63ff",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            {expanded[i] ? "Hide Output ▲" : "Show Output ▼"}
          </button>

          {expanded[i] && renderOutput(item)}
        </div>
      ))}
    </div>
  );
}

export default History;
