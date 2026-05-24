import React from 'react';
import { Link } from 'react-router-dom';


function Home() {
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '80px' }}>
      <h1 style={{ fontSize: '48px', color: '#6c63ff', marginBottom: '20px' }}>
        🧠 SmartStudy AI
      </h1>
      <p style={{ fontSize: '18px', color: '#aaa', marginBottom: '50px' }}>
        Paste any topic and instantly get summaries, quizzes, and flashcards powered by AI
      </p>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/summary">
          <button>📝 Generate Summary</button>
        </Link>
        <Link to="/quiz">
          <button>❓ Generate Quiz</button>
        </Link>
        <Link to="/flashcards">
          <button>🃏 Generate Flashcards</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;