"use client";
const services = [
  { n: "01", title: "Brand identity", desc: "Distinctive visual systems that give ambitious brands a clear point of view." },
  { n: "02", title: "Digital experiences", desc: "Thoughtful websites and interfaces that turn first impressions into action." },
  { n: "03", title: "Visual content", desc: "Campaigns, graphics and motion that make people stop, look and remember." },
  { n: "04", title: "Creative direction", desc: "A strong idea, a consistent voice and a creative partner from start to finish." }
];
const projects = [
  { name: "TongErKhobor", type: "Education · Campaign design", year: "2026", tone: "project-one" },
  { name: "Willes Literary Club", type: "Culture · Digital experience", year: "2026", tone: "project-two" },
  { name: "Independent identities", type: "Branding · Visual systems", year: "2025", tone: "project-three" }
];
export default function Home() {
  return <main>
    <header className="nav"><a className="brand" href="/"><img src="/logo.png" alt="Relax Studio" /><span>RELAX<span className="brand-light"> STUDIO</span></span></a><nav><a href="#services">Services</a><a href="#work">Selected work</a><a href="/about">About</a><a href="/contact" className="nav-cta">Let’s talk <span>↗</span></a></nav><button className="menu" aria-label="Open menu" onClick={() => document.body.classList.toggle("menu-open")}>☰</button></header>
    <section className="hero"><div className="hero-grid"></div><div className="eyebrow"><i></i> INDEPENDENT CREATIVE AGENCY <span>·</span> BANGLADESH & BEYOND</div><h1>Make your brand<br/> <em>impossible</em> to ignore.</h1><div className="hero-bottom"><p>We build meaningful brands and digital experiences for people with something to say. Strategy-led, detail-obsessed, always human.</p><a className="round-link" href="#work" aria-label="Explore our work">↓</a><div className="hero-index">CREATIVITY WITH<br/>A LITTLE MORE INTENT.</div></div><div className="hero-orb"><div className="orb-inner">R<span>✳</span>S</div></div><div className="hero-foot"><span>SCROLL TO EXPLORE</span><span>EST. FOR WHAT’S NEXT — 2024</span></div></section>
    <section className="intro section-pad"><div className="section-kicker">01 / WHO WE ARE</div><div><h2>Good design looks good.<br/><span>Great design means something.</span></h2><div className="intro-row"><p>Relax Studio is an independent creative agency for brands ready to move forward. We bring thoughtful strategy, expressive design and technology together to make work that feels as good as it performs.</p><a className="text-link" href="/about">MORE ABOUT US <b>↗</b></a></div></div></section>
    <section className="services section-pad" id="services"><div className="section-top"><div className="section-kicker">02 / WHAT WE DO</div><p>From the first spark to the final pixel —<br/>we make every detail count.</p></div><div className="service-list">{services.map(s=><article className="service" key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.desc}</p><b>↗</b></article>)}</div></section>
    <section className="work section-pad" id="work"><div className="section-top"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Made with <em>intention.</em></h2></div><a className="text-link" href="/portfolio">VIEW ALL WORK <b>↗</b></a></div><div className="project-grid">{projects.map((p,i)=><a className="project" href="/portfolio" key={p.name}><div className={"project-art "+p.tone}><span className="project-number">0{i+1}</span><strong>{i===0?"Tong
Er
Khobor":i===1?"WILLES
LITERARY
CLUB":"R / S"}</strong><span className="project-arrow">↗</span></div><div className="project-meta"><div><h3>{p.name}</h3><p>{p.type}</p></div><span>{p.year}</span></div></a>)}</div></section>
    <section className="statement"><span>THE RIGHT IDEA CHANGES EVERYTHING.</span><h2>Let’s make<br/><em>something matter.</em></h2><a href="/contact">START A PROJECT <b>↗</b></a><div className="statement-star">✳</div></section>
    <footer className="footer"><a className="brand" href="/"><img src="/logo.png" alt="Relax Studio" /><span>RELAX<span className="brand-light"> STUDIO</span></span></a><p>Independent by nature.<br/>Creative by design.</p><div className="footer-links"><a href="/about">About</a><a href="/portfolio">Portfolio</a><a href="/testimonials">Testimonials</a><a href="/carrers">Careers</a><a href="/clients">Clients</a><a href="/contact">Contact</a></div><div className="copyright"><span>© 2026 RELAX STUDIO. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION. ↗</span></div></footer>
  </main>;
}