import { FiMail, FiMapPin, FiPhoneCall } from 'react-icons/fi'
import PageBanner from '../components/common/PageBanner'
import SectionTitle from '../components/common/SectionTitle'
import ContactForm from '../components/common/ContactForm'
import { siteInfo } from '../data/footer'

// كروت بيانات التواصل: مصفوفة + map بدل تكرار الكود 3 مرات
// الأيقونة بنخزّنها كـ Component جوه الكائن
const cards = [
  { icon: FiPhoneCall, label: 'Phone', value: siteInfo.phone },
  { icon: FiMail, label: 'Email', value: 'info@smartbiz.com' },
  { icon: FiMapPin, label: 'Address', value: siteInfo.address },
]

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact Us" />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4">
          <SectionTitle
            subtitle="Get in touch"
            title="We Would Love to Hear From You"
            description="Send us a message and our team will reply as soon as possible."
          />

          {/* كروت البيانات */}
          <div className="grid gap-6 md:grid-cols-3">
            {cards.map((card) => {
              // لازم الاسم بحرف كبير عشان React يعتبره Component
              const Icon = card.icon
              return (
                <div key={card.label} className="rounded-xl bg-gray-50 p-8 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-dark">{card.label}</h3>
                  <p className="mt-1 text-sm text-gray-500">{card.value}</p>
                </div>
              )
            })}
          </div>

          {/* الفورم (نفس الـ Component بتاع الرئيسية، بس بخلفية فاتحة dark={false}) وجنبه الخريطة */}
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <ContactForm dark={false} />

            {/* iframe من Google Maps: الرابط ده بيشتغل من غير API key */}
            <iframe
              title="SmartBiz location"
              src="https://www.google.com/maps?q=62+Norman+Street+Los+Angeles&output=embed"
              loading="lazy"
              className="h-80 w-full rounded-xl border-0 lg:h-full lg:min-h-[400px]"
            />
          </div>
        </div>
      </section>
    </>
  )
}