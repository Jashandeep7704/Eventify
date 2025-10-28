import { useState } from 'react';
import authService from '../appwrite/auth';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const user = await authService.login({ email, password });
            if (user) {
                navigate('/'); // redirect after login ✅
            }
        } catch (err) {
            setError(err.message || "Login failed");
        }
    };

    return (
        <div className="auth-container">
      <h2>Login to Eventify</h2>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div style={{ margin: '15px 0' }}>
          <div style={{ textAlign: 'left', marginBottom: '5px', color: '#a9aeba' }}>
            <label htmlFor="email">Email Address</label>
          </div>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div style={{ margin: '15px 0' }}>
          <div style={{ textAlign: 'left', marginBottom: '5px', color: '#a9aeba' }}>
            <label htmlFor="password">Password</label>
          </div>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        <button 
          type="submit"
          style={{ width: '100%', marginTop: '20px' }}
        >
          Login
        </button>
      </form>
      
      <p style={{ marginTop: '20px', color: '#a9aeba' }}>
        Don't have an account?{' '}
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
          Register
        </button>
      </p>
    </div>
    );
}

export default Login;
