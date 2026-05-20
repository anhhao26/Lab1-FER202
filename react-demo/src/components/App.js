import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import PersonCard from './PersonCard';

import '../styles/App.css';

class App extends Component {
  render() {
    return (
      <div className="app-container">
        <header className="header">
          <h1>ES6 & JSX Studio</h1>
          <p>FER202 - Lab 1 Interactive Development Hub</p>
        </header>

        <main className="content">
          <section className="component-card full-width">
            <h2>Webpack & Babel Environment</h2>
            <p className="content-text">
              This sandbox environment compiles JSX syntax and advanced ES6 classes into browser-compatible ES5 code.
            </p>
            <div className="tech-tags">
              <span className="tech-tag">React 19</span>
              <span className="tech-tag">Webpack 5</span>
              <span className="tech-tag">Babel 7</span>
              <span className="tech-tag">ES6+ JavaScript</span>
              <span className="tech-tag">CSS Loaders</span>
              <span className="tech-tag">Dev Server</span>
            </div>
          </section>

          <section className="component-card">
            <h2>Component: HelloWorld</h2>
            <p className="content-text" style={{ marginBottom: '12px' }}>
              Displays a greeting message using React JSX structure.
            </p>
            <HelloWorld />
          </section>

          <section className="component-card">
            <h2>ES6 Class: Person</h2>
            <p className="content-text" style={{ marginBottom: '12px' }}>
              Instantiates a Person class object and invokes its class methods.
            </p>
            <PersonCard />
          </section>
        </main>

        <footer className="footer">
          © 2026 FER202 Lab 1. Designed by Student.
        </footer>
      </div>
    );
  }
}

export default App;
