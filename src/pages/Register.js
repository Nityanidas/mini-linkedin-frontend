import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [inputs, setInputs] = useState({ name: '', email: '', password: '', bio: '' });
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setInputs(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/register', inputs);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      {success && <div className="alert alert-success">Registration successful! Redirecting...</div>}
      <input className="form-control my-2" placeholder="Name" name="name" onChange={handleChange} />
      <input className="form-control my-2" placeholder="Email" name="email" onChange={handleChange} />
      <input className="form-control my-2" placeholder="Password" type="password" name="password" onChange={handleChange} />
      <textarea className="form-control my-2" placeholder="Bio" name="bio" onChange={handleChange} />
      <button className="btn btn-primary" onClick={handleRegister}>Register</button>
    </div>
  );
}