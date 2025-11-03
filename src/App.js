import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">

        {/* Navigation Bar */}
        <nav style={{ backgroundColor: '#333', padding: '10px', color: 'white' }}>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>Home</a>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>About</a>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>Contact</a>
        </nav>

        {/* React Logo and Default Content */}
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>

        {/* Simple Form Section */}
        <div style={{
          marginTop: '20px',
          border: '1px solid #ccc',
          padding: '15px',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9',
          color: '#000'
        }}>
          <h2>Simple Form</h2>
          <input
            type="text"
            placeholder="Enter your name"
            style={{
              padding: '8px',
              marginRight: '10px',
              borderRadius: '4px',
              border: '1px solid #aaa'
            }}
          />
          <button
            style={{
              padding: '8px 12px',
              borderRadius: '4px',
              border: 'none',
              backgroundColor: '#333',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Submit
          </button>
        </div>

      </header>
    </div>
  );
}

export default App;
