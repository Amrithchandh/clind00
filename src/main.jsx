import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Block common browser DevTools / View-Source shortcuts and non-input context menu
if (typeof window !== 'undefined') {
  window.addEventListener('contextmenu', (e) => {
    const tag = e.target?.tagName;
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
    }
  });

  window.addEventListener('keydown', (e) => {
    const key = e.key?.toLowerCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    if (
      e.key === 'F12' ||
      (ctrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (ctrlOrCmd && e.altKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (ctrlOrCmd && key === 'u')
    ) {
      e.preventDefault();
    }
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
