import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Team from './pages/Team'
import Services from './pages/Services'
import News from './pages/News'
import NewsDetails from './pages/NewsDetails'
import NewsCarousel from './pages/NewsCarousel'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/team" element={<Team />} />
        <Route path="/services" element={<Services />} />
        <Route path="/news" element={<News />} />
        <Route path="/news-carousel" element={<NewsCarousel />} />
        {/* :id مسار متغير: /news/1 و /news/2... كلهم بيفتحوا نفس الصفحة بمقال مختلف */}
        <Route path="/news/:id" element={<NewsDetails />} />
        {/* الرابط اللي في المنيو (من غير id) بيعرض أول مقال */}
        <Route path="/news-details" element={<NewsDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App