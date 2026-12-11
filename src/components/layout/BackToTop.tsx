import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'

export default function BackToTop() {
  // visible: هل نظهر الزرار؟ (بعد ما المستخدم ينزل 300px)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    onScroll() // نحسب الحالة أول ما الـ Component يظهر
    window.addEventListener('scroll', onScroll, { passive: true })
    // cleanup: نشيل المراقب لما الـ Component يتمسح
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      // behavior: 'smooth' بيخلّي الرجوع لفوق بحركة ناعمة
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      // fixed: ثابت في ركن الشاشة. لو مش ظاهر بنخليه شفاف ونمنع الضغط عليه
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center border border-white/20 bg-dark-soft text-white shadow-lg transition-all duration-300 hover:bg-brand ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <FiArrowUp size={20} />
    </button>
  )
}