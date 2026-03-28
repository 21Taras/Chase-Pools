/**
 * CHASE POOLS — HOME PAGE
 * Design: Coastal Luxury Modernism
 * Navy #0A1628 | Gold #C9A84C | Cream #F8F6F1
 * Fonts: Playfair Display (headings) + DM Sans (body)
 */

import { useEffect, useRef, useState } from "react";
import { Phone, Mail, MapPin, ChevronDown, Star, Shield, Clock, CheckCircle, ArrowRight, Droplets, Wrench, Lightbulb, Menu, X } from "lucide-react";

// ─── Image CDN URLs ───────────────────────────────────────────────────────────
const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663150855051/LyP2evq2drSvDGNKYdtUyY/hero-pool-VrMDK4RCZDWFXVvJRHaVNd.webp";
const MAINTENANCE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663150855051/LyP2evq2drSvDGNKYdtUyY/pool-maintenance-nEzKpPALKMYxXFtm77WMSi.webp";
const SERVICE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663150855051/LyP2evq2drSvDGNKYdtUyY/pool-service-9dcjhCgQhjctDDLCHmHJjS.webp";
const LIGHTS_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663150855051/LyP2evq2drSvDGNKYdtUyY/pool-lights-XiNuUL8ScarmH6mNVz4o3R.webp";
const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663150855051/LyP2evq2drSvDGNKYdtUyY/pool-about-T2hMhHdFtqkj9qp2aqj7Br.webp";

// ─── Intersection Observer Hook ───────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Counter Hook ─────────────────────────────────────────────────────────────
function useCounter(target: number, duration = 1800, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0A1628] text-white/70 text-xs py-2 hidden md:block">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:9163082507" className="flex items-center gap-1.5 hover:text-[#C9A84C] transition-colors">
              <Phone size={11} />
              <span>(916) 308-2507</span>
            </a>
            <a href="mailto:chasepoolssacramento@gmail.com" className="flex items-center gap-1.5 hover:text-[#C9A84C] transition-colors">
              <Mail size={11} />
              <span>chasepoolssacramento@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={11} />
            <span>Serving Greater Sacramento — Folsom to Elk Grove</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(10,22,40,0.12)]"
            : "bg-white"
        }`}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#0A1628] flex items-center justify-center shadow-md">
              <Droplets size={20} className="text-[#C9A84C]" />
            </div>
            <div>
              <div className="font-['Playfair_Display'] font-700 text-[#0A1628] text-lg leading-tight tracking-tight">
                Chase Pools
              </div>
              <div className="text-[10px] font-medium tracking-[0.15em] uppercase text-[#C9A84C]">
                Sacramento
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#0A1628]/70 hover:text-[#0A1628] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:9163082507"
              className="flex items-center gap-2 text-sm font-medium text-[#0A1628] hover:text-[#C9A84C] transition-colors"
            >
              <Phone size={14} />
              <span>(916) 308-2507</span>
            </a>
            <a
              href="#contact"
              className="bg-[#C9A84C] hover:bg-[#b8943e] text-[#0A1628] text-sm font-semibold px-5 py-2.5 rounded transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Free Estimate
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-[#0A1628]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-[#0A1628]/10 px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm font-medium text-[#0A1628]/80 hover:text-[#0A1628] py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block bg-[#C9A84C] text-[#0A1628] text-sm font-semibold px-5 py-3 rounded text-center mt-2"
              onClick={() => setMobileOpen(false)}
            >
              Get a Free Estimate
            </a>
          </div>
        )}
      </header>
    </>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Luxury pool at sunset"
          className="w-full h-full object-cover scale-105 transition-transform duration-[8000ms] ease-out"
          style={{ transform: loaded ? "scale(1)" : "scale(1.05)" }}
        />
        {/* Gradient overlay — dark left for text, lighter right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/88 via-[#0A1628]/60 to-[#0A1628]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container py-24">
        <div className="max-w-2xl">
          <div
            className={`section-label text-[#C9A84C] mb-5 opacity-0 ${loaded ? "animate-fade-up" : ""}`}
          >
            Sacramento's Premier Pool Service
          </div>

          <h1
            className={`font-['Playfair_Display'] text-white text-5xl md:text-6xl lg:text-7xl font-700 leading-[1.08] tracking-tight mb-6 opacity-0 ${loaded ? "animate-fade-up delay-100" : ""}`}
          >
            Three Generations
            <br />
            <em className="italic text-[#C9A84C]">of Pool Excellence</em>
          </h1>

          <p
            className={`text-white/80 text-lg leading-relaxed mb-4 max-w-lg opacity-0 ${loaded ? "animate-fade-up delay-200" : ""}`}
          >
            We are a full-service pool maintenance company built on three generations of expertise. From weekly cleaning to equipment repair and light installs — your pool is in expert hands.
          </p>

          <p
            className={`text-white/60 text-sm mb-10 opacity-0 ${loaded ? "animate-fade-up delay-300" : ""}`}
          >
            Serving Midtown · East Sacramento · Carmichael · Orangevale · Folsom · Fair Oaks · Elk Grove
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 opacity-0 ${loaded ? "animate-fade-up delay-400" : ""}`}
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#b8943e] text-[#0A1628] font-semibold px-8 py-4 rounded transition-all duration-200 shadow-lg hover:shadow-xl text-base"
            >
              Request a Free Estimate
              <ArrowRight size={16} />
            </a>
            <a
              href="tel:9163082507"
              className="inline-flex items-center justify-center gap-2 border border-white/40 hover:border-white/80 text-white font-medium px-8 py-4 rounded transition-all duration-200 backdrop-blur-sm text-base"
            >
              <Phone size={16} />
              (916) 308-2507
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
        <ChevronDown size={20} />
      </div>
    </section>
  );
}

// ─── Trust Bar ────────────────────────────────────────────────────────────────
function TrustBar() {
  const { ref, inView } = useInView();
  const pools = useCounter(200, 1600, inView);
  const years = useCounter(30, 1200, inView);
  const rating = useCounter(5, 800, inView);

  return (
    <section ref={ref} className="bg-[#0A1628] py-12">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/10">
          {[
            { value: `${pools}+`, label: "Residential Pools Served", icon: Droplets },
            { value: `${years}+`, label: "Years of Family Expertise", icon: Shield },
            { value: `${rating}.0 ★`, label: "Average Customer Rating", icon: Star },
            { value: "3", label: "Generations of Pool Experts", icon: CheckCircle },
          ].map(({ value, label, icon: Icon }, i) => (
            <div
              key={label}
              className={`flex flex-col items-center text-center px-6 opacity-0 ${inView ? "animate-count-up" : ""}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <Icon size={22} className="text-[#C9A84C] mb-3" />
              <div className="font-['Playfair_Display'] text-3xl md:text-4xl font-700 text-white mb-1">
                {value}
              </div>
              <div className="text-white/50 text-xs font-medium tracking-wide uppercase">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" ref={ref} className="py-24 bg-[#F8F6F1]">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div
            className={`relative opacity-0 ${inView ? "animate-fade-up" : ""}`}
          >
            <div className="relative">
              <img
                src={ABOUT_IMG}
                alt="Luxury pool aerial view"
                className="w-full aspect-[4/3] object-cover rounded-sm shadow-2xl"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#0A1628] text-white px-6 py-5 rounded-sm shadow-xl hidden md:block">
                <div className="font-['Playfair_Display'] text-3xl font-700 text-[#C9A84C]">200+</div>
                <div className="text-xs font-medium tracking-widest uppercase text-white/70 mt-0.5">Happy Clients</div>
              </div>
              {/* Gold accent border */}
              <div className="absolute -top-3 -left-3 w-24 h-24 border-l-2 border-t-2 border-[#C9A84C] rounded-sm pointer-events-none" />
            </div>
          </div>

          {/* Text side */}
          <div className={`opacity-0 ${inView ? "animate-fade-up delay-200" : ""}`}>
            <span className="section-label block mb-4">About Chase Pools</span>
            <span className="gold-rule block mb-6" />
            <h2 className="font-['Playfair_Display'] text-[#0A1628] text-4xl md:text-5xl font-600 leading-tight mb-6">
              Enjoy the Water.<br />
              <em className="italic">Leave the Rest to Us.</em>
            </h2>
            <p className="text-[#0A1628]/70 text-base leading-relaxed mb-5">
              Chase Pool is a full-service pool equipment service and maintenance company based in Sacramento. We are one of the top-rated service providers in the area, fully equipped with the right tools, skills, and knowledge to fully restore your pool and get it up and running like new again.
            </p>
            <p className="text-[#0A1628]/70 text-base leading-relaxed mb-8">
              Our mission is to earn your business and keep it with reliable, consistent, and outstanding services at cost-effective prices. Three generations of expertise means we've seen every pool problem — and solved every one of them.
            </p>

            {/* Feature list */}
            <div className="space-y-3 mb-10">
              {[
                "Weekly chemical treatment & chlorine management",
                "Full equipment inspection & maintenance",
                "Transparent pricing with no hidden fees",
                "Locally owned — three generations strong",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-[#C9A84C] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#0A1628]/80">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0A1628] hover:bg-[#142035] text-white font-semibold px-7 py-3.5 rounded transition-all duration-200 text-sm"
            >
              Get Your Free Estimate
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
function Services() {
  const { ref, inView } = useInView();

  const services = [
    {
      icon: Droplets,
      title: "Pool Maintenance",
      image: MAINTENANCE_IMG,
      description:
        "If your pool equipment fails due to damage or age, our technicians can help identify and address the cause of the problem. We'll get your equipment up and running in no time.",
      features: ["Weekly chemical balancing", "Basket & filter cleaning", "Surface brushing & vacuuming", "Equipment inspection"],
    },
    {
      icon: Wrench,
      title: "Pool Service & Repair",
      image: SERVICE_IMG,
      description:
        "Your pool is only as good as the equipment that gets it running. Let our experienced technicians keep your investment in great condition with our high-quality service and competitive rates.",
      features: ["Pump & motor repair", "Filter system service", "Heater maintenance", "Leak detection & repair"],
    },
    {
      icon: Lightbulb,
      title: "Pool Light Installs",
      image: LIGHTS_IMG,
      description:
        "A broken pool light can put a damper on your outdoor fun. Our team can safely and efficiently handle all of your pool light repair needs so you can keep enjoying your night swimming sessions.",
      features: ["LED light installation", "Underwater light repair", "Color-changing systems", "Safety compliance checks"],
    },
  ];

  return (
    <section id="services" ref={ref} className="py-24 bg-white">
      <div className="container">
        {/* Header */}
        <div className={`text-center mb-16 opacity-0 ${inView ? "animate-fade-up" : ""}`}>
          <span className="section-label block mb-4">What We Do</span>
          <span className="gold-rule mx-auto block mb-6" />
          <h2 className="font-['Playfair_Display'] text-[#0A1628] text-4xl md:text-5xl font-600 leading-tight mb-4">
            Our Services
          </h2>
          <p className="text-[#0A1628]/60 text-base max-w-xl mx-auto leading-relaxed">
            We take care of everything your pool needs — from cleaning and chemical treatment to equipment repair and light installs.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, image, description, features }, i) => (
            <div
              key={title}
              className={`group bg-[#F8F6F1] rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 opacity-0 ${inView ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${0.1 + i * 0.15}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-10 h-10 rounded-full bg-[#C9A84C] flex items-center justify-center shadow-lg">
                    <Icon size={18} className="text-[#0A1628]" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-[#0A1628] text-xl font-600 mb-3">
                  {title}
                </h3>
                <p className="text-[#0A1628]/65 text-sm leading-relaxed mb-5">
                  {description}
                </p>
                <ul className="space-y-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#0A1628]/70">
                      <span className="w-1 h-1 rounded-full bg-[#C9A84C] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
function WhyUs() {
  const { ref, inView } = useInView();

  const reasons = [
    { icon: Shield, title: "Fully Insured & Licensed", desc: "All our technicians are background-checked, licensed, and fully insured for your peace of mind." },
    { icon: Clock, title: "Reliable Weekly Service", desc: "We show up every week, on schedule. Consistent service you can count on, season after season." },
    { icon: Star, title: "Top-Rated in Sacramento", desc: "Hundreds of satisfied homeowners across the greater Sacramento area trust us with their pools." },
    { icon: CheckCircle, title: "Transparent Pricing", desc: "No hidden fees, no surprises. Clear, upfront pricing with competitive monthly rates." },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#0A1628] relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(201,168,76,0.8) 1px, transparent 0)",
          backgroundSize: "40px 40px"
        }} />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`opacity-0 ${inView ? "animate-fade-up" : ""}`}>
            <span className="section-label block mb-4">Why Chase Pools</span>
            <span className="gold-rule block mb-6" />
            <h2 className="font-['Playfair_Display'] text-white text-4xl md:text-5xl font-600 leading-tight mb-6">
              We Serve & Support<br />
              <em className="italic text-[#C9A84C]">Over 200 Residential Pools</em>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-8">
              When you choose Chase Pools, you're choosing a company that treats your pool like it's their own. Our three-generation legacy means we bring decades of hands-on knowledge to every job.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A1628] font-semibold px-7 py-3.5 rounded transition-all duration-200 text-sm"
            >
              Schedule Service Today
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`bg-white/5 border border-white/10 rounded-sm p-6 hover:bg-white/10 transition-colors duration-200 opacity-0 ${inView ? "animate-fade-up" : ""}`}
                style={{ animationDelay: `${0.15 + i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-full bg-[#C9A84C]/15 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-[#C9A84C]" />
                </div>
                <h3 className="font-['Playfair_Display'] text-white text-base font-600 mb-2">{title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const { ref, inView } = useInView();

  const testimonials = [
    {
      name: "Jennifer M.",
      location: "Folsom, CA",
      rating: 5,
      text: "Chase Pools has been maintaining our pool for over two years. They're always on time, professional, and our water has never looked better. Highly recommend!",
    },
    {
      name: "Robert T.",
      location: "Carmichael, CA",
      rating: 5,
      text: "After trying two other companies, we finally found Chase Pools. The difference in service quality is night and day. Our pool is crystal clear every single week.",
    },
    {
      name: "Sarah K.",
      location: "Fair Oaks, CA",
      rating: 5,
      text: "They repaired our pool light and fixed a pump issue we'd been dealing with for months. Fast, affordable, and incredibly knowledgeable. We won't use anyone else.",
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#F8F6F1]">
      <div className="container">
        <div className={`text-center mb-16 opacity-0 ${inView ? "animate-fade-up" : ""}`}>
          <span className="section-label block mb-4">Client Reviews</span>
          <span className="gold-rule mx-auto block mb-6" />
          <h2 className="font-['Playfair_Display'] text-[#0A1628] text-4xl md:text-5xl font-600 leading-tight">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ name, location, rating, text }, i) => (
            <div
              key={name}
              className={`bg-white rounded-sm p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 relative opacity-0 ${inView ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${0.1 + i * 0.15}s` }}
            >
              {/* Quote mark */}
              <div className="font-['Playfair_Display'] text-7xl text-[#C9A84C]/20 leading-none absolute top-4 left-6 select-none">
                "
              </div>
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>
              <p className="text-[#0A1628]/75 text-sm leading-relaxed mb-6 relative z-10">
                "{text}"
              </p>
              <div className="border-t border-[#0A1628]/10 pt-4">
                <div className="font-['Playfair_Display'] text-[#0A1628] font-600 text-sm">{name}</div>
                <div className="text-[#0A1628]/50 text-xs mt-0.5">{location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing Section ──────────────────────────────────────────────────────────
function Pricing() {
  const { ref, inView } = useInView();

  const plans = [
    {
      name: "Chemicals Only",
      price: "$125",
      period: "/month",
      description: "Perfect for pools that need chemical balance maintained.",
      features: [
        "Weekly chemical treatment",
        "Chlorine tabs & balancing",
        "Basket emptying",
        "Filter clearing",
        "Water chemistry report",
      ],
      cta: "Get Started",
      highlight: false,
    },
    {
      name: "Full Service",
      price: "$160",
      period: "/month",
      description: "Complete weekly care — the most popular choice for Sacramento homeowners.",
      features: [
        "Everything in Chemicals Only",
        "Weekly cleaning service",
        "Surface brushing & vacuuming",
        "Pump equipment maintenance",
        "Equipment health inspection",
        "Priority scheduling",
      ],
      cta: "Most Popular — Get Started",
      highlight: true,
    },
  ];

  return (
    <section id="pricing" ref={ref} className="py-24 bg-white">
      <div className="container">
        <div className={`text-center mb-16 opacity-0 ${inView ? "animate-fade-up" : ""}`}>
          <span className="section-label block mb-4">Transparent Pricing</span>
          <span className="gold-rule mx-auto block mb-6" />
          <h2 className="font-['Playfair_Display'] text-[#0A1628] text-4xl md:text-5xl font-600 leading-tight mb-4">
            Simple, Honest Rates
          </h2>
          <p className="text-[#0A1628]/60 text-base max-w-md mx-auto">
            No contracts. No hidden fees. Rates are for a standard 20,000-gallon pool.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {plans.map(({ name, price, period, description, features, cta, highlight }, i) => (
            <div
              key={name}
              className={`rounded-sm overflow-hidden transition-all duration-300 opacity-0 ${inView ? "animate-fade-up" : ""} ${
                highlight
                  ? "bg-[#0A1628] shadow-2xl ring-2 ring-[#C9A84C]/30 scale-[1.02]"
                  : "bg-[#F8F6F1] shadow-sm hover:shadow-lg"
              }`}
              style={{ animationDelay: `${0.1 + i * 0.2}s` }}
            >
              {highlight && (
                <div className="bg-[#C9A84C] text-[#0A1628] text-xs font-700 tracking-widest uppercase text-center py-2">
                  Most Popular
                </div>
              )}
              <div className="p-8">
                <div className={`text-xs font-600 tracking-widest uppercase mb-2 ${highlight ? "text-[#C9A84C]" : "text-[#C9A84C]"}`}>
                  {name}
                </div>
                <div className="flex items-end gap-1 mb-3">
                  <span className={`font-['Playfair_Display'] text-5xl font-700 ${highlight ? "text-white" : "text-[#0A1628]"}`}>
                    {price}
                  </span>
                  <span className={`text-sm mb-2 ${highlight ? "text-white/60" : "text-[#0A1628]/50"}`}>{period}</span>
                </div>
                <p className={`text-sm leading-relaxed mb-6 ${highlight ? "text-white/60" : "text-[#0A1628]/60"}`}>
                  {description}
                </p>
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle size={15} className={`mt-0.5 shrink-0 ${highlight ? "text-[#C9A84C]" : "text-[#C9A84C]"}`} />
                      <span className={`text-sm ${highlight ? "text-white/75" : "text-[#0A1628]/70"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block text-center font-semibold text-sm px-6 py-3.5 rounded transition-all duration-200 ${
                    highlight
                      ? "bg-[#C9A84C] hover:bg-[#b8943e] text-[#0A1628]"
                      : "bg-[#0A1628] hover:bg-[#142035] text-white"
                  }`}
                >
                  {cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[#0A1628]/40 text-xs mt-8">
          * Rates are for a standard 20,000-gallon pool. Contact us for custom quotes on larger pools.
        </p>
      </div>
    </section>
  );
}

// ─── Service Area ─────────────────────────────────────────────────────────────
function ServiceArea() {
  const { ref, inView } = useInView();

  const areas = [
    "Midtown Sacramento", "East Sacramento", "Carmichael", "Orangevale",
    "Folsom", "Fair Oaks", "Elk Grove", "Rancho Cordova", "Gold River", "Citrus Heights"
  ];

  return (
    <section ref={ref} className="py-20 bg-[#F8F6F1]">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`opacity-0 ${inView ? "animate-fade-up" : ""}`}>
            <span className="section-label block mb-4">Where We Work</span>
            <span className="gold-rule block mb-6" />
            <h2 className="font-['Playfair_Display'] text-[#0A1628] text-4xl font-600 leading-tight mb-5">
              Serving Greater<br />
              <em className="italic text-[#C9A84C]">Sacramento</em>
            </h2>
            <p className="text-[#0A1628]/65 text-base leading-relaxed mb-8">
              We service the greater Sacramento area from Folsom to Elk Grove. If you're not sure whether we cover your neighborhood, give us a call — we're always looking to expand our service area.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {areas.map((area) => (
                <span
                  key={area}
                  className="bg-white border border-[#0A1628]/10 text-[#0A1628]/70 text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  {area}
                </span>
              ))}
            </div>
            <a
              href="tel:9163082507"
              className="inline-flex items-center gap-2 text-[#0A1628] font-semibold text-sm hover:text-[#C9A84C] transition-colors"
            >
              <Phone size={15} />
              Call to check your area: (916) 308-2507
            </a>
          </div>

          {/* Map placeholder with styling */}
          <div className={`opacity-0 ${inView ? "animate-fade-up delay-200" : ""}`}>
            <div className="relative rounded-sm overflow-hidden shadow-xl aspect-[4/3] bg-[#0A1628]">
              <iframe
                title="Chase Pools Service Area"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d196672.0!2d-121.3!3d38.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "sepia(20%) saturate(80%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute top-4 left-4 bg-[#0A1628]/90 backdrop-blur-sm text-white px-4 py-2 rounded-sm text-xs font-medium">
                <MapPin size={12} className="inline mr-1.5 text-[#C9A84C]" />
                Sacramento Metro Area
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact / Estimate Form ──────────────────────────────────────────────────
function Contact() {
  const { ref, inView } = useInView();
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", address: "", service: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-[#0A1628]">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: info */}
          <div className={`opacity-0 ${inView ? "animate-fade-up" : ""}`}>
            <span className="section-label block mb-4">Get In Touch</span>
            <span className="gold-rule block mb-6" />
            <h2 className="font-['Playfair_Display'] text-white text-4xl md:text-5xl font-600 leading-tight mb-6">
              Request a<br />
              <em className="italic text-[#C9A84C]">Free Estimate</em>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-10">
              Tell us about your pool and we'll get back to you within 24 hours with a personalized quote. No obligation, no pressure.
            </p>

            <div className="space-y-6">
              <a href="tel:9163082507" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/15 flex items-center justify-center group-hover:bg-[#C9A84C]/25 transition-colors">
                  <Phone size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <div className="text-white/50 text-xs uppercase tracking-widest mb-0.5">Phone</div>
                  <div className="text-white font-medium">(916) 308-2507</div>
                </div>
              </a>
              <a href="mailto:chasepoolssacramento@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/15 flex items-center justify-center group-hover:bg-[#C9A84C]/25 transition-colors">
                  <Mail size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <div className="text-white/50 text-xs uppercase tracking-widest mb-0.5">Email</div>
                  <div className="text-white font-medium">chasepoolssacramento@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/15 flex items-center justify-center">
                  <MapPin size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <div className="text-white/50 text-xs uppercase tracking-widest mb-0.5">Service Area</div>
                  <div className="text-white font-medium">Greater Sacramento — Folsom to Elk Grove</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className={`opacity-0 ${inView ? "animate-fade-up delay-200" : ""}`}>
            {submitted ? (
              <div className="bg-white/5 border border-white/10 rounded-sm p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-[#C9A84C]/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={28} className="text-[#C9A84C]" />
                </div>
                <h3 className="font-['Playfair_Display'] text-white text-2xl font-600 mb-3">Message Sent!</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Thank you for reaching out. We'll review your request and get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
              className="w-full bg-white/5 border border-white/10 rounded-sm p-8 space-y-4 backdrop-blur-sm"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/8 border border-white/15 text-white placeholder-white/30 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                      placeholder="(916) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Service Needed</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-[#0A1628] border border-white/15 text-white/80 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option value="full-service">Full Service ($160/mo)</option>
                      <option value="chemicals-only">Chemicals Only ($125/mo)</option>
                      <option value="repair">Equipment Repair</option>
                      <option value="lights">Pool Light Install</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Street Address & City *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
                    placeholder="123 Main St, Sacramento, CA"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">How Can We Help?</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors resize-none"
                    placeholder="Tell us about your pool — size, current issues, or any questions..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#C9A84C] hover:bg-[#b8943e] text-[#0A1628] font-semibold py-4 rounded transition-all duration-200 text-sm shadow-lg hover:shadow-xl"
                >
                  Send My Free Estimate Request
                </button>
                <p className="text-white/30 text-xs text-center">
                  We respond within 24 hours. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#060e1a] text-white/50 py-12">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#0A1628] border border-[#C9A84C]/30 flex items-center justify-center">
                <Droplets size={16} className="text-[#C9A84C]" />
              </div>
              <div>
                <div className="font-['Playfair_Display'] text-white font-600 text-base">Chase Pools</div>
                <div className="text-[10px] tracking-widest uppercase text-[#C9A84C]">Sacramento</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Three generations of pool cleaning expertise serving the greater Sacramento area.
            </p>
          </div>

          {/* Services */}
          <div>
            <div className="text-white font-medium text-sm mb-4">Services</div>
            <ul className="space-y-2 text-sm">
              {["Pool Maintenance", "Pool Service & Repair", "Pool Light Installs", "Chemical Treatment"].map((s) => (
                <li key={s}>
                  <a href="#services" className="hover:text-[#C9A84C] transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-white font-medium text-sm mb-4">Contact</div>
            <div className="space-y-3 text-sm">
              <a href="tel:9163082507" className="flex items-center gap-2 hover:text-[#C9A84C] transition-colors">
                <Phone size={13} />
                (916) 308-2507
              </a>
              <a href="mailto:chasepoolssacramento@gmail.com" className="flex items-center gap-2 hover:text-[#C9A84C] transition-colors">
                <Mail size={13} />
                chasepoolssacramento@gmail.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={13} className="mt-0.5 shrink-0" />
                <span>Greater Sacramento Area<br />Folsom to Elk Grove</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>© {new Date().getFullYear()} Chase Pools Sacramento. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#C9A84C] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C9A84C] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <WhyUs />
      <Testimonials />
      <Pricing />
      <ServiceArea />
      <Contact />
      <Footer />
    </div>
  );
}
