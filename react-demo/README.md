# React Demo Project

This is a React project built with Webpack and Babel, following Lab 1: Guide to Using JSX and ES6.

## Project Structure

```
react-demo/
├── src/
│   ├── components/
│   │   ├── App.js
│   │   ├── HelloWorld.js
│   │   └── Person.js
│   ├── styles/
│   │   └── App.css
│   ├── index.js
│   └── index.html
├── dist/           (generated after build)
├── webpack.config.js
├── .babelrc
├── .gitignore
├── package.json
└── README.md
```

## Installation

Before running this project, make sure you have Node.js and npm installed.

```bash
npm install
```

## Development

To start the development server with hot reloading:

```bash
npm start
```

This will automatically open the application in your browser and refresh whenever you make changes.

## Build

To build the project for production:

```bash
npm run build
```

This will create an optimized bundle in the `dist/` folder.

## Files Included

- **webpack.config.js**: Webpack configuration with loaders for JavaScript/JSX and CSS
- **.babelrc**: Babel configuration for transpiling ES6 and JSX to ES5
- **src/index.js**: Application entry point
- **src/index.html**: HTML template
- **src/components/App.js**: Main React component
- **src/components/HelloWorld.js**: Simple JSX component example
- **src/components/Person.js**: ES6 class example
- **src/styles/App.css**: Application styles

## Features

- ES6 syntax support (classes, arrow functions, template literals, etc.)
- JSX support for React components
- CSS bundling with webpack
- Hot module replacement during development
- Production-ready build configuration
