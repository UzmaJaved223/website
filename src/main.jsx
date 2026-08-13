import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import CartContext from './components/Context/CartContext.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
      <ScrollToTop />
      <CartContext>
        <App />
        <Toaster
          toastOptions={{
            success: {
              style: {
                background: 'green',
              },
            },
            error: {
              style: {
                background: 'red',
              },
            },
          }}
        />
      </CartContext>
    </BrowserRouter>

  </StrictMode>
)
