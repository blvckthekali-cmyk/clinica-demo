import { ChatWidgetProvider } from './lib/chat-widget.jsx'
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

export default function App({ config }) {
  const { clinica, inicial, ciudad, kicker, titular, servicios, chatServicios, reactivacion } =
    config

  return (
    <ChatWidgetProvider>
      <DemoBanner clinica={clinica} />
      <Header clinica={clinica} inicial={inicial} />

      <main>
        <Hero clinica={clinica} kicker={kicker} titular={titular} />
        <AdvantagesStrip />
        <Services servicios={servicios} />
        <WhyUs ciudad={ciudad} />
        <Reactivation clinica={clinica} reactivacion={reactivacion} />
        <About clinica={clinica} />
        <ChatSection clinica={clinica} ciudad={ciudad} chatServicios={chatServicios} />
      </main>

      <Footer clinica={clinica} ciudad={ciudad} inicial={inicial} />

      {/* Burbuja flotante del chat (comparte estado con los botones "Pedir cita") */}
      <ChatBubble clinica={clinica} ciudad={ciudad} chatServicios={chatServicios} />
    </ChatWidgetProvider>
  )
}
