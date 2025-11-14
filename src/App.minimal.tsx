// Minimal App component to isolate issue

function MinimalApp() {
  return (
    <div style={{padding: '20px', background: '#f0f0f0', minHeight: '100vh'}}>
      <h1 style={{fontSize: '24px', fontWeight: 'bold', color: '#333'}}>
        Minimal App Working!
      </h1>
      <p style={{color: '#666', marginTop: '10px'}}>
        If you see this, React is rendering correctly.
      </p>
    </div>
  );
}

export default MinimalApp;