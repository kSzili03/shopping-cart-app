import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App.tsx';

/**
 * Entry point of the React application.
 * 
 * This script initializes the root React component and renders
 * the entire application into the DOM element with ID 'root'.
 * 
 * The application is wrapped in React's StrictMode to activate
 * additional checks and warnings for best practices during development.
 */
const rootElement = document.getElementById('root');

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <App /> {/* Main application component containing the full UI and routing */}
    </StrictMode>
  );
} else {
  console.error("Root element not found. React app could not be mounted.");
}
