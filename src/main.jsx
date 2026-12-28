import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import App from './App';
import './styles/global.css';
import './styles/responsive.css';

// Static HTML mode (`npm run build:html`) uses HashRouter so every route works
// on GitHub Pages, Hostinger, cPanel, or any subfolder without server rewrites.
const isStatic = import.meta.env.MODE === 'static';
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isStatic ? (
      <HashRouter>
        <StoreProvider>
          <App />
        </StoreProvider>
      </HashRouter>
    ) : (
      <BrowserRouter basename={basename}>
        <StoreProvider>
          <App />
        </StoreProvider>
      </BrowserRouter>
    )}
  </React.StrictMode>
);
