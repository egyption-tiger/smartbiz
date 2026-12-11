// أرقام الشركة (ثابتة، فمش محتاجة جدول)
const stats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '350+', label: 'Projects Completed' },
  { value: '120+', label: 'Happy Clients' },
  { value: '25+', label: 'Expert Consultants' },
]

export default function Stats() {
  return (
    <section className="bg-brand py-14 text-white">
      {/* grid-cols-2 في الموبايل و4 في الديسكتوب */}
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-8 px-4 text-center lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-heading text-4xl font-bold sm:text-5xl">{stat.value}</p>
            <p className="mt-1 text-sm uppercase tracking-wide text-white/80">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}