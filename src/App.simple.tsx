import * as React from 'react';

function App() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <h1 style={{ color: '#333', fontSize: '2rem', marginBottom: '1rem' }}>
        🎉 JSON to TOON Converter - Simple Test
      </h1>
      <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
        <p style={{ color: '#666' }}>
          If you can see this message, React is rendering successfully! 
        </p>
        <p style={{ color: '#28a745', fontWeight: 'bold' }}>
          ✅ React App is Working
        </p>
      </div>
      <div style={{ backgroundColor: '#e3f2fd', padding: '1rem', borderRadius: '8px', border: '1px solid #2196f3' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#1976d2' }}>Debug Info:</h3>
        <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
          <li>React: {React.version || 'Unknown'}</li>
          <li>Environment: {import.meta.env.MODE || 'Unknown'}</li>
          <li>Timestamp: {new Date().toISOString()}</li>
        </ul>
      </div>
    </div>
  );
}

export default App;