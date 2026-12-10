"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Globe2,
  Factory,
  Layers3,
  Building2,
  CheckCircle2,
  Send,
  ShieldCheck,
  Recycle,
  DraftingCompass,
  Settings2,
  PackageCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Lenis from "lenis";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

const slides = [
  {
    eyebrow: "ENGINEERED FOR POSSIBILITY",
    title: "Aluminium.\nBeyond Limits.",
    description:
      "Explore aluminium extrusion solutions engineered for modern architecture, demanding industrial applications, and ambitious projects.",
    image: "/images/emirates-hero.png",
  },
  {
    eyebrow: "PRECISION IN EVERY PROFILE",
    title: "Built Around\nYour Vision.",
    description:
      "Discover aluminium profile solutions designed to support your technical and architectural requirements.",
    image: "/images/manufacturing-line.webp",
  },
  {
    eyebrow: "DESIGNED TO PERFORM",
    title: "Shaping the\nFuture.",
    description:
      "From architectural systems to industrial applications, explore the possibilities of aluminium extrusion.",
    image: "/images/hero-architecture.webp",
  },
];

const products = [
  {
    number: "01",
    title: "Architectural Profiles",
    description:
      "Aluminium profile solutions for architectural and building applications.",
    image: "/images/aluminium-profiles (2).webp",
    tag: "ARCHITECTURE",
  },
  {
    number: "02",
    title: "Custom Extrusions",
    description:
      "Explore profile solutions developed around specific design requirements.",
    image: "/images/profile-detail1.webp",
    tag: "CUSTOM SOLUTIONS",
  },
  {
    number: "03",
    title: "Industrial Profiles",
    description:
      "Extruded aluminium profiles for a wide range of industrial applications.",
    image: "/images/Industrial Profiles.webp",
    tag: "INDUSTRIAL",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Aluminium Extrusion",
    description:
      "Profile manufacturing for architectural and industrial applications.",
    icon: Factory,
  },
  {
    number: "02",
    title: "Powder Coating",
    description:
      "Surface finishing solutions for aluminium profile applications.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Anodizing",
    description:
      "Anodized finishing options for aluminium profiles.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Wood Effect Finishing",
    description:
      "Wood-effect finishing options for selected aluminium applications.",
    icon: Sparkles,
  },
  {
    number: "05",
    title: "Thermal Break",
    description:
      "Thermal break solutions for relevant architectural systems.",
    icon: Settings2,
  },
  {
    number: "06",
    title: "Fabrication",
    description:
      "Additional fabrication processes to support project requirements.",
    icon: DraftingCompass,
  },
];

const industries = [
  {
    number: "01",
    title: "Windows & Doors",
    description:
      "Aluminium profile solutions for window and door manufacturers.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Façade Systems",
    description:
      "Profile solutions for façade contractors and building envelope specialists.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "Architectural aluminium possibilities for design-led projects.",
    icon: DraftingCompass,
  },
  {
    number: "04",
    title: "Industrial Manufacturing",
    description:
      "Extruded aluminium profiles for industrial applications.",
    icon: Factory,
  },
  {
    number: "05",
    title: "OEM & Fabrication",
    description:
      "Custom-oriented solutions for manufacturers and fabrication partners.",
    icon: Settings2,
  },
];

const projects = [
  {
    number: "01",
    title: "Architectural Façade Concept",
    sector: "Architecture",
    location: "Location to be confirmed",
    image: "/images/Architectural Façade Concept.webp",
  },
  {
    number: "02",
    title: "Aluminium Profile Application",
    sector: "Industrial",
    location: "Location to be confirmed",
    image: "/images/Aluminium Profile Application.webp",
  },
  {
    number: "03",
    title: "Custom Extrusion Concept",
    sector: "Custom Solutions",
    location: "Location to be confirmed",
    image: "/images/architecture-alt.webp",
  },
];

const content = {
  en: {
    nav: ["Home", "About", "Products", "Capabilities", "Industries", "Projects", "Contact"],
    quote: "Request a Quote",
    heroEyebrow: "ALUMINIUM EXTRUSION SOLUTIONS",
    heroDescription: "Engineering aluminium for modern possibilities.",
    explore: "Explore Our Solutions",
    scroll: "SCROLL TO DISCOVER",
    figuresEyebrow: "AT A GLANCE",
    figuresTitle: "The numbers behind our capabilities.",
    figuresNote: "Company figures will be published after verification.",
    figureLabels: [
      "Years of Experience",
      "Annual Production Capacity",
      "Extrusion Presses",
      "Markets Served",
    ],

    figureValues: ["30+", "16,200 MT", "3", "20"],
    aboutEyebrow: "ABOUT EMIRATES EXTRUSION",
    aboutTitle: "A World of Possibilities in Aluminium.",
    aboutDescription:
      "Emirates Extrusion Factory LLC is an aluminium extrusion manufacturer based in the United Arab Emirates. Explore our approach to profile solutions for architectural and industrial applications.",
    aboutButton: "Discover Our Company",
    productsEyebrow: "PRODUCT SOLUTIONS",
    productsTitle: "Solutions Shaped Around Your Needs.",
    productsDescription:
      "Explore aluminium extrusion possibilities across architectural, custom, and industrial applications.",
    viewProducts: "Explore Products",
    capabilitiesEyebrow: "MANUFACTURING CAPABILITIES",
    capabilitiesTitle: "From Profile Design to Finishing.",
    capabilitiesDescription:
      "Explore the manufacturing and finishing capabilities identified for the Emirates Extrusion website.",
    learnMore: "Learn More",
    capabilitiesButton: "Explore Our Capabilities",
    industriesEyebrow: "WHO WE SERVE",
    industriesTitle: "Supporting Industries That Shape Tomorrow.",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Engineering Possibilities Into Reality.",
    projectsDescription:
      "A preview area for verified Emirates Extrusion projects. The current examples are illustrative placeholders, not completed company projects.",
    concept: "CONCEPT / PLACEHOLDER",
    projectsButton: "Explore All Projects",
    qualityEyebrow: "QUALITY & CERTIFICATIONS",
    qualityTitle: "Quality Built Into Every Profile.",
    qualityDescription:
      "Company certifications, issuing organizations, and supporting documents will be displayed here after verification.",
    qualityPlaceholder: "VERIFICATION REQUIRED",
    qualityCardTitle: "Certification information",
    qualityCardText:
      "Verified certificate name, issuing organization, validity, and document will be added when supplied by the company.",
    sustainabilityEyebrow: "RESPONSIBLE MANUFACTURING",
    sustainabilityTitle: "A More Considered Approach to Aluminium.",
    sustainabilityDescription:
      "This section is designed to communicate the company's environmental approach using verified information and measurable commitments.",
    sustainabilityItems: [
      "Environmental commitments",
      "Aluminium recycling",
      "Energy efficiency",
      "Responsible manufacturing",
      "Sustainability reporting",
    ],
    sustainabilityButton: "Explore Our Sustainability Approach",
    journeyEyebrow: "HOW WE WORK",
    journeyTitle: "From First Conversation to Project Delivery.",
    journey: [
      ["01", "Discover", "Understand the vision."],
      ["02", "Engineer", "Explore the possibilities."],
      ["03", "Deliver", "Move projects forward."],
    ],
    contactEyebrow: "LET'S BUILD SOMETHING",
    contactTitle: "Have a Project in Mind?",
    contactDescription:
      "Tell us about your requirements. Our team can help you explore the right aluminium extrusion solution for your project.",
    contactTeam: "Contact Our Team",
    // NEW: RFQ CTA labels
    rfqCta: "Start Full RFQ",
    rfqCtaNote: "For drawing upload and detailed technical specifications.",
    quickEnquiryLabel: "Quick Enquiry",
    name: "Full Name",
    email: "Business Email",
    company: "Company Name",
    phone: "Phone Number",
    country: "Country",
    message: "Tell us about your project",
    submit: "Send Enquiry",
    success: "Demonstration enquiry completed.",
    successNote:
      "This is a frontend prototype. Your enquiry has not been transmitted to Emirates Extrusion.",
    sendAnother: "Send another enquiry",
    footerText:
      "Aluminium possibilities. Engineered with purpose.",
    footerExplore: "Explore",
    footerProducts: "Product Solutions",
    footerCapabilities: "Capabilities",
    footerCompany: "Company",
    footerLegal: "Legal",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms & Conditions",
    footerContact: "Contact",
    footerPlaceholder: "Company contact details to be confirmed.",
    prototype: "WEBSITE CONCEPT PROTOTYPE",
  },
  ar: {
    nav: ["الرئيسية", "من نحن", "المنتجات", "القدرات", "القطاعات", "المشاريع", "اتصل بنا"],
    quote: "طلب عرض سعر",
    heroEyebrow: "حلول بثق الألمنيوم",
    heroDescription: "هندسة الألمنيوم لإمكانيات عصرية.",
    explore: "اكتشف حلولنا",
    scroll: "اكتشف المزيد",
    figuresEyebrow: "لمحة سريعة",
    figuresTitle: "الأرقام التي تعكس قدراتنا.",
    figuresNote: "سيتم نشر بيانات الشركة بعد التحقق منها.",
    figureLabels: [
      "سنوات الخبرة",
      "الطاقة الإنتاجية السنوية",
      "عدد مكابس البثق",
      "الأسواق التي نخدمها",
    ],
    figureValues: ["30+", "16,200 MT", "3", "20"],
    aboutEyebrow: "عن الإمارات للبثق",
    aboutTitle: "عالم من الإمكانيات في الألمنيوم.",
    aboutDescription:
      "مصنع الإمارات للبثق شركة متخصصة في بثق الألمنيوم ومقرها دولة الإمارات العربية المتحدة. اكتشف حلولنا للتطبيقات المعمارية والصناعية.",
    aboutButton: "اكتشف شركتنا",
    productsEyebrow: "حلول المنتجات",
    productsTitle: "حلول مصممة لتلبية احتياجاتك.",
    productsDescription:
      "اكتشف إمكانيات بثق الألمنيوم للتطبيقات المعمارية والحلول المخصصة والصناعية.",
    viewProducts: "استكشف المنتجات",
    capabilitiesEyebrow: "القدرات التصنيعية",
    capabilitiesTitle: "من تصميم المقاطع إلى التشطيب.",
    capabilitiesDescription:
      "اكتشف قدرات التصنيع والتشطيب المحددة لموقع الإمارات للبثق.",
    learnMore: "اكتشف المزيد",
    capabilitiesButton: "استكشف قدراتنا",
    industriesEyebrow: "القطاعات التي نخدمها",
    industriesTitle: "ندعم الصناعات التي تصنع المستقبل.",
    projectsEyebrow: "نماذج مختارة",
    projectsTitle: "نحوّل الإمكانيات الهندسية إلى واقع.",
    projectsDescription:
      "مساحة مخصصة لعرض مشاريع الشركة بعد التحقق منها. الأمثلة الحالية توضيحية وليست مشاريع مؤكدة للشركة.",
    concept: "نموذج توضيحي",
    projectsButton: "استكشف جميع المشاريع",
    qualityEyebrow: "الجودة والشهادات",
    qualityTitle: "الجودة في كل مقطع ألمنيوم.",
    qualityDescription:
      "ستُعرض شهادات الشركة والجهات المانحة والمستندات بعد التحقق منها.",
    qualityPlaceholder: "بانتظار التحقق",
    qualityCardTitle: "معلومات الشهادات",
    qualityCardText:
      "ستُضاف أسماء الشهادات والجهات المانحة وفترات الصلاحية والمستندات بعد استلامها من الشركة.",
    sustainabilityEyebrow: "تصنيع مسؤول",
    sustainabilityTitle: "نهج أكثر مسؤولية في استخدام الألمنيوم.",
    sustainabilityDescription:
      "تم تصميم هذا القسم لعرض النهج البيئي للشركة بالاعتماد على معلومات والتزامات قابلة للتحقق.",
    sustainabilityItems: [
      "الالتزامات البيئية",
      "إعادة تدوير الألمنيوم",
      "كفاءة الطاقة",
      "التصنيع المسؤول",
      "تقارير الاستدامة",
    ],
    sustainabilityButton: "اكتشف نهج الاستدامة",
    journeyEyebrow: "طريقة العمل",
    journeyTitle: "من أول تواصل إلى تنفيذ المشروع.",
    journey: [
      ["01", "اكتشف", "افهم الرؤية."],
      ["02", "هندس", "استكشف الإمكانيات."],
      ["03", "نفّذ", "ادفع مشروعك إلى الأمام."],
    ],
    contactEyebrow: "لنبدأ مشروعك",
    contactTitle: "هل لديك مشروع قيد التنفيذ؟",
    contactDescription:
      "أخبرنا عن متطلباتك وسنساعدك في استكشاف حلول بثق الألمنيوم المناسبة لمشروعك.",
    contactTeam: "تواصل مع فريقنا",
    // NEW: RFQ CTA labels (Arabic)
    rfqCta: "ابدأ طلب عرض السعر الكامل",
    rfqCtaNote: "لتحميل الرسومات وإدخال التفاصيل الفنية.",
    quickEnquiryLabel: "استفسار سريع",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني للعمل",
    company: "اسم الشركة",
    phone: "رقم الهاتف",
    country: "الدولة",
    message: "أخبرنا عن مشروعك",
    submit: "إرسال الطلب",
    success: "اكتمل الطلب التجريبي.",
    successNote:
      "هذه نسخة تجريبية للواجهة فقط. لم يتم إرسال طلبك إلى شركة الإمارات للبثق.",
    sendAnother: "إرسال طلب آخر",
    footerText: "إمكانيات الألمنيوم. هندسة هادفة.",
    footerExplore: "استكشف",
    footerProducts: "حلول المنتجات",
    footerCapabilities: "القدرات",
    footerCompany: "الشركة",
    footerLegal: "قانوني",
    footerPrivacy: "سياسة الخصوصية",
    footerTerms: "الشروط والأحكام",
    footerContact: "اتصل بنا",
    footerPlaceholder: "سيتم تأكيد بيانات الاتصال بالشركة.",
    prototype: "نموذج تجريبي للموقع",
  },
};

const navTargets = [
  "#home",
  "#about",
  "#products",
  "#capabilities",
  "#industries",
  "#projects",
  "#contact",
];

export default function HomePage() {
  const [locale, setLocale] = useState<"en" | "ar">("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sent, setSent] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const t = content[locale];
  const isArabic = locale === "ar";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      className="site-shell"
    >
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" />
      </div>

      <div className="topline">
        <span>EMIRATES EXTRUSION</span>
        <span>UAE · GCC · INTERNATIONAL</span>
      </div>

      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <Link href="/" className="brand" aria-label="Emirates Extrusion home">
          <span className="brand-symbol">E</span>
          <span className="brand-name">
            EMIRATES
            <strong>EXTRUSION</strong>
          </span>
        </Link>

        <nav
          className={`navigation ${menuOpen ? "navigation-open" : ""}`}
          aria-label="Main navigation"
        >
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={navTargets[index]}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="language-button"
            onClick={() => setLocale(isArabic ? "en" : "ar")}
            aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
          >
            <Globe2 size={16} />
            {isArabic ? "EN" : "AR"}
          </button>

          {/* CHANGED: header CTA now goes to /rfq (multi-step RFQ page) */}
          <Link
            href="/rfq"
            className="header-cta"
            data-track="request_quote_click"
          >
            {t.quote}
            <ArrowUpRight size={16} />
          </Link>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* 01 — HERO */}
      <section className="hero" id="home">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          speed={1000}
          autoplay={{ delay: 6500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          className="hero-swiper"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.title}>
              <div className="hero-image">
                <Image
                  src={slide.image}
                  alt="Aluminium extrusion and architectural applications"
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="hero-photo"
                />
              </div>
              <div className="hero-overlay" />

              <div className="hero-content">
                <motion.div
                  key={`${locale}-${index}`}
                  initial="hidden"
                  animate="visible"
                  variants={reveal}
                >
                  <div className="eyebrow light-eyebrow">
                    <span />
                    {slide.eyebrow}
                  </div>

                  <h1>
                    {isArabic
                      ? index === 0
                        ? "الألمنيوم.\nبلا حدود."
                        : index === 1
                          ? "نصنع وفق\nرؤيتك."
                          : "نشكّل\nالمستقبل."
                      : slide.title.split("\n").map((line, i) => (
                          <span key={i}>
                            {line}
                            {i === 0 && <br />}
                          </span>
                        ))}
                  </h1>

                  <p>
                    {isArabic ? t.heroDescription : slide.description}
                  </p>

                  <div className="hero-actions">
                    <a href="#products" className="primary-button">
                      {t.explore}
                      <ArrowUpRight size={18} />
                    </a>
                    {/* CHANGED: hero secondary CTA now goes to /rfq */}
                    <Link href="/rfq" className="hero-secondary">
                      {t.quote}
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </motion.div>
              </div>

              <div className="hero-bottom">
                <span>0{index + 1} / 0{slides.length}</span>
                <span>{t.scroll}</span>
                <ArrowDown size={17} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-index">
          <span>0{activeSlide + 1}</span>
          <span className="index-line" />
          <span>03</span>
        </div>
      </section>

      {/* 02 — KEY FIGURES */}
      <section className="figures-section">
        <div className="figures-heading">
          <div className="eyebrow">
            <span />
            {t.figuresEyebrow}
          </div>
          <p>{t.figuresNote}</p>
        </div>
        <div className="figures-grid">
          {t.figureLabels.map((label, index) => (
            <div className="figure-item" key={label}>
              <span className="figure-number">0{index + 1}</span>
              <strong>{t.figureValues[index]}</strong>
              <p>{label}</p>
              <small>Company data pending verification</small>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — ABOUT */}
      <section className="intro-section" id="about">
        <motion.div
          className="intro-left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
        >
          <div className="eyebrow">
            <span />
            {t.aboutEyebrow}
          </div>
          <h2>{t.aboutTitle}</h2>
          <div className="intro-mark">EE / UAE</div>
        </motion.div>

        <motion.div
          className="intro-right"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
        >
          <p>{t.aboutDescription}</p>
          <a href="#capabilities" className="text-link">
            {t.aboutButton}
            <ArrowUpRight size={19} />
          </a>
        </motion.div>
      </section>

      {/* 04 — PRODUCT SOLUTIONS */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <div className="eyebrow">
              <span />
              {t.productsEyebrow}
            </div>
            <h2>{t.productsTitle}</h2>
            <p>{t.productsDescription}</p>
          </motion.div>

          <a href="#contact" className="outline-button">
            {t.viewProducts}
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <motion.article
              key={product.number}
              className="product-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
            >
              <div className="product-image">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="product-photo"
                />
                <span className="product-number">{product.number}</span>
                <span className="product-tag">{product.tag}</span>
                <a
                  href="#contact"
                  className="product-arrow"
                  aria-label={`Enquire about ${product.title}`}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>
              <div className="product-info">
                <div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>
                <ArrowUpRight className="product-info-arrow" size={20} />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 05 — MANUFACTURING CAPABILITIES */}
      <section className="capabilities-section" id="capabilities">
        <div className="section-heading capabilities-heading">
          <div>
            <div className="eyebrow light-eyebrow">
              <span />
              {t.capabilitiesEyebrow}
            </div>
            <h2>{t.capabilitiesTitle}</h2>
            <p>{t.capabilitiesDescription}</p>
          </div>
          <a href="#contact" className="outline-button outline-button-light">
            {t.capabilitiesButton}
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="capabilities-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="capability-item"
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <div className="capability-top">
                  <span>{item.number}</span>
                  <Icon size={27} strokeWidth={1.4} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href="#contact" className="capability-link">
                  {t.learnMore}
                  <ArrowUpRight size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 06 — WHO WE SERVE */}
      <section className="industries-section" id="industries">
        <div className="industries-image">
          <Image
            src="/images/ALUMINIUM-Industrial.webp"
            alt="Modern building with architectural aluminium façade"
            fill
            sizes="50vw"
          />
          <div className="industries-image-overlay" />
          <div className="image-caption">
            <span>ALUMINIUM IN APPLICATION</span>
            <strong>Designed for possibility.</strong>
          </div>
        </div>

        <div className="industries-content">
          <div className="eyebrow light-eyebrow">
            <span />
            {t.industriesEyebrow}
          </div>
          <h2>{t.industriesTitle}</h2>

          <div className="industry-list">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  className="industry-item"
                  key={industry.number}
                  initial={{ opacity: 0, x: isArabic ? 25 : -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <span className="industry-number">{industry.number}</span>
                  <div className="industry-icon">
                    <Icon size={21} />
                  </div>
                  <div className="industry-text">
                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>
                  </div>
                  <ArrowUpRight className="industry-arrow" size={20} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 07 — FEATURED PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span />
              {t.projectsEyebrow}
            </div>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsDescription}</p>
          </div>
          <a href="#contact" className="outline-button">
            {t.projectsButton}
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="project-placeholder">{t.concept}</span>
              </div>
              <div className="project-info">
                <span>{project.sector}</span>
                <h3>{project.title}</h3>
                <p>{project.location}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 08 — QUALITY & CERTIFICATIONS */}
      <section className="quality-section">
        <div className="quality-copy">
          <div className="eyebrow">
            <span />
            {t.qualityEyebrow}
          </div>
          <h2>{t.qualityTitle}</h2>
          <p>{t.qualityDescription}</p>
        </div>

        <div className="quality-card">
          <div className="quality-icon">
            <ShieldCheck size={34} strokeWidth={1.3} />
          </div>
          <span className="placeholder-label">{t.qualityPlaceholder}</span>
          <h3>{t.qualityCardTitle}</h3>
          <p>{t.qualityCardText}</p>
        </div>
      </section>

      {/* 09 — SUSTAINABILITY */}
      <section className="sustainability-section" id="sustainability">
        <div className="sustainability-image">
          <Image
            src="/images/profile company.webp"
            alt="Industrial aluminium manufacturing environment"
            fill
            sizes="50vw"
          />
          <div className="sustainability-image-overlay" />
          <div className="sustainability-image-label">
            <Recycle size={28} />
            <span>RESPONSIBLE INDUSTRY</span>
          </div>
        </div>

        <div className="sustainability-content">
          <div className="eyebrow light-eyebrow">
            <span />
            {t.sustainabilityEyebrow}
          </div>
          <h2>{t.sustainabilityTitle}</h2>
          <p>{t.sustainabilityDescription}</p>

          <ul>
            {t.sustainabilityItems.map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} />
                {item}
              </li>
            ))}
          </ul>

          <a href="#contact" className="primary-button">
            {t.sustainabilityButton}
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* 10 — CUSTOMER JOURNEY */}
      <section className="journey-section">
        <div className="journey-heading">
          <div className="eyebrow">
            <span />
            {t.journeyEyebrow}
          </div>
          <h2>{t.journeyTitle}</h2>
        </div>

        <div className="journey-grid">
          {t.journey.map(([number, title, description], index) => (
            <motion.div
              className="journey-item"
              key={number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <span className="journey-number">{number}</span>
              <div className="journey-line" />
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 11 — REQUEST A QUOTE */}
      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <div className="eyebrow light-eyebrow">
            <span />
            {t.contactEyebrow}
          </div>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactDescription}</p>

          <div className="contact-note">
            <CheckCircle2 size={19} />
            <span>{t.contactTeam}</span>
          </div>

          {/* NEW: Primary CTA to full multi-step RFQ page */}
          <Link
            href="/rfq"
            className="primary-button"
            data-track="rfq_started"
            style={{ marginTop: "30px" }}
          >
            {t.rfqCta}
            <ArrowUpRight size={18} />
          </Link>
          <p
            style={{
              marginTop: "12px",
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.6,
            }}
          >
            {t.rfqCtaNote}
          </p>
        </div>

        <div className="contact-form-wrap">
          {/* NEW: Label distinguishing this quick form from the full RFQ */}
          <p
            style={{
              marginBottom: "15px",
              fontSize: "10px",
              color: "rgba(255,255,255,0.4)",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            {t.quickEnquiryLabel}
          </p>

          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                className="success-message"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle2 size={40} />
                <h3>{t.success}</h3>
                <p>{t.successNote}</p>
                <button onClick={() => setSent(false)}>
                  {t.sendAnother}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <label>
                    {t.name}
                    <input required name="name" autoComplete="name" />
                  </label>
                  <label>
                    {t.company}
                    <input required name="company" autoComplete="organization" />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    {t.email}
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                    />
                  </label>
                  <label>
                    {t.phone}
                    <input name="phone" type="tel" autoComplete="tel" />
                  </label>
                </div>

                <label>
                  {t.country}
                  <input name="country" autoComplete="country-name" />
                </label>

                <label>
                  {t.message}
                  <textarea required name="message" rows={4} />
                </label>

                <button
                  type="submit"
                  className="submit-button"
                  data-track="contact_form_submitted"
                >
                  {t.submit}
                  <Send size={17} />
                </button>

                <p className="form-disclaimer">{t.successNote}</p>
              </form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 12 — FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Link href="/" className="brand footer-brand">
              <span className="brand-symbol">E</span>
              <span className="brand-name">
                EMIRATES
                <strong>EXTRUSION</strong>
              </span>
            </Link>
            <p>{t.footerText}</p>
            <small>{t.footerPlaceholder}</small>

            {/* NEW: Verified contact info from Masarrah's email signature */}
            <div
              style={{
                marginTop: "20px",
                fontSize: "11px",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.9,
              }}
            >
              <div>
                Tel:{" "}
                <span style={{ color: "var(--gold-light)" }}>
                  +971 - 4 - 8807768
                </span>{" "}
                | Ext. 104
              </div>
              <div>P.O. Box: 235561, NIP, Dubai, UAE</div>
            </div>
          </div>

          <div className="footer-column">
            <h3>{t.footerExplore}</h3>
            <a href="#about">{t.nav[1]}</a>
            <a href="#products">{t.nav[2]}</a>
            <a href="#capabilities">{t.nav[3]}</a>
            <a href="#industries">{t.nav[4]}</a>
            <a href="#projects">{t.nav[5]}</a>
          </div>

          <div className="footer-column">
            <h3>{t.footerProducts}</h3>
            {products.map((item) => (
              <a href="#products" key={item.number}>{item.title}</a>
            ))}
          </div>

          <div className="footer-column">
            <h3>{t.footerCompany}</h3>
            <a href="#quality">{t.qualityEyebrow}</a>
            <a href="#sustainability">{t.sustainabilityEyebrow}</a>
            <a href="#contact">{t.footerContact}</a>
          </div>

          <div className="footer-column">
            <h3>{t.footerLegal}</h3>
            <span>{t.footerPrivacy}</span>
            <span>{t.footerTerms}</span>
            <button
              className="footer-language"
              onClick={() => setLocale(isArabic ? "en" : "ar")}
            >
              <Globe2 size={15} />
              {isArabic ? "English" : "العربية"}
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Emirates Extrusion Factory LLC</span>
          <span>{t.prototype}</span>
          <a href="#home" className="back-top">
            BACK TO TOP <ArrowUpRight size={16} />
          </a>
        </div>
      </footer>
    </main>
  );
}