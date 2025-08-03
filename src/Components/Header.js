import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent fixed-top px-4">
      <div className="container-fluid">
        <Link className="navbar-brand text-white" to="/">MiniLinkedIn</Link>
        <div>
          <Link className="btn btn-outline-light mx-2" to="/login">Login</Link>
          <Link className="btn btn-outline-light" to="/register">Register</Link>
        </div>
      </div>
    </nav>
  );
}