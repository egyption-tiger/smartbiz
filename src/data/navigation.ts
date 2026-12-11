// type import: بنستورد النوع بس (بيتمسح وقت البناء)، والقالب بتاعنا بيطلب كده
import type { NavItem } from '../types'

// مصفوفة بيانات المنيو. الـ Header هيعمل map عليها بدل ما نكرر الكود
// ملحوظة: عناصر Home و Services الفرعية تقديرية، عدّلها لما تشوف الموقع الأصلي
export const navItems: NavItem[] = [
  { label: 'Home', path: '/', children: [{ label: 'Home One', path: '/' }] },
  { label: 'About', path: '/about' },
  {
    label: 'Pages',
    path: '#', // مفيش صفحة باسم Pages، هو بس قايمة منسدلة
    children: [
      { label: 'Projects', path: '/projects' },
      { label: 'Team', path: '/team' },
    ],
  },
  {
    label: 'Services',
    path: '/services',
    children: [{ label: 'All Services', path: '/services' }],
  },
  {
    label: 'News',
    path: '/news',
    children: [
      { label: 'News', path: '/news' },
      { label: 'News Carousel', path: '/news-carousel' },
      { label: 'News Details', path: '/news-details' },
    ],
  },
  { label: 'Contact', path: '/contact' },
]