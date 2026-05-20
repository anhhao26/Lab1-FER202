import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.js";
import Person from "./components/Person.js";

console.log("=== ES6 & JSX Studio Initialized ===");

const testPerson = new Person("Alice", 22);
testPerson.sayHello(); 

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
