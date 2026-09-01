"use client";

import { FormEvent, useMemo, useState } from "react";

type IconName =
  | "arrow"
  | "chart"
  | "check"
  | "code"
  | "commerce"
  | "growth"
  | "inventory"
  | "lock"
  | "people"
  | "pin"
  | "spark"
  | "web";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    chart: <><path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 4-4 3 2 5-6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    code: <><path d="m9 18-6-6 6-6"/><path d="m15 6 6 6-6 6"/></>,
    commerce: <><path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    growth: <><path d="M4 17 10 11l4 4 6-8"/><path d="M15 7h5v5"/></>,
    inventory: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.5 7.5 4 7.5-4"/><path d="M12 12v9"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    spark: <><path d="m12 3-1.4 4.1a5 5 0 0 1-3.1 3.1L3 12l4.5 1.8a5 5 0 0 1 3.1 3.1L12 21l1.4-4.1a5 5 0 0 1 3.1-3.1L21 12l-4.5-1.8a5 5 0 0 1-3.1-3.1L12 3Z"/></>,
    web: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/></>,
  };

  return (
    <svg
      aria-hidden="true"
      className="icon"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
        {paths[name]}
      </g>
    </svg>
  );
}

const services = [
  {
    number: "01",
    icon: "code" as IconName,
    title: "Product & software",
    copy: "Custom platforms, SaaS products, internal tools, and intelligent automation engineered around how your business actually works.",
    tags: ["SaaS", "AI features", "Automation"],
  },
  {
    number: "02",
    icon: "web" as IconName,
    title: "Websites & commerce",
    copy: "High-performance websites and digital storefronts that turn your positioning into a clear, credible buying experience.",
    tags: ["Web design", "E-commerce", "Conversion"],
  },
  {
    number: "03",
    icon: "growth" as IconName,
    title: "Digital growth",
    copy: "Practical marketing systems that connect brand, content, campaigns, and measurement to sustainable customer growth.",
    tags: ["Strategy", "Campaigns", "Analytics"],
  },
  {
    number: "04",
    icon: "spark" as IconName,
    title: "Business systems",
    copy: "Connected operations, streamlined workflows, and AI-assisted systems that replace friction with repeatable momentum.",
    tags: ["Integrations", "Operations", "Artificial intelligence"],
  },
];

const platformTabs = [
  {
    id: "sell",
    label: "Sell",
    eyebrow: "Faster transactions",
    title: "A register that keeps the line moving.",
    copy: "Run tablet-optimized checkout with barcode scanning, category shortcuts, card and cash payments, digital receipts, and full or partial refunds.",
    features: ["Fast, tablet-first checkout", "Stripe-powered card payments", "Cash drawer sessions", "Receipts and refunds"],
    metric: "Checkout",
    metricValue: "$1,248.60",
    icon: "commerce" as IconName,
  },
  {
    id: "operate",
    label: "Operate",
    eyebrow: "Inventory clarity",
    title: "Know what you have and where it is.",
    copy: "Track stock across locations, transfer inventory, record adjustments, and surface low-stock items before they become missed sales.",
    features: ["Real-time stock tracking", "Location transfers", "Low-stock alerts", "Inventory adjustments"],
    metric: "Inventory",
    metricValue: "3,412 items",
    icon: "inventory" as IconName,
  },
  {
    id: "manage",
    label: "Manage",
    eyebrow: "One connected team",
    title: "Give every employee the right access.",
    copy: "Control register access with secure PINs and roles while keeping scheduling, time clock, PTO, and payroll exports together.",
    features: ["Role-based permissions", "Employee PIN access", "Scheduling and time clock", "PTO and payroll exports"],
    metric: "Team",
    metricValue: "126 active",
    icon: "people" as IconName,
  },
  {
    id: "grow",
    label: "Grow",
    eyebrow: "Decisions with context",
    title: "Turn daily activity into better decisions.",
    copy: "Understand sales performance, customers, and expenses through a clear operating dashboard with exportable reports and approval workflows.",
    features: ["Sales dashboards", "CSV reporting", "Expense approvals", "Budgets and company cards"],
    metric: "Performance",
    metricValue: "+18.7%",
    icon: "chart" as IconName,
  },
];

const process = [
  { number: "01", title: "Discover", copy: "We map the goal, the customer, the friction, and the systems already in place." },
  { number: "02", title: "Design", copy: "We turn the strategy into a clear experience, visual system, and practical build plan." },
  { number: "03", title: "Build", copy: "We engineer, connect, and test the product with disciplined execution and visible progress." },
  { number: "04", title: "Evolve", copy: "We measure what matters and improve the system as your business and customers change." },
];

const faqItems = [
  {
    question: "Does Emerald Vale only build websites?",
    answer: "No. Websites are one part of the work. Emerald Vale also designs custom software, SaaS products, digital growth systems, integrations, and operational tools.",
  },
  {
    question: "Can NexaPOS support more than one location?",
    answer: "Yes. NexaPOS is designed for multi-location businesses, including location-scoped inventory, transfers, employees, permissions, reporting, and store operations.",
  },
  {
    question: "Can you work with our existing tools?",
    answer: "Yes. Every engagement begins by mapping what should stay, what should connect, and what is creating avoidable friction. The goal is a better system—not change for its own sake.",
  },
  {
    question: "What happens after launch?",
    answer: "Engagements can include continued product development, optimization, campaign support, maintenance, and a prioritized roadmap for what comes next.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("sell");
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState("");

  const platform = useMemo(
    () => platformTabs.find((tab) => tab.id === activeTab) ?? platformTabs[0],
    [activeTab],
  );

  function closeMenu() {
    setMenuOpen(false);
  }

  function openInquiry() {
    setInquirySent(false);
    setInquiryError("");
    setInquiryOpen(true);
    setMenuOpen(false);
  }

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setInquirySubmitting(true);
    setInquiryError("");

    const form = event.currentTarget;
    const response = await fetch("/api/project-inquiry", {
      body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      headers: { "Content-Type": "application/json" },
      method: "POST",
    });

    setInquirySubmitting(false);

    if (!response.ok) {
      setInquiryError("We couldn’t send your inquiry. Please try again or email us directly.");
      return;
    }

    setInquirySent(true);
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a aria-label="Emerald Vale home" className="brand" href="#top" onClick={closeMenu}>
            <img alt="" className="brand-crest" height="52" src="/brand/emerald-vale-crest-transparent.webp" width="49" />
            <span className="brand-name">Emerald Vale</span>
          </a>

          <nav aria-label="Primary navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
            <a href="#solutions" onClick={closeMenu}>Solutions</a>
            <a href="#platform" onClick={closeMenu}>Platform</a>
            <a href="#approach" onClick={closeMenu}>Approach</a>
            <a href="#company" onClick={closeMenu}>Company</a>
            <a className="admin-portal-link" href="https://www.emeraldvalestudios.online" onClick={closeMenu}>
              Admin
            </a>
            <button className="button button-outline nav-project-button" onClick={openInquiry} type="button">
              Start a project
            </button>
          </nav>

          <button className="button button-outline header-cta" onClick={openInquiry} type="button">
            Start a project
          </button>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={menuOpen ? "menu-toggle is-open" : "menu-toggle"}
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero section-frame" id="top">
          <div className="hero-grid" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="hero-copy reveal-up">
            <p className="eyebrow"><span /> Build. Manage. Grow.</p>
            <h1>Build the business <em>behind the brand.</em></h1>
            <p className="hero-lede">
              One intelligent ecosystem for small businesses and entrepreneurs—connecting websites, customers, employees, operations, automation, and artificial intelligence.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#platform">
                Explore the platform <Icon name="arrow" size={18} />
              </a>
              <button className="button button-outline" onClick={openInquiry} type="button">Start a project</button>
            </div>
            <div className="hero-disciplines" aria-label="Emerald Vale disciplines">
              <span className="diamond-mark" />
              <span>Websites</span><i />
              <span>Operations</span><i />
              <span>Intelligence</span>
            </div>
          </div>

          <div className="product-stage reveal-up reveal-delay">
            <div className="stage-plane" />
            <div className="dashboard-shadow dashboard-shadow-two" />
            <div className="dashboard-shadow dashboard-shadow-one" />
            <div className="dashboard-card">
              <div className="dashboard-topline">
                <div>
                  <span className="dashboard-kicker">NexaPOS</span>
                  <strong>Business command center</strong>
                </div>
                <span className="live-status"><i /> Live</span>
              </div>

              <div className="revenue-row">
                <div>
                  <span>Total sales</span>
                  <strong>$128,453</strong>
                  <small>↗ 18.7% this month</small>
                </div>
                <span className="period-chip">This month⌄</span>
              </div>

              <div className="chart-wrap" aria-label="Illustrative upward sales chart">
                <div className="chart-grid" />
                <svg preserveAspectRatio="none" role="img" viewBox="0 0 600 180">
                  <defs>
                    <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#d2b878" stopOpacity=".34" />
                      <stop offset="1" stopColor="#d2b878" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path className="chart-area" d="M0,153 L31,138 L62,146 L93,126 L124,134 L155,108 L186,113 L217,95 L248,101 L279,74 L310,81 L341,60 L372,69 L403,41 L434,49 L465,28 L496,35 L527,13 L558,21 L600,2 L600,180 L0,180 Z" />
                  <path className="chart-line" d="M0,153 L31,138 L62,146 L93,126 L124,134 L155,108 L186,113 L217,95 L248,101 L279,74 L310,81 L341,60 L372,69 L403,41 L434,49 L465,28 L496,35 L527,13 L558,21 L600,2" />
                  <circle className="chart-point" cx="600" cy="2" r="5" />
                </svg>
              </div>

              <div className="metric-grid">
                <div className="metric-card">
                  <Icon name="commerce" size={20} />
                  <span>Orders</span>
                  <strong>8,247</strong>
                  <small>↗ 15.3%</small>
                </div>
                <div className="metric-card">
                  <Icon name="inventory" size={20} />
                  <span>Inventory</span>
                  <strong>3,412</strong>
                  <small>↗ 11.8%</small>
                </div>
                <div className="metric-card">
                  <Icon name="people" size={20} />
                  <span>Team</span>
                  <strong>126</strong>
                  <small>↗ 9.6%</small>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-trust">
            <span><Icon name="lock" size={19} /> Secure by design</span>
            <span><Icon name="spark" size={19} /> Built for the real world</span>
            <span><Icon name="growth" size={19} /> Ready to scale</span>
          </div>
        </section>

        <section className="services section-frame section-pad" id="solutions">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow"><span /> Capabilities</p>
              <h2>From first idea to <em>full infrastructure.</em></h2>
            </div>
            <p>
              Strategy is only valuable when it becomes something people can use. We connect the thinking, design, technology, and growth work required to move a business forward.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon"><Icon name={service.icon} size={24} /></span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <div className="tag-row">
                  {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="platform-section section-frame section-pad" id="platform">
          <div className="platform-orb" />
          <div className="section-heading platform-heading">
            <div>
              <p className="eyebrow"><span /> Flagship platform</p>
              <h2><span className="gold-text">NexaPOS.</span> The business system that works as one.</h2>
            </div>
            <p>
              Checkout, inventory, people, reporting, and finance—connected in one secure operating platform for modern retail and service businesses.
            </p>
          </div>

          <div className="platform-tabs" role="tablist" aria-label="NexaPOS capabilities">
            {platformTabs.map((tab) => (
              <button
                aria-selected={activeTab === tab.id}
                className={activeTab === tab.id ? "platform-tab is-active" : "platform-tab"}
                id={`${tab.id}-tab`}
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                type="button"
              >
                <span>0{platformTabs.indexOf(tab) + 1}</span>{tab.label}
              </button>
            ))}
          </div>

          <div aria-labelledby={`${platform.id}-tab`} className="platform-panel" key={platform.id} role="tabpanel">
            <div className="platform-copy">
              <p className="mini-eyebrow">{platform.eyebrow}</p>
              <h3>{platform.title}</h3>
              <p>{platform.copy}</p>
              <ul>
                {platform.features.map((feature) => (
                  <li key={feature}><span><Icon name="check" size={15} /></span>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="platform-visual">
              <div className="platform-visual-header">
                <div className="mini-brand"><span className="diamond-mark" /> NexaPOS</div>
                <span className="live-status"><i /> Synced</span>
              </div>
              <div className="platform-visual-body">
                <div className="visual-side">
                  <span className="side-dot is-active" /><span className="side-dot" /><span className="side-dot" /><span className="side-dot" />
                </div>
                <div className="visual-content">
                  <div className="visual-title-row">
                    <div>
                      <span>{platform.metric}</span>
                      <strong>{platform.metricValue}</strong>
                    </div>
                    <span className="visual-icon"><Icon name={platform.icon} size={26} /></span>
                  </div>
                  <div className="bar-chart">
                    {[44, 66, 49, 82, 62, 96, 71, 88, 100, 77, 93, 116].map((height, index) => (
                      <span key={`${height}-${index}`} style={{ height: `${height}px` }} />
                    ))}
                  </div>
                  <div className="visual-bottom-grid">
                    <div><span>Activity</span><strong>1,284</strong></div>
                    <div><span>Status</span><strong>On track</strong></div>
                    <div><span>Locations</span><strong>All synced</strong></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="platform-security">
            <div><Icon name="lock" size={25} /><span><strong>Protected payments</strong>No raw card data stored</span></div>
            <div><Icon name="check" size={25} /><span><strong>Server-side accuracy</strong>Order totals independently verified</span></div>
            <div><Icon name="people" size={25} /><span><strong>Scoped access</strong>Roles, secure PINs, and audit trails</span></div>
          </div>
        </section>

        <section className="work-section section-frame section-pad">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow"><span /> Systems we build</p>
              <h2>Technology that earns its place <em>in the business.</em></h2>
            </div>
            <p>
              The right product should make the operation clearer, the customer journey easier, and the next decision more obvious.
            </p>
          </div>

          <div className="work-grid">
            <article className="work-card work-card-large">
              <div className="work-card-copy">
                <span className="work-index">01 / COMMERCE</span>
                <h3>One operating layer for sales, inventory, and people.</h3>
                <p>Purpose-built systems that replace scattered tools with a more connected way to run the business.</p>
              </div>
              <div className="commerce-scene">
                <div className="terminal-card">
                  <div className="terminal-top"><span className="diamond-mark" /><b>NexaPOS</b><small>Register 01</small></div>
                  <div className="terminal-items"><span>Service package <b>$249</b></span><span>Premium add-on <b>$85</b></span><span>Tax <b>$27.56</b></span></div>
                  <div className="terminal-total"><span>Total</span><strong>$361.56</strong></div>
                  <div className="terminal-pay">Ready for payment <Icon name="arrow" size={16} /></div>
                </div>
              </div>
            </article>

            <article className="work-card">
              <div className="work-card-copy">
                <span className="work-index">02 / OPERATIONS</span>
                <h3>Internal tools teams actually want to use.</h3>
                <p>Focused portals, workflows, and automation for the work that standard software cannot quite fit.</p>
              </div>
              <div className="ops-scene">
                <div className="ops-line"><span /><b>Request approved</b><small>2m ago</small></div>
                <div className="ops-line"><span /><b>Inventory reconciled</b><small>Live</small></div>
                <div className="ops-line"><span /><b>Report generated</b><small>Today</small></div>
              </div>
            </article>

            <article className="work-card">
              <div className="work-card-copy">
                <span className="work-index">03 / DIGITAL</span>
                <h3>Web experiences with a job to do.</h3>
                <p>Premium, fast, and conversion-minded websites built to establish confidence and create action.</p>
              </div>
              <div className="web-scene">
                <div className="web-window">
                  <span className="web-nav"><i /><i /><i /></span>
                  <span className="web-kicker" />
                  <span className="web-heading" />
                  <span className="web-heading short" />
                  <span className="web-copy" />
                  <span className="web-button" />
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="approach-section section-frame section-pad" id="approach">
          <div className="approach-intro">
            <p className="eyebrow"><span /> How we work</p>
            <h2>Senior thinking. Clear ownership. <em>No handoff maze.</em></h2>
            <p>
              One accountable team carries the work from business problem to shipped system—so strategy, design, and engineering stay aligned.
            </p>
          </div>
          <div className="process-list">
            {process.map((step) => (
              <article className="process-step" key={step.number}>
                <span>{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.copy}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="purpose-section section-frame section-pad" id="purpose">
          <div className="purpose-heading">
            <p className="eyebrow"><span /> Our purpose</p>
            <h2>Build. <em>Manage. Grow.</em></h2>
            <p>
              One connected ecosystem designed to make business ownership clearer, more capable, and easier to manage from anywhere.
            </p>
          </div>

          <div className="purpose-statements">
            <article className="purpose-card">
              <div className="purpose-card-meta"><span>01</span><strong>Mission</strong></div>
              <h3>Empower business ownership.</h3>
              <p>
                Emerald Vale exists to empower small businesses and entrepreneurs by providing one intelligent platform to build, manage, automate, and grow their business. We simplify business ownership by bringing websites, employees, customers, operations, and artificial intelligence together into one connected ecosystem that can be managed anytime, anywhere.
              </p>
            </article>

            <article className="purpose-card">
              <div className="purpose-card-meta"><span>02</span><strong>Vision</strong></div>
              <h3>Technology that quietly works.</h3>
              <p>
                Our vision is to create a world where technology quietly works in the background, allowing entrepreneurs to focus on people, purpose, and progress. Emerald Vale will continuously evolve by listening, learning, and creating—building new solutions each year that strengthen one connected ecosystem for every business we serve.
              </p>
            </article>
          </div>
        </section>

        <section className="company-section section-frame section-pad" id="company">
          <div className="company-mark-wrap">
            <div className="company-rings" />
            <img alt="Emerald Vale crest" height="766" loading="lazy" src="/brand/emerald-vale-crest-transparent.webp" width="720" />
          </div>
          <div className="company-copy">
            <p className="eyebrow"><span /> The studio</p>
            <h2>Powerful technology should feel <em>quietly capable.</em></h2>
            <p className="company-lede">
              Emerald Vale is a technology and growth company for entrepreneurs who want fewer disconnected tools and one clearer way to run their business.
            </p>
            <p>
              We combine practical business judgment with disciplined design, engineering, and artificial intelligence. The result is a connected ecosystem that feels simple on the surface and dependable underneath it.
            </p>
            <div className="principle-grid">
              <div><span>01</span><strong>Clarity before complexity</strong></div>
              <div><span>02</span><strong>Useful over ornamental</strong></div>
              <div><span>03</span><strong>Ownership through launch</strong></div>
              <div><span>04</span><strong>Systems built to evolve</strong></div>
            </div>
          </div>
        </section>

        <section className="faq-section section-frame section-pad">
          <div className="faq-intro">
            <p className="eyebrow"><span /> Common questions</p>
            <h2>What businesses ask <em>before we begin.</em></h2>
          </div>
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary><span>0{index + 1}</span>{item.question}<i /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-section section-frame" id="contact">
          <div className="contact-grid" />
          <div className="contact-glow" />
          <div className="contact-copy">
            <p className="eyebrow"><span /> Start the conversation</p>
            <h2>Your next system should create <em>leverage.</em></h2>
            <p>Tell us where the business is going and what is getting in the way. We’ll help turn it into a clear next move.</p>
            <button className="button button-primary button-large" onClick={openInquiry} type="button">
              Start a project <Icon name="arrow" size={19} />
            </button>
          </div>
          <div className="contact-note">
            <span className="diamond-mark" />
            <p>Software <i /> Websites <i /> Marketing <i /> SaaS</p>
          </div>
        </section>
      </main>

      <footer className="site-footer section-frame">
        <div className="footer-top">
          <a aria-label="Emerald Vale home" className="footer-brand" href="#top">
            <img alt="" height="70" src="/brand/emerald-vale-crest-transparent.webp" width="66" />
            <div><strong>Emerald Vale</strong><span>Build. Manage. Grow.</span></div>
          </a>
          <div className="footer-links">
            <div><span>Explore</span><a href="#solutions">Solutions</a><a href="#platform">NexaPOS</a><a href="#approach">Approach</a></div>
            <div><span>Company</span><a href="#company">About</a><button onClick={openInquiry} type="button">Start a project</button><a href="#top">Back to top</a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Emerald Vale. All rights reserved.</span>
          <span>Build <i /> Manage <i /> Grow</span>
        </div>
      </footer>

      {inquiryOpen && (
        <div className="modal-backdrop" onMouseDown={() => setInquiryOpen(false)} role="presentation">
          <div aria-labelledby="inquiry-title" aria-modal="true" className="inquiry-modal" onMouseDown={(event) => event.stopPropagation()} role="dialog">
            <button aria-label="Close project inquiry" className="modal-close" onClick={() => setInquiryOpen(false)} type="button">×</button>
            {!inquirySent ? (
              <>
                <p className="eyebrow"><span /> Project inquiry</p>
                <h2 id="inquiry-title">What are you ready to build?</h2>
                <p className="modal-intro">Share the essentials. We’ll use them to make the first conversation useful.</p>
                <form onSubmit={submitInquiry}>
                  <div className="field-grid">
                    <label>Name<input autoComplete="name" name="name" placeholder="Your name" required /></label>
                    <label>Work email<input autoComplete="email" name="email" placeholder="you@company.com" required type="email" /></label>
                  </div>
                  <label>Company<input autoComplete="organization" name="company" placeholder="Company name" /></label>
                  <label>What do you need?
                    <select defaultValue="" name="projectType" required>
                      <option disabled value="">Select a project type</option>
                      <option>Custom software or SaaS</option>
                      <option>Website or e-commerce</option>
                      <option>Digital marketing</option>
                      <option>NexaPOS</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label>Project context<textarea name="message" placeholder="Tell us what you want to improve, launch, or replace." required rows={4} /></label>
                  <button className="button button-primary modal-submit" disabled={inquirySubmitting} type="submit">
                    {inquirySubmitting ? "Sending…" : "Send inquiry"} {!inquirySubmitting && <Icon name="arrow" size={17} />}
                  </button>
                  {inquiryError && <p className="form-error" role="alert">{inquiryError}</p>}
                  <small className="form-note">Your inquiry will be sent to the Emerald Vale team.</small>
                </form>
              </>
            ) : (
              <div className="inquiry-success">
                <span><Icon name="check" size={28} /></span>
                <p className="eyebrow">Inquiry prepared</p>
                <h2>Strong start.</h2>
                <p>Your inquiry was sent to the Emerald Vale team. We’ll be in touch soon.</p>
                <button className="button button-outline" onClick={() => setInquiryOpen(false)} type="button">Return to the site</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
