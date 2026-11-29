import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'
import Nav from './components/Nav'
import { scrollToTop, useSmoothScroll } from './lib/scroll'
import Contatti from './pages/Contatti'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Servizi from './pages/Servizi'

const ease = [0.23, 1, 0.32, 1] as const

export default function App() {
  useSmoothScroll()
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenuto"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-paper focus:translate-y-0"
      >
        Vai al contenuto
      </a>
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, transform: 'translateY(14px)' }}
          animate={{
            opacity: 1,
            transform: 'translateY(0px)',
            transition: { duration: 0.42, ease },
            transitionEnd: { transform: 'none' },
          }}
          exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
        >
          <main id="contenuto">
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/servizi" element={<Servizi />} />
              <Route path="/contatti" element={<Contatti />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
      <MobileBar />
    </MotionConfig>
  )
}
