import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

// Global error handlers to prevent silent blank screens
window.addEventListener('error', (event) => {
  console.warn('Global Window Error:', event.error || event.message);
});

window.addEventListener('unhandledrejection', (event) => {
  event.preventDefault();
  console.warn('Handled Promise Rejection:', event.reason);
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

