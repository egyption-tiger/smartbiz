import Button from '../common/Button'
import ContactForm from '../common/ContactForm'
import { images } from '../../data/images'

export default function Hero() {
  return (
    // relative + overflow-hidden: عشان الصورة والطبقة السودا تتموضع جوه القسم
    // pt-28: مسافة من فوق عشان الهيدر ثابت (fixed)
    <section className="relative flex min-h-screen items-center overflow-hidden bg-dark pb-16 pt-28 text-white">
      {/* صورة الخلفية: alt فاضي لأنها ديكور بس */}
      <img src={images.heroBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {/* طبقة سودا شفافة فوق الصورة عشان النص يبان */}
      <div aria-hidden="true" className="absolute inset-0 bg-dark/60" />

      {/* relative: عشان المحتوى يظهر فوق الصورة والطبقة */}
      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-10 px-4 lg:grid-cols-2">
        <div>
          <h1 className="font-heading text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
            We are the best agency to improve your deals.
          </h1>
          <p className="mt-5 max-w-lg text-white/80">
            It can also refer to the activities involved in running an organization, including
            buying, selling, and various other operations.
          </p>
          <div className="mt-8">
            <Button to="/about" variant="light">
              Let’s work together
            </Button>
          </div>
        </div>

        {/* كارت الفورم: backdrop-blur بيعمل تأثير زجاج مغبّش */}
        <div className="rounded-xl bg-dark/60 p-6 backdrop-blur-sm lg:ml-auto lg:w-full lg:max-w-md">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}