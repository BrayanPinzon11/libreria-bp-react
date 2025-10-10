import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './main.css'
import App from './App.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Aside from './components/Aside.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <main className="grid-container">
      <Aside />
      <App />
    </main>
    <Footer />
  </StrictMode>,
)
