import { useEffect, useRef, useState } from 'react'

// بيرجّع ref نحطه على أي عنصر، و inView بتبقى true أول ما العنصر يظهر في الشاشة
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // IntersectionObserver: API في المتصفح بيبلّغنا لما عنصر يدخل الشاشة
    // أحسن من scroll event لأنه مش بيتنفذ مع كل حركة سكرول (أداء أفضل)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect() // بنوقف المراقبة: التأثير بيحصل مرة واحدة بس
        }
      },
      { threshold }, // threshold: نسبة العنصر اللي لازم تبان عشان نعتبره ظهر
    )
    observer.observe(el)

    // cleanup لما الـ Component يتمسح
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}