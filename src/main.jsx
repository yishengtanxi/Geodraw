import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import interfaceHtml from './interface.html?raw';
import '../css/style.css';
import '../js/vendor/three.min.js';
import '../js/patterns.js';
import '../js/geom2d.js';
import '../js/geom3d.js';
import '../js/engine.js';
import '../js/inputs.js';
import '../js/demo.js';
import '../js/app.js';
import * as lessonIdentity from './lesson-identity.js';

window.geoDrawIdentity = lessonIdentity;

function App() {
  useEffect(() => {
    window.initGeoDraw();
    document.getElementById('btnVoice').hidden = true;
    document.getElementById('voiceHint').hidden = true;
    document.getElementById('btnFeedback').onclick = () => {
      window.open('https://github.com/odysseus-2026/geodraw/issues/new', '_blank');
    };
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: interfaceHtml }} />;
}

createRoot(document.getElementById('root')).render(<App />);
