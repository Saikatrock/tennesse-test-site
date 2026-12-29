import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, NavLink, useParams, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './index.css'
import { phone, tel, email, book, google, services, areas, reviews, faqs } from './data'
import IntroSplash from './IntroSplash'

gsap.registerPlugin(ScrollTrigger, useGSAP)
let lenis
const nav = ['services', 'memberships', 'areas', 'gallery', 'reviews', 'about', 'faq']
const photos = {
  'Residential Window Cleaning': 'photo-1600607687939-ce8a6c25118c',
  'Exterior Window Cleaning': 'photo-1600566753086-00f18fb6b3ea',
  'Interior Window Cleaning': 'photo-1600210492486-724fe5c67fb0',
  'Commercial Window Cleaning': 'photo-1486406146926-c627a92ad1ab',
  'Storefront Window Cleaning': 'photo-1441986300917-64674bd600d8',
  'Gutter Cleaning': 'photo-1600047509807-ba8f99d2cdde',
  'Solar Panel Cleaning': 'photo-1509391366360-2e959784a276',
  'Post-Construction Window Cleaning': 'photo-1600607687920-4e2a09cf159d',
  'Window Screen Cleaning': 'photo-1600566753190-17f0baa2a6c3',
  'Window Track Cleaning': 'photo-1600566752355-35792bedcfea',
  'Detailed Window Track Cleaning': 'photo-1600566752355-35792bedcfea',
  'Skylight Cleaning': 'photo-1511818966892-d7d671e672a2',
  'Hard Water Stain Removal': 'photo-1518005020951-eccb494ad742',
  'Window Cleaning Plans': 'photo-1497366754035-f200968a6e72',
  'Recurring Window Cleaning Service Plans': 'photo-1497366811353-6870744d04b2',
  'Gutter Cleaning Plans': 'photo-1524758631624-e2822e304c36',
  'Recurring Gutter Cleaning Service Plans': 'photo-1511818966892-d7d671e672a2',
}
const photo = (id, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
function useSeo(title, desc) { useEffect(() => { document.title = `${title} | Tennessee Transparent`; let m = document.querySelector('meta[name=description]') || document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'description' })); m.content = desc }, [title, desc]) }
const Quote = ({ light = false, children = 'Get a free quote' }) => <Link to="/contact" className={`btn ${light ? 'btn-light' : ''}`}><span className="btn-label">{children}</span><span className="btn-arrow" aria-hidden> ↗</span></Link>
function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add({
      mobile: '(max-width: 760px) and (prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
    }, ({ conditions }) => {
      gsap.fromTo(ref.current,
        { autoAlpha: 0, filter: `blur(${conditions.mobile ? 6 : 12}px)`, y: 24 },
        {
          autoAlpha: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          onComplete: () => gsap.set(ref.current, { clearProps: 'filter,transform,opacity,visibility' }),
          scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        },
      )
    })
    return () => media.revert()
  }, { scope: ref, revertOnUpdate: true })
  return <div ref={ref} className={className}>{children}</div>
}
function Hero() {
  const heroContent = {
    imagePath: '/home-project.jpg',
    imageAlt: 'A bright Tennessee home with clean windows and a stone chimney',
    eyebrow: 'Locally owned & operated · Nashville, TN',
    headlineLines: ['Nashville', 'Window cleaning'],
    paragraph: 'Exterior windows, interior glass, and screens for Nashville-area homes.',
    primaryAction: { label: 'Get a free quote', href: '/contact' },
    secondaryAction: { label: phone, href: tel },
    trustBadges: ['Licensed & insured', 'Locally owned & operated', '7-day satisfaction guarantee'],
  }

  return <section className="hero relative isolate min-h-[100svh] overflow-hidden bg-slate-950 text-white">
    <div className="hero-photo"><img src={heroContent.imagePath} alt={heroContent.imageAlt} onLoad={() => ScrollTrigger.refresh()}/><div className="hero-shade"/></div>
    <div className="hero-inner"><div className="hero-copy">
      <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot"/>{heroContent.eyebrow}</div>
      <h1>{heroContent.headlineLines.map((line, index) => <span className="hero-line-mask" key={`${line}-${index}`}><span className={`hero-headline-line${index === 1 ? ' hero-headline-accent' : ''}`}>{line}</span></span>)}</h1>
      <p className="hero-lede">{heroContent.paragraph}</p>
      <div className="hero-badges" aria-label="Company credentials">{heroContent.trustBadges.map((badge, index) => <span className="hero-badge" key={badge}><span className="hero-badge-mark" aria-hidden="true">{index === 0 ? '✓' : '✦'}</span>{badge}</span>)}</div>
      <div className="hero-actions">
        <Link className="btn hero-action" to={heroContent.primaryAction.href}><span>{heroContent.primaryAction.label}</span><span aria-hidden="true">↗</span></Link>
        <a className="hero-call-button hero-action" href={heroContent.secondaryAction.href}><span aria-hidden="true">☎</span><span>{heroContent.secondaryAction.label}</span></a>
      </div>
    </div></div>
  </section>
}function Topbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 40)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [pathname])

  const compact = scrolled
  const closeMenus = () => {
    setOpen(false)
    setServicesOpen(false)
  }
  const nav = (to, label) => <NavLink onClick={closeMenus} to={to}>{label}</NavLink>
  const call = <a className="call-link" href={tel}><span aria-hidden>☎</span><span>Call now</span></a>
  const serviceMenu = (mobile = false) => <div className={`nav-service-dropdown ${mobile ? 'nav-service-mobile' : ''} ${servicesOpen ? 'is-open' : ''}`}>
    <div className="nav-service-control">
      <button className="nav-service-toggle" type="button" aria-expanded={servicesOpen} onClick={() => setServicesOpen(value => !value)}><span className="nav-service-label">Services</span><span className="nav-service-chevron" aria-hidden="true"/></button>
    </div>
    <div className="nav-service-menu" aria-label="Services">
      <Link to="/services" onClick={closeMenus}>All services <span aria-hidden="true">↗</span></Link>
      {services.map(service => <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMenus}>{service.name}</Link>)}
    </div>
  </div>

  return <header className={`site-header ${compact ? 'site-header-scrolled' : 'site-header-top'}`}>
    <nav className="wrap navbar">
      <div className="nav-side-left">{serviceMenu()}{nav('/memberships', 'Memberships')}</div>
      <Link to="/" className="brand" aria-label="Tennessee Transparent home"><img src="/mark.png" alt=""/><span className="brand-name">Tennessee Transparent<small>Window Cleaning</small></span></Link>
      <div className="nav-side-right"><div className="nav-main-links">{nav('/gallery', 'Gallery')}{nav('/reviews', 'Reviews')}{nav('/areas', 'Areas')}</div><div className="nav-actions"><Quote>Free quote</Quote>{call}</div></div>
      <Link to="/contact" className="mobile-book">Book</Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => { setOpen(value => !value); setServicesOpen(false) }}><span className="menu-bars" aria-hidden="true"><i/><i/><i/></span></button>
      <div className={`nav-links ${open ? 'nav-open' : ''}`}>{serviceMenu(true)}{nav('/memberships', 'Memberships')}{nav('/gallery', 'Gallery')}{nav('/reviews', 'Reviews')}{nav('/areas', 'Areas')}<Quote>Free quote</Quote>{call}</div>
    </nav>
  </header>
}function ServiceCards({ limit = 6 }) { return <div className="service-grid">{services.slice(0, limit).map((s, i) => <Link key={s.slug} to={`/services/${s.slug}`} className="service-card"><div className="service-image"><img src={photo(photos[s.name] || 'photo-1600585154340-be6161a56a0c', 850)} alt={`${s.name} in Nashville`} loading="lazy"/><span className="image-index">0{i + 1}</span><span className="round-arrow">↗</span></div><div className="service-info"><h3>{s.name}</h3><p>{s.text}</p></div></Link>)}</div> }function Reviews({ fullPage = false }) { const [offset, setOffset] = useState(0), ordered = reviews.map((_, i) => reviews[(i + offset) % reviews.length]); const reviewCard = ([name, quote], i) => <article className={`testimonial-card ${i === 1 ? 'testimonial-featured' : ''}`} key={name}><div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div><p>{quote}</p><div className="testimonial-person"><span className="testimonial-avatar" aria-hidden="true">{name.split(' ').map(n => n[0]).join('')}</span><div><b>{name}</b><small>Verified customer review</small></div></div></article>; if (fullPage) { const columns = [0,1,2].map(column => reviews.filter((_, i) => i % 3 === column)); return <div className="reviews-wall"><div className="reviews-wall-intro"><span className="eyebrow"><span className="eyebrow-dot"/> Testimonials</span><h2>What our customers<br/><em>say about us.</em></h2><p>Thoughtful work, clear windows, and kind words from Nashville neighbors.</p></div><div className="review-wall-columns" aria-label="Customer testimonials">{columns.map((column, i) => <div className={`review-wall-column review-wall-column-${i + 1}`} key={i}><div className="review-wall-track">{[0,1].map(copy => <div className="review-wall-stack" key={copy} aria-hidden={copy ? true : undefined}>{column.map(reviewCard)}</div>)}</div></div>)}</div><div className="review-cta"><Quote/></div></div> }; return <div className="testimonial-showcase"><div className="testimonial-track">{ordered.slice(0, 3).map(reviewCard)}</div><div className="testimonial-arrows"><button aria-label="Previous review" onClick={() => setOffset((offset + reviews.length - 1) % reviews.length)}>←</button><button aria-label="Next review" onClick={() => setOffset((offset + 1) % reviews.length)}>→</button></div><a href={google} className="testimonial-google">★★★★★ <span>Read our Google reviews ↗</span></a></div> }
function Plans() { return <><div className="plans-grid">{[['01', 'Annual', 'A fresh start, once a year.'], ['02', 'Biannual', 'Bright windows for every season.'], ['03', 'Quarterly', 'Our most-loved year-round care.']].map(([no, name, text]) => <div className="plan-card" key={name}><span className="plan-no">{no} / MEMBERSHIP</span><h3>{name}<br/>care.</h3><p>{text}</p><span className="plan-benefit">Member savings · Priority scheduling</span><Quote>Explore plans ↗</Quote></div>)}</div><p className="plan-guarantee">Quarterly window cleaning also includes our exclusive 7-day rain guarantee.</p></> }
const Section = ({ id, kicker, title, children, className = '' }) => <section id={id} className={`section ${className}`}><div className="wrap">{kicker && <div className="eyebrow"><span className="eyebrow-dot"/>{kicker}</div>}{title && <h2 className="section-title">{title}</h2>}{children}</div></section>
const homeCounties = [['Davidson County',['Nashville','Belle Meade','Green Hills','Sylvan Park','West Meade','Bellevue','Forest Hills','Oak Hill','Goodlettsville','Hermitage','Old Hickory']],['Williamson County',['Brentwood','Franklin','Cool Springs','Nolensville']],['Sumner County',['Hendersonville']],['Wilson County',['Mount Juliet']]]
function HomeAreas({ mapOnly = false, staticLocations = false }) {
  const [open, setOpen] = useState('')
  const cityHref = place => `/areas/${place.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  if (staticLocations) return <section className="home-areas static-locations"><div className="wrap"><div className="coverage-overview"><div className="coverage-map"><iframe title="Map of the Nashville and Middle Tennessee service area" loading="lazy" src="https://maps.google.com/maps?q=Nashville,TN&z=9&output=embed"/></div><div className="coverage-copy"><span className="eyebrow"><span className="eyebrow-dot"/> Nashville and nearby</span><h2>Our coverage map</h2><p>Careful window cleaning for homes across Nashville and Middle Tennessee. Browse our county list to find your community.</p><ul><li><span className="coverage-pin" aria-hidden="true">⌖</span> Locally owned and operated in Middle Tennessee</li><li><span className="coverage-pin" aria-hidden="true">⌖</span> 17 communities across four counties</li><li><span className="coverage-pin" aria-hidden="true">⌖</span> Licensed and insured service</li></ul></div></div><div className="county-area-sections">{homeCounties.map(([county, places])=><section className="county-area-section" key={county}><header className="county-area-heading"><h2>{county}</h2><span>{places.length} {places.length === 1 ? 'city' : 'cities'}</span></header><p className="county-area-intro">Window cleaning and exterior care for homes in {county.replace(' County','')} County communities.</p><div className="city-card-grid">{places.map(place=><Link to={cityHref(place)} className="city-area-card" key={place}><div className="city-area-title"><span className="city-pin" aria-hidden="true">⌖</span><h3>{place}, TN</h3></div><p>Thoughtful window cleaning and exterior care for homes in {place}.</p><span className="city-area-link">View city <span>↗</span></span></Link>)}</div></section>)}</div><div className="location-cta"><Quote/></div></div></section>
  return <section className={`home-areas ${mapOnly ? 'map-only' : ''}`}><div className="wrap">{!mapOnly && <><div className="home-areas-heading"><span className="eyebrow">Nashville and nearby</span><h2>Serving near you</h2></div><h3 className="home-areas-state">Tennessee</h3></>}<div className="home-areas-layout"><iframe title="Map of the Nashville and Middle Tennessee service area" loading="lazy" src="https://maps.google.com/maps?q=Nashville,TN&z=9&output=embed"/>{!mapOnly && <div className="county-list">{homeCounties.map(([county, places])=><details key={county} className="county-item" open={open === county} onToggle={event => { if (event.currentTarget.open) setOpen(county) }}><summary onClick={event => { if (open === county) { event.preventDefault(); setOpen('') } }}><b>{county}</b><span>{places.length} {places.length === 1 ? 'area' : 'areas'}</span><i aria-hidden="true">{open === county ? '−' : '+'}</i></summary><div className="county-place-links">{places.map(place=><Link key={place} to={cityHref(place)}>{place}<span aria-hidden="true">↗</span></Link>)}</div></details>)}<Link className="county-all" to="/areas">View every service area <span>↗</span></Link></div>}</div>{!mapOnly && <div className="location-cta"><Quote/></div>}</div></section>
}function HomeFaq() {
  const items = [
    ['How often should Nashville homes be cleaned?', 'Many homes benefit from window cleaning once or twice a year, with gutter service around leaf season and after heavy storms.'],
    ['Can window and gutter cleaning be done together?', 'Yes. We can coordinate windows, gutters, and exterior care in one visit, based on your home and the services you need.'],
    ['Do you serve my Nashville-area neighborhood?', 'We serve Nashville and nearby communities across Middle Tennessee. Check the coverage map below to find your area.'],
  ]
  return <section className="home-faq-section"><div className="wrap"><span className="eyebrow"><span className="eyebrow-dot"/> Local questions, clear answers</span><h2>Planning home cleaning in Nashville, TN.</h2><div className="home-faq-grid">{items.map(([question, answer]) => <article className="home-faq-card" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></div></section>
}
function HomeGallery() {
  const projects = [
    { image: '/home-project.jpg', alt: 'Window cleaning at a Tennessee home', area: 'Nashville, TN', service: 'Window cleaning', title: 'A brighter view at home', featured: true },
    { image: photo(photos['Gutter Cleaning'], 1100), alt: 'Residential gutter cleaning', area: 'Franklin, TN', service: 'Gutter cleaning', title: 'Ready for the next rain' },
    { image: photo(photos['Residential Window Cleaning'], 1100), alt: 'Bright residential windows', area: 'Brentwood, TN', service: 'Window cleaning', title: 'More light, all around' },
  ]
  return <section className="home-gallery-section"><div className="wrap"><div className="home-gallery-heading"><div><span className="eyebrow"><span className="eyebrow-dot"/> Recent work</span><h2>Real homes. Noticeably<br/>brighter results.</h2></div><Link className="home-gallery-link" to="/gallery">Explore all projects <span aria-hidden="true">→</span></Link></div><div className="home-gallery-grid">{projects.map((project, index) => <Link className={`home-gallery-card ${project.featured ? 'home-gallery-featured' : ''}`} to="/gallery" key={project.title}><img src={project.image} alt={project.alt} loading="lazy"/><span className="home-gallery-meta"><span>⌖ {project.area} <i>/</i> {project.service}</span><b>{project.title}</b></span></Link>)}</div></div></section>
}
function BackToTop() {
  const buttonRef = useRef(null)
  useGSAP(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const button = buttonRef.current
    const trigger = ScrollTrigger.create({
      trigger: '.hero',
      start: 'bottom top',
      onEnter: () => gsap.to(button, { autoAlpha: 1, duration: reduceMotion ? 0 : 0.25, overwrite: true }),
      onLeaveBack: () => gsap.to(button, { autoAlpha: 0, duration: reduceMotion ? 0 : 0.2, overwrite: true }),
    })
    return () => trigger.kill()
  }, { scope: buttonRef })
  const goTop = () => lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  return <button ref={buttonRef} type="button" className="back-to-top" onClick={goTop} aria-label="Back to top">↑</button>
}
function Home() {
  const root = useRef(null)
  useSeo('Nashville Window Cleaning', 'Locally owned window, gutter and solar panel cleaning in Nashville, Tennessee. Request a free quote.')
  useEffect(() => {
    const node = root.current
    const refresh = () => ScrollTrigger.refresh()
    node?.addEventListener('load', refresh, true)
    return () => node?.removeEventListener('load', refresh, true)
  }, [])
  return <div className="home-motion-root" ref={root}>
    <IntroSplash/>
    <Hero/>
    <Reveal><div className="trust-strip"><div className="wrap trust-inner"><span>THE CLEAR CHOICE IN MIDDLE TENNESSEE</span><b>Licensed &amp; insured</b><i/><b>Locally owned &amp; operated</b><i/><b>Google Business Profile verified</b><i/><b>7-day satisfaction guarantee</b></div></div></Reveal>
    <Reveal><Section id="services" kicker="A clearer view starts here" title={<>Clean glass.<br/><em>Good as new.</em></>} className="services-section"><div className="section-intro"><p>From the first pane to the last detail, our local crew brings care, consistency, and a little more sunshine into every space.</p></div><ServiceCards/><div className="services-end"><Link className="text-link" to="/services">Explore all services <span>↗</span></Link></div></Section></Reveal>
    <Reveal><section className="project-band"><div className="project-image"><img src="/home-project.jpg" alt="A Tennessee home with bright, clean windows and a stone chimney" loading="lazy"/></div><div className="project-copy"><div className="eyebrow"><span className="eyebrow-dot"/> The Tennessee Transparent standard</div><h2>The details<br/>make the <em>view.</em></h2><p>Respect for your home. Care in every corner. Windows you’ll notice for all the right reasons.</p><Link to="/about" className="text-link">A little about us <span>↗</span></Link><div className="project-caption"><span>CLIENT-SHARED HOME · NASHVILLE, TN</span><span>01 / PROJECT PHOTO</span></div></div></section></Reveal>
    <Reveal><Section kicker="Make room for more sunshine" title="A little upkeep. A lot of bright." className="membership-section"><div className="section-intro"><p>Keep that just-cleaned feeling all year with a schedule that fits your home.</p><Link className="text-link" to="/memberships">Membership details <span>↗</span></Link></div><Plans/></Section></Reveal>
    <Reveal><section className="review-section"><div className="wrap"><Reviews/><div className="review-cta"><Quote/></div></div></section></Reveal>
    <Reveal><HomeFaq/></Reveal>
    <Reveal><HomeGallery/></Reveal>
    <Reveal><HomeAreas/></Reveal>
    <Reveal><section className="cta-band"><div className="wrap cta-inner"><div><div className="eyebrow"><span className="eyebrow-dot"/> Your home, at its brightest</div><h2>Ready for that<br/><em>clear-view feeling?</em></h2></div><div><p>Tell us a little about your place. We’ll take it from there.</p><Quote/></div></div></section></Reveal>
    <BackToTop/>
  </div>
}function SiteFooter() { return <footer className="footer"><div className="wrap footer-main"><div className="footer-brand"><img src="/logo.png" alt="Tennessee Transparent Window Cleaning"/><p>Locally owned. Detail minded.<br/>Proud to serve Middle Tennessee.</p><a className="footer-phone" href={tel}>{phone} ↗</a><span className="footer-location">Nashville, Tennessee &amp; nearby communities</span></div><div><span className="footer-label">THE COMPANY</span><Link to="/contact">Contact</Link><Link to="/about">About us</Link><Link to="/gallery">Gallery</Link><Link to="/reviews">Customer reviews</Link><Link to="/faq">FAQs</Link></div><div><span className="footer-label">WHAT WE DO</span><Link to="/services/residential-window-cleaning">Residential windows</Link><Link to="/services/commercial-window-cleaning">Commercial windows</Link><Link to="/services/gutter-cleaning">Gutter cleaning</Link><Link to="/services/solar-panel-cleaning">Solar panel cleaning</Link></div><div><span className="footer-label">AROUND NASHVILLE</span>{['Nashville','Brentwood','Franklin','Hendersonville','Mount Juliet'].map(city=><Link key={city} to={`/areas/${city.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{city}</Link>)}<Link className="footer-view-areas" to="/areas">View all areas ↗</Link></div></div><div className="wrap footer-bottom"><span>© 2026 Tennessee Transparent. All rights reserved.</span><span>Set the Standard. Be the Standard.</span><span className="powered-by">Powered by <img src="/amplify-logo.png" alt="AMPLIFY"/></span></div></footer> }
function Form() { const send = e => { e.preventDefault(); const d = new FormData(e.target); location.href = `mailto:${email}?subject=Free quote request&body=${encodeURIComponent([...d].map(([k, v]) => `${k}: ${v}`).join('\n'))}` }; return <form onSubmit={send} className="quote-form">{['Name', 'Phone', 'Email', 'Address'].map(f => <label key={f}>{f}<input name={f} required aria-label={f} placeholder={`Your ${f.toLowerCase()}`} type={f === 'Email' ? 'email' : f === 'Phone' ? 'tel' : 'text'}/></label>)}<label>Service<select name="Service" aria-label="Service">{services.map(s => <option key={s.slug}>{s.name}</option>)}</select></label><label className="form-wide">A few details<textarea name="Details" aria-label="Details" placeholder="Anything you’d like us to know?"/></label><button className="btn form-wide">Send my quote request ↗</button></form> }
const Page = ({ title, desc, h1, children, className = '' }) => { useSeo(title, desc); return <><div className={`page-heading ${className}`}><div className="wrap"><div className="eyebrow"><span className="eyebrow-dot"/> Tennessee Transparent · Nashville, TN</div><h1>{h1}</h1><p>{desc}</p></div></div>{children}</> }
const cityProfiles = {
  Nashville: { scene: 'historic homes, lively neighborhood streets and bright modern spaces', words: 'From classic porches to newer homes, Nashville properties see plenty of pollen, rain and everyday dust. We tailor each visit to the glass and exterior surfaces you want cared for.', zones: ['Green Hills', 'Sylvan Park', 'West Meade', 'Bellevue', 'Hermitage'], hero: 'photo-1600607687939-ce8a6c25118c' },
  'Belle Meade': { scene: 'tree-shaded streets, generous windows and established homes', words: 'Mature trees bring welcome shade and seasonal pollen around Belle Meade. Our team works carefully around landscaping and detailed home exteriors while refreshing the glass.', zones: ['Belle Meade Boulevard', 'Harding Pike', 'Belle Meade Links', 'Warner Parks edge'], hero: 'photo-1600585154340-be6161a56a0c' },
  'Green Hills': { scene: 'quiet residential streets, townhomes and busy local storefronts', words: 'Homes and businesses around Green Hills benefit from a clean, well-kept first impression. We can focus on residential glass or coordinate a practical storefront routine.', zones: ['Hillsboro Pike', 'Woodmont', 'Burton Hills', 'Lipscomb area'], hero: 'photo-1600566753086-00f18fb6b3ea' },
  'Sylvan Park': { scene: 'welcoming bungalows, porches and leafy neighborhood blocks', words: 'Sylvan Park homes have plenty of character and beautiful natural light. We take a careful approach to older windows, screens and the surrounding spaces.', zones: ['McCabe Greenway', 'Murphy Road', 'Richland', 'Charlotte Park'], hero: 'photo-1600210492486-724fe5c67fb0' },
  'West Meade': { scene: 'wooded lots, spacious homes and long established streets', words: 'Tree cover and changing seasons can leave glass and exterior surfaces looking dull. We plan each visit around your property, access and preferred service.', zones: ['Brookmeade', 'Hillwood', 'White Bridge', 'Charlotte Pike'], hero: 'photo-1600047509807-ba8f99d2cdde' },
  Bellevue: { scene: 'established neighborhoods, new homes and green spaces', words: 'Bellevue properties range from long-established homes to newer builds. We help keep windows, gutters and exterior surfaces looking cared for through the seasons.', zones: ['Bellevue Park', 'Harpeth Valley', 'River Plantation', 'Highway 70 South'], hero: 'photo-1600566753190-17f0baa2a6c3' },
  'Forest Hills': { scene: 'wooded properties, hillside homes and quiet residential roads', words: 'Shaded lots and mature landscaping call for a thoughtful exterior-care routine. We work carefully around your property and focus on the areas you want refreshed.', zones: ['Granny White Pike', 'Old Hickory Boulevard', 'Radnor Lake area', 'Warner Parks edge'], hero: 'photo-1511818966892-d7d671e672a2' },
  'Oak Hill': { scene: 'leafy estates, distinctive homes and generous outdoor spaces', words: 'Oak Hill homes often sit among mature trees and landscaped grounds. Our team takes care around the property while bringing clarity back to windows and exterior surfaces.', zones: ['Franklin Pike', 'Seven Hills', 'Radnor Lake area', 'South Nashville'], hero: 'photo-1600607687920-4e2a09cf159d' },
  Brentwood: { scene: 'tree-lined neighborhoods, larger homes and light-filled interiors', words: 'Seasonal pollen and mature landscaping can leave windows hazy and gutters full. We run local routes through Brentwood and adjust each visit to your home and priorities.', zones: ['Governors Club', 'Sunset Road', 'Concord Road corridor', 'Crockett Park area', 'Ravenwood'], hero: 'photo-1600585154340-be6161a56a0c' },
  Franklin: { scene: 'historic streets, established neighborhoods and growing communities', words: 'Franklin homes bring together historic details and newer construction. We’ll confirm the surfaces and access with you, then provide careful service that suits your property.', zones: ['Downtown Franklin', 'Westhaven', 'Fieldstone Farms', 'McKay’s Mill'], hero: 'photo-1600607687939-ce8a6c25118c' },
  'Cool Springs': { scene: 'modern homes, office properties and active retail corridors', words: 'Cool Springs mixes residential neighborhoods with businesses that need dependable presentation. Ask us about home service or scheduling storefront and commercial glass.', zones: ['Mallory Lane', 'Carothers Parkway', 'McEwen', 'Berry Farms'], hero: 'photo-1486406146926-c627a92ad1ab' },
  Nolensville: { scene: 'newer neighborhoods, welcoming homes and a growing town center', words: 'Nolensville’s mix of established homes and newer communities deserves a service plan that fits the property. We can help with windows, gutters and other exterior-care needs.', zones: ['Burkitt', 'Bent Creek', 'Summerlyn', 'Nolensville Road'], hero: 'photo-1600566753086-00f18fb6b3ea' },
  Hendersonville: { scene: 'family homes, established neighborhoods and lake-area properties', words: 'Changing weather and seasonal debris can affect glass and gutters around Hendersonville. We keep the process straightforward and work with care around your home.', zones: ['Indian Lake', 'Saundersville', 'Drakes Creek', 'Old Hickory Lake area'], hero: 'photo-1600047509807-ba8f99d2cdde' },
  Goodlettsville: { scene: 'classic homes, newer neighborhoods and locally owned businesses', words: 'From residential windows to business frontages, we help Goodlettsville properties stay welcoming and well cared for. Tell us what you need and we’ll shape the visit around it.', zones: ['Mansker Farms', 'Long Hollow', 'Rivergate', 'Conference Drive'], hero: 'photo-1497366754035-f200968a6e72' },
  Hermitage: { scene: 'established homes, new communities and tree-lined streets', words: 'Pollen, rain and yard debris can build up across the seasons. We provide careful window and exterior cleaning for Hermitage homes, with service options to fit your schedule.', zones: ['Tulip Grove', 'Hermitage Hills', 'Andrew Jackson Parkway', 'Old Hickory Lake area'], hero: 'photo-1600566753190-17f0baa2a6c3' },
  'Old Hickory': { scene: 'historic village homes, lakeside streets and established properties', words: 'Old Hickory has a distinct mix of home styles and mature surroundings. We take time to understand your property and care for the windows and exterior areas you select.', zones: ['Old Hickory Village', 'Lakewood', 'DuPont', 'Madison'], hero: 'photo-1511818966892-d7d671e672a2' },
  'Mount Juliet': { scene: 'growing neighborhoods, family homes and busy local businesses', words: 'Mount Juliet’s changing seasons bring pollen, dust and leaves to homes and storefronts. We offer a clear, dependable process for the exterior care your property needs.', zones: ['Providence', 'Beckwith Crossing', 'Lake Providence', 'Old Lebanon Dirt Road'], hero: 'photo-1600607687920-4e2a09cf159d' }
};
function CityPage() {
  const { citySlug } = useParams();
  const city = areas.find(name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === citySlug);
  if (!city) return <Page title="Area not found" h1="City not found" desc="Explore our Middle Tennessee service areas."><Section><Link className="text-link" to="/areas">See all service areas ↗</Link></Section></Page>;
  const county = homeCounties.find(([, places]) => places.includes(city))?.[0] || 'Middle Tennessee';
  const profile = cityProfiles[city] || { scene: 'welcoming homes and local businesses', words: 'We provide careful window and exterior cleaning for homes and businesses in the area, with each visit planned around your property and priorities.', zones: [], hero: 'photo-1600607687939-ce8a6c25118c' };
  const countyNeighbors = areas.filter(name => name !== city && homeCounties.find(([, places]) => places.includes(name))?.[0] === county);
  const nearbyFallbacks = { Hendersonville: ['Goodlettsville', 'Hermitage', 'Old Hickory', 'Mount Juliet'], 'Mount Juliet': ['Hermitage', 'Old Hickory', 'Hendersonville', 'Nolensville'] };
  const nearby = [...countyNeighbors, ...(nearbyFallbacks[city] || areas)].filter((name, index, list) => name !== city && list.indexOf(name) === index).slice(0, 4);
  const cityServices = ['Residential Window Cleaning', 'Gutter Cleaning', 'Solar Panel Cleaning', 'Commercial Window Cleaning'].map(name => services.find(item => item.name === name)).filter(Boolean);
  useSeo('Window Cleaning in ' + city + ', TN', 'Window, gutter and exterior cleaning for homes and businesses in ' + city + ', Tennessee. Request a free quote from Tennessee Transparent.');
  return <div className="city-page">
    <section className="city-hero" style={{ '--city-hero': 'url(' + photo(profile.hero, 2000) + ')' }}><div className="wrap city-hero-inner"><div className="city-hero-copy"><span className="city-location-pill"><span aria-hidden="true">⌖</span> {city}, TN · {county}</span><h1>{city} homes<br/>look better with<br/>a clearer view.</h1><p>Careful window and exterior cleaning for {profile.scene}.</p><div className="city-hero-actions"><Quote>Get a free quote</Quote><a className="city-call-button" href={tel}><span aria-hidden="true">☎</span> {phone}</a></div></div><aside className="city-proof-card"><div className="city-proof-stars" aria-label="Five stars">★★★★★</div><h2>Local care, without the runaround.</h2><p>Clear scheduling, careful work and one accountable Middle Tennessee crew.</p></aside></div></section>
    <section className="city-intro-section"><div className="wrap city-intro-grid"><div className="city-intro-copy"><span className="eyebrow"><span className="eyebrow-dot"/> The local picture</span><h2>Home care shaped around {city}.</h2><p>{profile.words}</p><p>We can help coordinate a one-time refresh or a recurring visit. Before we begin, we’ll confirm the requested work, timing and access details with you.</p><hr/><h3>Care that fits your property</h3><div className="city-service-values"><span>✓ Windows</span><span>✓ Gutters</span><span>✓ Exterior surfaces</span></div></div><aside className="city-route-panel"><span className="eyebrow">Regular routes through</span><h3>Neighborhoods across {city}</h3><div className="city-zone-list">{profile.zones.map(zone => <span key={zone}>{zone}</span>)}</div><div className="city-route-points"><p><span>◇</span> Fully insured, careful service on every property.</p><p><span>◷</span> Clear arrival windows and straightforward communication.</p><p><span>⌖</span> Locally owned and serving Middle Tennessee.</p></div><Quote>Plan my service</Quote></aside></div></section>
    <section className="city-services-section"><div className="wrap"><div className="city-section-heading"><div><span className="eyebrow"><span className="eyebrow-dot"/> Four services. One trusted crew.</span><h2>Exterior care made for {city} homes.</h2></div><p>Book window, gutter or solar panel cleaning on its own, or ask us to coordinate services for your home.</p></div><div className="city-service-grid">{cityServices.map((item, index) => <Link key={item.slug} className="city-service-card" to={'/services/' + item.slug}><img src={photo(photos[item.name] || profile.hero, 850)} alt={item.name + ' in ' + city} loading="lazy"/><div><span>0{index + 1} / SERVICE</span><h3>{item.name}</h3><p>{item.text}</p><b>Explore service ↗</b></div></Link>)}</div></div></section>
    <section className="city-season-section"><div className="wrap city-season-grid"><div><span className="eyebrow"><span className="eyebrow-dot"/> A practical local schedule</span><h2>Care for {city} through every season.</h2><p>Seasonal pollen, rain and fallen leaves can change what your home needs throughout the year. A well-timed cleaning can refresh your windows and help keep gutters clear.</p><p>Choose a one-time visit or ask about recurring service. We’ll talk through the areas you want cleaned and help set a schedule that makes sense for your property.</p><Quote>Get a free quote</Quote></div><figure><img src={photo(profile.hero, 1300)} alt={'Home exterior in ' + city} loading="lazy"/><figcaption>{city}, Tennessee · Home exterior care</figcaption></figure></div></section>
    <section className="city-faq-section"><div className="wrap"><span className="eyebrow"><span className="eyebrow-dot"/> Local questions, clear answers</span><h2>Planning window cleaning in {city}, TN.</h2><div className="city-faq-grid"><article><h3>How often should {city} homes be cleaned?</h3><p>It depends on nearby trees, exposure and your preferred view. Many homeowners choose one or two window cleanings a year and schedule gutter care around leaf season.</p></article><article><h3>Can I combine services?</h3><p>Yes. Ask about combining window, gutter and other exterior cleaning in one quote. We’ll confirm what fits your property and timing.</p></article><article><h3>Do you serve nearby neighborhoods?</h3><p>Yes. We serve {city} and communities across {county}. Share your address when requesting a quote and we’ll confirm service availability.</p></article></div></div></section>
    <section className="city-nearby-section"><div className="wrap"><div className="city-section-heading"><div><span className="eyebrow"><span className="eyebrow-dot"/> Around {city}</span><h2>Nearby cities we serve.</h2></div><Link className="text-link" to="/areas">See all service cities ↗</Link></div><div className="city-nearby-grid">{nearby.map(name => <Link to={'/areas/' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-')} key={name}><span>⌖</span><b>{name}, TN</b><i>View city ↗</i></Link>)}</div></div></section>
    <section className="city-final-cta"><div className="wrap"><div><span className="eyebrow"><span className="eyebrow-dot"/> Let’s make it shine</span><h2>Ready for a cleaner home in {city}?</h2><p>Choose the service you need or ask us to build a simple plan around your property.</p></div><Quote>Get a free quote</Quote></div></section>
  </div>;
}
function Service() { const s = services.find(x => x.slug === useParams().slug); if (!s) return <Page title="Not found" h1="Page not found" desc="Let’s get you back on track."><Section><Quote/></Section></Page>;
  const kind = /gutter/i.test(s.name) ? 'gutter' : /solar/i.test(s.name) ? 'solar' : /commercial|storefront/i.test(s.name) ? 'business' : /screen|track|skylight|stain|construction/i.test(s.name) ? 'detail' : 'window';
  const content = {
    window: { intro: `A careful clean for ${s.name.toLowerCase()}, planned around your home and the way you use each room. We focus on a clear, even finish and treat the surrounding space with care.`, approach: 'A clear result, with care at every step.', approachText: 'We arrive ready, walk through the work with you, and protect nearby floors, furnishings, and landscaping. Glass, frames, and the areas we touch are handled thoughtfully, with a final check before we wrap up.', fit: 'A brighter view, made simple.', fitText: 'This service is a great fit when dust, pollen, fingerprints, or weather marks are taking away from your view. Choose a one-time refresh or ask us about a regular cleaning rhythm for your home.', points: ['Interior and exterior options', 'Careful work around your home', 'A clear finish with attention to detail'], second: 'photo-1600607687939-ce8a6c25118c' },
    gutter: { intro: `Keep your ${s.name.toLowerCase()} routine simple with a thorough removal of leaves and debris, helping rainwater move through the system as intended.`, approach: 'Thoughtful work from roofline to cleanup.', approachText: 'We check the accessible gutter run, remove accumulated debris, and tidy the work area when finished. The scope is confirmed before we begin so you know what to expect at your property.', fit: 'For homes through every season.', fitText: 'Seasonal debris and changing weather can leave gutters packed. A one-time visit or recurring plan can help you stay ahead of buildup around your home.', points: ['Leaf and debris removal', 'Care around roofline and landscaping', 'One-time and recurring options'], second: 'photo-1600047509807-ba8f99d2cdde' },
    solar: { intro: 'A careful cleaning helps clear away dust and environmental buildup from accessible solar panels, keeping their surface looking its best.', approach: 'A gentle approach to panel care.', approachText: 'We work carefully around your panels and follow a considered process for removing surface grime. We confirm access and scope with you before scheduling the work.', fit: 'For panels ready for a refresh.', fitText: 'If dust, pollen, or visible buildup has collected on your panels, ask us about a cleaning visit and we’ll help determine the right scope for your property.', points: ['Surface dirt and dust removal', 'Careful work around the panel array', 'Scope confirmed before service'], second: 'photo-1509391366360-2e959784a276' },
    business: { intro: `A tidy, dependable ${s.name.toLowerCase()} service that helps your business put its best face forward, with scheduling shaped around your property.`, approach: 'Reliable care for a busy property.', approachText: 'We coordinate the work with you, clean the agreed glass areas, and keep the service straightforward from arrival through the final walkthrough. Recurring visits are available for businesses that want a consistent routine.', fit: 'For welcoming storefronts and workspaces.', fitText: 'Clear glass makes a strong first impression for customers and teams. Tell us about your building and preferred timing so we can shape a practical service plan.', points: ['Service tailored to the property', 'One-time or recurring visits', 'Scheduling coordinated with your team'], second: 'photo-1486406146926-c627a92ad1ab' },
    detail: { intro: `Focused ${s.name.toLowerCase()} for the areas that need a little extra attention. We confirm the details with you and work carefully for a clean, finished result.`, approach: 'The details make the difference.', approachText: 'We take time to assess the surface and surrounding area, explain the work, and use a method suited to the service. Access and any special conditions are discussed before the visit.', fit: 'For the spots a standard clean can miss.', fitText: 'When buildup collects in screens, tracks, skylights, or on glass, a focused service can help restore a cleaner appearance. We’ll confirm what is accessible and appropriate for your property.', points: ['Focused attention on the service area', 'Careful assessment before work begins', 'Clear scope and expectations'], second: photos[s.name] || 'photo-1600566753086-00f18fb6b3ea' }
  }[kind];
  return <Page title={`${s.name} in Nashville, TN`} desc={s.text} h1={s.name} className="service-detail-heading"><div className="service-detail wrap">
    <section className="service-story service-story-first"><div className="service-story-copy"><div className="eyebrow"><span className="eyebrow-dot"/> Nashville · Tennessee Transparent</div><h2>{s.name}.</h2><p>{content.intro}</p><p>{s.text} Our local team makes the process easy with clear communication and careful work from start to finish.</p><ul className="service-detail-points">{content.points.map(point => <li key={point}><span aria-hidden>✓</span>{point}</li>)}</ul></div><figure className="service-story-image"><img src={photo(photos[s.name] || content.second, 1300)} alt={`${s.name} service in Middle Tennessee`} /><figcaption>{s.name} · Middle Tennessee</figcaption></figure></section>
    <section className="service-story service-story-reverse"><figure className="service-story-image"><img src={photo(content.second, 1300)} alt={`${s.name} care for local homes and properties`} loading="lazy"/><figcaption>Thoughtful care, clear results</figcaption></figure><div className="service-story-copy"><div className="eyebrow"><span className="eyebrow-dot"/> Our approach</div><h2>{content.approach}</h2><p>{content.approachText}</p><h3>{content.fit}</h3><p>{content.fitText}</p><Quote/></div></section>
    <section className="service-detail-cta"><div><span className="eyebrow"><span className="eyebrow-dot"/> A clearer view starts here</span><h2>Let’s talk about your {s.name.toLowerCase()}.</h2><p>Tell us a little about your property and we’ll help you find the right next step.</p></div><Quote/></section>
    <div className="service-detail-areas"><span>Serving Nashville and nearby communities</span><Link className="service-area-button" to="/areas">Explore our service areas <span aria-hidden>↗</span></Link></div>
  </div></Page>
}
function App() { const { pathname } = useLocation(); useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; lenis = new Lenis({ smoothWheel: true }); lenis.on('scroll', ScrollTrigger.update); const tick = t => lenis?.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0); return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null } }, []); useEffect(() => { lenis ? lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0) }, [pathname]); return <div className="app-shell"><Topbar/><main className={pathname === "/" ? "home-main" : "inner-main"}><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<><Page title="Services" h1="Our services" desc="Window, gutter and solar panel cleaning for Nashville homes and businesses." className="services-page-banner"/><Section kicker="Clean spaces, considered care" title="A service for every surface." className="services-catalog-section"><ServiceCards limit={services.length}/></Section></>}/><Route path="/services/:slug" element={<Service/>}/><Route path="/about" element={<><Page title="About" h1="About us" desc="Locally owned in Nashville, with 100+ jobs completed." className="about-page-banner"/><Section kicker="A local team with a clear purpose" title="Meet Dawson."><p className="detail-paragraph">Dawson Schmutz started Tennessee Transparent in high school and still leads the local team today. We take pride in treating every home with the same care we’d bring to our own.</p><p className="detail-paragraph">Set the Standard. Be the Standard.</p></Section><section className="about-story-copy wrap"><span className="eyebrow"><span className="eyebrow-dot"/> The care behind the clean</span><h2>We treat every home with care.</h2><p>Our locally owned team is built around careful work, clear communication, and respect for the spaces our neighbors call home. From the first conversation to the final glass check, we take time to do the details right.</p><p>Our goal is simple: leave your home brighter, make the process easy, and give you a result you feel good about.</p></section><section className="about-final-cta"><div className="wrap about-final-cta-inner"><div><span className="eyebrow"><span className="eyebrow-dot"/> Let’s make it shine</span><h2>Ready to see your<br/>home in a new light?</h2><p>Tell us what needs attention and we’ll build a clear, no-pressure estimate around your home.</p></div><div className="about-final-actions"><Quote>Get a free estimate</Quote><a href={tel}><span aria-hidden="true">☎</span> {phone}</a></div></div></section></>}/><Route path="/gallery" element={<><Page title="Gallery" h1="The view, improved." desc="A few places around Nashville we’ve had the pleasure of caring for." className="services-page-banner gallery-page-banner"/><Section kicker="Recent work around town" title="A little more light."><div className="gallery-grid"><figure className="gallery-feature"><img src="/home-project.jpg" alt="Tennessee home exterior and stone chimney"/><figcaption>Client-shared home photo · Nashville</figcaption></figure><figure><img src={photo(photos['Residential Window Cleaning'], 1000)} alt="Bright home windows"/><figcaption>Residential window service imagery</figcaption></figure><figure><img src={photo(photos['Commercial Window Cleaning'], 1000)} alt="Modern commercial building"/><figcaption>Commercial window service imagery</figcaption></figure></div><p className="detail-paragraph">Send us your before and after photos and we’ll add them to the project gallery.</p></Section></>}/><Route path="/reviews" element={<><Page title="Reviews" h1="Good words." desc="Kind words from the neighbors who make Nashville home." className="reviews-page-banner"/><div className="review-section"><div className="wrap"><Reviews fullPage/></div></div></>}/><Route path="/faq" element={<><Page title="FAQ" h1="Good questions." desc="A few things neighbors often ask us."/><Section kicker="Here to make it simple" title="The details, answered."><div className="faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></Section></>}/><Route path="/contact" element={<><Page title="Contact" h1="Let’s get a quote." desc="A brighter view starts with a quick hello."/><Section kicker="Tell us about your place" title="We’ll be in touch."><Form/><p className="contact-meta"><a href={tel}>{phone}</a> · <a href={`mailto:${email}`}>{email}</a> · <a href={book}>Book online ↗</a></p></Section></>}/><Route path="/memberships" element={<><Page title="Memberships" h1="Bright, all year." desc="Recurring window and gutter cleaning, built around your home." className="membership-page-banner"/><Section kicker="A good thing, on repeat" title="Choose your rhythm."><Plans/></Section></>}/><Route path="/areas/:citySlug" element={<CityPage/>}/><Route path="/areas" element={<><Page title="Service Areas" h1="Middle Tennessee." desc="Proudly caring for homes across 17 Nashville-area communities." className="areas-page-banner"/><HomeAreas staticLocations/></>}/><Route path="*" element={<Page title="Not found" h1="Page not found" desc="Let’s find your way back to a brighter view."><Section><Link className="text-link" to="/">Back to home ↗</Link></Section></Page>}/></Routes></main><SiteFooter/></div> }

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
