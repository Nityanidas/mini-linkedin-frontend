import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [inputs, setInputs] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setInputs(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async () => {
    const res = await axios.post('http://localhost:5000/api/auth/login', inputs);
    localStorage.setItem('user', JSON.stringify(res.data));
    navigate('/');
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <input className="form-control my-2" placeholder="Email" name="email" onChange={handleChange} />
      <input className="form-control my-2" placeholder="Password" type="password" name="password" onChange={handleChange} />
      <button className="btn btn-success" onClick={handleLogin}>Login</button>
    </div>
  );
}