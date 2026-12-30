import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Facebook,
  Hammer,
  Home,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  Send,
  ShieldCheck,
  Sofa,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';

type Route = '/' | '/about' | '/services' | '/gallery' | '/contact' | '/privacy';
type Icon = typeof Truck;

type Service = {
  title: string;
  slug: string;
  description: string;
  image: string;
  icon: Icon;
  eyebrow: string;
  items: string[];
};

type GalleryItem = {
  title: string;
  category: string;
  image: string;
  alt: string;
};

const logoPath = '/hb-junk-removal-transparent.png';
const phoneNumber = '+57 4 3775277';
const emailAddress = 'thehalfbreed21@yahoo.com';
const facebookUrl = 'https://www.facebook.com/share/1Cr1AwVqbg/';

const images = {
  hero: 'https://images.pexels.com/photos/39037921/pexels-photo-39037921.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  couch: 'https://images.pexels.com/photos/7464712/pexels-photo-7464712.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  furniture: 'https://images.pexels.com/photos/7464265/pexels-photo-7464265.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  garage: 'https://images.pexels.com/photos/15828484/pexels-photo-15828484.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  appliance: 'https://images.pexels.com/photos/5825422/pexels-photo-5825422.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  debris: 'https://images.pexels.com/photos/28041688/pexels-photo-28041688.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  yard: 'https://images.pexels.com/photos/29192617/pexels-photo-29192617.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  worker: 'https://images.pexels.com/photos/7464402/pexels-photo-7464402.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  cleanout: 'https://images.pexels.com/photos/7375098/pexels-photo-7375098.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
};

const services: Service[] = [
  {
    title: 'Junk Removal',
    slug: 'junk-removal',
    eyebrow: 'Clear the everyday clutter',
    description: 'Unwanted household items, miscellaneous junk, and bulky belongings removed so you can take back your space.',
    image: images.hero,
    icon: Package,
    items: ['General household junk', 'Garage clutter', 'Bulky unwanted belongings', 'General property debris'],
  },
  {
    title: 'Furniture Removal',
    slug: 'furniture-removal',
    eyebrow: 'Make room to breathe',
    description: 'Clear out old couches, mattresses, tables, and other bulky furniture from your home, office, or property.',
    image: images.couch,
    icon: Sofa,
    items: ['Couches and sofas', 'Mattresses and bed frames', 'Tables and chairs', 'Dressers and cabinets'],
  },
  {
    title: 'Appliance Removal',
    slug: 'appliance-removal',
    eyebrow: 'Move on from the old',
    description: 'Get unwanted household appliances out of the way when you are upgrading, moving, or cleaning up.',
    image: images.appliance,
    icon: Home,
    items: ['Refrigerators', 'Washers and dryers', 'Dishwashers', 'Stoves and ovens'],
  },
  {
    title: 'Property Cleanouts',
    slug: 'property-cleanouts',
    eyebrow: 'Reset your property',
    description: 'Organize a cleaner home, garage, basement, or storage area by clearing out accumulated belongings and clutter.',
    image: images.garage,
    icon: Truck,
    items: ['Garage cleanouts', 'Basement cleanouts', 'Residential cleanouts', 'Storage area cleanouts'],
  },
  {
    title: 'Construction Debris',
    slug: 'construction-debris',
    eyebrow: 'Keep projects moving',
    description: 'Clear away renovation leftovers and general construction debris to keep your project area more organized.',
    image: images.debris,
    icon: Hammer,
    items: ['Wood scraps', 'Renovation debris', 'Leftover building materials', 'Property improvement debris'],
  },
  {
    title: 'Yard Waste Removal',
    slug: 'yard-waste',
    eyebrow: 'Refresh the outdoors',
    description: 'Remove branches, leaves, brush, and other yard waste so outdoor spaces feel clear and cared for again.',
    image: images.yard,
    icon: Leaf,
    items: ['Tree branches', 'Leaves and clippings', 'Brush and vegetation', 'General outdoor debris'],
  },
];

const galleryItems: GalleryItem[] = [
  { title: 'A cleaner starting point', category: 'Property Cleanouts', image: images.cleanout, alt: 'Boxes and stored items arranged in a home ready for a cleanout' },
  { title: 'Furniture, handled', category: 'Furniture Removal', image: images.furniture, alt: 'Two movers carrying a sofa through a home' },
  { title: 'Outdoor cleanup', category: 'Yard Waste', image: images.yard, alt: 'Person raking leaves and yard debris outdoors' },
  { title: 'Project debris cleared', category: 'Construction Debris', image: images.debris, alt: 'Construction debris and rubble after a renovation' },
  { title: 'Make space for what is next', category: 'Junk Removal', image: images.hero, alt: 'Workers loading bags and unwanted items into a truck' },
  { title: 'Large items moved safely', category: 'Furniture Removal', image: images.couch, alt: 'Worker carrying a couch outdoors' },
  { title: 'Appliances out of the way', category: 'Appliance Removal', image: images.appliance, alt: 'Bright modern kitchen with large household appliances' },
  { title: 'From full to functional', category: 'Property Cleanouts', image: images.garage, alt: 'Cluttered garage full of household items' },
];

const faqs = [
  { question: 'What kind of items can you remove?', answer: 'HB Junk Removal helps with unwanted household junk, furniture, appliances, property clutter, construction debris, and yard waste. If you are not sure whether a project fits, share the details and we can discuss it.' },
  { question: 'How do I request a quote?', answer: 'Use the quote form to describe what needs to go, include your property details, and add photos if helpful. You can also reach out by email or Facebook to start the conversation.' },
  { question: 'Do you serve my area?', answer: 'HB Junk Removal serves customers throughout Kosciusko County, Indiana. Share your city and project details so the service area can be confirmed for your request.' },
  { question: 'Can I send photos of the items?', answer: 'Yes. Photos can help explain the size and type of cleanup you are considering. The quote form includes an optional photo field for your reference.' },
];

function getRoute(): Route {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  return ['/', '/about', '/services', '/gallery', '/contact', '/privacy'].includes(path) ? (path as Route) : '/';
}

function useRoute() {
  const [route, setRoute] = useState<Route>(getRoute);

  useEffect(() => {
    const handlePopState = () => setRoute(getRoute());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextRoute: Route) => {
    if (nextRoute === getRoute()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', nextRoute);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { route, navigate };
}

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function Loader() {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'hidden'>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'hidden' : 'visible',
  );

  useEffect(() => {
    if (phase === 'hidden') return;
    const timer = window.setTimeout(() => setPhase(phase === 'visible' ? 'exiting' : 'hidden'), phase === 'visible' ? 1200 : 550);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === 'hidden') return null;
  return (
    <div className={phase === 'exiting' ? 'loader is-exiting' : 'loader'} aria-label="Loading HB Junk Removal" role="status">
      <div className="loader-emblem">
        <span className="loader-ring loader-ring-outer" />
        <span className="loader-ring loader-ring-inner" />
        <img src={logoPath} alt="HB Junk Removal" />
      </div>
      <div className="loader-caption"><span>Making room for what matters</span><div className="loader-road"><i /><Truck size={21} /></div></div>
    </div>
  );
}

function Header({ route, navigate }: { route: Route; navigate: (route: Route) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links: { label: string; route: Route }[] = [
    { label: 'Home', route: '/' },
    { label: 'About', route: '/about' },
    { label: 'Services', route: '/services' },
    { label: 'Our Work', route: '/gallery' },
    { label: 'Contact', route: '/contact' },
  ];

  const go = (nextRoute: Route) => {
    setMenuOpen(false);
    navigate(nextRoute);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand" onClick={() => go('/')} aria-label="HB Junk Removal home">
          <img src={logoPath} alt="HB Junk Removal logo" />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {links.map((link) => (
            <button className={route === link.route ? 'nav-link active' : 'nav-link'} key={link.route} onClick={() => go(link.route)}>{link.label}</button>
          ))}
          <button className="nav-cta mobile-cta" onClick={() => go('/contact')}>Get a free quote <ArrowUpRight size={16} /></button>
        </nav>
        <div className="header-actions">
          <button className="nav-cta desktop-cta" onClick={() => go('/contact')}>Get a free quote <ArrowUpRight size={16} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ navigate }: { navigate: (route: Route) => void }) {
  const go = (route: Route) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <button className="brand footer-logo" onClick={() => go('/')}>
            <img src={logoPath} alt="HB Junk Removal logo" />
          </button>
          <p>Your local solution for junk removal and property cleanup throughout Kosciusko County, Indiana.</p>
          <a className="facebook-link" href={facebookUrl} target="_blank" rel="noopener noreferrer"><Facebook size={16} /> Follow us on Facebook <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-column"><h3>Explore</h3><button onClick={() => go('/')}>Home</button><button onClick={() => go('/about')}>About us</button><button onClick={() => go('/services')}>Services</button><button onClick={() => go('/gallery')}>Our work</button><button onClick={() => go('/contact')}>Contact</button></div>
        <div className="footer-column"><h3>What we do</h3>{services.map((service) => <button key={service.slug} onClick={() => go('/services')}>{service.title}</button>)}</div>
        <div className="footer-column footer-contact"><h3>Start a conversation</h3><a href={`mailto:${emailAddress}`}><Mail size={15} /> {emailAddress}</a><span><MapPin size={15} /> Kosciusko County, IN</span><span><Clock3 size={15} /> Quotes by request</span></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 HB Junk Removal. All rights reserved.</span><div><button onClick={() => go('/privacy')}>Privacy policy</button><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div></div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>;
}

function Button({ children, onClick, secondary = false }: { children: React.ReactNode; onClick?: () => void; secondary?: boolean }) {
  return <button className={secondary ? 'button button-secondary' : 'button'} onClick={onClick}>{children}<ArrowUpRight size={17} /></button>;
}

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return <div className={light ? 'section-heading light' : 'section-heading'} data-reveal><span className="eyebrow"><span />{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function PageHero({ eyebrow, title, copy, image, navigate }: { eyebrow: string; title: string; copy: string; image: string; navigate: (route: Route) => void }) {
  return <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(23, 25, 28, .92), rgba(23, 25, 28, .36)), url(${image})` }}><div className="container page-hero-content" data-reveal><span className="eyebrow light"><span />{eyebrow}</span><h1>{title}</h1><p>{copy}</p><button className="text-link light-link" onClick={() => navigate('/contact')}>Start your cleanup <ArrowRight size={17} /></button></div></section>;
}

function ServiceCard({ service, navigate }: { service: Service; navigate: (route: Route) => void }) {
  const Icon = service.icon;
  return <article className="service-card" data-reveal><div className="service-image"><img src={service.image} alt={service.title} loading="lazy" /><span className="service-icon"><Icon size={21} /></span></div><div className="service-card-body"><span className="card-eyebrow">{service.eyebrow}</span><h3>{service.title}</h3><p>{service.description}</p><button className="text-link" onClick={() => navigate('/services')}>Learn more <ArrowRight size={16} /></button></div></article>;
}

function FAQ({ items = faqs }: { items?: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="faq-list" data-reveal>{items.map((item, index) => <div className={open === index ? 'faq-item open' : 'faq-item'} key={item.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span><ChevronDown size={18} /></button>{open === index && <p>{item.answer}</p>}</div>)}</div>;
}

function HomePage({ navigate }: { navigate: (route: Route) => void }) {
  useReveal();
  return <>
    <main>
      <section className="home-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(7, 19, 25, .68) 0%, rgba(7, 19, 25, .15) 55%, rgba(7, 19, 25, .58) 100%), url(${images.hero})` }}>
        <div className="container hero-content" data-reveal><span className="eyebrow light"><span />Kosciusko County, Indiana</span><h1>Clear the clutter.<br /><em>Keep your space.</em></h1><p>Professional junk removal and property cleanup for homes, projects, and everything in between.</p><div className="hero-actions"><Button onClick={() => navigate('/contact')}>Get a free quote</Button><button className="text-link light-link" onClick={() => navigate('/services')}>Explore services <ArrowRight size={17} /></button></div><div className="hero-note"><ShieldCheck size={18} /><span>Simple, local, and built around your cleanup needs.</span></div></div>
        <div className="hero-stamp"><div className="stamp-inner"><Truck size={25} /><span>HB<br /><small>JUNK REMOVAL</small></span></div></div>
        <div className="hero-scroll"><span>Scroll to explore</span><span className="scroll-line" /></div>
      </section>

      <section className="section services-intro"><div className="container"><SectionHeading eyebrow="What we handle" title="A clear space is closer than you think." copy="From a single bulky item to a full property cleanout, HB Junk Removal makes it easier to get unwanted things out of the way." /><div className="services-grid">{services.map((service) => <ServiceCard key={service.slug} service={service} navigate={navigate} />)}</div><div className="section-footer" data-reveal><span>Have something specific in mind?</span><button className="text-link" onClick={() => navigate('/contact')}>Tell us about it <ArrowRight size={16} /></button></div></div></section>

      <section className="split-section dark-section"><div className="split-image" style={{ backgroundImage: `url(${images.worker})` }} /><div className="split-content" data-reveal><span className="eyebrow light"><span />Why HB Junk Removal</span><h2>Less clutter.<br /><em>More room to live.</em></h2><p>When unwanted items start taking over, the next step should feel simple. We help you clear the space and get back to what matters.</p><div className="feature-list"><div><Check size={17} /><span><strong>Convenient removal</strong><small>Make bulky items easier to get rid of.</small></span></div><div><Check size={17} /><span><strong>Multiple services</strong><small>Furniture, appliances, debris, and more.</small></span></div><div><Check size={17} /><span><strong>Home and property cleanup</strong><small>Support for the spaces you use every day.</small></span></div><div><Check size={17} /><span><strong>Local service</strong><small>Serving customers across Kosciusko County.</small></span></div></div><button className="text-link light-link" onClick={() => navigate('/about')}>Get to know HB <ArrowRight size={17} /></button></div></section>

      <section className="section process-section"><div className="container"><SectionHeading eyebrow="How it works" title="Three steps to a lighter space." copy="No complicated process. Just tell us what needs to go and we’ll help you figure out the next move." /><div className="process-grid" data-reveal><div className="process-step"><span>01</span><div><h3>Tell us what needs to go</h3><p>Share the items, property, or cleanup project you have in mind.</p></div></div><div className="process-step"><span>02</span><div><h3>Request your quote</h3><p>Send a few details about the space and what removal will involve.</p></div></div><div className="process-step"><span>03</span><div><h3>Clear your space</h3><p>Arrange the service and enjoy a cleaner, more organized place.</p></div></div></div></div></section>

      <section className="location-section"><div className="container location-inner"><div className="location-copy" data-reveal><span className="eyebrow"><span />Local service</span><h2>Your local removal team in <em>Kosciusko County.</em></h2><p>From Warsaw to the communities around it, HB Junk Removal helps homeowners and property owners clear unwanted items and reclaim their spaces.</p><Button onClick={() => navigate('/contact')}>Request your quote</Button></div><div className="location-card" data-reveal><div className="map-dots"><span /><span /><span /><span /><span /></div><div className="location-pin"><MapPin size={22} /></div><span className="map-label">Kosciusko County<br /><small>Indiana, USA</small></span><div className="map-grid" /></div></div></section>

      <section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Good to know" title="Questions, cleared up." copy="A few quick answers before you start your cleanup." /><FAQ /></div></section>
      <CTASection navigate={navigate} />
    </main>
  </>;
}

function CTASection({ navigate }: { navigate: (route: Route) => void }) {
  return <section className="cta-section"><div className="container cta-inner" data-reveal><div><span className="eyebrow light"><span />Ready when you are</span><h2>Make room for<br /><em>what matters.</em></h2></div><div className="cta-copy"><p>Tell us what needs to go and let’s talk through your cleanup project.</p><Button onClick={() => navigate('/contact')}>Get a free quote</Button></div></div></section>;
}

function AboutPage({ navigate }: { navigate: (route: Route) => void }) {
  useReveal();
  return <main><PageHero eyebrow="About HB Junk Removal" title="Making space for a cleaner tomorrow." copy="A local solution for junk removal and property cleanup throughout Kosciusko County, Indiana." image={images.worker} navigate={navigate} /><section className="section about-story"><div className="container about-grid"><div className="about-image" data-reveal><img src={images.cleanout} alt="Boxes and items arranged during a property cleanout" /><span className="image-caption"><Sparkles size={16} /> A fresh start feels good.</span></div><div data-reveal><SectionHeading eyebrow="The local solution" title="Your space should work for you." copy="Unwanted junk, old furniture, appliances, and accumulated debris can quickly take over valuable space. HB Junk Removal helps make clearing those things easier and more convenient." /><p className="body-copy">From residential cleanouts and furniture removal to appliance removal, construction debris, and yard waste, we help customers take the next step toward a cleaner, more organized space.</p><p className="body-copy">We serve customers throughout Kosciusko County, Indiana, with a straightforward approach centered on your cleanup needs.</p><button className="text-link" onClick={() => navigate('/contact')}>Start a conversation <ArrowRight size={16} /></button></div></div></section><section className="section sand-section"><div className="container"><SectionHeading eyebrow="What we do" title="The things that get in the way, handled." /><div className="highlight-grid" data-reveal><div className="highlight-card"><Home size={22} /><h3>Residential junk removal</h3><p>Clear unwanted items from the rooms and spaces you use every day.</p></div><div className="highlight-card"><Sofa size={22} /><h3>Furniture & appliance removal</h3><p>Make space for what is next by moving on from bulky old items.</p></div><div className="highlight-card"><Package size={22} /><h3>Property & garage cleanouts</h3><p>Bring order back to garages, basements, storage areas, and more.</p></div><div className="highlight-card"><Hammer size={22} /><h3>Construction & yard cleanup</h3><p>Keep projects and outdoor spaces clearer with debris and waste removal.</p></div></div></div></section><section className="section approach-section"><div className="container"><div className="approach-heading" data-reveal><span className="eyebrow"><span />Our approach</span><h2>Simple, convenient, and focused on your cleanup needs.</h2></div><div className="approach-list" data-reveal><div><span>01</span><h3>Understand your needs</h3><p>Learn what items need to be removed and the type of cleanup required.</p></div><div><span>02</span><h3>Discuss the project</h3><p>Review the removal requirements and provide a quote for the work.</p></div><div><span>03</span><h3>Get your space cleared</h3><p>Arrange the removal service and move toward a clutter-free space.</p></div></div></div></section><section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Good to know" title="A few helpful answers." copy="The basics before you plan your cleanup." /><FAQ /></div></section><section className="area-banner"><div className="container area-banner-inner" data-reveal><MapPin size={26} /><div><span className="eyebrow light"><span />Serving locally</span><h2>Kosciusko County, Indiana.</h2><p>Whether you are cleaning out a garage or removing accumulated property debris, we are here to help.</p></div><Button onClick={() => navigate('/contact')}>Contact HB Junk Removal</Button></div></section><CTASection navigate={navigate} /></main>;
}

function ServicesPage({ navigate }: { navigate: (route: Route) => void }) {
  useReveal();
  return <main><PageHero eyebrow="Our services" title="Complete junk removal and cleanup services." copy="From individual bulky items to larger property cleanouts, discover how HB Junk Removal can help clear your space." image={images.couch} navigate={navigate} /><section className="section services-detail"><div className="container"><SectionHeading eyebrow="What we handle" title="Choose the cleanup that fits." copy="Every project starts with a conversation about what needs to go. Explore the services below, then request a quote for your project." /><div className="service-detail-list">{services.map((service, index) => { const Icon = service.icon; return <article className={index % 2 ? 'service-detail reverse' : 'service-detail'} key={service.slug} data-reveal><div className="service-detail-image"><img src={service.image} alt={service.title} loading="lazy" /><span><Icon size={22} /></span></div><div className="service-detail-copy"><span className="eyebrow"><span />0{index + 1} / {service.eyebrow}</span><h2>{service.title}</h2><p>{service.description}</p><ul>{service.items.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul><button className="button button-small" onClick={() => navigate('/contact')}>Request this service <ArrowUpRight size={16} /></button></div></article>; })}</div></div></section><section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Before you book" title="Questions, cleared up." copy="A few quick answers about removal projects." /><FAQ items={faqs.slice(0, 3)} /></div></section><section className="not-sure"><div className="container not-sure-inner" data-reveal><div><span className="eyebrow light"><span />Not sure where to start?</span><h2>Tell us what you are looking at.</h2></div><div><p>Share your cleanup project and we will help you discuss the removal details.</p><Button onClick={() => navigate('/contact')}>Get a free quote</Button></div></div></section></main>;
}

function GalleryPage({ navigate }: { navigate: (route: Route) => void }) {
  useReveal();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const categories = ['All', 'Junk Removal', 'Furniture Removal', 'Appliance Removal', 'Property Cleanouts', 'Construction Debris', 'Yard Waste'];
  const visibleItems = useMemo(() => filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter), [filter]);
  return <main><PageHero eyebrow="Our work" title="From cluttered to clear." copy="Explore the different types of junk removal and cleanup projects HB Junk Removal can help with." image={images.garage} navigate={navigate} /><section className="section gallery-section"><div className="container"><SectionHeading eyebrow="A look at the work" title="Every clear space starts somewhere." copy="These are representative cleanup scenes, showing the kinds of removal and hauling needs we can discuss together." /><div className="filter-row" data-reveal>{categories.map((category) => <button key={category} className={filter === category ? 'filter active' : 'filter'} onClick={() => setFilter(category)}>{category}</button>)}</div><div className="gallery-grid" data-reveal>{visibleItems.map((item, index) => <button className={index % 4 === 0 ? 'gallery-item tall' : 'gallery-item'} key={item.title} onClick={() => setSelected(item)}><img src={item.image} alt={item.alt} loading="lazy" /><span className="gallery-overlay"><small>{item.category}</small><strong>{item.title}</strong><ArrowUpRight size={18} /></span></button>)}</div></div></section><section className="gallery-cta"><div className="container gallery-cta-inner" data-reveal><div><span className="eyebrow light"><span />Have a project of your own?</span><h2>Let’s talk about<br /><em>what needs to go.</em></h2></div><Button onClick={() => navigate('/contact')}>Request a quote</Button></div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image"><X size={23} /></button><img src={selected.image} alt={selected.alt} onClick={(event) => event.stopPropagation()} /><div className="lightbox-caption"><span>{selected.category}</span><strong>{selected.title}</strong></div></div>}</main>;
}

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState('');
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Quote request from ${String(form.get('name') || 'website visitor')}`;
    const body = ['Name: ' + form.get('name'), 'Phone: ' + form.get('phone'), 'Email: ' + form.get('email'), 'Address: ' + form.get('address'), 'City: ' + form.get('city'), 'Service: ' + form.get('service'), 'Property: ' + form.get('property'), 'Amount: ' + form.get('amount'), 'Preferred date: ' + form.get('date'), '', 'Project details:', form.get('details')].join('\n');
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };
  if (submitted) return <div className="form-success" data-reveal><div className="success-icon"><Send size={23} /></div><h3>Your email draft is ready.</h3><p>Your email app should open with the project details filled in. Send it to complete your quote request.</p><button className="text-link" onClick={() => setSubmitted(false)}>Edit the request <ArrowRight size={16} /></button></div>;
  return <form className="quote-form" onSubmit={handleSubmit}><div className="form-heading"><span className="eyebrow"><span />Request a quote</span><h2>Let’s clear some space.</h2><p>Tell us a little about the project. The more you share, the better we can understand what you need.</p></div><div className="form-grid"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Phone number<input name="phone" required placeholder="Your phone number" /></label><label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label><label>Property address<input name="address" placeholder="Street address" /></label><label>City<input name="city" placeholder="City" /></label><label>Service needed<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug}>{service.title}</option>)}<option>Multiple services</option><option>Other</option></select></label><label>Type of property<select name="property" defaultValue=""><option value="" disabled>Select one</option><option>Residential</option><option>Commercial</option><option>Other</option></select></label><label>Approximate amount<select name="amount" defaultValue=""><option value="" disabled>Select one</option><option>Small</option><option>Medium</option><option>Large</option><option>Not sure</option></select></label><label>Preferred service date<input name="date" type="date" /></label><label className="full">Project description<textarea name="details" required rows={5} placeholder="What needs to be removed or cleaned up?" /></label><label className="upload full"><span>Optional photos</span><input type="file" accept="image/*" multiple onChange={(event) => setFileName(event.target.files?.length ? `${event.target.files.length} photo(s) selected` : '')} /><strong>{fileName || 'Choose photos from your device'}</strong><small>Photos are attached to your email app manually after it opens.</small></label></div><button className="button" type="submit">Get my free quote <ArrowUpRight size={17} /></button><p className="form-note">Submitting opens a new email addressed to {emailAddress}. No information is stored on this website.</p></form>;
}

function ContactPage({ navigate }: { navigate: (route: Route) => void }) {
  useReveal();
  return <main><PageHero eyebrow="Contact HB Junk Removal" title="Let’s clear some space." copy="Have unwanted furniture, appliances, junk, or property debris that needs to go? Start the conversation today." image={images.hero} navigate={navigate} /><section className="section contact-section"><div className="container contact-grid"><div className="contact-intro" data-reveal><SectionHeading eyebrow="Get in touch" title="Your space deserves a fresh start." copy="Tell us about your cleanup project and we will help you discuss what needs to be removed." /><div className="contact-cards"><a href={`mailto:${emailAddress}`} className="contact-card"><span><Mail size={20} /></span><div><small>Email</small><strong>{emailAddress}</strong></div><ArrowUpRight size={17} /></a><div className="contact-card"><span><Phone size={20} /></span><div><small>Phone</small><strong>{phoneNumber}</strong></div></div><div className="contact-card"><span><MapPin size={20} /></span><div><small>Serving</small><strong>Kosciusko County, Indiana</strong></div></div><a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="contact-card"><span><Facebook size={20} /></span><div><small>Social</small><strong>Connect on Facebook</strong></div><ArrowUpRight size={17} /></a></div></div><div data-reveal><QuoteForm /></div></div></section><section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Good to know" title="Questions before you reach out?" copy="Here are a few quick answers about getting started." /><FAQ items={faqs.slice(1)} /></div></section><section className="map-section"><div className="container map-section-inner"><div data-reveal><span className="eyebrow"><span />Service area</span><h2>Serving Kosciusko County, Indiana.</h2><p>Contact HB Junk Removal for junk removal, furniture hauling, appliance removal, and cleanup services throughout the county.</p></div><div className="map-frame" data-reveal><iframe title="Map of Kosciusko County, Indiana" src="https://www.google.com/maps?q=Kosciusko+County,+Indiana&output=embed" loading="lazy" /></div></div></section><CTASection navigate={navigate} /></main>;
}

function PrivacyPage({ navigate }: { navigate: (route: Route) => void }) {
  useReveal();
  return <main><PageHero eyebrow="Privacy policy" title="Your information, treated with care." copy="A plain-language overview of how this website handles the details you choose to share." image={images.cleanout} navigate={navigate} /><section className="section legal-section"><div className="container legal-copy" data-reveal><p className="legal-updated">Last updated: December 2026</p><h2>What this website collects</h2><p>This website does not use an online account system or store quote requests in a database. If you choose to request a quote, the form opens your email application so you can review and send the details directly to HB Junk Removal.</p><h2>Information you choose to share</h2><p>Information such as your name, phone number, email address, property details, project description, and optional photos is only included in the email draft you create. Please review the message before sending it.</p><h2>Third-party links</h2><p>This website includes links to Facebook, Google Maps, and Vizentra Solutions. Those services have their own privacy practices and policies.</p><h2>Questions</h2><p>For questions about a quote request or the information you send, contact <a href={`mailto:${emailAddress}`}>{emailAddress}</a>.</p><button className="button" onClick={() => navigate('/contact')}>Contact HB Junk Removal <ArrowUpRight size={17} /></button></div></section></main>;
}

function App() {
  const { route, navigate } = useRoute();
  useEffect(() => {
    const metadata: Record<Route, { title: string; description: string }> = {
      '/': { title: 'HB Junk Removal | Kosciusko County, Indiana', description: 'Professional junk removal and property cleanup throughout Kosciusko County, Indiana.' },
      '/about': { title: 'About HB Junk Removal | Local Cleanup Services', description: 'Learn about HB Junk Removal, your local solution for junk removal and property cleanouts in Kosciusko County.' },
      '/services': { title: 'Junk Removal Services | HB Junk Removal', description: 'Explore junk removal, furniture, appliance, property cleanout, construction debris, and yard waste services.' },
      '/gallery': { title: 'Our Work | HB Junk Removal', description: 'Explore representative junk removal and property cleanup scenes from HB Junk Removal.' },
      '/contact': { title: 'Get a Free Quote | HB Junk Removal', description: 'Request a quote for junk removal and property cleanup in Kosciusko County, Indiana.' },
      '/privacy': { title: 'Privacy Policy | HB Junk Removal', description: 'Privacy information for the HB Junk Removal website.' },
    };
    document.title = metadata[route].title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', metadata[route].description);
  }, [route]);

  return <><Loader /><Header route={route} navigate={navigate} />{route === '/' && <HomePage navigate={navigate} />}{route === '/about' && <AboutPage navigate={navigate} />}{route === '/services' && <ServicesPage navigate={navigate} />}{route === '/gallery' && <GalleryPage navigate={navigate} />}{route === '/contact' && <ContactPage navigate={navigate} />}{route === '/privacy' && <PrivacyPage navigate={navigate} />}<Footer navigate={navigate} /><BackToTop /></>;
}

export default App;
