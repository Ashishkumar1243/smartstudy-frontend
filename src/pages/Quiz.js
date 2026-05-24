import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import API_URL from '../config';

function Quiz() {
  const [text, setText] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [selected, setSelected] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { token } = useAuth();

  const handleSubmit = async () => {
    if (!text) return;
    setLoading(true);
    setError("");
    setQuiz([]);
    setSelected({});
    try {
      // const res = await axios.post('http://localhost:5000/api/ai/quiz', { text });
      // setQuiz(res.data.quiz);
      const res = await axios.post(
        `${API_URL}/api/ai/quiz`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setQuiz(res.data.quiz);
    } catch (err) {
      setError("Failed to generate quiz. Try again.");
    }
    setLoading(false);
  };

  const handleSelect = (qIndex, option) => {
    setSelected({ ...selected, [qIndex]: option });
  };

  return (
    <div className="container" style={{ paddingTop: "40px" }}>
      <h2 style={{ marginBottom: "20px", color: "#6c63ff" }}>
        ❓ Generate Quiz
      </h2>
      <textarea
        placeholder="Paste your topic or notes here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleSubmit} disabled={loading || !text}>
        {loading ? "Generating..." : "Generate Quiz"}
      </button>
      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">⏳ AI is thinking...</p>}
      {quiz.length > 0 && (
        <div style={{ marginTop: "25px" }}>
          {quiz.map((q, i) => (
            <div key={i} className="card">
              <p style={{ fontWeight: "bold", marginBottom: "12px" }}>
                {i + 1}. {q.question}
              </p>
              {q.options.map((opt, j) => {
                // const isSelected = selected[i] === opt;
                // const isCorrect = selected[i] && opt === q.answer;
                // const isWrong = isSelected && opt !== q.answer;
                const isSelected = selected[i] === opt;
                const isCorrect = opt.trim() === q.answer.trim();
                const isWrong = isSelected && opt.trim() !== q.answer.trim();
                const showCorrect = selected[i] && isCorrect;
                return (
                  <div
                    key={j}
                    onClick={() => handleSelect(i, opt)}
                    style={{
                      padding: "10px 15px",
                      margin: "6px 0",
                      borderRadius: "8px",
                      cursor: "pointer",
                      // background: isCorrect
                      //   ? "#1a4a1a"
                      //   : isWrong
                      //     ? "#4a1a1a"
                      //     : "#0f0f2a",
                      // border: `1px solid ${isCorrect ? "#4caf50" : isWrong ? "#f44336" : "#333"}`,
                      background: showCorrect
                        ? "#1a4a1a"
                        : isWrong
                          ? "#4a1a1a"
                          : "#0f0f2a",
                      border: `1px solid ${showCorrect ? "#4caf50" : isWrong ? "#f44336" : "#333"}`,
                      transition: "all 0.2s",
                    }}
                  >
                    {opt}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Quiz;
