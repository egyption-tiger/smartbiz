import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // (pointer: fine) يعني فيه ماوس. في الموبايل مفيش كيرسر فمش بنشغّل حاجة
    if (!window.matchMedia('(pointer: fine)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    // مكان الماوس الحقيقي ومكان الدايرة (الدايرة بتلحق الماوس بتأخير)
    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let scale = 1
    let frame = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.opacity = '1'
      ring.style.opacity = '1'
      // النقطة بتتحرك مع الماوس فوراً
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`

      // لو الماوس فوق رابط أو زرار أو حقل نكبّر الدايرة
      const target = e.target as HTMLElement
      scale = target.closest('a, button, input, textarea') ? 1.6 : 1
    }

    // requestAnimationFrame: بتشتغل 60 مرة في الثانية، والدايرة بتقرّب من الماوس 15% كل مرة
    // ده اللي بيدّي إحساس السلاسة (lerp = linear interpolation)
    const animate = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
      frame = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    frame = requestAnimationFrame(animate)

    // cleanup: نشيل المراقب ونوقف الأنيميشن
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      {/* fixed + pointer-events-none: فوق الصفحة ومش بيمنع الضغط على اللي تحته */}
      {/* opacity-0 لحد ما الماوس يتحرك أول مرة */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 rounded-full border border-brand opacity-0"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-brand opacity-0"
      />
    </>
  )
}