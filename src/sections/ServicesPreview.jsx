import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiCheckCircle } from 'react-icons/hi';
import { FiArrowRight } from 'react-icons/fi';
import ArrowButton from '../components/ArrowButton';

const services = [
  {
    name: 'AI & Automation',
    link: '/services/ai-automation',
    intro:
      'We help businesses put AI to practical use - automating repetitive work, answering customers instantly and turning documents and data into decisions.',
    detail:
      'From chatbots grounded in your own knowledge base to workflow bots that connect your tools, we design AI systems that are reliable, measurable and safe to run in production.',
    points: [
      'AI Chatbots & Virtual Assistants',
      'RAG Pipelines on Your Own Data',
      'Document Processing & OCR',
      'Workflow & Process Automation',
      'LLM Integration (OpenAI, Claude)',
      'AI Strategy & Proof of Concept',
    ],
  },
  {
    name: 'Web Development',
    link: '/services',
    intro:
      'We build fast, secure and scalable web applications - from marketing websites to complex dashboards, portals and SaaS platforms.',
    detail:
      'Using React, Next.js and Node.js, we deliver clean, well-tested code with strong SEO, accessibility and performance built in from day one.',
    points: [
      'Custom Web Applications',
      'React & Next.js Development',
      'Node.js & REST / GraphQL APIs',
      'SaaS Platform Development',
      'Admin Panels & Dashboards',
      'Website Performance & SEO',
    ],
  },
  {
    name: 'Mobile App Development',
    link: '/services',
    intro:
      'We create iOS and Android apps that people enjoy using - smooth, dependable and ready to grow with your audience.',
    detail:
      'With Flutter and React Native, one codebase reaches both platforms, cutting cost and time to market without compromising on the native feel.',
    points: [
      'Flutter App Development',
      'React Native App Development',
      'iOS & Android Apps',
      'Offline Support & Real-Time Sync',
      'Push Notifications & In-App Payments',
      'App Store & Play Store Launch',
    ],
  },
  {
    name: 'Cloud & DevOps',
    link: '/services',
    intro:
      'We help businesses modernise their infrastructure with reliable cloud solutions and efficient DevOps practices that speed up releases and reduce downtime.',
    detail:
      'By combining automation, monitoring and continuous delivery, we build secure, high-performing environments that scale smoothly with demand.',
    points: [
      'Cloud Migration & Setup',
      'CI/CD Pipeline Implementation',
      'Docker & Kubernetes',
      'Server Monitoring & Optimisation',
      'AWS, GCP & Firebase Hosting',
      'Backup & Disaster Recovery',
    ],
  },
  {
    name: 'UI/UX Design',
    link: '/services',
    intro:
      'We design clear, attractive interfaces that make complex products feel simple - grounded in research and tested with real users.',
    detail:
      'From wireframes to polished, clickable prototypes and design systems, our designs are built to be handed straight to development.',
    points: [
      'User Research & UX Audits',
      'Wireframes & User Flows',
      'UI Design for Web & Mobile',
      'Interactive Prototypes (Figma)',
      'Design Systems',
      'Accessibility (WCAG) Reviews',
    ],
  },
  {
    name: 'E-Commerce Development',
    link: '/services',
    intro:
      'We build online stores and marketplaces that load fast, convert well and are easy for your team to manage day to day.',
    detail:
      'Secure checkouts, payment gateways, inventory and order management - everything needed to sell confidently online, on web and mobile.',
    points: [
      'Custom Online Stores',
      'Payment Gateway Integration',
      'Product & Inventory Management',
      'Order Tracking & Notifications',
      'Multi-Vendor Marketplaces',
      'Conversion & Speed Optimisation',
    ],
  },
  {
    name: 'IT Consulting',
    link: '/services',
    intro:
      'We act as your technical advisor - helping you make the right technology decisions before they become expensive to change.',
    detail:
      'Whether you are planning a new product, rescuing a stalled project or preparing to scale, we give clear, practical recommendations.',
    points: [
      'Technology & Architecture Review',
      'Legacy Project Rescue',
      'Security & Code Audits',
      'Product Roadmap Planning',
      'Tech Stack Selection',
      'Team Augmentation',
    ],
  },
];

const ServicesPreview = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  /* WAI-ARIA tabs: arrow keys move between tabs (both directions, since the list is
     vertical on desktop and horizontal on phones), Home/End jump to the ends */
  const onKeyDown = (e) => {
    const last = services.length - 1;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="services-heading" className="relative py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-3xl">
            <h2 id="services-heading" className="section-title">
              Complete Range of Software &amp; AI Services
            </h2>
            <p className="mt-3 text-[#1f2f3d] !text-[16px] sm:!text-[17px]">
              We solve real business challenges with a full suite of engineering services - one team, every layer of your product.
            </p>
          </div>
          <ArrowButton to="/services" variant="solid" className="w-fit shrink-0">
            View All Services
          </ArrowButton>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-5 lg:gap-0 items-stretch lg:border lg:border-line lg:rounded-[var(--radius-card)] lg:overflow-hidden">
          {/* Tab list: left column of the shared card on desktop, plain underline tabs (sideways-scrolling) on phones/tablets */}
          <div className="border-b border-line lg:border-b-0 lg:border-r lg:bg-sky lg:py-8">
            <div
              role="tablist"
              aria-label="Our services"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="flex lg:flex-col gap-6 lg:gap-0 overflow-x-auto lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,black_82%,transparent)] lg:[mask-image:none]"
            >
              {services.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.name}
                    ref={(el) => { tabRefs.current[i] = el; }}
                    type="button"
                    role="tab"
                    id={`service-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`service-panel-${i}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={`relative shrink-0 lg:h-12 flex items-center text-left whitespace-nowrap lg:rounded-none py-3 lg:px-8 lg:py-0 lg:focus-visible:outline-white lg:focus-visible:-outline-offset-[6px] text-[15px] font-medium transition-colors duration-200 ease-out cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:transition-colors lg:after:hidden ${
                      selected
                        ? 'text-primary after:bg-primary lg:bg-primary lg:text-white'
                        : 'text-muted after:bg-transparent hover:text-primary lg:text-ink lg:hover:bg-white'
                    }`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content card: every panel shares one grid cell, so the card is always as tall as the
              longest service and nothing moves when the tab changes */}
          <div className="grid rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8 lg:rounded-none lg:border-0">
            {services.map((s, i) => (
              <div
                key={s.name}
                role="tabpanel"
                id={`service-panel-${i}`}
                aria-labelledby={`service-tab-${i}`}
                tabIndex={i === active ? 0 : -1}
                className={`[grid-area:1/1] min-w-0 flex flex-col items-start ${
                  i === active
                    ? 'opacity-100 transition-opacity duration-300 ease-out motion-reduce:transition-none'
                    : 'invisible opacity-0'
                }`}
              >
                <h3 className="text-[22px] md:text-2xl font-semibold text-ink tracking-tight">{s.name}</h3>
                <p className="mt-3 text-[#1f2f3d] !text-[16px] !leading-[1.75]">{s.intro}</p>
                <p className="mt-3 text-[#1f2f3d] !text-[16px] !leading-[1.75]">{s.detail}</p>

                <ul className="mt-6 mb-7 w-full grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {s.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 !text-[15.5px] !leading-snug text-ink">
                      <HiCheckCircle size={22} className="text-accent shrink-0" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  to={s.link}
                  className="mt-auto inline-flex items-center gap-2 text-[16px] font-semibold text-primary underline underline-offset-4 decoration-2 decoration-primary/40 transition-colors duration-300 hover:text-primary-dark hover:decoration-primary"
                >
                  Explore {s.name}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
