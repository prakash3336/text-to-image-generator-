import { createRoot } from 'react-dom/client' 
import { BrowserRouter } from 'react-router-dom'     // ✅ correct Tailwind file
import App from './App.jsx'
import './App.css' 
import AppContextProvider from './context/Appcontext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <AppContextProvider>
      <App />
  </AppContextProvider>
  </BrowserRouter>
)
