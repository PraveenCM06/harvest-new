import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from  './auth/AuthContext';
import { LangProvider } from './i18n/LangContext';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
       <AuthProvider>
        <LangProvider>
          <App />
        </LangProvider>
       </AuthProvider>
    </BrowserRouter>
   </StrictMode>,
);
