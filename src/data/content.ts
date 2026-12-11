import {
  FiBriefcase, FiClipboard, FiHeart, FiSearch, FiSettings,
  FiShield, FiTarget, FiTrendingUp, FiUsers, FiZap,
} from 'react-icons/fi'
import type {
  Brand, Post, ProcessStep, Project, Service, TeamMember, Testimonial,
} from '../types'

// كل مصفوفة هنا بتغذّي قسم في الموقع، والـ Component بيعمل map عليها.
// لتغيير محتوى الموقع، بنعدّل هنا بس من غير ما نلمس الـ Components.

export const services: Service[] = [
  { id: 1, title: 'Business Strategy', description: 'We help you shape a clear plan and reach your market goals.', icon: FiTarget },
  { id: 2, title: 'Customer Experience', description: 'Improve every touchpoint your customers have with your brand.', icon: FiUsers },
  { id: 3, title: 'Leadership Development', description: 'Build strong leaders who can drive your company forward.', icon: FiBriefcase },
  { id: 4, title: 'Culture Change', description: 'Create a healthier and more productive workplace culture.', icon: FiHeart },
  { id: 5, title: 'Engineering & Optimization', description: 'Streamline operations and cut unnecessary costs.', icon: FiSettings },
  { id: 6, title: 'Human Resource', description: 'Hiring, training and retention strategies that work.', icon: FiShield },
]

// الصور من picsum مؤقتاً، وبنستبدلها بصورك في public/images بعدين
export const projects: Project[] = [
  { id: 1, title: 'Market Expansion Plan', category: 'Business Strategy', image: 'https://picsum.photos/seed/sb-project1/800/600' },
  { id: 2, title: 'Financial Restructuring', category: 'Financial', image: 'https://picsum.photos/seed/sb-project2/800/600' },
  { id: 3, title: 'Brand Positioning', category: 'Marketing', image: 'https://picsum.photos/seed/sb-project3/800/600' },
  { id: 4, title: 'Growth Roadmap', category: 'Business Strategy', image: 'https://picsum.photos/seed/sb-project4/800/600' },
  { id: 5, title: 'Cost Optimization', category: 'Financial', image: 'https://picsum.photos/seed/sb-project5/800/600' },
  { id: 6, title: 'Digital Transformation', category: 'Marketing', image: 'https://picsum.photos/seed/sb-project6/800/600' },
]

export const team: TeamMember[] = [
  { id: 1, name: 'Daniel Carter', role: 'CEO & Founder', image: 'https://picsum.photos/seed/sb-team1/600/700' },
  { id: 2, name: 'Sophia Miller', role: 'Head of Strategy', image: 'https://picsum.photos/seed/sb-team2/600/700' },
  { id: 3, name: 'James Walker', role: 'Senior Consultant', image: 'https://picsum.photos/seed/sb-team3/600/700' },
  { id: 4, name: 'Olivia Brown', role: 'Financial Advisor', image: 'https://picsum.photos/seed/sb-team4/600/700' },
]

export const testimonials: Testimonial[] = [
  { id: 1, name: 'Michael Scott', role: 'CEO, Dunder Group', rating: 5, text: 'SmartBiz changed how we plan. Our revenue grew in the first quarter.' },
  { id: 2, name: 'Emma Davis', role: 'Founder, Bright Co', rating: 5, text: 'Professional team with real results. Highly recommended.' },
  { id: 3, name: 'Robert Wilson', role: 'COO, Nova Systems', rating: 4, text: 'Clear advice and great communication from day one.' },
]

export const posts: Post[] = [
  { id: 1, title: '5 Ways to Grow Your Small Business', category: 'Business', author: 'Admin', date: '2026-11-02', image: 'https://picsum.photos/seed/sb-post1/800/500', excerpt: 'Simple and proven steps to grow without big budgets.' },
  { id: 2, title: 'How to Build a Strong Company Culture', category: 'Culture', author: 'Admin', date: '2026-11-15', image: 'https://picsum.photos/seed/sb-post2/800/500', excerpt: 'Culture is built daily. Here is where to start.' },
  { id: 3, title: 'Financial Planning for Startups', category: 'Finance', author: 'Admin', date: '2026-11-28', image: 'https://picsum.photos/seed/sb-post3/800/500', excerpt: 'Avoid the most common money mistakes in year one.' },
]

export const brands: Brand[] = [
  { id: 1, name: 'Brand One', logo: 'https://placehold.co/200x80?text=Brand+1' },
  { id: 2, name: 'Brand Two', logo: 'https://placehold.co/200x80?text=Brand+2' },
  { id: 3, name: 'Brand Three', logo: 'https://placehold.co/200x80?text=Brand+3' },
  { id: 4, name: 'Brand Four', logo: 'https://placehold.co/200x80?text=Brand+4' },
  { id: 5, name: 'Brand Five', logo: 'https://placehold.co/200x80?text=Brand+5' },
]

export const processSteps: ProcessStep[] = [
  { id: 1, title: 'Research', description: 'We study your market and your goals.', icon: FiSearch },
  { id: 2, title: 'Planning', description: 'We build a clear step-by-step strategy.', icon: FiClipboard },
  { id: 3, title: 'Execution', description: 'We put the plan into action with your team.', icon: FiZap },
  { id: 4, title: 'Results', description: 'We measure, review and improve.', icon: FiTrendingUp },
]