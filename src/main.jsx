import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { BankProvider } from './state/BankContext.jsx';
import App from './App.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(<BrowserRouter><BankProvider><App /></BankProvider></BrowserRouter>);
