import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple mock login logic
    if(email && password) {
        localStorage.setItem("user", email);
        // Redirects to Dashboard after login
        navigate('/dashboard');
    } else {
        alert("Please enter credentials");
    }
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '100px', textAlign: 'center' }}>
      <h1 style={{ color: '#007bff' }}>Reach Skyline CRM</h1>
      <h3 style={{ marginBottom: '20px', color: '#666' }}>Sign In</h3>
      
      <form onSubmit={handleLogin} className="form-section" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" 
          placeholder="Email Address" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" style={{ marginTop: '10px' }}>Login</button>
      </form>
    </div>
  );
};

export default Login;