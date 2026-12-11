import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Component بيرجّع الصفحة لأولها كل ما الرابط يتغير
// من غيره، لو نزلت لتحت وفتحت صفحة تانية هتفضل نازل
export default function ScrollToTop() {
  // useLocation بيرجّع معلومات الرابط الحالي، وإحنا محتاجين pathname بس
  const { pathname } = useLocation()

  // useEffect بيتنفذ كل ما pathname يتغير (الاعتماد [pathname])
  useEffect(() => {
    // 'instant' عشان نتفادى السكرول الناعم اللي حطيناه في CSS
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  // بيرجّع null لأنه ملوش شكل على الشاشة، دوره سلوك بس
  return null
}