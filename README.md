Electron, Webpack, React and Sass
-----------------------------------

Boilerplate for a setup based on Electron 45, Webpack 5, React 19 and Sass with live reloading,
Babel 8 will transpile JSX and modern JavaScript.

The window has no access to node or electron. Functions of the main process are provided by *preload.js*,
see the example to save a file in *main.js*, *preload.js* and *src/components/Home/Home.js*.

A css file is created by using *mini-css-extract-plugin*.

Requires Node.js 24.11 or later, the Mac app runs on Apple Silicon and Intel, macOS 13 or later.

- npm install -> to install all npm modules
- npm run web -> to test app in a webbrowser (electron main process functionality is not available)
- npm run electronDebug -> to open electron window with console output
- npm run electron -> to open electron window without console output
- npm run bin -> to create app for mac in bin/ElectronReactSass-darwin-universal (win and linux scripts are in place, but not tested)

I tried to keep it simple to inspire you. Feel free to suggest improvements :)

