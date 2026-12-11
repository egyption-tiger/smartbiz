import type { IconType } from 'react-icons'
import {
  FiBookOpen,
  FiBriefcase,
  FiCircle,
  FiDollarSign,
  FiGift,
  FiGitMerge,
  FiMessageCircle,
  FiPieChart,
  FiPlay,
  FiUserPlus,
  FiUsers,
} from 'react-icons/fi'

// جدول Supabase بيخزّن اسم الأيقونة كنص (icon_key)، وهنا بنحوّله لأيقونة حقيقية
// Record<string, IconType>: مفتاحه نص وقيمته Component أيقونة
const iconMap: Record<string, IconType> = {
  process: FiBriefcase,
  finance: FiDollarSign,
  learning: FiBookOpen,
  merger: FiGitMerge,
  people: FiUsers,
  benefit: FiGift,
  signup: FiUserPlus,
  discuss: FiMessageCircle,
  budget: FiPieChart,
  start: FiPlay,
}

// لو الاسم مش موجود أو فاضي بنرجّع أيقونة دايرة افتراضية بدل ما الموقع يقع
export function getIcon(key: string | null | undefined): IconType {
  return (key && iconMap[key]) || FiCircle
}