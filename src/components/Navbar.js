import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>🧠 SmartStudy</Link>
      <ul style={styles.links}>
        {user ? (
          <>
            <li><Link to="/summary" style={styles.link}>Summary</Link></li>
            <li><Link to="/quiz" style={styles.link}>Quiz</Link></li>
            <li><Link to="/flashcards" style={styles.link}>Flashcards</Link></li>
            <li><Link to="/history" style={styles.link}>History</Link></li>
            <li style={{ color: '#6c63ff' }}>Hi, {user.name}</li>
            <li>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login" style={styles.link}>Login</Link></li>
            <li><Link to="/signup" style={styles.link}>Sign Up</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    background: '#13131f',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #2a2a4a'
  },
  logo: {
    color: '#6c63ff',
    fontSize: '22px',
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  links: {
    display: 'flex',
    gap: '25px',
    listStyle: 'none',
    alignItems: 'center'
  },
  link: {
    color: '#ccc',
    textDecoration: 'none',
    fontSize: '15px'
  },
  logoutBtn: {
    padding: '6px 16px',
    background: 'transparent',
    border: '1px solid #6c63ff',
    color: '#6c63ff',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px'
  }
};

export default Navbar;