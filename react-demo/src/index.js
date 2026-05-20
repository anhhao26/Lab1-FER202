console.log("Đây là index.js");

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.js";
import Person from "./components/Person.js";

// Test Person ES6 class
const person = new Person("John", 25);
person.sayHello(); // Output: Hello, my name is John and I am 25 years old.

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
