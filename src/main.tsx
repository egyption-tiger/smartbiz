import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// BrowserRouter: بيخلّي التطبيق يقرا رابط المتصفح ويغيّر الصفحة من غير reload
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* لازم يلف التطبيق كله عشان أي Component جواه يقدر يستخدم الـ routing */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)