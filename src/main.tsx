import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GlobalFonts } from './components/externalFontsImport';
import './index.css'
import LinkTree from '@/pages/LinkTree'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalFonts />
    <LinkTree />
  </StrictMode>,
)
