import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import CartContextProvider from './Componets/Pages/CartContextProvider.jsx';
import WishlistContextProvider from './Componets/Pages/WishlistContextProvider.jsx';
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartContextProvider>
        <WishlistContextProvider>
          <App />
        </WishlistContextProvider>
      </CartContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);