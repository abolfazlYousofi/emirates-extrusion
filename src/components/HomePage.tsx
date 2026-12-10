
"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Globe2,
  Factory,
  Layers3,
  Building2,
  CheckCircle2,
  Send,
  MoveUpRight,
} from "lucide-react";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = [
  {
    eyebrow: "ENGINEERED FOR POSSIBILITY",
    title: "Aluminium.\nBeyond Limits.",
    description:
      "Explore aluminium extrusion solutions designed for modern architecture and industrial applications.",
    image: "/images/hero-architecture.webp",
  },
  {
    eyebrow: "PRECISION IN EVERY PROFILE",
    title: "Built Around\nYour Vision.",
    description:
      "Discover versatile extrusion solutions for ambitious projects across the GCC.",
    image: "/images/manufacturing-line.webp",
  },
  {
    eyebrow: "DESIGNED TO PERFORM",
    title: "Shaping the\nFuture.",
    description:
      "From profile concepts to finished solutions, explore the possibilities of aluminium.",
    image: "/images/architecture-alt.webp",
  },
];

const products = [
  {
    number: "01",
    title: "Architectural Profiles",
    description:
      "Aluminium profile solutions for architectural and building applications.",
    image: "/images/aluminium-profiles.webp",
    tag: "ARCHITECTURE",
  },
  {
    number: "02",
    title: "Custom Extrusions",
    description:
      "Explore profile solutions developed around specific design requirements.",
    image: "/images/profile-detail.webp",
    tag: "CUSTOM SOLUTIONS",
  },
  {
    number: "03",
    title: "Industrial Profiles",
    description:
      "Extruded aluminium profiles for a wide range of industrial applications.",
    image: "/images/manufacturing-line.webp",
    tag: "INDUSTRIAL",
  },
];

const industries = [
  {
    number: "01",
    title: "Windows & Doors",
    description: "Solutions for modern window and door manufacturers.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Façade Systems",
    description: "Profiles for contemporary building envelope applications.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Architecture",
    description: "Aluminium possibilities for architectural projects.",
    icon: Factory,
  },
  {
    number: "04",
    title: "Industrial",
    description: "Versatile extrusion solutions for industrial requirements.",
    icon: Globe2,
  },
];

const content = {
  en: {
    nav: ["Home", "About", "Products", "Industries", "Contact"],
    contact: "Request a Quote",
    intro: "Engineering aluminium for modern possibilities.",
    explore: "Explore Our Solutions",
    scroll: "SCROLL TO DISCOVER",
    productsEyebrow: "WHAT WE DO",
    productsTitle: "Solutions shaped around your needs.",
    productsDescription:
      "Discover aluminium extrusion possibilities across architectural and industrial applications.",
    viewProducts: "Explore Products",
    industriesEyebrow: "WHO WE SERVE",
    industriesTitle: "Supporting industries that shape tomorrow.",
    aboutEyebrow: "ABOUT EMIRATES EXTRUSION",
    aboutTitle: "A world of possibilities in aluminium.",
    aboutDescription:
      "Explore our approach to aluminium extrusion and discover how our solutions can support your next project.",
    aboutButton: "Discover Our Company",
    ctaEyebrow: "LET'S BUILD SOMETHING",
    ctaTitle: "Have a project in mind?",
    ctaDescription:
      "Tell us about your requirements. Our team can help you explore the right extrusion solution.",
    name: "Your Name",
    email: "Business Email",
    company: "Company",
    message: "Tell us about your project",
    submit: "Send Enquiry",
    footer: "Aluminium possibilities. Engineered with purpose.",
    success: "Thank you. Your enquiry has been received.",
  },

  ar: {
    nav: ["الرئيسية", "من نحن", "المنتجات", "القطاعات", "اتصل بنا"],
    contact: "طلب عرض سعر",
    intro: "هندسة الألمنيوم لإمكانيات عصرية.",
    explore: "اكتشف حلولنا",
    scroll: "اكتشف المزيد",
    productsEyebrow: "ماذا نقدم",
    productsTitle: "حلول مصممة لتلبية احتياجاتك.",
    productsDescription:
      "اكتشف إمكانيات بثق الألمنيوم للتطبيقات المعمارية والصناعية.",
    viewProducts: "استكشف المنتجات",
    industriesEyebrow: "القطاعات التي نخدمها",
    industriesTitle: "ندعم الصناعات التي تصنع المستقبل.",
    aboutEyebrow: "عن الإمارات للبثق",
    aboutTitle: "عالم من الإمكانيات في الألمنيوم.",
    aboutDescription:
      "اكتشف نهجنا في بثق الألمنيوم وكيف يمكن لحلولنا دعم مشروعك القادم.",
    aboutButton: "اكتشف شركتنا",
    ctaEyebrow: "لنبدأ مشروعك",
    ctaTitle: "هل لديك مشروع قيد التنفيذ؟",
    ctaDescription:
      "أخبرنا عن متطلباتك وسنساعدك في استكشاف حلول البثق المناسبة.",
    name: "الاسم",
    email: "البريد الإلكتروني للعمل",
    company: "الشركة",
    message: "أخبرنا عن مشروعك",
    submit: "إرسال الطلب",
    footer: "إمكانيات الألمنيوم. هندسة هادفة.",
    success: "شكراً لك. تم استلام طلبك.",
  },
};

export default function HomePage() {
  const [locale, setLocale] = useState<"en" | "ar">("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [sent, setSent] = useState(false);

  const pageRef = useRef<HTMLElement>(null);

  const isArabic = locale === "ar";
  const t = content[locale];

  // Motion entrance animation
  const reveal = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1] as [
          number,
          number,
          number,
          number
        ],
      },
    },
  };

  // Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenis.on("scroll", ScrollTrigger.update);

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

  // GSAP and ScrollTrigger animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      // Scroll progress indicator
      gsap.to(".scroll-progress__bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: pageRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });

      // Products heading entrance
      gsap.fromTo(
        ".section-heading",
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".section-heading",
            start: "top 82%",
            once: true,
          },
        }
      );

      // Product cards subtle entrance
      gsap.fromTo(
        ".product-card",
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".product-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      // Industry image reveal
      gsap.fromTo(
        ".industries-image",
        {
          clipPath: "inset(0 0 0 18%)",
          opacity: 0.5,
        },
        {
          clipPath: "inset(0 0 0 0%)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".industries-section",
            start: "top 75%",
            once: true,
          },
        }
      );

      // Process cards stagger
      gsap.fromTo(
        ".process-strip > div",
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-strip",
            start: "top 82%",
            once: true,
          },
        }
      );

      ScrollTrigger.refresh();
    }, pageRef);

    return () => {
      context.revert();
    };
  }, []);

  // RFQ prototype form
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main
      ref={pageRef}
      dir={isArabic ? "rtl" : "ltr"}
      className="site-shell"
    >
      {/* Scroll progress */}
      <div className="scroll-progress">
        <div className="scroll-progress__bar" />
      </div>

      {/* Top information bar */}
      <div className="topline">
        <span>EMIRATES EXTRUSION</span>
        <span>UAE · GCC · INTERNATIONAL</span>
      </div>

      {/* Main navigation */}
      <header className="header">
        <Link href="/" className="brand">
          <span className="brand-symbol">E</span>
          <span className="brand-name">
            EMIRATES
            <strong>EXTRUSION</strong>
          </span>
        </Link>

        <nav
          className={`navigation ${
            menuOpen ? "navigation-open" : ""
          }`}
        >
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={
                [
                  "#home",
                  "#about",
                  "#products",
                  "#industries",
                  "#contact",
                ][index]
              }
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="language-button"
            onClick={() =>
              setLocale(isArabic ? "en" : "ar")
            }
            aria-label="Change language"
          >
            <Globe2 size={16} />
            {isArabic ? "EN" : "AR"}
          </button>

          <a href="#contact" className="header-cta">
            {t.contact}
            <ArrowUpRight size={16} />
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Hero slider */}
      <section className="hero" id="home">
        <Swiper
          modules={[
            Autoplay,
            EffectFade,
            Pagination,
          ]}
          effect="fade"
          speed={1100}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          loop
          onSlideChange={(swiper) =>
            setActiveSlide(swiper.realIndex)
          }
          className="hero-swiper"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.title}>
              <div className="hero-image">
                <Image
                  src={slide.image}
                  alt="Aluminium extrusion and architecture"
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
                    {isArabic
                      ? "حلول بثق الألمنيوم"
                      : slide.eyebrow}
                  </div>

                  <h1>
                    {isArabic ? (
                      index === 0 ? (
                        "الألمنيوم.\nبلا حدود."
                      ) : index === 1 ? (
                        "نصنع وفق\nرؤيتك."
                      ) : (
                        "نشكّل\nالمستقبل."
                      )
                    ) : (
                      slide.title
                        .split("\n")
                        .map((line, i) => (
                          <span key={i}>
                            {line}
                            {i === 0 && <br />}
                          </span>
                        ))
                    )}
                  </h1>

                  <p>
                    {isArabic
                      ? t.intro
                      : slide.description}
                  </p>

                  <a
                    href="#products"
                    className="primary-button"
                  >
                    {t.explore}
                    <ArrowUpRight size={18} />
                  </a>
                </motion.div>
              </div>

              <div className="hero-bottom">
                <span>
                  0{index + 1} / 0{slides.length}
                </span>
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

      {/* About introduction */}
      <section className="intro-section" id="about">
        <motion.div
          className="intro-left"
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          variants={reveal}
        >
          <div className="eyebrow">
            <span />
            {t.aboutEyebrow}
          </div>

          <h2>{t.aboutTitle}</h2>
        </motion.div>

        <motion.div
          className="intro-right"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
        >
          <p>{t.aboutDescription}</p>

          <a href="#contact" className="text-link">
            {t.aboutButton}
            <ArrowUpRight size={19} />
          </a>
        </motion.div>
      </section>

      {/* Products */}
      <section
        className="products-section"
        id="products"
      >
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
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
            >
              <div className="product-image">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                <span className="product-number">
                  {product.number}
                </span>

                <span className="product-tag">
                  {product.tag}
                </span>

                <a
                  href="#contact"
                  className="product-arrow"
                  aria-label={product.title}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>

              <div className="product-info">
                <div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>

                <ArrowUpRight
                  className="product-info-arrow"
                  size={20}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section
        className="industries-section"
        id="industries"
      >
        <div className="industries-image">
          <Image
            src="/images/architecture-alt.webp"
            alt="Modern architectural aluminium application"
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
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <div className="eyebrow light-eyebrow">
              <span />
              {t.industriesEyebrow}
            </div>

            <h2>{t.industriesTitle}</h2>
          </motion.div>

          <div className="industry-list">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.div
                  className="industry-item"
                  key={industry.number}
                  initial={{
                    opacity: 0,
                    x: isArabic ? 25 : -25,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                  }}
                >
                  <span className="industry-number">
                    {industry.number}
                  </span>

                  <div className="industry-icon">
                    <Icon size={21} />
                  </div>

                  <div className="industry-text">
                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>
                  </div>

                  <ArrowUpRight
                    className="industry-arrow"
                    size={20}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process strip */}
      <section className="process-strip">
        <div>
          <span>01 / DISCOVER</span>
          <h3>Understand the vision.</h3>
        </div>

        <div>
          <span>02 / ENGINEER</span>
          <h3>Explore the possibilities.</h3>
        </div>

        <div>
          <span>03 / DELIVER</span>
          <h3>Move projects forward.</h3>
        </div>
      </section>

      {/* Contact / RFQ */}
      <section
        className="contact-section"
        id="contact"
      >
        <div className="contact-copy">
          <div className="eyebrow light-eyebrow">
            <span />
            {t.ctaEyebrow}
          </div>

          <h2>{t.ctaTitle}</h2>

          <p>{t.ctaDescription}</p>

          <div className="contact-note">
            <CheckCircle2 size={19} />
            <span>
              Let's discuss your extrusion requirements.
            </span>
          </div>
        </div>

        <div className="contact-form-wrap">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                className="success-message"
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
              >
                <CheckCircle2 size={40} />

                <h3>{t.success}</h3>

                <p>
                  This is a prototype confirmation.
                  No enquiry has been sent yet.
                </p>

                <button
                  onClick={() => setSent(false)}
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                className="contact-form"
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -15,
                }}
              >
                <label>
                  {t.name}
                  <input
                    required
                    name="name"
                    placeholder="John Smith"
                  />
                </label>

                <label>
                  {t.email}
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                  />
                </label>

                <label>
                  {t.company}
                  <input
                    name="company"
                    placeholder="Company name"
                  />
                </label>

                <label>
                  {t.message}
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Project details..."
                  />
                </label>

                <button
                  type="submit"
                  className="submit-button"
                >
                  {t.submit}
                  <Send size={17} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <Link
          href="/"
          className="brand footer-brand"
        >
          <span className="brand-symbol">E</span>

          <span className="brand-name">
            EMIRATES
            <strong>EXTRUSION</strong>
          </span>
        </Link>

        <p>{t.footer}</p>

        <a href="#home" className="back-top">
          BACK TO TOP
          <MoveUpRight size={16} />
        </a>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Emirates Extrusion
          </span>

          <span>WEBSITE CONCEPT PROTOTYPE</span>
        </div>
      </footer>
    </main>
  );
}
