import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import Index from './pages/App';

const root = createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <Index />
  </React.StrictMode>
);
