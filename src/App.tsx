import { FormEvent, useState } from "react";

type IconName =
  | "arrow"
  | "check"
  | "code"
  | "design"
  | "email"
  | "globe"
  | "hosting"
  | "message"
  | "phone"
  | "spark";

const Icon = ({ name }: { name: IconName }) => {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    code: <><path d="m8 9-4 3 4 3" /><path d="m16 9 4 3-4 3" /><path d="m14 5-4 14" /></>,
    design: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    hosting: <><rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01" /></>,
    message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />,
    spark: <><path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5Z" /><path d="m5 16-.7 2.3L2 19l2.3.7L5 22l.7-2.3L8 19l-2.3-.7Z" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
};

const BrandLogo = ({ light = false }: { light?: boolean }) => (
  <svg className="brand-logo" viewBox="0 0 320 78" role="img" aria-label="Tatima Marketing">
    <g className="brand-ribbon">
      <path className="ribbon-silver" d="M9 35c26-34 49-32 63-13 4 5 7 11 9 17-11-17-22-20-34-10-8 6-15 17-23 29Z" />
      <path className="ribbon-indigo" d="M60 39c10 15 21 18 34 10 14-8 25-25 36-46l14 9c-14 27-31 47-49 55-18 8-32 0-40-18Z" />
      <g className="silver-pixels">
        <rect x="5" y="48" width="7" height="7" transform="rotate(33 5 48)" />
        <rect x="14" y="51" width="7" height="7" transform="rotate(33 14 51)" />
        <rect x="2" y="59" width="7" height="7" transform="rotate(33 2 59)" />
        <rect x="11" y="62" width="7" height="7" transform="rotate(33 11 62)" />
        <rect x="20" y="56" width="7" height="7" transform="rotate(33 20 56)" />
      </g>
      <g className="indigo-pixels">
        <rect x="133" y="0" width="7" height="7" transform="rotate(33 133 0)" />
        <rect x="143" y="4" width="7" height="7" transform="rotate(33 143 4)" />
        <rect x="137" y="11" width="7" height="7" transform="rotate(33 137 11)" />
        <rect x="149" y="0" width="7" height="7" transform="rotate(33 149 0)" />
        <rect x="153" y="10" width="7" height="7" transform="rotate(33 153 10)" />
      </g>
    </g>
    <text className={light ? "brand-wordmark brand-wordmark-light" : "brand-wordmark"} x="165" y="42">
      TATIMA
    </text>
    <text className={light ? "brand-tagline brand-tagline-light" : "brand-tagline"} x="166" y="59">
      MARKETING
    </text>
  </svg>
);

const services = [
  { icon: "message" as IconName, number: "01", title: "Bulk SMS marketing", text: "Reach customers instantly across every Zimbabwean network, with scheduling, templates and clear campaign analytics." },
  { icon: "globe" as IconName, number: "02", title: "Web development", text: "Fast, mobile-first websites built to turn visits into enquiries and help your business look credible everywhere." },
  { icon: "email" as IconName, number: "03", title: "Professional email", text: "Secure, domain-based email that keeps your team organised and your communication confidently on-brand." },
  { icon: "hosting" as IconName, number: "04", title: "Managed hosting", text: "Reliable hosting, SSL and local support handled for you, so your digital presence stays available and protected." },
  { icon: "code" as IconName, number: "05", title: "Web applications", text: "Practical custom systems for inventory, schools, payroll and reporting, designed around how your team works." },
  { icon: "design" as IconName, number: "06", title: "Brand & graphic design", text: "Distinctive identity, social content and print collateral that make your business easier to recognise and trust." },
];

const steps = [
  ["01", "Listen", "We learn how your business works, what is slowing it down, and where the right digital tool can create value."],
  ["02", "Shape", "We propose a clear-fit solution, transparent scope and practical timeline—without unnecessary complexity."],
  ["03", "Build", "Our team designs, develops and rigorously tests your solution, keeping you involved as it takes shape."],
  ["04", "Grow", "After launch, we provide training and responsive local support to keep your investment performing."],
];

const projects = [
  { name: "Tatima Tech Store", domain: "tatimatechstore.co.zw", url: "https://tatimatechstore.co.zw", initials: "TT", tone: "project-tech" },
  { name: "Conald Ventures", domain: "conaldventures.com", url: "https://www.conaldventures.com", initials: "CV", tone: "project-conald" },
  { name: "Accos Tax Consulting", domain: "accostaxconsulting.com", url: "https://www.accostaxconsulting.com", initials: "AT", tone: "project-accos" },
  { name: "Exquisite Detailing", domain: "exquisitedetailing.store", url: "https://www.exquisitedetailing.store", initials: "ED", tone: "project-exquisite" },
  { name: "Stylicol Consultancy", domain: "stylicol.co.zw", url: "https://www.stylicol.co.zw", initials: "SC", tone: "project-stylicol" },
  { name: "Neppla Construction", domain: "nepplaconstruction.co.zw", url: "https://www.nepplaconstruction.co.zw", initials: "NC", tone: "project-neppla" },
];

function ProjectsPage({
  menuOpen,
  setMenuOpen,
}: {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="projects-page">
      <header className="site-header projects-header">
        <a className="brand" href="/" aria-label="Tatima Marketing home">
          <BrandLogo light />
        </a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          <a href="/#services" onClick={closeMenu}>Services</a>
          <a href="/#sms" onClick={closeMenu}>Bulk SMS</a>
          <a href="/#process" onClick={closeMenu}>Our process</a>
          <a className="active" href="/projects" onClick={closeMenu}>Projects</a>
        </nav>
        <a className="button button-small header-cta" href="/#contact">Let&apos;s talk <Icon name="arrow" /></a>
        <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
        </button>
      </header>

      <section className="projects-hero">
        <div>
          <p className="eyebrow light"><span /> Selected work</p>
          <h1>Built for<br /><em>real progress.</em></h1>
        </div>
        <div className="projects-intro">
          <p>A collection of digital experiences created for ambitious businesses across retail, consulting, construction and more.</p>
          <span>Selected launches · 2025</span>
        </div>
      </section>

      <section className="project-archive section">
        <div className="archive-heading">
          <p className="eyebrow"><span /> The archive</p>
          <p>Explore a selection of live websites we&apos;ve designed and built. Every experience is shaped around the client&apos;s goals, audience and next stage of growth.</p>
        </div>
        <div className="live-project-grid">
          {projects.map((project, index) => (
            <article className={`project-site-card ${project.tone}`} key={project.domain}>
              <div className="site-preview">
                <div className="site-browser-bar"><i /><i /><i /><span>{project.domain}</span></div>
                <div className="site-live-frame" data-initials={project.initials}>
                  <iframe
                    src={project.url}
                    title={`${project.name} website preview`}
                    loading={index < 2 ? "eager" : "lazy"}
                    tabIndex={-1}
                  />
                </div>
                <a className="visit-project" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
                  View live site <Icon name="arrow" />
                </a>
              </div>
              <div className="project-site-info">
                <div>
                  <span>Website design &amp; development</span>
                  <h2>{project.name}</h2>
                </div>
                <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} website`}><Icon name="arrow" /></a>
              </div>
              <p>{project.domain}</p>
            </article>
          ))}
        </div>

        <div className="archive-notice">
          <div>
            <p className="eyebrow"><span /> Your turn</p>
            <h2>Let&apos;s make your<br />next move matter.</h2>
          </div>
          <p>Have something ambitious in mind? Your business could be the next story we help bring to life.</p>
          <a className="button" href="/#contact">Start a project <Icon name="arrow" /></a>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <a className="brand footer-brand" href="/"><BrandLogo light /></a>
          <p>Smart digital solutions for ambitious Zimbabwean businesses.</p>
          <div className="footer-links"><a href="/#services">Services</a><a href="/#process">Process</a><a href="/projects">Projects</a><a href="/#contact">Contact</a></div>
        </div>
        <div className="footer-bottom"><span>© 2025 Tatima Marketing Pvt Ltd.</span><span>Eastlea, Harare, Zimbabwe</span><a href="https://www.tatima.co.zw">tatima.co.zw</a></div>
      </footer>
    </main>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const closeMenu = () => setMenuOpen(false);

  if (window.location.pathname.replace(/\/$/, "") === "/projects") {
    return <ProjectsPage menuOpen={menuOpen} setMenuOpen={setMenuOpen} />;
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Tatima Marketing home" onClick={closeMenu}>
          <BrandLogo />
        </a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#sms" onClick={closeMenu}>Bulk SMS</a>
          <a href="#process" onClick={closeMenu}>Our process</a>
          <a href="/projects" onClick={closeMenu}>Projects</a>
        </nav>
        <a className="button button-small header-cta" href="#contact">Let&apos;s talk <Icon name="arrow" /></a>
        <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
        </button>
      </header>

      <section className="hero section" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Digital growth, made in Zimbabwe</p>
          <h1>Big ideas.<br /><em>Practical</em> digital<br />solutions.</h1>
          <p className="hero-intro">We help ambitious businesses move forward with smart technology, standout design and support that&apos;s always close to home.</p>
          <div className="hero-actions">
            <a className="button" href="#contact">Start a project <Icon name="arrow" /></a>
            <a className="text-link" href="#services">Explore our services <span>↓</span></a>
          </div>
          <div className="hero-proof">
            <div><strong>98%+</strong><span>SMS open rate</span></div>
            <div><strong>99.9%</strong><span>Hosting uptime</span></div>
            <div><strong>Local</strong><span>Harare support</span></div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Tatima campaign dashboard illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="dashboard">
            <div className="dashboard-top">
              <span className="mini-mark"><Icon name="spark" /></span>
              <div>
                <small>Campaign overview</small>
                <strong>Spring offer</strong>
              </div>
              <span className="live-dot">Live</span>
            </div>
            <div className="chart-label"><span>Messages delivered</span><strong>8,426</strong></div>
            <div className="chart">
              <i style={{ height: "35%" }} /><i style={{ height: "50%" }} /><i style={{ height: "43%" }} /><i style={{ height: "66%" }} /><i style={{ height: "62%" }} /><i style={{ height: "82%" }} /><i style={{ height: "95%" }} />
            </div>
            <div className="dashboard-stats">
              <div><span>Delivery rate</span><strong>98.7%</strong></div>
              <div><span>Networks</span><strong>03</strong></div>
            </div>
          </div>
          <div className="floating-card message-card">
            <span className="float-icon"><Icon name="message" /></span>
            <div><strong>Campaign sent</strong><small>Across Zimbabwe</small></div>
            <span className="check"><Icon name="check" /></span>
          </div>
          <div className="floating-card rate-card">
            <small>From only</small>
            <strong>$0.05</strong>
            <span>per SMS</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <span>Powering better business across</span>
        <div>Econet</div><i /><div>NetOne</div><i /><div>Telecel</div><i /><div>Zimbabwe</div>
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> What we do</p>
            <h2>One partner.<br />Every digital move.</h2>
          </div>
          <p>From your first brand identity to the software that runs your operation, we bring strategy, craft and technical expertise under one roof.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-meta"><span className="service-icon"><Icon name={service.icon} /></span><small>{service.number}</small></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact" aria-label={`Ask about ${service.title}`}><span>Discover more</span><Icon name="arrow" /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="sms-section section" id="sms">
        <div className="phone-wrap" aria-hidden="true">
          <div className="phone">
            <div className="phone-speaker" />
            <div className="phone-brand"><span>T</span>Tatima SMS</div>
            <div className="chat-date">Today, 10:42</div>
            <div className="chat-bubble">Hi Tendai! Your Tatima order is ready for collection. Show this message at checkout and enjoy 15% off your next purchase.</div>
            <div className="delivered">Delivered · 10:42</div>
            <div className="phone-metric"><strong>98.7%</strong><span>Delivered successfully</span><i><b /></i></div>
          </div>
          <div className="signal signal-one">Econet <Icon name="check" /></div>
          <div className="signal signal-two">NetOne <Icon name="check" /></div>
          <div className="signal signal-three">Telecel <Icon name="check" /></div>
        </div>
        <div className="sms-copy">
          <p className="eyebrow light"><span /> Bulk SMS, simplified</p>
          <h2>Reach thousands.<br /><em>Feel personal.</em></h2>
          <p>Build stronger customer relationships with fast, reliable messaging designed for Zimbabwean businesses. Send promotions, alerts and reminders from one intuitive platform.</p>
          <ul>
            <li><Icon name="check" /> Nationwide delivery across all three networks</li>
            <li><Icon name="check" /> Simple scheduling and contact uploads</li>
            <li><Icon name="check" /> Live delivery insights and opt-out tools</li>
            <li><Icon name="check" /> Flexible bundles from 2,500 messages</li>
          </ul>
          <div className="sms-actions">
            <a className="button button-light" href="#contact">Launch a campaign <Icon name="arrow" /></a>
            <a href="tel:+263772528782" className="phone-link"><Icon name="phone" /> +263 77 252 8782</a>
          </div>
        </div>
      </section>

      <section className="section process" id="process">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> How we work</p>
            <h2>Clear process.<br />Zero guesswork.</h2>
          </div>
          <p>You&apos;ll always know what we&apos;re building, why it matters and what comes next. No jargon, no disappearing acts.</p>
        </div>
        <div className="steps">
          {steps.map(([number, title, text]) => (
            <article className="step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-copy">
          <p className="eyebrow light"><span /> Built close to home</p>
          <h2>Local insight.<br /><em>Limitless ambition.</em></h2>
          <p>Tatima Marketing is a forward-thinking technology partner based in Harare. We believe growing businesses deserve the same quality of digital tools as bigger brands—delivered with more care and less complexity.</p>
          <blockquote>“Our vision is to help every enterprise thrive through intuitive platforms, strategic thinking and standout branding.”</blockquote>
        </div>
        <div className="value-grid">
          <div><span>01</span><strong>Innovation</strong><p>Useful ideas, thoughtfully applied.</p></div>
          <div><span>02</span><strong>Affordability</strong><p>Quality that respects your budget.</p></div>
          <div><span>03</span><strong>Reliability</strong><p>Local support you can count on.</p></div>
          <div><span>04</span><strong>Integrity</strong><p>Clear advice and honest delivery.</p></div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-info">
          <p className="eyebrow light"><span /> Let&apos;s build what&apos;s next</p>
          <h2>Have a project<br />in mind?</h2>
          <p>Tell us where you want to go. We&apos;ll help you find the simplest, smartest way to get there.</p>
          <div className="contact-methods">
            <a href="mailto:admin@tatima.co.zw"><span><Icon name="email" /></span><div><small>Email us</small><strong>admin@tatima.co.zw</strong></div></a>
            <a href="https://wa.me/263772528782"><span><Icon name="message" /></span><div><small>Call or WhatsApp</small><strong>+263 77 252 8782</strong></div></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submitForm}>
          {sent ? (
            <div className="success-message">
              <span><Icon name="check" /></span>
              <h3>Thank you.</h3>
              <p>Your message is ready for our team. We&apos;ll be in touch shortly.</p>
              <button type="button" className="text-link" onClick={() => setSent(false)}>Send another message</button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>First name<input name="firstName" placeholder="Tendai" required /></label>
                <label>Last name<input name="lastName" placeholder="Moyo" required /></label>
              </div>
              <label>Email address<input name="email" type="email" placeholder="you@company.co.zw" required /></label>
              <label>What can we help with?
                <select name="service" defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Bulk SMS marketing</option>
                  <option>Web development</option>
                  <option>Professional email</option>
                  <option>Web hosting</option>
                  <option>Web applications</option>
                  <option>Graphic design</option>
                  <option>Multiple services</option>
                </select>
              </label>
              <label>Tell us a little more<textarea name="message" placeholder="What would you like to achieve?" rows={3} required /></label>
              <button className="button form-button" type="submit">Send enquiry <Icon name="arrow" /></button>
            </>
          )}
        </form>
      </section>

      <footer>
        <div className="footer-top">
          <a className="brand footer-brand" href="#top"><BrandLogo light /></a>
          <p>Smart digital solutions for ambitious Zimbabwean businesses.</p>
          <div className="footer-links"><a href="#services">Services</a><a href="#process">Process</a><a href="/projects">Projects</a><a href="#contact">Contact</a></div>
        </div>
        <div className="footer-bottom"><span>© 2025 Tatima Marketing Pvt Ltd.</span><span>Eastlea, Harare, Zimbabwe</span><a href="https://www.tatima.co.zw">tatima.co.zw</a></div>
      </footer>
    </main>
  );
}
