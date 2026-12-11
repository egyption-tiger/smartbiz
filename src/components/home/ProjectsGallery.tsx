import { useState } from 'react'
import DataBoundary from '../common/DataBoundary'
import Reveal from '../common/Reveal'
import SectionTitle from '../common/SectionTitle'
import { useTable } from '../../hooks/useTable'
import { imageUrl } from '../../lib/storage'
import type { Project } from '../../types/content'

export default function ProjectsGallery() {
  const { data, loading, error } = useTable<Project>('projects')
  // الفلتر النشط حالياً ("All" يعرض كل المشاريع)
  const [active, setActive] = useState('All')

  // أزرار الفلتر بتتولّد من بيانات الجدول: Set بيشيل التكرار، والـ filter بيشيل القيم الفاضية
  const categories = [
    'All',
    ...new Set(data.map((p) => p.category).filter((c): c is string => Boolean(c))),
  ]

  const visible = active === 'All' ? data : data.filter((p) => p.category === active)

  return (
    <section className="overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionTitle
          subtitle="Our projects"
          title="Latest Works We Have Done"
          description="A selection of the projects we are proud of."
        />

        <DataBoundary loading={loading} error={error}>
          {/* أزرار الفلتر بتطلع من تحت مرة واحدة */}
          <Reveal>
            <div className="mb-10 flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  aria-pressed={active === category}
                  className={`rounded px-5 py-2 text-xs font-semibold transition-colors ${
                    active === category
                      ? 'bg-brand text-white'
                      : 'bg-gray-100 text-dark hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => (
              // الـ key على Reveal لأنه أول عنصر في الـ map
              // (index % 3): كل صف يبدأ العدّ من جديد، فالتأخير مايزيدش كتير
              <Reveal key={project.id} delay={(index % 3) * 100}>
                <article className="group relative overflow-hidden rounded-lg">
                  <img
                    src={imageUrl(project.image_url)}
                    alt={project.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-x-4 bottom-4 bg-white p-4 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
                      {project.category}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-dark">{project.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </DataBoundary>
      </div>
    </section>
  )
}