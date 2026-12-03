import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Vercel Analytics was removed: the site is hosted on Hostinger, where its
// /_vercel/insights endpoint does not exist. Use GA4 via GA_MEASUREMENT_ID instead.
createRoot(document.getElementById('root')!).render(<App />);
