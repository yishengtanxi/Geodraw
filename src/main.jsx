import React from 'react';
import { createRoot } from 'react-dom/client';
import '../css/style.css';
import './lesson-identity.js';
import threeUrl from '../js/vendor/three.min.js?url';
import '../js/patterns.js';
import '../js/geom2d.js';
import '../js/geom3d.js';
import '../js/engine.js';
import '../js/inputs.js';
import '../js/demo.js';
import App from './App.jsx';

const threeScript = document.createElement('script');
threeScript.src = threeUrl;
threeScript.onload = () => createRoot(document.getElementById('root')).render(<App />);
document.head.appendChild(threeScript);
