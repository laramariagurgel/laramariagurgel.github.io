import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './pages/App/App.jsx';
import Project from './pages/Project/Project.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projeto/:id" element={<Project />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);