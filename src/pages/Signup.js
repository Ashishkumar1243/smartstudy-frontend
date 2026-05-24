import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API_URL from '../config';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) {
      return setError('All fields are required');
    }
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API_URL}/api/auth/register`, form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{ maxWidth: '400px', paddingTop: '80px' }}>
      <h2 style={{ color: '#6c63ff', marginBottom: '30px', textAlign: 'center' }}>
        Create Account
      </h2>
      <div className="card">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={inputStyle}
        />
        {error && <p className="error">{error}</p>}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{ width: '100%', marginTop: '15px' }}
        >
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>
        <p style={{ textAlign: 'center', marginTop: '15px', color: '#aaa' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#6c63ff' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px 15px',
  margin: '8px 0',
  borderRadius: '8px',
  border: '1px solid #333',
  background: '#0f0f1a',
  color: '#fff',
  fontSize: '15px'
};

export default Signup;