import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App';

function mountV2() {
  let el = document.getElementById('v2-root');
  if (!el) {
    el = document.createElement('div');
    el.id = 'v2-root';
    document.body.appendChild(el);
  }
  createRoot(el).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountV2);
} else {
  mountV2();
}
