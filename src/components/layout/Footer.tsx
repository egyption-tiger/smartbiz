import { Link } from 'react-router-dom'
import Logo from '../common/Logo'
import NewsletterForm from './NewsletterForm'
import {
  footerBottomLinks,
  footerServices,
  siteInfo,
  socialLinks,
} from '../../data/footer'

// ستايل عنوان كل عمود، متعرّف مرة واحدة ومتكرر في 4 أماكن
const headingClass = 'mb-5 font-heading text-lg font-semibold uppercase text-white'

export default function Footer() {
  // السنة الحالية تلقائياً، فالفوتر مايحتاجش تعديل كل سنة
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark text-sm text-white/70">
      {/* الجزء العلوي: شبكة أعمدة (1 في الموبايل، 2 في التابلت، 4 في الديسكتوب) */}
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* العمود 1: اللوجو ونبذة وتليفون الطوارئ */}
        <div>
          <Logo light />
          <p className="mt-5 leading-relaxed">{siteInfo.about}</p>
          <p className="mt-6 text-white">Emergency</p>
          <a
            href={`tel:${siteInfo.emergencyPhone.replace(/[^\d+]/g, '')}`}
            className="font-heading text-xl font-bold text-white hover:text-brand"
          >
            {siteInfo.emergencyPhone}
          </a>
        </div>

        {/* العمود 2: الخدمات، بنعمل map على المصفوفة بدل ما نكرر الكود */}
        <div>
          <h3 className={headingClass}>Our Service</h3>
          <ul className="space-y-3">
            {footerServices.map((service) => (
              <li key={service.label}>
                <Link to={service.path} className="transition-colors hover:text-brand">
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* العمود 3: بيانات التواصل */}
        <div>
          <h3 className={headingClass}>Contact Us</h3>
          <p className="font-semibold text-white">Phone</p>
          <p className="mb-5 mt-1">{siteInfo.phone}</p>
          <p className="font-semibold text-white">Location</p>
          <p className="mt-1">{siteInfo.address}</p>
        </div>

        {/* العمود 4: النيوزليتر والسوشيال */}
        <div>
          <h3 className={headingClass}>Newsletter</h3>
          <NewsletterForm />

          <h3 className="mb-4 mt-8 font-heading text-sm font-semibold uppercase text-white">
            Follow Us
          </h3>
          <ul className="flex gap-4">
            {socialLinks.map((social) => {
              // لازم نحط الأيقونة في متغير بحرف كبير عشان React يعتبره Component
              const Icon = social.icon
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    // noreferrer: أمان وخصوصية عند فتح رابط خارجي في تاب جديد
                    rel="noreferrer"
                    aria-label={social.label}
                    className="transition-colors hover:text-brand"
                  >
                    <Icon size={16} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* الشريط السفلي: حقوق النشر وروابط سريعة */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 py-5 text-xs sm:flex-row">
          <p>Copyright © {year} SmartBiz. All Rights Reserved.</p>
          <ul className="flex flex-wrap gap-5">
            {footerBottomLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path} className="transition-colors hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}