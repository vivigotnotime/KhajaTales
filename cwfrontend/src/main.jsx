import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { DarkModeProvider } from './contexts/DarkModeContext';
import './index.css';

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <DarkModeProvider>
      <App />
    </DarkModeProvider>
  </StrictMode>
);