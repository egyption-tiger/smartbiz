import DataBoundary from '../common/DataBoundary'
import Reveal from '../common/Reveal'
import SectionTitle from '../common/SectionTitle'
import { useTable } from '../../hooks/useTable'
import { getIcon } from '../../data/icons'
import type { ProcessStep } from '../../types/content'

// شكل مثمّن (8 أضلاع) بنقص بيه المربع بـ clip-path
const octagon = 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'

export default function WorkingProcess() {
  const { data, loading, error } = useTable<ProcessStep>('process_steps')

  return (
    <section className="overflow-hidden bg-gray-50 py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionTitle subtitle="How we work" title="Our Working Process" />

        <DataBoundary loading={loading} error={error}>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {data.map((step, index) => {
              const Icon = getIcon(step.icon_key)
              return (
                // الخطوات الأربعة بتظهر ورا بعض (كل واحدة بعد اللي قبلها بـ 150ms)
                <Reveal key={step.id} delay={index * 150}>
                  <div className="text-center">
                    <div
                      className="mx-auto flex h-24 w-24 items-center justify-center bg-brand text-white"
                      style={{ clipPath: octagon }}
                    >
                      <Icon size={36} />
                    </div>
                    {/* رقم الخطوة: index بيبدأ من 0 فبنزوّد 1 */}
                    <p className="mt-5 text-xs font-bold uppercase tracking-widest text-brand">
                      Step 0{index + 1}
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-bold text-dark">{step.title}</h3>
                    <p className="mt-2 text-sm text-gray-500">{step.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </DataBoundary>
      </div>
    </section>
  )
}