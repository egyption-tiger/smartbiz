import { Children, useEffect, useState, type ReactNode } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

interface SliderProps {
  children: ReactNode
  maxPerView?: number // أقصى عدد كروت ظاهرة مرة واحدة في الشاشات الكبيرة
  autoplay?: number // الزمن بين كل حركة (ms)، و 0 يلغي التشغيل التلقائي
}

// الموبايل كارت واحد، ومن 768px وطالع بنعرض maxPerView
const getPerView = (max: number) => (window.innerWidth >= 768 ? max : 1)

export default function Slider({ children, maxPerView = 2, autoplay = 5000 }: SliderProps) {
  // Children.toArray بيحوّل الأبناء لمصفوفة نقدر نعدّها ونعمل عليها map
  const slides = Children.toArray(children)

  const [perView, setPerView] = useState(() => getPerView(maxPerView))
  const [index, setIndex] = useState(0) // رقم أول كارت ظاهر
  const [paused, setPaused] = useState(false) // true لما الماوس فوق السلايدر

  // نعيد حساب عدد الكروت لما حجم الشاشة يتغير
  useEffect(() => {
    const onResize = () => setPerView(getPerView(maxPerView))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [maxPerView])

  // آخر موضع ممكن نوصله (لو عندنا 3 كروت وبنعرض 2 يبقى 1)
  const maxIndex = Math.max(0, slides.length - perView)
  // current: بنقصّ الموضع لو الشاشة اتغيرت واتصغر الحد الأقصى
  const current = Math.min(index, maxIndex)

  const next = () => setIndex(current >= maxIndex ? 0 : current + 1) // من الآخر نرجع للأول
  const prev = () => setIndex(current <= 0 ? maxIndex : current - 1) // من الأول نروح للآخر

  // التشغيل التلقائي: مؤقت بيتحرك كل autoplay مللي ثانية
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!autoplay || paused || reduced || maxIndex === 0) return

    const id = window.setInterval(() => {
      // نستخدم الصيغة الدالّة عشان نقرا أحدث قيمة من غير ما نعيد إنشاء المؤقت
      setIndex((i) => {
        const safe = Math.min(i, maxIndex)
        return safe >= maxIndex ? 0 : safe + 1
      })
    }, autoplay)

    // cleanup: نلغي المؤقت لما الـ Component يتمسح أو الاعتماديات تتغير
    return () => window.clearInterval(id)
  }, [autoplay, paused, maxIndex])

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* overflow-hidden: يقص الكروت اللي برّه الإطار */}
      <div className="overflow-hidden">
        {/* الشريط الطويل: بنحرّكه بـ translateX بنسبة من عرضه */}
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
        >
          {slides.map((slide, i) => (
            // flexBasis: كل كارت ياخد 100/perView % من العرض، و px-3 هي المسافة بين الكروت
            <div key={i} className="shrink-0 px-3" style={{ flexBasis: `${100 / perView}%` }}>
              {slide}
            </div>
          ))}
        </div>
      </div>

      {/* الأسهم والنقط بتظهر بس لو فيه أكتر من موضع */}
      {maxIndex > 0 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-dark transition-colors hover:bg-brand hover:text-white"
          >
            <FiChevronLeft size={20} />
          </button>

          {/* نقطة لكل موضع، والنشطة أطول وملوّنة */}
          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current}
                className={`h-2.5 rounded-full transition-all ${
                  i === current ? 'w-8 bg-brand' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-dark transition-colors hover:bg-brand hover:text-white"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}