import { useEffect, useRef, useState } from 'react'

type Film = {
  title: string
  category: string
  poster: string
  embed?: string
  local?: string
}

const films: Film[] = [
  { title: 'GRUBER.HAUS · Jungle Hut by Matteo Thun', category: 'Architektur · Material · Markenfilm', poster: '/media/videos/gruber-jungle-hut.jpg', embed: 'https://www.youtube-nocookie.com/embed/rszFtLr1_GI' },
  { title: 'Griesmüller Stadtbrauerei', category: 'Handwerk · Kulinarik · Ort', poster: '/media/griesmueller-poster.jpg', local: '/media/griesmueller.mp4' },
  { title: 'Dreissigacker · NFT Q&A', category: 'Wein · Gespräch · Erklärformat', poster: '/media/videos/dreissigacker.jpg', embed: 'https://drive.google.com/file/d/1V71MyGOv4QmpbhjhJvD5v4rl_Lf6mhxN/preview' },
  { title: 'The Honourables · Golf & Business Cup', category: 'Community · Lifestyle · Event', poster: '/media/videos/the-honourables.jpg', embed: 'https://drive.google.com/file/d/1LH989Q6MOTSidqQZzisju0qqdQDrAwig/preview' },
  { title: 'Shi Heng Yi · Shaolin Spirit', category: 'Gespräch · Gesundheit · Sport', poster: '/media/videos/shaolin-spirit.jpg', embed: 'https://www.youtube-nocookie.com/embed/vLoTyZ7CVRw' },
  { title: 'Aston Martin × Hollfelder Juwelier', category: 'Premium · Detail · Erlebnis', poster: '/media/videos/aston-hollfelder.jpg', embed: 'https://www.youtube-nocookie.com/embed/dhZtdIx6FDY' },
]

const experience = [
  ['03/2023—heute', 'Selbstständig · WYLDWORKS / marioschub.com', 'Konzeption, Text und End-to-End Foto- und Videoproduktion. Von der ersten Bildidee über Kamera, Licht und Ton bis Postproduktion, Ausspielung und Kundenverantwortung für 30+ Unternehmen.'],
  ['seit 2023', 'Lehrbeauftragter · TH Ingolstadt', 'UX und Digital Photography. Drei Semester, rund 100 Studierende.'],
  ['06/2023—02/2024', 'PMO Coordinator · in-tech', 'Automotive-Projekt: Prozesse, KPIs, Stakeholder-Abstimmung und verlässliche Delivery.'],
  ['04/2022—05/2023', 'Management Consultant · Achtzig20', 'Strategie, Workshops, digitale Produkte und Kundenberatung.'],
  ['02/2020—04/2022', 'Junior Consultant & Co-Lead Media · Achtzig20', 'Kreativteam von 2 auf 10+ mit aufgebaut; visuelle Konzepte, Storytelling-Formate, Produktion, Rollout und Führung.'],
]

function Header() {
  return <header className="topbar">
    <a className="brand" href="/#top" aria-label="Zur Bewerbung von Mario Schubert"><span>MS</span><i />BORA</a>
    <nav aria-label="Hauptnavigation">
      <a href="/#arbeiten">Arbeiten</a><a href="/#idee">Die Idee</a><a href="/#profil">Profil</a>
    </nav>
    <a className="top-contact" href="mailto:servus@marioschub.com">Kontakt <span>↗</span></a>
  </header>
}

function FilmLibrary() {
  const [active, setActive] = useState<Film | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (active && !dialog.open) {
      dialog.showModal()
      document.body.classList.add('dialog-open')
      requestAnimationFrame(() => closeRef.current?.focus())
    }
    if (!active && dialog.open) dialog.close()
  }, [active])

  const close = () => {
    setActive(null)
    document.body.classList.remove('dialog-open')
    setTimeout(() => triggerRef.current?.focus(), 0)
  }

  const open = (film: Film, button: HTMLButtonElement) => {
    triggerRef.current = button
    setActive(film)
  }

  return <section className="films" id="arbeiten">
    <div className="chapter"><span>01</span><p>Ausgewählte Arbeiten</p><small>Bildwirkung ist kein Selbstzweck. Sie beginnt bei der Frage, was hängenbleiben soll.</small></div>
    <div className="film-lead">
      <button type="button" onClick={(e) => open(films[0], e.currentTarget)} aria-label={`${films[0].title} abspielen`}>
        <img src={films[0].poster} alt="Architektur und Natur im Film GRUBER.HAUS · Jungle Hut" />
        <span className="film-overlay"><small>Architektur / Film 01</small><strong>{films[0].title}</strong><i>Play</i></span>
      </button>
      <div className="film-lead-copy"><p>Wenn Architektur, Material und Mensch dieselbe Geschichte erzählen, wird aus einem Objekt ein Gefühl.</p><span>Portfolio / WYLDWORKS</span></div>
    </div>
    <div className="film-index">
      {films.slice(1).map((film, index) => <button type="button" key={film.title} onClick={(e) => open(film, e.currentTarget)} aria-label={`${film.title} abspielen`}>
        <span className="film-no">0{index + 2}</span><img src={film.poster} alt="" loading="lazy" /><span className="film-name"><strong>{film.title}</strong><small>{film.category}</small></span><span className="film-arrow">↗</span>
      </button>)}
    </div>
    <dialog ref={dialogRef} className="film-dialog" onCancel={(e) => { e.preventDefault(); close() }} onClick={(e) => { if (e.currentTarget === e.target) close() }} aria-label={active ? `Film: ${active.title}` : 'Filmplayer'}>
      {active && <div className="dialog-panel">
        <header><div><small>{active.category}</small><strong>{active.title}</strong></div><button ref={closeRef} onClick={close} type="button">Schließen ×</button></header>
        <div className="player">{active.local ? <video src={active.local} poster={active.poster} controls autoPlay playsInline /> : <iframe src={active.embed} title={active.title} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}</div>
      </div>}
    </dialog>
  </section>
}

function Home() {
  const [motion, setMotion] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const toggleMotion = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().then(() => setMotion(true)).catch(() => setMotion(false))
    else { video.pause(); setMotion(false) }
  }

  return <>
    <a className="skip" href="#content">Zum Inhalt springen</a>
    <Header />
    <main id="content">
      <section className="hero" id="top">
        <div className="hero-meta"><span>Persönliche Bewerbung</span><span>Content Creator / Concept & Editorial</span><span>07 / 2026</span></div>
        <h1>Ich entwickle<br />den <em>Gedanken,</em></h1>
        <div className="hero-tail"><p>der Text, Bild und<br />Bewegung zusammenhält.</p><span>Mario Schubert<br />Ingolstadt</span></div>
        <div className="hero-images">
          <figure className="hero-main"><img src="/media/bora/professional.jpg" alt="Reduzierte BORA Küche mit integriertem Kochfeld" /><figcaption>Bild: BORA / Presse</figcaption></figure>
          <figure className="hero-detail"><img src="/media/bora/light.png" alt="BORA Licht über einer Kücheninsel" /><figcaption>Raum wird Atmosphäre.</figcaption></figure>
          <div className="hero-mark" aria-hidden="true"><span>+</span><i /></div>
        </div>
        <div className="hero-opening">
          <p className="salutation">Liebes BORA-Team,</p>
          <div><p>mich reizt Content dann, wenn er mehr leistet als einen Kanal zu füllen: wenn eine klare Idee so gut trägt, dass daraus ein Film, ein Text, eine Bildserie und ein Format mit Wiedererkennung entstehen.</p><p>Genau dort arbeite ich am liebsten – zwischen Konzeption, Sprache und Produktion. Mit einem Blick für Menschen, Material und den Moment, der eine Geschichte glaubwürdig macht.</p></div>
          <a href="#arbeiten">Arbeiten ansehen <span>↓</span></a>
        </div>
      </section>

      <FilmLibrary />

      <section className="thesis" id="denken">
        <div className="chapter light"><span>02</span><p>Ein Gedanke, viele Formen</p><small>Von der Strategie bis zum letzten Export.</small></div>
        <div className="thesis-grid">
          <h2>Gute Inhalte<br />sehen nicht<br /><em>gleich</em> aus.<br />Sie fühlen sich<br />verwandt an.</h2>
          <div className="thesis-copy"><p>Seit 2023 verantworte ich mit WYLDWORKS Produktionen für mehr als 30 Unternehmen – von der Bildidee und Drehvorbereitung über Kamera, Licht und Ton bis zu Schnitt, Postproduktion und finaler Ausspielung.</p><p>Ich treffe gestalterische Entscheidungen früh. Das macht Produktionen schlanker und gibt jeder Ausspielung denselben Kern, ohne sie einfach nur kleiner oder kürzer zu machen.</p></div>
          <ol className="capabilities">
            {['Gedanke', 'Text', 'Storyboard', 'Produktion', 'Ausspielung', 'System'].map((item, i) => <li key={item}><span>0{i + 1}</span><strong>{item}</strong></li>)}
          </ol>
        </div>
      </section>

      <section className="idea" id="idee">
        <div className="chapter"><span>03</span><p>Ein Format für BORA</p><small>Menschen erinnern sich an Situationen – nicht an Feature-Listen.</small></div>
        <div className="idea-title"><span>Editorial Series / 01</span><h2>DAVOR.</h2><p>Der Moment, bevor aus einer Küche ein gemeinsamer Ort wird.</p></div>
        <div className="idea-stage">
          <figure><img src="/media/bora/pure.jpg" alt="Wohnliche Küche mit BORA Kochfeld" loading="lazy" /><figcaption>Bild: BORA / Presse</figcaption></figure>
          <blockquote>„Noch ist der Tisch leer. Das erste Messer liegt bereit. Jemand kommt gleich zur Tür herein.“</blockquote>
        </div>
        <div className="idea-body">
          <div className="idea-intro"><p>DAVOR. porträtiert Menschen über ihr persönliches Ritual vor dem Essen: eine Gastgeberin, einen Architekten, einen Sportler, eine Köchin. Nicht das fertige Gericht steht im Zentrum, sondern die leisen Handgriffe, Materialien und Entscheidungen, die Gemeinschaft vorbereiten.</p></div>
          <div className="idea-output"><h3>Eine Geschichte.<br />Fünf Berührungspunkte.</h3><ul><li><span>01</span>Hero Film / 3–5 Minuten</li><li><span>02</span>Vertical Chapters / Hook, Ritual, Moment</li><li><span>03</span>Still Life / Material, Hände, Raum</li><li><span>04</span>Editorial Text / Person und Haltung</li><li><span>05</span>Zitat & Audio / Social, Newsletter, PR</li></ul></div>
        </div>
        <div className="storyboard" aria-label="Dramaturgie des Formats">
          {[
            ['01', 'Der Hook', 'Ein Geräusch. Eine Bewegung. Noch kein ganzer Raum.'],
            ['02', 'Das Detail', 'Holz, Stahl, Wasser, Wärme. Material wird spürbar.'],
            ['03', 'Der Mensch', 'Ein Ritual erzählt mehr als ein Interviewsatz.'],
            ['04', 'Der Moment', 'Die Tür geht auf. Aus Vorbereitung wird Begegnung.'],
            ['05', 'Die Wege', 'Film, Vertical, Still, Text und Audio tragen denselben Kern.'],
          ].map(([no, title, text]) => <article key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="material">
        <div className="material-copy"><span>Markenwirkung beginnt im Detail</span><h2>Präzise genug<br />für das Produkt.<br /><em>Menschlich genug</em><br />für die Geschichte.</h2><p>Produkte werden nicht kleiner, wenn Menschen im Mittelpunkt stehen. Sie bekommen einen Kontext, in dem ihre Qualität relevant wird.</p></div>
        <div className="material-media">
          <video ref={videoRef} muted loop playsInline preload="none" poster="/media/gruber-hero-poster.jpg" aria-label="Architekturzeichnungen aus dem Film GRUBER.HAUS"><source src="/media/gruber-hero.mp4" type="video/mp4" /></video>
          <button type="button" onClick={toggleMotion} aria-label={motion ? 'Video pausieren' : 'Video abspielen'}>{motion ? 'Pause' : 'Play'} <span>{motion ? 'Ⅱ' : '▶'}</span></button>
        </div>
      </section>

      <section className="editorial-system" id="system">
        <div className="chapter light"><span>04</span><p>Redaktion als System</p><small>Wiedererkennung entsteht aus klaren Entscheidungen.</small></div>
        <div className="system-head"><h2>Von der Idee<br />zur <em>Serie.</em></h2><p>Ein gutes System schützt den Kern und lässt dem einzelnen Beitrag genug Luft.</p></div>
        <div className="system-lines">
          <article><span>01 / Briefing</span><h3>Die eine Frage finden</h3><p>Ziel, Publikum und Wirkung werden so klar, dass alle Gewerke dieselbe Geschichte erzählen.</p></article>
          <article><span>02 / Treatment</span><h3>Worte werden Bilder</h3><p>Text, Storyboard und Shotlist denken Dramaturgie und Produktionsrealität zusammen.</p></article>
          <article><span>03 / Production</span><h3>Früh entscheiden</h3><p>Kamera, Licht, Ton und Art Direction folgen einer gemeinsamen visuellen Leitidee.</p></article>
          <article><span>04 / Editorial</span><h3>Jeden Kanal ernst nehmen</h3><p>Ein Kern, aber keine bloßen Zuschnitte: Jede Ausspielung bekommt ihren eigenen Einstieg und Rhythmus.</p></article>
        </div>
        <aside className="ai"><span>AI / redaktionell geführt</span><p>Ich nutze KI, um Recherche, Moodboards und erste Varianten zu beschleunigen. Fakten, Tonalität, Auswahl und Dramaturgie bleiben redaktionelle Entscheidungen – und damit menschliche Verantwortung.</p></aside>
      </section>

      <section className="proof" id="profil">
        <div className="chapter"><span>05</span><p>Erfahrung, die trägt</p><small>Konzeptstärke braucht Handwerk. Und beides braucht Verlässlichkeit.</small></div>
        <div className="proof-head"><h2>Ideen entwickeln.<br />Menschen mitnehmen.<br /><em>Qualität halten.</em></h2><div><p>Bei Achtzig20 habe ich ein Kreativteam von zwei auf mehr als zehn Mitarbeitende mit aufgebaut und im Co-Lead begleitet. Rund 100 UX-Studierende und mehr als 25 moderierte Workshops haben meinen Blick dafür geschärft, komplexe Gedanken verständlich zu machen.</p><a href="/cv">Lebenslauf ansehen ↗</a></div></div>
        <div className="numbers"><article><strong>30+</strong><p>Unternehmen seit 2023</p></article><article><strong>2→10+</strong><p>Kreativteam mit aufgebaut</p></article><article><strong>25+</strong><p>Workshops moderiert</p></article><article><strong>≈100</strong><p>UX-Studierende begleitet</p></article></div>
        <div className="portrait-row"><figure><img src="/media/mario-contact.jpg" alt="Porträt von Mario Schubert" loading="lazy" /></figure><div><span>Mario Schubert / Ingolstadt</span><blockquote>„Ich komme gern mit einer klaren ersten Idee in den Raum. Danach wird gemeinsam geschärft, bis sie trägt.“</blockquote><p>Konzept · Text · Storyboard · Kamera · Schnitt · Postproduktion · Workshop · Content-System</p></div></div>
      </section>

      <section className="contact" id="kontakt">
        <span>Bereit für den Austausch.</span><h2>Vielleicht beginnt<br />die beste Geschichte<br /><em>mit einem Gespräch.</em></h2>
        <div className="contact-grid"><a href="mailto:servus@marioschub.com"><small>Mail</small>servus@marioschub.com <span>↗</span></a><a href="tel:+4915155338029"><small>Telefon</small>+49 1515 5338029 <span>↗</span></a><a href="/cv"><small>Dokument</small>Lebenslauf <span>↗</span></a><a href="/anschreiben"><small>Dokument</small>Anschreiben <span>↗</span></a></div>
      </section>
    </main>
    <footer className="site-footer"><span>Persönliche Bewerbung von Mario Schubert</span><span>Keine offizielle Website von BORA</span><a href="https://marioschub.com" target="_blank" rel="noreferrer">marioschub.com ↗</a></footer>
  </>
}

function CV() {
  return <main className="document-page cv-page">
    <nav className="doc-controls"><a href="/">← Zur Bewerbung</a><a href="/anschreiben">Anschreiben</a><a className="doc-download" href="/documents/Mario_Schubert_CV_BORA.pdf" download>CV als PDF ↓</a><button type="button" onClick={() => window.print()}>Drucken</button></nav>
    <article className="cv-sheet">
      <header className="cv-hero"><div><span>Curriculum Vitae / 07.2026</span><h1>Mario<br />Schubert</h1><p>Konzept · Content · Bild & Bewegung</p></div><img src="/media/mario-contact.jpg" alt="Mario Schubert" /></header>
      <a className="online-cta" href="https://mario-schubert-bora.vercel.app"><span><small>Die Arbeit hinter den Stationen</small><strong>Filme, Formatidee und Arbeitsweise in der digitalen Bewerbung</strong></span><span className="online-url">mario-schubert-bora.vercel.app <b>↗</b></span></a>
      <section className="cv-summary"><p>Ich entwickle den Gedanken, der Strategie, Text, Bild und Bewegung zusammenhält – und setze ihn von der ersten Skizze bis zur Ausspielung um.</p><dl><div><dt>Basis</dt><dd>Ingolstadt</dd></div><div><dt>Geboren</dt><dd>31.12.1995</dd></div><div><dt>Kontakt</dt><dd><a href="mailto:servus@marioschub.com">servus@marioschub.com</a><br /><a href="tel:+4915155338029">+49 1515 5338029</a></dd></div></dl></section>
      <section className="cv-block"><h2>Berufserfahrung</h2><div className="timeline">{experience.map(([date, role, text]) => <article key={role}><span>{date}</span><div><h3>{role}</h3><p>{text}</p></div></article>)}</div></section>
      <div className="cv-columns">
        <section className="cv-block"><h2>Ausbildung</h2><article className="plain"><span>10/2018—2023</span><h3>B.Sc. User Experience Design</h3><p>Technische Hochschule Ingolstadt</p></article></section>
        <section className="cv-block"><h2>Schwerpunkte & Tools</h2><p>Konzeption · Copy · Storyboard · Kamera · Licht · Ton · Schnitt · Postproduktion · Fotografie · Content-Strategie · Workshop-Moderation</p><p>Final Cut Pro · After Effects · Adobe Premiere Pro · Lightroom · Photoshop · AI-gestützte Recherche und Produktion</p></section>
        <section className="cv-block"><h2>Sprachen</h2><dl className="languages"><div><dt>Deutsch</dt><dd>Muttersprache</dd></div><div><dt>Englisch</dt><dd>C1</dd></div><div><dt>Französisch</dt><dd>B1</dd></div></dl></section>
      </div>
      <footer className="document-footer"><a href="https://marioschub.com">marioschub.com</a><a href="https://www.wyldworks.de">wyldworks.de</a><span>Ingolstadt / 07.2026</span></footer>
    </article>
  </main>
}

function CoverLetter() {
  return <main className="document-page letter-page">
    <nav className="doc-controls"><a href="/">← Zur Bewerbung</a><a href="/cv">CV ansehen</a><a className="doc-download" href="/documents/Mario_Schubert_Anschreiben_BORA.pdf" download>Anschreiben als PDF ↓</a><button type="button" onClick={() => window.print()}>Drucken</button></nav>
    <article className="letter-sheet">
      <header className="letter-header"><div><span>Mario Schubert × BORA</span><strong>Bewerbung / 07.2026</strong></div><aside><a href="mailto:servus@marioschub.com">servus@marioschub.com</a><a href="tel:+4915155338029">+49 1515 5338029</a><span>Ingolstadt</span></aside></header>
      <div className="letter-heading"><span>Content Creator<br />Concept & Editorial</span><h1>Bewerbung als<br /><em>Content Creator /<br />Concept & Editorial</em></h1></div>
      <div className="letter-body">
        <p>Sehr geehrter Herr Friedrich,</p>
        <p>nach meiner Bewerbung im Februar und der damaligen Einladung zum Gespräch ist mein Interesse an der Position Content Creator / Concept &amp; Editorial bei BORA unverändert groß. Die Rolle verbindet strategische Content-Entwicklung, redaktionelle Präzision und visuelle Konzeption – genau an dieser Schnittstelle sehe ich meine Stärke.</p>
        <p>Durch meine Erfahrung in Content, UX, Foto und Bewegtbild bringe ich ein breites Verständnis dafür mit, Inhalte zielgruppengerecht, markengerecht und kanalübergreifend zu entwickeln. Bei Achtzig20 habe ich Media- und Content-Projekte mitentwickelt und gesteuert, Produktionen begleitet, Workshops konzipiert und Inhalte in klare, umsetzbare Formate übersetzt.</p>
        <p>Seit 2023 realisiere ich mit WYLDWORKS Produktionen für mehr als 30 Unternehmen – von der ersten Idee und dem Storyboard über Kamera und Schnitt bis zur finalen Ausspielung. Besonders relevant für die ausgeschriebene Rolle sind dabei mein konzeptioneller Arbeitsstil, meine Sicherheit in der visuellen und inhaltlichen Ausarbeitung sowie mein reflektierter Umgang mit KI-Tools: Sie beschleunigen Recherche und erste Varianten, die redaktionelle Entscheidung bleibt für mich menschlich.</p>
        <p>An BORA reizt mich, dass Produkt, Design und Lebensraum nicht getrennt erzählt werden. Ich möchte meine Erfahrung einbringen, um Inhalte mitzuentwickeln, die inhaltlich präzise, visuell stark und über verschiedene Kanäle hinweg konsistent gedacht sind.</p>
        <p>Da ein klassisches Anschreiben nur einen Teil davon zeigen kann, habe ich meine Arbeitsweise, eine speziell für BORA entwickelte Formatidee, ausgewählte Filmreferenzen und meinen aktuellen Lebenslauf in einer digitalen Bewerbung zusammengeführt: <a href="https://mario-schubert-bora.vercel.app">mario-schubert-bora.vercel.app</a></p>
        <p>Ich würde mich freuen, das Gespräch wieder aufzunehmen und Ihnen persönlich zu zeigen, wie ich meine Erfahrung in Konzeption, Produktion und Editorial bei BORA einbringen kann.</p>
        <p className="signoff">Mit freundlichen Grüßen<br /><strong>Mario Schubert</strong></p>
      </div>
      <footer className="letter-footer"><span>Konzept · Text · Bild · Bewegung</span><a href="https://mario-schubert-bora.vercel.app">mario-schubert-bora.vercel.app ↗</a></footer>
    </article>
  </main>
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/cv') return <CV />
  if (path === '/anschreiben') return <CoverLetter />
  return <Home />
}
