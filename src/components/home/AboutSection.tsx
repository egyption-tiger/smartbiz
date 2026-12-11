import { FiCheck } from 'react-icons/fi'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import SectionTitle from '../common/SectionTitle'
import { images } from '../../data/images'

// نقاط القائمة (ثابتة، فمش محتاجة جدول)
const points = [
  'Strategic Advisers for Excellence',
  'Persuasive Ideas for Growth',
  'Down to Earth Consulting',
  'Cut Through Noise to Find Clarity',
]

export default function AboutSection() {
  return (
    <section className="overflow-hidden bg-white py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 lg:grid-cols-2">
        {/* الصورة بتدخل من الشمال */}
        <Reveal direction="left">
          {/* الصورة بشكل blob: radius بقيم مختلفة لكل ركن بيعمل شكل عضوي */}
          <div className="relative mx-auto w-full max-w-md">
            <span aria-hidden="true" className="absolute -bottom-4 -left-4 h-28 w-28 rounded-full bg-brand/20" />
            <img
              src={images.aboutMain}
              alt="Business consultant"
              loading="lazy"
              className="relative aspect-square w-full rounded-[60%_40%_55%_45%/50%_55%_45%_50%] object-cover"
            />
          </div>
        </Reveal>

        {/* النص بيدخل من اليمين */}
        <Reveal direction="right">
          <div>
            <SectionTitle
              subtitle="About us"
              title="We help you grow your business with smart ideas"
              description="Our team of experienced advisers works side by side with you to find the best path for your company, from the first idea to long term success."
              align="left"
            />
            <ul className="mb-8 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3 font-semibold text-dark">
                  <FiCheck className="shrink-0 text-brand" />
                  {point}
                </li>
              ))}
            </ul>
            <Button to="/about">Find out more</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}