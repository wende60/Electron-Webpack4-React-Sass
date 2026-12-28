import React, { PureComponent } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.scss';
import Home from './components/Home/Home.js';

class App extends PureComponent {
	render() {
		return (
            <Home />
        );
	}
};

createRoot(document.getElementById('react-root')).render(<App/>);
