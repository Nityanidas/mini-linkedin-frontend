import React from 'react';

export default function Footer() {
  return (
    <footer className="text-center text-white py-3" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
      <p>© {new Date().getFullYear()} MiniLinkedIn. Built for CIAAN Cyber Tech.</p>
    </footer>
  );
}