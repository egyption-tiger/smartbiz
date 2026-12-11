import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import DataBoundary from '../common/DataBoundary'
import Reveal from '../common/Reveal'
import SectionTitle from '../common/SectionTitle'
import { useTable } from '../../hooks/useTable'
import { getIcon } from '../../data/icons'
import type { Service } from '../../types/content'

export default function ServicesGrid() {
  // الداتا بتيجي من جدول services في Supabase
  const { data, loading, error } = useTable<Service>('services')

  return (
    <section className="bg-dark py-20 text-white">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionTitle
          subtitle="What we do"
          title="Our Best Services"
          description="Everything your company needs to plan, grow and stay ahead."
          light
        />

        <DataBoundary loading={loading} error={error} light>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((service, index) => {
              // نحوّل icon_key لأيقونة حقيقية، ولازم الاسم بحرف كبير عشان React يعتبره Component
              const Icon = getIcon(service.icon_key)
              return (
                // Reveal بقى أول عنصر في الـ map فالـ key بيتحط عليه
                // delay: كل كارت يتأخر 100ms عن اللي قبله، فيظهروا ورا بعض
                // (index % 3) بيعيد العدّ مع كل صف، عشان كروت الصف التاني ماتستناش كتير
                <Reveal key={service.id} delay={(index % 3) * 100} className="h-full">
                  <Link
                    to="/services"
                    className="group flex h-full gap-5 rounded-3xl border border-white/10 bg-dark-soft p-8 transition hover:-translate-y-1 hover:border-brand"
                  >
                    <Icon size={40} className="shrink-0 text-brand" />
                    <div>
                      <h3 className="font-heading text-xl font-bold">{service.title}</h3>
                      <p className="mt-2 text-sm text-white/60">{service.description}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase text-white/80 group-hover:text-brand">
                        Learn more <FiArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </DataBoundary>
      </div>
    </section>
  )
}