import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WeddingInvitation from './InvitationCard'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <WeddingInvitation /> */}
    <WeddingInvitation />
  </StrictMode>,
)
