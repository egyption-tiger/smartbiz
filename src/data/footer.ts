import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import type { FooterLink, SocialLink } from '../types'

// بيانات الشركة المتكررة (رقم، عنوان، وصف)، بنغيّرها من مكان واحد
export const siteInfo = {
  about: 'Neque porttitor volutpat lorem tortor ipsum dolor sit amet consectetur adipiscing.',
  emergencyPhone: '02 (256) 256 025',
  phone: '02 (520) 2365 250',
  address: '62/B Norman Street Los Angeles, 90017',
}

// روابط الخدمات في عمود "Our Service"
export const footerServices: FooterLink[] = [
  { label: 'Customer Experience', path: '/services' },
  { label: 'Business Strategy', path: '/services' },
  { label: 'Leadership Development', path: '/services' },
  { label: 'Culture Change', path: '/services' },
  { label: 'Engineering & Optimization', path: '/services' },
  { label: 'Human Resource', path: '/services' },
]

// روابط الشريط السفلي (الصفحات اللي لسه مش موجودة بتروح للتواصل مؤقتاً)
export const footerBottomLinks: FooterLink[] = [
  { label: 'About us', path: '/about' },
  { label: 'Careers', path: '/contact' },
  { label: 'FAQ', path: '/contact' },
  { label: 'Cookie Policy', path: '/contact' },
]

// أيقونات التواصل الاجتماعي (غيّر الروابط لحساباتك لو عايز)
export const socialLinks: SocialLink[] = [
  { label: 'Facebook', href: 'https://facebook.com', icon: FaFacebookF },
  { label: 'Twitter', href: 'https://twitter.com', icon: FaTwitter },
  { label: 'Instagram', href: 'https://instagram.com', icon: FaInstagram },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: FaLinkedinIn },
]