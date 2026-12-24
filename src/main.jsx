import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

if (typeof window !== 'undefined') {
  // Clickjacking defense-in-depth alongside CSP frame-ancestors 'none'
  if (window.top !== window.self) {
    try {
      window.top.location.replace(window.self.location.href);
    } catch {
      document.documentElement.style.display = 'none';
    }
  }

  // Block context menu on non-editable surfaces
  window.addEventListener('contextmenu', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    const tag = target?.tagName;
    const isEditable =
      tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable;
    if (!isEditable) {
      e.preventDefault();
    }
  });

  // Prevent image asset dragging
  window.addEventListener('dragstart', (e) => {
    if (e.target instanceof HTMLImageElement) {
      e.preventDefault();
    }
  });

  // Block common DevTools / View-Source / Save shortcuts
  window.addEventListener('keydown', (e) => {
    if (!e.key) return;
    const key = e.key.toLowerCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    if (
      e.key === 'F12' ||
      (ctrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 'k')) ||
      (ctrlOrCmd && e.altKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (ctrlOrCmd && (key === 'u' || key === 's'))
    ) {
      e.preventDefault();
    }
  });
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
