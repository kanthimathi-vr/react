import React from 'react';

function Welcome() {
  // Inline styling
  const style = {
    color: '#4f46e5',         // Indigo-600
    fontSize: '2.5rem',       // Large font size
    fontWeight: '700',        // Bold
    padding: '20px',
    textAlign: 'center',
    backgroundColor: '#e0e7ff', // Indigo-100 background
    borderRadius: '12px',
    maxWidth: '400px',
    margin: '40px auto',
    boxShadow: '0 8px 20px rgba(79, 70, 229, 0.3)',
  };

  return (
    <div style={style}>
      Welcome to React Learning!
    </div>
  );
}

export default Welcome;
