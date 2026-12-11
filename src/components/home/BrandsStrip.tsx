import DataBoundary from '../common/DataBoundary'
import SectionTitle from '../common/SectionTitle'
import { useTable } from '../../hooks/useTable'
import { imageUrl } from '../../lib/storage'
import type { Brand } from '../../types/content'

export default function BrandsStrip() {
  const { data, loading, error } = useTable<Brand>('brands')
  // بنكرّر القائمة مرتين عشان الشريط يلف من غير فراغ لما يوصل لنصه
  const loop = [...data, ...data]

  return (
    <section className="overflow-hidden bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionTitle
          subtitle="Our satisfied company"
          title="Worldwide Trusted"
          description="Companies from all over the world rely on our advice."
        />
      </div>

      <DataBoundary loading={loading} error={error}>
        {/* w-max: الشريط ياخد عرض محتواه كله، والحركة بتسحبه لليسار */}
        {/* hover: الحركة بتقف لما الماوس فوقه، و motion-reduce بيلغيها لمن يفضّل من غير حركة */}
        <ul className="flex w-max animate-marquee items-center gap-16 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((brand, i) => (
            // aria-hidden للنسخة المكررة عشان قارئ الشاشة ما يقراش اللوجوهات مرتين
            <li key={`${brand.id}-${i}`} aria-hidden={i >= data.length}>
              <img
                src={imageUrl(brand.logo_url)}
                alt={brand.name}
                loading="lazy"
                className="h-10 w-auto max-w-none opacity-60 transition-opacity hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </DataBoundary>
    </section>
  )
}