import {hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// The build renders every page to HTML (see vite.config), so the browser picks that markup up.
hydrateRoot(document.getElementById('root')!, <App />);
