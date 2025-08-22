import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

const LoadingFallback = () => (
  <div className="w-full h-screen flex items-center justify-center bg-brand-background">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-primary"></div>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Suspense fallback={<LoadingFallback />}><Home /></Suspense>} />
          <Route path="tentang" element={<Suspense fallback={<LoadingFallback />}><About /></Suspense>} />
          <Route path="menu" element={<Suspense fallback={<LoadingFallback />}><Services /></Suspense>} />
          <Route path="galeri" element={<Suspense fallback={<LoadingFallback />}><Gallery /></Suspense>} />
          <Route path="kontak" element={<Suspense fallback={<LoadingFallback />}><Contact /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);