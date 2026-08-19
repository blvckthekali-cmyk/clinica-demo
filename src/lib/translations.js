// ===========================================================================
//  i18n — traducciones ES / EN / CA
//
//  Todo el texto de la web vive aquí. Los iconos (independientes del idioma)
//  se mantienen aparte en SERVICE_ICONS y se inyectan en getContent().
//  Interpolación: {clinica}, {ciudad} (texto plano se resuelve aquí;
//  las plantillas del chat se resuelven en runtime con fmt()).
// ===========================================================================

import {
  Sparkles,
  Zap,
  Flower2,
  ClipboardCheck,
  Smile,
  Gem,
  HandHeart,
  Activity,
  Waves,
} from 'lucide-react'

export const LANGS = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ca', label: 'CA', name: 'Català' },
]

const DEFAULT_LANG = 'es'

export function normalizeLang(value) {
  const v = (value || '').toLowerCase().trim()
  return LANGS.some((l) => l.code === v) ? v : DEFAULT_LANG
}

// Reemplaza {clave} por su valor. Sirve tanto para texto plano como para
// plantillas del chat resueltas en runtime.
export function fmt(template, vars = {}) {
  return String(template).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m))
}

// Iconos por sector (mismos en todos los idiomas), en el orden de los servicios.
const SERVICE_ICONS = {
  estetica: [Sparkles, Zap, Flower2, ClipboardCheck],
  dental: [Sparkles, Smile, Gem, ClipboardCheck],
  fisio: [HandHeart, Activity, Waves, ClipboardCheck],
}

// --- Contenido por sector y por idioma (hero + servicios + chat) ---
const PRESETS = {
  es: {
    estetica: {
      kicker: 'Estética & Bienestar',
      titular: 'Tu piel, en las mejores manos.',
      servicios: [
        { titulo: 'Limpieza facial', desc: 'Piel limpia, luminosa y cuidada en una sesión.' },
        { titulo: 'Depilación láser', desc: 'Resultados duraderos con la última tecnología.' },
        { titulo: 'Tratamientos corporales', desc: 'Cuidamos tu cuerpo con protocolos a medida.' },
        { titulo: 'Valoración gratuita', desc: 'Te asesoramos sin coste ni compromiso.' },
      ],
      chatServicios: ['Limpieza facial', 'Depilación láser', 'Valoración (gratis)'],
      reactivacion: 'la depilación láser',
    },
    dental: {
      kicker: 'Clínica dental',
      titular: 'Tu sonrisa, en las mejores manos.',
      servicios: [
        { titulo: 'Limpieza dental', desc: 'Higiene profesional para una boca sana.' },
        { titulo: 'Ortodoncia', desc: 'Alineamos tu sonrisa a tu ritmo.' },
        { titulo: 'Implantes', desc: 'Recupera tus dientes con soluciones fijas.' },
        { titulo: 'Primera visita gratuita', desc: 'Revisamos tu caso sin coste.' },
      ],
      chatServicios: ['Limpieza dental', 'Ortodoncia', 'Primera visita (gratis)'],
      reactivacion: 'la ortodoncia',
    },
    fisio: {
      kicker: 'Fisioterapia',
      titular: 'Tu cuerpo, en las mejores manos.',
      servicios: [
        { titulo: 'Fisioterapia', desc: 'Tratamos el dolor y recuperamos tu movilidad.' },
        { titulo: 'Rehabilitación', desc: 'Te acompañamos en tu recuperación paso a paso.' },
        { titulo: 'Masaje terapéutico', desc: 'Alivio muscular con manos expertas.' },
        { titulo: 'Valoración gratuita', desc: 'Evaluamos tu caso sin compromiso.' },
      ],
      chatServicios: ['Sesión de fisioterapia', 'Rehabilitación', 'Valoración (gratis)'],
      reactivacion: 'la rehabilitación',
    },
  },
  en: {
    estetica: {
      kicker: 'Aesthetics & Wellness',
      titular: 'Your skin, in the best hands.',
      servicios: [
        { titulo: 'Facial cleansing', desc: 'Clean, radiant, cared-for skin in a single session.' },
        { titulo: 'Laser hair removal', desc: 'Long-lasting results with the latest technology.' },
        { titulo: 'Body treatments', desc: 'We care for your body with tailored protocols.' },
        { titulo: 'Free assessment', desc: 'We advise you at no cost or commitment.' },
      ],
      chatServicios: ['Facial cleansing', 'Laser hair removal', 'Assessment (free)'],
      reactivacion: 'laser hair removal',
    },
    dental: {
      kicker: 'Dental clinic',
      titular: 'Your smile, in the best hands.',
      servicios: [
        { titulo: 'Dental cleaning', desc: 'Professional hygiene for a healthy mouth.' },
        { titulo: 'Orthodontics', desc: 'We align your smile at your own pace.' },
        { titulo: 'Implants', desc: 'Get your teeth back with fixed solutions.' },
        { titulo: 'Free first visit', desc: 'We review your case at no cost.' },
      ],
      chatServicios: ['Dental cleaning', 'Orthodontics', 'First visit (free)'],
      reactivacion: 'orthodontics',
    },
    fisio: {
      kicker: 'Physiotherapy',
      titular: 'Your body, in the best hands.',
      servicios: [
        { titulo: 'Physiotherapy', desc: 'We treat pain and restore your mobility.' },
        { titulo: 'Rehabilitation', desc: 'We guide your recovery step by step.' },
        { titulo: 'Therapeutic massage', desc: 'Muscle relief with expert hands.' },
        { titulo: 'Free assessment', desc: 'We evaluate your case with no commitment.' },
      ],
      chatServicios: ['Physiotherapy session', 'Rehabilitation', 'Assessment (free)'],
      reactivacion: 'rehabilitation',
    },
  },
  ca: {
    estetica: {
      kicker: 'Estètica & Benestar',
      titular: 'La teva pell, en les millors mans.',
      servicios: [
        { titulo: 'Neteja facial', desc: 'Pell neta, lluminosa i cuidada en una sessió.' },
        { titulo: 'Depilació làser', desc: "Resultats duradors amb l'última tecnologia." },
        { titulo: 'Tractaments corporals', desc: 'Cuidem el teu cos amb protocols a mesura.' },
        { titulo: 'Valoració gratuïta', desc: "T'assessorem sense cost ni compromís." },
      ],
      chatServicios: ['Neteja facial', 'Depilació làser', 'Valoració (gratis)'],
      reactivacion: 'la depilació làser',
    },
    dental: {
      kicker: 'Clínica dental',
      titular: 'El teu somriure, en les millors mans.',
      servicios: [
        { titulo: 'Neteja dental', desc: 'Higiene professional per a una boca sana.' },
        { titulo: 'Ortodòncia', desc: 'Alineem el teu somriure al teu ritme.' },
        { titulo: 'Implants', desc: 'Recupera les teves dents amb solucions fixes.' },
        { titulo: 'Primera visita gratuïta', desc: 'Revisem el teu cas sense cost.' },
      ],
      chatServicios: ['Neteja dental', 'Ortodòncia', 'Primera visita (gratis)'],
      reactivacion: "l'ortodòncia",
    },
    fisio: {
      kicker: 'Fisioteràpia',
      titular: 'El teu cos, en les millors mans.',
      servicios: [
        { titulo: 'Fisioteràpia', desc: 'Tractem el dolor i recuperem la teva mobilitat.' },
        { titulo: 'Rehabilitació', desc: "T'acompanyem en la teva recuperació pas a pas." },
        { titulo: 'Massatge terapèutic', desc: 'Alleujament muscular amb mans expertes.' },
        { titulo: 'Valoració gratuïta', desc: 'Avaluem el teu cas sense compromís.' },
      ],
      chatServicios: ['Sessió de fisioteràpia', 'Rehabilitació', 'Valoració (gratis)'],
      reactivacion: 'la rehabilitació',
    },
  },
}

// --- Strings de UI (no dependen del sector) ---
const UI = {
  es: {
    titleSuffix: 'Pide tu cita online',
    nav: { home: 'Inicio', menu: 'Menú principal', servicios: 'Servicios', nosotros: 'Nosotros', contacto: 'Contacto' },
    cta: 'Pedir cita',
    langLabel: 'Idioma',
    demo: {
      label: 'Demostración',
      before: ' · así se vería el sistema en ',
      after: '. Prueba el chat',
      hide: 'Ocultar banner de demostración',
    },
    hero: {
      subtitle:
        'Pide tu cita en menos de un minuto, sin llamadas ni esperas. Te respondemos al instante.',
      ctaPrimary: 'Pedir cita ahora',
      ctaSecondary: 'Ver servicios',
      rating: '4,9',
      patients: '+1.200 pacientes',
      speed: 'Respuesta en segundos',
    },
    advantages: ['Respuesta en menos de 1 minuto', 'Recordatorios automáticos', 'Atención 24/7'],
    services: { title: 'Nuestros servicios', subtitle: 'Cuidamos de ti con tratamientos pensados para tu bienestar.' },
    why: {
      title: 'Reservar con nosotros es fácil',
      features: [
        { titulo: 'Reserva en segundos', desc: 'Escribe y agenda tu cita al momento, sin llamar.' },
        { titulo: 'Respondemos siempre', desc: 'Te contestamos al instante, a cualquier hora del día.' },
        { titulo: 'Sin olvidos', desc: 'Te recordamos tu cita para que no se te pase.' },
        { titulo: 'Cerca de ti', desc: 'En {ciudad}, con horario amplio.' },
      ],
    },
    react: {
      chip: 'No te quedas sin tu cita',
      title: '¿Preguntaste y no reservaste? Te escribimos.',
      subtitle:
        'Si nos consultas y no llegas a agendar, te recordamos que sigues teniendo hueco y te ayudamos a encontrar el día que mejor te venga. Sin llamadas y sin que tengas que acordarte tú.',
      status: 'te escribimos nosotros',
      note: '3 días después de tu consulta',
      m1: 'Hola María 👋 Vi que preguntaste por {servicio} y no llegamos a agendar. ¿Te busco un hueco esta semana?',
      m2: 'Sí, ¿el jueves?',
      m3: '✅ Hecho: jueves a las 10:00. ¡Te espero! 💚',
    },
    about: {
      title: 'Sobre {clinica}',
      body: 'En {clinica} cuidamos de ti con un equipo profesional y un trato cercano. Reserva tu cita y descubre la diferencia.',
    },
    contact: {
      chip: 'Cita online',
      title: 'Pídenos cita ahora',
      subtitle: 'Sin llamadas ni esperas. Escríbenos y agenda tu cita en segundos, cuando quieras.',
      features: [
        { titulo: 'En menos de un minuto', desc: 'Eliges servicio, día y hora en unos toques.' },
        { titulo: 'Confirmación al instante', desc: 'Recibes tu cita y un recordatorio el día antes.' },
        { titulo: 'A cualquier hora', desc: 'Disponible 24/7, también fuera del horario de la clínica.' },
      ],
    },
    footer: {
      tagline: 'Cuidamos de ti con un equipo profesional y un trato cercano.',
      dondeTitle: 'Dónde estamos',
      dondeBody: 'C/ Ejemplo 12, {ciudad}',
      horarioTitle: 'Horario',
      horarioLine: 'Lunes a sábado',
      horarioHours: '9:00 – 20:00',
      contactoTitle: 'Contacto',
      contactoBody: 'Pide tu cita desde el chat, a cualquier hora.',
      demoNote: 'Plantilla de demostración.',
    },
    mockup: {
      m1: '¡Hola! 👋 ¿Qué día te viene mejor para tu cita?',
      m2: 'Perfecto, tengo estos huecos 👇',
      m3: '✅ ¡Listo! Te espero el jueves a las 10:00 💚',
    },
    chat: {
      status: 'responde en segundos',
      statusInline: 'En línea · responde en segundos',
      assistant: 'Asistente de {clinica}',
      greeting: '¡Hola! 👋 Soy el asistente de {clinica}. ¿En qué te puedo ayudar?',
      btnPedir: 'Pedir cita',
      btnServicios: 'Ver servicios',
      btnDonde: 'Dónde estamos',
      askServicio: 'Genial 🙌 ¿Qué te interesa?',
      askDia: 'Perfecto. ¿Qué día te viene mejor?',
      askHueco: 'Tengo estos huecos disponibles 👇',
      askNombre: '¡Buena elección! ¿A qué nombre la pongo?',
      days: ['Mañana', 'Esta semana', 'La próxima'],
      slots: ['Jue · 10:00', 'Jue · 17:30', 'Vie · 12:00'],
      confirm:
        '✅ ¡Listo, {nombre}! Tu cita queda el {hueco}. Te enviaré un recordatorio el día antes 💚',
      serviciosIntro: 'Estos son algunos de nuestros servicios:\n{list}\n\n¿Quieres pedir cita?',
      donde:
        'Estamos en C/ Ejemplo 12, {ciudad} — con horario amplio de lunes a sábado. ¿Te reservo una cita?',
      otra: 'Pedir otra cita',
      otraBot: '¡Claro! ¿Qué te interesa?',
      placeholder: 'Escribe tu nombre…',
      nameAria: 'Tu nombre',
      sendAria: 'Enviar',
      answered: 'respondido al instante',
      openAria: 'Abrir chat para pedir cita',
      closeAria: 'Cerrar chat',
    },
  },
  en: {
    titleSuffix: 'Book online',
    nav: { home: 'Home', menu: 'Main menu', servicios: 'Services', nosotros: 'About', contacto: 'Contact' },
    cta: 'Book now',
    langLabel: 'Language',
    demo: {
      label: 'Demo',
      before: ' · this is how the system would look at ',
      after: '. Try the chat',
      hide: 'Hide demo banner',
    },
    hero: {
      subtitle:
        'Book your appointment in under a minute — no calls, no waiting. We reply instantly.',
      ctaPrimary: 'Book an appointment',
      ctaSecondary: 'See services',
      rating: '4.9',
      patients: '+1,200 patients',
      speed: 'Replies in seconds',
    },
    advantages: ['Reply in under 1 minute', 'Automatic reminders', '24/7 availability'],
    services: { title: 'Our services', subtitle: 'We take care of you with treatments designed for your wellbeing.' },
    why: {
      title: 'Booking with us is easy',
      features: [
        { titulo: 'Book in seconds', desc: 'Type and schedule your appointment right away, no phone calls.' },
        { titulo: 'We always reply', desc: 'We answer instantly, any time of day.' },
        { titulo: 'No forgetting', desc: 'We remind you of your appointment so it never slips by.' },
        { titulo: 'Close to you', desc: 'In {ciudad}, with extended hours.' },
      ],
    },
    react: {
      chip: "You won't miss your appointment",
      title: "Asked but didn't book? We'll message you.",
      subtitle:
        "If you ask and don't get around to booking, we remind you that a slot is still open and help you find the day that suits you best. No calls, and nothing for you to remember.",
      status: 'we message you first',
      note: '3 days after your enquiry',
      m1: 'Hi María 👋 I saw you asked about {servicio} and we didn’t get to book. Shall I find you a slot this week?',
      m2: 'Yes, Thursday?',
      m3: '✅ Done: Thursday at 10:00. See you there! 💚',
    },
    about: {
      title: 'About {clinica}',
      body: 'At {clinica} we care for you with a professional team and a warm, personal approach. Book your appointment and discover the difference.',
    },
    contact: {
      chip: 'Online booking',
      title: 'Book with us now',
      subtitle: 'No calls, no waiting. Message us and book your appointment in seconds, whenever you like.',
      features: [
        { titulo: 'In under a minute', desc: 'Pick service, day and time in a few taps.' },
        { titulo: 'Instant confirmation', desc: 'You get your appointment and a reminder the day before.' },
        { titulo: 'Any time', desc: 'Available 24/7, even outside clinic hours.' },
      ],
    },
    footer: {
      tagline: 'We care for you with a professional team and a warm, personal approach.',
      dondeTitle: 'Where we are',
      dondeBody: '12 Example St, {ciudad}',
      horarioTitle: 'Hours',
      horarioLine: 'Monday to Saturday',
      horarioHours: '9:00 – 20:00',
      contactoTitle: 'Contact',
      contactoBody: 'Book from the chat, any time.',
      demoNote: 'Demo template.',
    },
    mockup: {
      m1: 'Hi! 👋 Which day works best for your appointment?',
      m2: 'Perfect, I have these slots 👇',
      m3: '✅ All set! See you Thursday at 10:00 💚',
    },
    chat: {
      status: 'replies in seconds',
      statusInline: 'Online · replies in seconds',
      assistant: '{clinica} assistant',
      greeting: "Hi! 👋 I'm {clinica}'s assistant. How can I help?",
      btnPedir: 'Book now',
      btnServicios: 'See services',
      btnDonde: 'Where we are',
      askServicio: 'Great 🙌 What are you interested in?',
      askDia: 'Perfect. Which day works best?',
      askHueco: 'I have these slots available 👇',
      askNombre: 'Great choice! What name should I put it under?',
      days: ['Tomorrow', 'This week', 'Next week'],
      slots: ['Thu · 10:00', 'Thu · 17:30', 'Fri · 12:00'],
      confirm:
        "✅ All set, {nombre}! Your appointment is booked for {hueco}. I'll send you a reminder the day before 💚",
      serviciosIntro: 'Here are some of our services:\n{list}\n\nWould you like to book?',
      donde:
        "We're at 12 Example St, {ciudad} — with extended hours Monday to Saturday. Shall I book you in?",
      otra: 'Book another',
      otraBot: 'Of course! What are you interested in?',
      placeholder: 'Type your name…',
      nameAria: 'Your name',
      sendAria: 'Send',
      answered: 'replied instantly',
      openAria: 'Open chat to book',
      closeAria: 'Close chat',
    },
  },
  ca: {
    titleSuffix: 'Demana cita online',
    nav: { home: 'Inici', menu: 'Menú principal', servicios: 'Serveis', nosotros: 'Nosaltres', contacto: 'Contacte' },
    cta: 'Demanar cita',
    langLabel: 'Idioma',
    demo: {
      label: 'Demostració',
      before: ' · així es veuria el sistema a ',
      after: '. Prova el xat',
      hide: 'Amaga el bàner de demostració',
    },
    hero: {
      subtitle:
        "Demana la teva cita en menys d'un minut, sense trucades ni esperes. Et responem a l'instant.",
      ctaPrimary: 'Demanar cita ara',
      ctaSecondary: 'Veure serveis',
      rating: '4,9',
      patients: '+1.200 pacients',
      speed: 'Resposta en segons',
    },
    advantages: ["Resposta en menys d'1 minut", 'Recordatoris automàtics', 'Atenció 24/7'],
    services: { title: 'Els nostres serveis', subtitle: 'Tenim cura de tu amb tractaments pensats per al teu benestar.' },
    why: {
      title: 'Reservar amb nosaltres és fàcil',
      features: [
        { titulo: 'Reserva en segons', desc: "Escriu i agenda la teva cita a l'instant, sense trucar." },
        { titulo: 'Responem sempre', desc: "Et contestem a l'instant, a qualsevol hora del dia." },
        { titulo: 'Sense oblits', desc: "Et recordem la cita perquè no se't passi." },
        { titulo: 'A prop teu', desc: 'A {ciudad}, amb horari ampli.' },
      ],
    },
    react: {
      chip: 'No et quedes sense cita',
      title: 'Vas preguntar i no vas reservar? T’escrivim.',
      subtitle:
        "Si ens consultes i no arribes a agendar, et recordem que encara tens lloc i t'ajudem a trobar el dia que millor et vagi. Sense trucades i sense que t'hagis de recordar tu.",
      status: 't’escrivim nosaltres',
      note: '3 dies després de la teva consulta',
      m1: 'Hola María 👋 He vist que vas preguntar per {servicio} i no vam arribar a agendar. Et busco un lloc aquesta setmana?',
      m2: 'Sí, dijous?',
      m3: '✅ Fet: dijous a les 10:00. T’hi espero! 💚',
    },
    about: {
      title: 'Sobre {clinica}',
      body: 'A {clinica} tenim cura de tu amb un equip professional i un tracte proper. Reserva la teva cita i descobreix la diferència.',
    },
    contact: {
      chip: 'Cita online',
      title: 'Demana’ns cita ara',
      subtitle: 'Sense trucades ni esperes. Escriu-nos i agenda la teva cita en segons, quan vulguis.',
      features: [
        { titulo: "En menys d'un minut", desc: 'Tries servei, dia i hora en uns tocs.' },
        { titulo: "Confirmació a l'instant", desc: 'Reps la teva cita i un recordatori el dia abans.' },
        { titulo: 'A qualsevol hora', desc: "Disponible 24/7, també fora de l'horari de la clínica." },
      ],
    },
    footer: {
      tagline: 'Tenim cura de tu amb un equip professional i un tracte proper.',
      dondeTitle: 'On som',
      dondeBody: 'C/ Exemple 12, {ciudad}',
      horarioTitle: 'Horari',
      horarioLine: 'De dilluns a dissabte',
      horarioHours: '9:00 – 20:00',
      contactoTitle: 'Contacte',
      contactoBody: 'Demana la teva cita des del xat, a qualsevol hora.',
      demoNote: 'Plantilla de demostració.',
    },
    mockup: {
      m1: 'Hola! 👋 Quin dia et va millor per a la teva cita?',
      m2: 'Perfecte, tinc aquests horaris 👇',
      m3: '✅ Fet! T’espero dijous a les 10:00 💚',
    },
    chat: {
      status: 'respon en segons',
      statusInline: 'En línia · respon en segons',
      assistant: 'Assistent de {clinica}',
      greeting: "Hola! 👋 Sóc l'assistent de {clinica}. En què et puc ajudar?",
      btnPedir: 'Demanar cita',
      btnServicios: 'Veure serveis',
      btnDonde: 'On som',
      askServicio: 'Genial 🙌 Què t’interessa?',
      askDia: 'Perfecte. Quin dia et va millor?',
      askHueco: 'Tinc aquests horaris disponibles 👇',
      askNombre: 'Bona elecció! A quin nom la poso?',
      days: ['Demà', 'Aquesta setmana', 'La propera'],
      slots: ['Dj · 10:00', 'Dj · 17:30', 'Dv · 12:00'],
      confirm:
        '✅ Fet, {nombre}! La teva cita queda el {hueco}. T’enviaré un recordatori el dia abans 💚',
      serviciosIntro: 'Aquests són alguns dels nostres serveis:\n{list}\n\nVols demanar cita?',
      donde:
        'Som a C/ Exemple 12, {ciudad} — amb horari ampli de dilluns a dissabte. Et reservo una cita?',
      otra: 'Demanar una altra cita',
      otraBot: 'És clar! Què t’interessa?',
      placeholder: 'Escriu el teu nom…',
      nameAria: 'El teu nom',
      sendAria: 'Enviar',
      answered: 'respost a l’instant',
      openAria: 'Obrir el xat per demanar cita',
      closeAria: 'Tancar el xat',
    },
  },
}

// Título de la pestaña, según idioma.
export function getTitle(lang, clinica) {
  return `${clinica} · ${UI[normalizeLang(lang)].titleSuffix}`
}

// Construye el contenido resuelto para un idioma + sector + ciudad/clínica.
// Mezcla UI + preset + iconos, e interpola {ciudad}/{clinica} en el texto plano.
// Las plantillas del chat se dejan con placeholders (se resuelven con fmt()).
export function getContent(lang, { tipo, ciudad, clinica }) {
  const L = normalizeLang(lang)
  const ui = UI[L]
  const preset = PRESETS[L][tipo]
  const icons = SERVICE_ICONS[tipo]

  return {
    ...ui,
    kicker: preset.kicker,
    titular: preset.titular,
    servicios: preset.servicios.map((s, i) => ({ ...s, icon: icons[i] })),
    chatServicios: preset.chatServicios,
    reactivacion: preset.reactivacion,
    why: {
      title: ui.why.title,
      features: ui.why.features.map((f) => ({ ...f, desc: fmt(f.desc, { ciudad }) })),
    },
    about: {
      title: fmt(ui.about.title, { clinica }),
      body: fmt(ui.about.body, { clinica }),
    },
    footer: { ...ui.footer, dondeBody: fmt(ui.footer.dondeBody, { ciudad }) },
  }
}
