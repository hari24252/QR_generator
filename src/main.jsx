import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Cart } from './formSamples/Cart'
import { UserDetails } from './formSamples/UserDetails'
// import './index.css'
// import "./QRcode.css"

// import { QRcode } from './QRcode.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserDetails/>
    {/* <Cart/> */}
    {/* <QRcode/> */}
    
  </StrictMode>
)
