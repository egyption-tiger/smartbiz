import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

type Direction = 'left' | 'right' | 'up'

interface RevealProps {
  children: ReactNode
  direction?: Direction // الاتجاه اللي العنصر هييجي منه
  delay?: number // تأخير بالمللي ثانية (بنزوّده لكل كارت عشان يظهروا ورا بعض)
  className?: string
}

// الحالة قبل الظهور: شفاف ومزاح عن مكانه. Tailwind لازم يشوف الكلاسات كاملة فبنكتبها كده
const hidden: Record<Direction, string> = {
  left: '-translate-x-16 opacity-0',
  right: 'translate-x-16 opacity-0',
  up: 'translate-y-12 opacity-0',
}

export default function Reveal({ children, direction = 'up', delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      // transition-all: الحركة بتتم بنعومة بين الحالتين
      // motion-reduce: لو المستخدم مفعّل "تقليل الحركة" في جهازه بنلغي الحركة
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView ? 'translate-x-0 translate-y-0 opacity-100' : hidden[direction]
      } ${className}`}
    >
      {children}
    </div>
  )
}