import { Link } from 'react-router-dom'

// مسارات صور اللوجو (الملفات جوه public/images)
// في Vite ملفات public بتتقدّم من أول الرابط، فالمسار بيبدأ بـ / من غير كلمة public
const LOGO_LIGHT = '/images/home/images01.png' // نص أبيض: للخلفيات السودا (الهيدر في الرئيسية والفوتر)
const LOGO_DARK = '/images/about/images13.png' // نص أسود: للكبسولة البيضا في باقي الصفحات

interface LogoProps {
  light?: boolean // true للخلفيات السودا
}

export default function Logo({ light = false }: LogoProps) {
  return (
    <Link to="/" aria-label="SmartBiz Home" className="block shrink-0">
      <img
        src={light ? LOGO_LIGHT : LOGO_DARK}
        alt="SmartBiz"
        // h-9: ارتفاع ثابت، w-auto: العرض تلقائي عشان النسبة ما تتشوهش
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  )
}