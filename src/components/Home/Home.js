import './Home.scss';
import React, { Component } from 'react';

// provided by preload.js, not available in the web environment
const electronApi = window.electronApi;

class Home extends Component {
    createFile = () => {
        if (electronApi) {
            // send to main process
            electronApi.saveFile({
                defaultPath: 'my_testfile.txt',
                fileContent: 'this is the content of my electron message'
            });
        } else {
            alert('Not available in the \'web\' environment');
        }
    }

    render() {
        return (
            <div className='homeWrapper'>
                <h2>Boilerplate for a cool Electron App</h2>
                <p>Develop your Electron-app with Electron, Webpack, React and Sass</p>
                <p>
                    If you want to communicate with electrons main process
                    add a function to preload.js and handle it in main.js. The
                    function is only available in the electron environment
                </p>
                <p>You are in this environment: {electronApi ? 'electron' : 'web'}</p>
                <p onClick={this.createFile} className="button">Try create a test file</p>
                <ul>
                    <li><b>npm install</b> to install all npm modules</li>
                    <li><b>npm run web</b> to test app in a webbrowser (electron main process functionality is not available)</li>
                    <li><b>npm run electronDebug</b> to open electron window with console output</li>
                    <li><b>npm run electron</b> to open electron window without console output</li>
                    <li><b>npm run bin</b> to create app for mac (win and linux are in place, edit package.json to integrate it) </li>
                </ul>
            </div>
        );
    }
};

export default Home;

