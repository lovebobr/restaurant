import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [apiMessage, setApiMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/test');
      const data = await response.json();
      setApiMessage(data.message);
    } catch (error) {
      setApiMessage('Error connecting to Laravel API');
      console.error('API Error:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="App">
      <h1>Restaurant App - React Frontend</h1>
      <div>
        <h2>Backend Connection Test:</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <p>{apiMessage}</p>
        )}
        <button onClick={fetchData} disabled={loading}>
          Test API Connection
        </button>
      </div>
    </div>
  );
}

export default App;