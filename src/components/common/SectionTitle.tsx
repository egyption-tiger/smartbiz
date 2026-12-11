import TypeText from './TypeText'

interface SectionTitleProps {
  subtitle: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
}: SectionTitleProps) {
  const isCenter = align === 'center'

  return (
    <div className={`mb-10 max-w-2xl ${isCenter ? 'mx-auto text-center' : ''}`}>
      <p
        className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        {subtitle}
        {!isCenter && <span className="h-0.5 w-8 bg-brand" />}
      </p>

      <h2
        className={`mt-3 font-heading text-3xl font-bold sm:text-4xl ${
          light ? 'text-white' : 'text-dark'
        }`}
      >
        {/* العنوان بيتكتب لما القسم يظهر */}
        <TypeText text={title} />
      </h2>

      {description && (
        <p className={`mt-4 leading-relaxed ${light ? 'text-white/70' : 'text-gray-500'}`}>
          {/* الوصف بيبدأ بعد العنوان بـ 400ms وأسرع منه */}
          <TypeText text={description} delay={400} speed={15} />
        </p>
      )}
    </div>
  )
}