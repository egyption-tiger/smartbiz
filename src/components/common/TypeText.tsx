import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'

interface TypeTextProps {
  text: string
  speed?: number // الزمن بين كل حرف (ms)
  delay?: number // تأخير قبل ما يبدأ الكتابة
  className?: string
}

export default function TypeText({ text, speed = 30, delay = 0, className = '' }: TypeTextProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.1)
  // count: عدد الحروف اللي اتكتبت لحد دلوقتي
  const [count, setCount] = useState(0)

  // لو المستخدم مفعّل تقليل الحركة نعرض النص كامل من غير تأثير
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!inView || reduced) return

    let interval = 0
    // نستنى الـ delay وبعدين نبدأ نزوّد حرف كل speed مللي ثانية
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            window.clearInterval(interval) // خلصنا: نوقف المؤقت
            return c
          }
          return c + 1
        })
      }, speed)
    }, delay)

    // cleanup: نلغي المؤقتات لو الـ Component اتمسح
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [inView, reduced, text, speed, delay])

  const shown = reduced ? text.length : count

  return (
    <span ref={ref} className={className}>
      {/* نص كامل لقارئات الشاشة (sr-only) عشان الكتابة التدريجية ماتلخبطهمش */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        {/* الباقي شفاف بس واخد مكانه: عشان الأسطر ماتقفزش وقت الكتابة */}
        <span className="opacity-0">{text.slice(shown)}</span>
      </span>
    </span>
  )
}