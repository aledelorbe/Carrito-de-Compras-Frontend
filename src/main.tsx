import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import {CarritoProvider } from './Context/carritoContext.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <CarritoProvider>
            <App />
        </CarritoProvider>
    </StrictMode>,
)
