const messenger = "https://m.me/100089512354450";
const facebook = "https://www.facebook.com/share/1aScLUvqBD/";
const phone = "tel:+639272736328";
const maps = "https://www.google.com/maps/search/?api=1&query=Yumang+St+General+Santos+City";

const services = [
  { icon: "✦", title: "Glutha Drip & Push", rows: [["Pinkish White Glow", "₱599"], ["Paper White Glow", "₱699"], ["Glow & Slim", "₱1,300"], ["Snow White Trio", "₱1,500"]] },
  { icon: "◈", title: "Slim Shot", note: "3–6 Months Journey", rows: [["Weekly", "₱500"]] },
  { icon: "●", title: "Mesolipo", note: "Lemon Bottle", rows: [["Per ML", "₱200"], ["Per Bottle", "₱1,500"], ["FREE RF", "Included"]] },
  { icon: "⌁", title: "RF Body Contour", note: "Non-invasive treatment", desc: "Helps improve body shape and skin appearance." },
  { icon: "◇", title: "Mesolipo", note: "Fat dissolving", rows: [["Per vial", "₱799"]] },
  { icon: "♢", title: "Beautox", note: "Barbie Arms · Shoulder · Legs", rows: [["Per vial", "₱3,000"]] },
];

const gallery = ["meso-1.jpg", "gluta-1.jpg", "slim-3.jpg", "beautox-1.webp", "meso-4.jpg"];
const results = ["gluta-3.jpg", "meso-1.jpg", "meso-2.jpg", "beautox-3.webp"];

export default function Home() {
  return <main>
    <header className="nav wrap">
      <a className="brand" href="#home"><img src="/images/nav-logo-transparent.png" alt="Trive logo"/><span>BEAUTY LOUNGE</span></a>
      <nav aria-label="Main navigation"><a href="#about">About</a><a href="#services">Services</a><a href="#results">Results</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav>
      <a className="button small" href={facebook} target="_blank" rel="noreferrer">● Book now</a>
    </header>

    <section id="home" className="hero">
      <div className="wrap heroGrid">
        <div className="heroCopy"><p className="eyebrow">TRIVE BEAUTY LOUNGE</p><h1>Reveal Your <em>Beauty.</em><br/>Boost Your <em>Confidence.</em></h1><p className="lead">Professional beauty and body contouring treatments designed to help you look and feel your best.</p>
          <div className="trust"><span>✧ Professional care</span><span>♡ Affordable treatments</span><span>☾ Relaxing ambience</span></div>
          <div className="actions"><a className="button" href={facebook} target="_blank" rel="noreferrer">● Book via Messenger</a><a className="button outline" href={phone}>☎ Call now</a></div>
        </div>
        <div className="heroArt"><img className="heroPhoto" src="/images/lounge-reception.png" alt="Trive Beauty Lounge reception"/><span className="orb one"/><span className="orb two"/></div>
      </div>
    </section>

    <section id="about" className="about wrap"><div className="photoStack"><img src="/images/lounge-treatment-room.png" alt="Trive Beauty Lounge treatment room"/><div className="photoBadge">Beauty, wellness<br/>& confidence</div></div><div className="aboutCopy"><p className="eyebrow">ABOUT US</p><h2>Welcome to<br/>Trive Beauty Lounge</h2><p>We believe confidence starts with self-care. Our professional aesthetic treatments are designed to help you achieve your beauty and wellness goals in a safe, relaxing, and welcoming environment.</p><p>From brightening your skin to contouring your body and enhancing your natural beauty, we’re here to help you feel your very best.</p><a className="textLink" href="#services">Explore our treatments →</a></div></section>

  <section id="services" className="services section"><div className="wrap"><p className="eyebrow center">OUR SERVICES</p><h2 className="center">Our Beauty Treatments</h2><div className="serviceGrid">{services.map((s) => <article className="serviceCard" key={s.title + s.note}><div className="serviceHead"><span>{s.icon}</span><div><h3>{s.title}</h3>{s.note && <small>{s.note}</small>}</div></div>{s.rows && <div className="prices">{s.rows.map(([n,p]) => <div key={n}><span>{n}</span><strong>{p}</strong></div>)}</div>}{s.desc && <p>{s.desc}</p>}</article>)}<article className="ctaCard"><p>Your beauty, our priority</p><h3>Feel Beautiful.<br/>Be Confident.</h3><a className="button" href={facebook} target="_blank" rel="noreferrer">Book your appointment</a><img className="ctaModel" src="/images/beauty-model-cutout.png" alt="Beauty model"/></article></div></div></section>

    <section id="results" className="results section"><div className="wrap"><p className="eyebrow center">REAL RESULTS</p><h2 className="center">Transformations You Can See</h2><p className="sectionIntro">Real client results from our body contouring and glow treatments.</p><div className="resultGrid">{results.map((x,i)=><figure key={x}><img src={`/images/${x}`} alt={`Trive treatment result ${i+1}`}/><figcaption>{i % 2 ? "Body contour" : "Glow treatment"}</figcaption></figure>)}</div><p className="disclaimer">Individual results may vary. Photos are shown with client consent.</p></div></section>

    <section id="gallery" className="gallery section"><div className="wrap"><p className="eyebrow center">TRIVE EXPERIENCE</p><h2 className="center">Care Made for You</h2><div className="galleryGrid">{gallery.map((x,i)=><img key={x} src={`/images/${x}`} alt={`Trive Beauty Lounge treatment ${i+1}`}/>)}</div></div></section>

    <section id="contact" className="contact"><div className="wrap contactGrid"><div><p className="eyebrow pale">GET IN TOUCH</p><h2>Start your beauty journey.</h2><a href={phone}>☎ +63 927 273 6328</a><a href={facebook} target="_blank" rel="noreferrer">● Facebook / Messenger</a></div><div><p className="eyebrow pale">VISIT US</p><h3>Yumang St.<br/>General Santos City</h3><p>Open daily · 9:00 AM–8:00 PM</p><a className="button" href={maps} target="_blank" rel="noreferrer">View on Google Maps</a></div><a className="mapCard" href={maps} target="_blank" rel="noreferrer"><span>●</span><strong>Trive Beauty Lounge</strong><small>Yumang St., General Santos City</small><b>Open in Maps →</b></a></div></section>

    <footer><div className="wrap footerInner"><div><strong>Your Beauty Journey Starts Here</strong><span>Walk-ins and appointments are welcome.</span></div><div className="actions"><a className="button" href={facebook} target="_blank" rel="noreferrer">● Book via Messenger</a><a className="button outline" href={phone}>☎ Call 0927 273 6328</a></div></div><p>© 2026 Trive Beauty Lounge · General Santos City</p></footer>
  </main>
}
