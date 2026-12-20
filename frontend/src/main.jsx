import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App.jsx';
import './style.css';
createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><Routes>
    <Route path="/" element={<App />} />
    <Route path="/dev" element={<App environment="dev" />} />
    <Route path="/prod" element={<App environment="prod" />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></BrowserRouter></React.StrictMode>
);
