import { ChatWidgetProvider } from './lib/chat-widget.jsx'
import { useSmoothScroll } from './lib/smooth-scroll.js'
import DemoBanner from './components/DemoBanner.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import AdvantagesStrip from './components/AdvantagesStrip.jsx'
import Services from './components/Services.jsx'
import WhyUs from './components/WhyUs.jsx'
import Reactivation from './components/Reactivation.jsx'
import About from './components/About.jsx'
import ChatSection from './components/ChatSection.jsx'
import Footer from './components/Footer.jsx'
import ChatBubble from './components/ChatBubble.jsx'

// El idioma y la personalización llegan por contexto (LanguageProvider en
// main.jsx); cada componente lee lo que necesita con useLang().
export default function App() {
  useSmoothScroll()

  return (
    <ChatWidgetProvider>
      <DemoBanner />
      <Header />

      <main>
        <Hero />
        <AdvantagesStrip />
        <Services />
        <WhyUs />
        <Reactivation />
        <About />
        <ChatSection />
      </main>

      <Footer />

      {/* Burbuja flotante del chat (comparte estado con los botones "Pedir cita") */}
      <ChatBubble />
    </ChatWidgetProvider>
  )
}
