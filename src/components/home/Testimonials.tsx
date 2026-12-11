import { FaStar } from 'react-icons/fa'
import DataBoundary from '../common/DataBoundary'
import Slider from '../common/Slider'
import SectionTitle from '../common/SectionTitle'
import { useTable } from '../../hooks/useTable'
import type { Testimonial } from '../../types/content'

// rating مخزّن كنص في الجدول، فبنحوّله لرقم من 1 لـ 5 (والافتراضي 5)
const toRating = (value: string | null) => Math.min(5, Math.max(1, Number(value) || 5))

export default function Testimonials() {
  const { data, loading, error } = useTable<Testimonial>('testimonials')

  return (
    <section className="overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionTitle subtitle="Testimonials" title="What Our Clients Say" />

        <DataBoundary loading={loading} error={error}>
          {/* الـ Slider بياخد الكروت كأبناء ويتولى الحركة والأسهم والنقط */}
          <Slider maxPerView={2}>
            {data.map((item) => {
              const rating = toRating(item.rating)
              return (
                <figure
                  key={item.id}
                  className="h-full rounded-xl border border-brand/20 bg-brand/10 p-8 text-center"
                >
                  <div
                    className="mb-4 flex justify-center gap-1 text-amber-400"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {Array.from({ length: rating }, (_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <blockquote className="text-gray-600">{item.text}</blockquote>
                  <figcaption className="mt-5">
                    <p className="font-heading text-lg font-bold text-dark">{item.name}</p>
                    <p className="text-xs font-semibold uppercase text-brand">{item.role}</p>
                  </figcaption>
                </figure>
              )
            })}
          </Slider>
        </DataBoundary>
      </div>
    </section>
  )
}