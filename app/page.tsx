"use client";
import { useEffect } from "react";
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
  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const targets = document.querySelectorAll("main > section:not(.hero), .service, .approach-grid article, .project, .footer > *");
    targets.forEach((el) => el.classList.add("reveal-up"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <main>
    <header className="nav"><a className="brand" href="/" aria-label="Relax Studio home"><img src="/logo.png" alt="Relax Studio" /></a><nav><a href="#services">Services</a><a href="#work">Selected work</a><a href="/about">About</a><a href="/contact" className="nav-cta">Let’s talk <span>↗</span></a></nav><button className="menu" aria-label="Open menu" onClick={() => document.body.classList.toggle("menu-open")}>☰</button></header>
    <section className="hero"><div className="hero-grid"></div><div className="hero-logo-wrap"><div className="hero-aura" aria-hidden="true"></div><span className="tool-mark tool-ps" aria-label="Adobe Photoshop">Ps</span><span className="tool-mark tool-ai" aria-label="Adobe Illustrator">Ai</span><span className="tool-mark tool-pr" aria-label="Adobe Premiere Pro">Pr</span><span className="tool-mark tool-ae" aria-label="Adobe After Effects">Ae</span><img className="hero-logo" src="/logo.png" alt="Relax Studio" /></div><div className="hero-bottom"><p>Creative ideas. Distinctive design. Digital experiences that make your brand impossible to ignore.</p><div className="hero-index">CREATIVITY WITH<br/>A LITTLE MORE INTENT.</div></div><div className="hero-orb"><div className="orb-inner">R<span>✳</span>S</div></div></section>
    
    <section className="intro section-pad"><div className="section-kicker">01 / WHO WE ARE</div><div><h2>Good design looks good.<br/><span>Great design means something.</span></h2><div className="intro-row"><p>Relax Studio is an independent creative agency for brands ready to move forward. We bring thoughtful strategy, expressive design and technology together to make work that feels as good as it performs.</p><a className="text-link" href="/about">MORE ABOUT US <b>↗</b></a></div></div></section>
    <section className="services section-pad" id="services"><div className="section-top"><div className="section-kicker">02 / WHAT WE DO</div><p>From the first spark to the final pixel —<br/>we make every detail count.</p></div><div className="service-list">{services.map(s=><article className="service" key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.desc}</p><b>↗</b></article>)}</div></section>
    <section className="approach section-pad"><div className="section-top"><div><div className="section-kicker">03 / HOW WE THINK</div><h2>Attention is earned.<br/><em>Connection is everything.</em></h2></div><p>In a world that moves fast, we make work that makes people pause — then gives them a reason to care.</p></div><div className="approach-grid"><article><span>01 / OBSERVE</span><h3>Start with people.</h3><p>We look beyond the brief to understand the audience, the culture and the moment your brand needs to meet.</p></article><article><span>02 / CREATE</span><h3>Make it unmistakable.</h3><p>We turn clear thinking into expressive identities, memorable content and digital experiences with a point of view.</p></article><article><span>03 / MOVE</span><h3>Make it mean more.</h3><p>We bring every detail together so the final work does more than look good — it moves your story forward.</p></article></div></section>
    <section className="work section-pad" id="work"><div className="section-top"><div><div className="section-kicker">04 / SELECTED WORK</div><h2>Made with <em>intention.</em></h2></div><a className="text-link" href="/portfolio">VIEW ALL WORK <b>↗</b></a></div><div className="project-grid">{projects.map((p,i)=><a className="project" href="/portfolio" key={p.name}><div className={"project-art "+p.tone}><span className="project-number">0{i+1}</span><strong>{i===0?<>Tong<br/>Er<br/>Khobor</>:i===1?<>WILLES<br/>LITERARY<br/>CLUB</>:"R / S"}</strong><span className="project-arrow">↗</span></div><div className="project-meta"><div><h3>{p.name}</h3><p>{p.type}</p></div><span>{p.year}</span></div></a>)}</div></section>
    <section className="statement"><span>THE RIGHT IDEA CHANGES EVERYTHING.</span><h2>Let’s make<br/><em>something matter.</em></h2><a href="/contact">START A PROJECT <b>↗</b></a><div className="statement-star">✳</div></section>
    <footer className="footer"><a className="brand" href="/"><img src="/logo.png" alt="Relax Studio" /><span>RELAX<span className="brand-light"> STUDIO</span></span></a><p>Independent by nature.<br/>Creative by design.</p><div className="footer-links"><a href="/about">About</a><a href="/portfolio">Portfolio</a><a href="/testimonials">Testimonials</a><a href="/carrers">Careers</a><a href="/clients">Clients</a><a href="/contact">Contact</a></div><div className="copyright"><span>© 2026 RELAX STUDIO. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION. ↗</span></div></footer>
  </main>;
}