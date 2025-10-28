import { useState } from 'react';
import authService from '../appwrite/auth';

function Register({ toggleForm }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const user = await authService.createAccount({
        email,
        password,
        name,
      });

      if (user) {
        console.log("Account Created & Logged In ✅", user);
      }
    } catch (err) {
      setError(err.message || "Registration Failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <h2>Register for Eventify</h2>

      <form onSubmit={handleSubmit}>
        {error && <div className="error">{error}</div>}

        {/* Full Name */}
        <div style={{ margin: '15px 0' }}>
          <label htmlFor="register-name" style={{ textAlign: 'left', display: 'block', marginBottom: '5px', color: '#a9aeba' }}>
            Full Name
          </label>
          <input
            id="register-name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            required
          />
        </div>

        {/* Email */}
        <div style={{ margin: '15px 0' }}>
          <label htmlFor="register-email" style={{ textAlign: 'left', marginBottom: '5px', color: '#a9aeba' }}>
            Email Address
          </label>
          <input
            id="register-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            required
          />
        </div>

        {/* Password */}
        <div style={{ margin: '15px 0' }}>
          <label htmlFor="register-password" style={{ textAlign: 'left', marginBottom: '5px', color: '#a9aeba' }}>
            Password
          </label>
          <input
            id="register-password"
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            required
          />
          <div style={{ fontSize: '0.8rem', color: '#a9aeba', marginTop: '5px', textAlign: 'left' }}>
            Password should be at least 6 characters
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          style={{ width: '100%', marginTop: '20px' }}
        >
          Create Account
        </button>
      </form>

      {/* Switch Form */}
      <p style={{ marginTop: '20px', color: '#a9aeba' }}>
        Already have an account?{' '}
        <button
          onClick={toggleForm}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#a29bfe',
            padding: '0',
            fontSize: '16px',
            boxShadow: 'none',
            textDecoration: 'underline',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
      </p>
    </div>
  );
}

export default Register;
