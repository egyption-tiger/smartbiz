import PageBanner from './PageBanner'
import SectionTitle from './SectionTitle'
import Button from './Button'

interface PagePlaceholderProps {
  title: string
  withBanner?: boolean // الرئيسية مالهاش بانر (هيبقى فيها Hero)
}

// Component مؤقت: هنمسحه لما كل الصفحات تتبني بجد
export default function PagePlaceholder({ title, withBanner = true }: PagePlaceholderProps) {
  return (
    <>
      {withBanner && <PageBanner title={title} />}

      {/* لو مفيش بانر نزوّد المسافة من فوق عشان الهيدر الثابت */}
      <section className={`min-h-[60vh] bg-white px-4 pb-20 ${withBanner ? 'pt-20' : 'pt-40'}`}>
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle
            subtitle="Demo"
            title={`${title} content`}
            description="Placeholder text until the real sections are built."
          />
          <div className="flex justify-center gap-4">
            <Button to="/contact">Primary</Button>
            <Button variant="light" arrow={false}>
              Light
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}