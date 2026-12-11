import { Outlet } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'
import Header from './Header'
import Footer from './Footer'
import BackToTop from './BackToTop'
import CustomCursor from '../common/CustomCursor'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <CustomCursor />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}