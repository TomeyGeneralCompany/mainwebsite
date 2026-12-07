import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { loadRuntimeConfig } from './lib/config.ts';

// Force correct page title and metadata
document.title = 'Tomey General Company LLC';
const metaDesc = document.querySelector('meta[name="description"]');
if (metaDesc) metaDesc.setAttribute('content', 'Tomey General Company, LLC — builds, owns, supports and operates a range of ventures across specialty retail, food service, real estate, IT systems, publishing, and media.');
const ogTitle = document.querySelector('meta[property="og:title"]');
if (ogTitle) ogTitle.setAttribute('content', 'Tomey General Company LLC');
const ogDesc = document.querySelector('meta[property="og:description"]');
if (ogDesc) ogDesc.setAttribute('content', 'Tomey General Company, LLC — builds, owns, supports and operates a range of ventures across specialty retail, food service, real estate, IT systems, publishing, and media.');

// Load runtime configuration before rendering the app
async function initializeApp() {
  try {
    await loadRuntimeConfig();
    console.log('Runtime configuration loaded successfully');
  } catch (error) {
    console.warn(
      'Failed to load runtime configuration, using defaults:',
      error
    );
  }

  // Render the app
  createRoot(document.getElementById('root')!).render(<App />);
}

// Initialize the app
initializeApp();

