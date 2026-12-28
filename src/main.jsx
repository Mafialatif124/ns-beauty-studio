import React from 'react'
import { createRoot } from 'react-dom/client'
import { MapPin, MessageCircle, Sparkles, Heart, Clock3, ArrowUpRight, Crown, Instagram, Phone } from 'lucide-react'
import './style.css'

const PHONE = '923408820894'
const wa = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`
const services = [
  { name: 'Dermacos Facial', price: 'Rs. 1,500', group: 'Facial Services' },
  { name: 'Christine Facial', price: 'Rs. 2,000', group: 'Facial Services' },
  { name: 'BC+ Gold Facial', price: 'Rs. 2,500', group: 'Facial Services' },
  { name: 'BC+ Whitening Facial', price: 'Rs. 3,000', group: 'Facial Services' },
  { name: 'Silky Touch Facial', price: 'Rs. 3,500', group: 'Facial Services' },
  { name: 'Skin Polish', price: 'Rs. 600', group: 'Skin Polish' },
  { name: 'Skin Polish', price: 'Rs. 1,000', group: 'Skin Polish' },
  { name: 'Face Bleach with Serum', price: 'Rs. 300', group: 'Bleach Services' },
  { name: 'Hand and Foot Bleach with Serum', price: 'Rs. 600', group: 'Bleach Services' },
]
const groups = ['Facial Services', 'Skin Polish', 'Bleach Services']

function App() {
  return <div>
    <div className="topline"><span>Beauty & Skin Care</span><span>Azad Kashmir · Lakri / Lakrmandi Road</span></div>
    <header className="nav wrap">
      <a className="brand" href="#home"><span className="monogram">NS</span><span><b>NS Beauty Studio</b><small>BEAUTY • SKIN CARE</small></span></a>
      <nav className="nav-links"><a href="#home">Home</a><a href="#services">Services</a><a href="#bridal">Bridal Deal</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav>
      <a className="nav-cta" href={wa('Assalam-o-Alaikum! I would like to book an appointment at NS Beauty Studio.')}>Book on WhatsApp <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> YOUR BEAUTY, OUR PASSION</div>
          <h1>Feel beautiful.<br/><em>Feel confident.</em></h1>
          <p className="lead">A little care, a little glow, and a beautiful you. Explore our facial, skin care and bridal services at NS Beauty Studio.</p>
          <div className="hero-actions"><a className="button primary" href={wa('Assalam-o-Alaikum! I want to book an appointment at NS Beauty Studio.')}>Book an appointment <ArrowUpRight size={17}/></a><a className="button light" href="#services">Explore services</a></div>
          <div className="hero-note"><span className="spark">✦</span> Beauty that makes you feel like you.</div>
        </div>
        <div className="hero-art">
          <div className="hero-image studio-hero-image"><img src="./images/studio-price-list.jpg" alt="NS Beauty Studio logo, beauty branding and services poster"/></div>
          <div className="floating-tag"><Crown size={18}/><span><b>Bridal Special</b><small>Made for your big day</small></span></div>
          <div className="seal">NS<br/><small>BEAUTY</small></div>
        </div>
      </section>

      <section className="intro-band"><div className="wrap intro-inner"><span>✧</span><p>Look beautiful… Feel confident…</p><span>✧</span></div></section>

      <section className="section wrap" id="services">
        <div className="section-head"><div><div className="eyebrow"><Sparkles size={14}/> BEAUTY, CARE & CONFIDENCE</div><h2 className="services-title">Our <em>Beauty Services</em></h2><p>Thoughtful care for your skin, your glow and your special moments.</p></div><a className="text-link" href={wa('Assalam-o-Alaikum! Please share details about your beauty services.')}>Ask about a service <ArrowUpRight size={16}/></a></div>
        <div className="service-grid">
          {groups.map(group => <article className="service-card" key={group}><div className="service-icon">{group === 'Facial Services' ? '✧' : group === 'Skin Polish' ? '❀' : '♡'}</div><h3>{group}</h3><div className="price-list">{services.filter(s => s.group === group).map((s,i)=><div className="price-row" key={i}><span>{s.name}</span><b>{s.price}</b></div>)}</div><a className="card-link" href={wa(`Assalam-o-Alaikum! I am interested in ${group} at NS Beauty Studio. Please share availability.`)}>Book this service <ArrowUpRight size={15}/></a></article>)}
        </div>
      </section>

      <section className="bridal-section" id="bridal"><div className="wrap bridal-layout">
        <div className="bridal-photo"><img src="./images/bridal-offer.jpg" alt="Bridal package promotional poster"/></div>
        <div className="bridal-copy"><div className="eyebrow gold"><Crown size={15}/> A SPECIAL DAY DESERVES SPECIAL CARE</div><h2>Your bridal glow,<br/><em>beautifully planned.</em></h2><p className="bridal-sub">Make your big day extra special with our bridal deal.</p>
          <div className="included">{['Bridal 2 Facial','Bridal Makeup','Full Face Wax + Plucking','Hand and Foot Bleach'].map(x=><div key={x}><span>✓</span>{x}</div>)}</div>
          <div className="deal-price"><div><small>PACKAGE PRICE</small><strong>Rs. 12,000</strong><del>Rs. 17,000</del></div><span className="deal-save">Special Deal</span></div>
          <div className="expiry"><Clock3 size={16}/> Offer valid till <b>February 2027</b></div>
          <a className="button gold-button" href={wa('Assalam-o-Alaikum! I want to book the NS Beauty Studio Bridal Special Deal for Rs. 12,000. Please share available dates and details.')}>Book bridal deal on WhatsApp <ArrowUpRight size={17}/></a>
          <p className="tiny-note">Please contact us to confirm availability and appointment details.</p>
        </div>
      </div></section>

      <section className="section wrap" id="gallery"><div className="section-head centered"><div><div className="eyebrow">A GLIMPSE OF BEAUTY</div><h2>Studio <em>Gallery</em></h2><p>Bridal inspiration and beauty care.</p></div></div>
        <div className="gallery"><figure className="gallery-large"><img src="./images/bridal-offer.jpg" alt="Bridal special package"/><figcaption>Bridal Special Deal</figcaption></figure><figure><img src="./images/studio-price-list.jpg" alt="NS Beauty Studio facial, skin polish and bleach services poster"/><figcaption>Beauty & Skin Care Menu</figcaption></figure></div>
      </section>

      <section className="contact-section" id="contact"><div className="wrap contact-box"><div><div className="eyebrow gold">WE WOULD LOVE TO HEAR FROM YOU</div><h2>Ready for a little <em>glow?</em></h2><p>Contact us to ask a question or arrange your appointment.</p></div><a className="button primary" href={wa('Assalam-o-Alaikum! I would like to ask about an appointment at NS Beauty Studio.') }><MessageCircle size={18}/> Chat on WhatsApp</a></div></section>
    </main>

    <footer><div className="wrap footer-inner"><div className="brand footer-brand"><span className="monogram">NS</span><span><b>NS Beauty Studio</b><small>BEAUTY • SKIN CARE</small></span></div><div className="footer-address"><MapPin size={18}/><span>Azad Kashmir<br/>Lakri / Lakrmandi Road, Malot Keri Awan</span></div><a className="footer-phone" href={wa('Assalam-o-Alaikum! I am contacting NS Beauty Studio.')}><MessageCircle size={19}/> 03408820894</a></div><div className="copyright">© 2026 NS Beauty Studio. All rights reserved. <span>Look Beautiful… Feel Confident…</span></div></footer>
    <a className="floating-wa" aria-label="Chat on WhatsApp" href={wa('Assalam-o-Alaikum! I would like to contact NS Beauty Studio.')}><MessageCircle size={25}/></a>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
