import TopNav from '../components/TopNav.jsx'
import Hero from '../components/Hero.jsx'
import ComponentsPreview from '../components/ComponentsPreview.jsx'
import WhyAnonUI from '../components/WhyAnonUI.jsx'
import WhatsInside from '../components/WhatsInside.jsx'
import Footer from '../components/Footer.jsx'

export default function Landing({ dark, onToggleTheme }) {
  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#f7f7f5] text-[#16181a] dark:bg-[#0f1113] dark:text-[#f3f4f2]">
        <header className="px-4 pt-4 sm:px-6">
          <div className="mx-auto max-w-[1400px]">
            <TopNav dark={dark} onToggleTheme={onToggleTheme} />
          </div>
        </header>

        <main className="px-2 pb-6 pt-4 sm:px-4 sm:pt-6">
          <Hero />
          <ComponentsPreview />
          <WhyAnonUI />
          <WhatsInside />
          <Footer />
        </main>
      </div>
    </div>
  )
}
