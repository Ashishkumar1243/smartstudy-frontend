import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import API_URL from '../config';

function Flashcards() {
  const [text, setText] = useState('');
  const [flashcards, setFlashcards] = useState([]);
  const [flipped, setFlipped] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { token } = useAuth();

  const handleSubmit = async () => {
    if (!text) return;
    setLoading(true);
    setError('');
    setFlashcards([]);
    setFlipped({});
    try {
      // const res = await axios.post('http://localhost:5000/api/ai/flashcards', { text });
      // setFlashcards(res.data.flashcards);
      const res = await axios.post(
  `${API_URL}/api/ai/flashcards`,
  { text },
  { headers: { Authorization: `Bearer ${token}` } }
);
setFlashcards(res.data.flashcards);
    } catch (err) {
      setError('Failed to generate flashcards. Try again.');
    }
    setLoading(false);
  };

  const toggleFlip = (i) => {
    setFlipped({ ...flipped, [i]: !flipped[i] });
  };

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <h2 style={{ marginBottom: '20px', color: '#6c63ff' }}>🃏 Generate Flashcards</h2>
      <textarea
        placeholder="Paste your topic or notes here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleSubmit} disabled={loading || !text}>
        {loading ? 'Generating...' : 'Generate Flashcards'}
      </button>
      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">⏳ AI is thinking...</p>}
      {flashcards.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '25px' }}>
          {flashcards.map((card, i) => (
            <div
              key={i}
              className="card"
              onClick={() => toggleFlip(i)}
              style={{ cursor: 'pointer', textAlign: 'center', minHeight: '120px',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {flipped[i] ? (
                <p style={{ color: '#aaa', fontSize: '14px' }}>{card.definition}</p>
              ) : (
                <p style={{ fontWeight: 'bold', color: '#6c63ff' }}>{card.term}</p>
              )}
            </div>
          ))}
        </div>
      )}
      {flashcards.length > 0 && (
        <p style={{ color: '#666', fontSize: '13px', marginTop: '10px' }}>
          💡 Click any card to flip it
        </p>
      )}
    </div>
  );
}

export default Flashcards;