import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';
import App from './app/App';
import { loadVoiceManifest } from './lib/voice';
import './index.css';

void loadVoiceManifest();

const Gallery = lazy(() => import('./math/Gallery'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {import.meta.env.DEV && location.search.includes('gallery') ? (
      <Suspense>
        <Gallery />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
