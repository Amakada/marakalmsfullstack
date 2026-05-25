import React from 'react';

const NotFound = () => (
  <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#6366f1' }}>
    <h1 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '1rem' }}>404</h1>
    <h2 style={{ fontSize: '2rem', fontWeight: 600, marginBottom: '1rem' }}>Page Not Found</h2>
    <p style={{ fontSize: '1.2rem', color: '#555' }}>Sorry, the page you are looking for does not exist.</p>
    <a href="/" style={{ marginTop: '2rem', color: '#fff', background: '#6366f1', padding: '0.7rem 2rem', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600 }}>Go Home</a>
  </div>
);

export default NotFound; 