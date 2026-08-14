import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Navbar.jsx'
import Banner from './Banner.jsx'
import Homepage from './Homepage.jsx'
import CartContext from './CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <App/>
)
