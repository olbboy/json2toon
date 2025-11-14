// Test version with gradual complexity
import { useState } from 'react';

function App() {
  const [jsonInput, setJsonInput] = useState('');
  const [toonOutput, setToonOutput] = useState('');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 'bold', 
            color: '#1f2937',
            marginBottom: '0.5rem' 
          }}>
            JSON to TOON Converter
          </h1>
          <p style={{ color: '#6b7280' }}>
            Convert JSON to Token-Oriented Object Notation with real-time token savings
          </p>
        </div>

        {/* Two Panel Layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {/* Input Panel */}
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            padding: '1.5rem'
          }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>
              JSON Input
            </h2>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Paste your JSON here..."
              style={{
                width: '100%',
                height: '16rem',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                resize: 'none',
                fontFamily: 'monospace',
                fontSize: '0.875rem'
              }}
            />
            <div style={{ 
              marginTop: '0.5rem',
              fontSize: '0.875rem',
              color: '#6b7280'
            }}>
              Characters: {jsonInput.length}
            </div>
          </div>

          {/* Output Panel */}
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '8px', 
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            padding: '1.5rem'
          }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>
              TOON Output
            </h2>
            <textarea
              value={toonOutput}
              readOnly
              placeholder="TOON format will appear here..."
              style={{
                width: '100%',
                height: '16rem',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                resize: 'none',
                backgroundColor: '#f9fafb',
                fontFamily: 'monospace',
                fontSize: '0.875rem'
              }}
            />
            <div style={{ 
              marginTop: '0.5rem',
              fontSize: '0.875rem',
              color: '#6b7280'
            }}>
              Characters: {toonOutput.length}
            </div>
          </div>
        </div>

        {/* Convert Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => setToonOutput(`Simulated TOON output for: ${jsonInput.substring(0, 50)}...`)}
            disabled={!jsonInput.trim()}
            style={{
              backgroundColor: jsonInput.trim() ? '#3b82f6' : '#9ca3af',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              border: 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: jsonInput.trim() ? 'pointer' : 'not-allowed',
              transition: 'background-color 0.2s'
            }}
          >
            Convert to TOON
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;