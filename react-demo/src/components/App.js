import React, { Component } from "react";
import HelloWorld from './HelloWorld';
import PersonCard from './PersonCard';

import '../styles/App.css';

class App extends Component {
    render() {
        return (
            <div className="app-container">
                <div className="header">
                    <h1>React Demo</h1>
                    <p>JSX & ES6 Learning Project</p>
                </div>
                
                <div className="content">
                    <div className="component-card">
                        <h2>Main Application</h2>
                        <div className="content-text">
                            Welcome to React Demo! This project demonstrates JSX and ES6 features.
                        </div>
                    </div>

                    <div className="component-card">
                        <h2>Hello World Component</h2>
                        <HelloWorld />
                    </div>

                    <div className="component-card">
                        <h2>ES6 Person Class</h2>
                        <PersonCard />
                    </div>
                </div>

                <div className="footer">
                    Built with React, Webpack & Babel
                </div>
            </div>
        );
    }
}

export default App;
