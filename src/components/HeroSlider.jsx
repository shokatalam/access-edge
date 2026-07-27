import { useState, useEffect, useRef, useCallback } from "react";
import {
  IconCheckCircle,
  IconArrowRight,
  IconStar,
  IconClock,
  IconAward,
  IconWrench,
  IconShield,
  IconLightning,
} from "../data/icons";
import RequestQuoteModal from "./RequestQuoteModal";

/* ------------------------------------------------------------------ */
/*  Slide Data — easy to add/edit slides                              */
/* ------------------------------------------------------------------ */
import heroTeamImage from "../assets/images/heroimage.jpeg";
import garageVehicleImg from "../assets/images/garage_vehicle.png";
import garageDoorImg from "../assets/images/garage_door_image.png";

const SLIDES = [
  {
    id: 1,
    eyebrow: "Serving Decatur , Tucker , Stone Mountain, Ellenwood, Lilburn , Stockbridge",
    titleBefore: "Garage Door Expert in Atlanta, GA, for Homes &",
    accent: "Businesses",
    desc: "Access Edge Garage Door is a trusted service provider in Atlanta, GA, known as a garage door expert in Atlanta, GA, and one of the garage door specialists in Atlanta, GA, serving residential and commercial customers. Our team operates as 24/7 garage door experts in Atlanta, GA, providing rapid response for emergency repair and installation needs. Customers rely on us as reliable garage door experts in Atlanta for honest pricing, quality workmanship, and consistent service. As licensed garage door experts in Atlanta, GA, our experienced garage door technicians in Atlanta deliver every project with safety, care, and long-lasting results.",
    features: ["Same-Day Service", "Licensed & Insured", "5-Star Rated Local Business"],
    availability: "Access Edge Garage Door – Opening the Way Home in Atlanta, Georgia",
    image: heroTeamImage,
    statRating: 4.9,
    statLabel: "Trustpilot",
    badges: [
      { icon: "clock", label: "24/7 Service", pos: [5, -5] },
      { icon: "check", label: "Top Rated", pos: [-8, 25] },
      { icon: "award", label: "4.9 Rating", pos: [-5, -5] },
    ],
  },
  {
    id: 2,
    eyebrow: "Garage door repair technician",
    titleBefore: "Garage door repair and installation",
    accent: "experts",
    desc: "Access Edge Garage Door is a trusted service provider in Atlanta, GA, known as a garage door expert in Atlanta, GA, and one of the garage door specialists in Atlanta, GA, serving residential and commercial customers. Our team operates as 24/7 garage door experts in Atlanta, GA, providing rapid response for emergency repair and installation needs.",
    features: ["Same-Day Service", "Licensed & Insured", "5-Star Rated"],
    availability: "Durable garage door installation — Call now",
    image: garageDoorImg,
    statRating: 4.9,
    statLabel: "Google Reviews",
    badges: [
      { icon: "shield", label: "Licensed & Insured", pos: [5, -5] },
      { icon: "lightning", label: "Same-Day Install", pos: [-8, 25] },
      { icon: "wrench", label: "Expert Techs", pos: [-5, -5] },
    ],
  },
  {
    id: 3,
    eyebrow: "Garage door repair technician",
    titleBefore: "Garage door repair and installation",
    accent: "experts",
    desc: "Access Edge Garage Door is a trusted service provider in Atlanta, GA, known as a garage door expert in Atlanta, GA, and one of the garage door specialists in Atlanta, GA, serving residential and commercial customers.",
    features: ["Same-Day Service", "Licensed & Insured", "5-Star Rated"],
    availability: "Durable garage door installation — Call now for reliable service",
    image: garageVehicleImg,
    statRating: 4.9,
    statLabel: "Trustpilot",
    badges: [
      { icon: "clock", label: "24/7 Service", pos: [5, -5] },
      { icon: "check", label: "Fast Response", pos: [-8, 25] },
      { icon: "award", label: "Top Rated", pos: [-5, -5] },
    ],
  },
];

/* ── Map icon string → component ── */
function BadgeIcon({ name, size = 20 }) {
  const props = { size, style: { width: size, height: size } };
  switch (name) {
    case "clock":    return <IconClock {...props} />;
    case "check":    return <IconCheckCircle {...props} />;
    case "award":    return <IconAward {...props} />;
    case "shield":   return <IconShield {...props} />;
    case "lightning":return <IconLightning {...props} />;
    case "wrench":   return <IconWrench {...props} />;
    default:         return <IconStar {...props} />;
  }
}

/* ── Badge position helper ── */
const badgePosStyles = ([x, y]) => ({
  top: y < 0 ? `${Math.abs(y)}%` : "auto",
  bottom: y >= 0 ? `${y}%` : "auto",
  right: x < 0 ? `${Math.abs(x)}%` : "auto",
  left: x >= 0 ? `${x}%` : "auto",
});

/* ================================================================== */
/*  Hero Slider Component                                              */
/* ================================================================== */
export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const sliderRef = useRef(null);
  const orbRef = useRef(null);
  const intervalRef = useRef(null);
  const total = SLIDES.length;

  /* ── Auto-play ── */
  const INTERVAL_MS = 5000;

  const startAutoPlay = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, INTERVAL_MS);
  }, [total]);

  const stopAutoPlay = useCallback(() => {
    clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (!isHovered) startAutoPlay();
    else stopAutoPlay();
    return stopAutoPlay;
  }, [isHovered, startAutoPlay, stopAutoPlay]);

  /* ── Navigation ── */
  const goTo = useCallback((idx) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(((idx % total) + total) % total);
    setTimeout(() => setIsAnimating(false), 700);
  }, [total, isAnimating]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  /* ── Keyboard ── */
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  /* ── Touch / Swipe ── */
  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
    setTouchStart(null);
  };

  /* ── Mouse parallax effect on background orbs ── */
  const handleMouseMove = useCallback((e) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  }, []);

  const handleMouseLeaveParallax = useCallback(() => {
    setMousePos({ x: 0.5, y: 0.5 });
  }, []);

  /* ── Progress reset on slide change ── */
  const [progressKey, setProgressKey] = useState(0);
  useEffect(() => {
    setProgressKey((k) => k + 1);
  }, [current]);

  /* ── Orb translate based on mouse ── */
  const orbParallax = (factor) => ({
    transform: `translate(${(mousePos.x - 0.5) * factor}px, ${(mousePos.y - 0.5) * factor}px)`,
  });

  return (
    <header
      ref={sliderRef}
      className="hero hero-slider"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={(e) => { setIsHovered(false); handleMouseLeaveParallax(); }}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured services"
    >
      {/* ── Persistent Background Layers ── */}
      <div className="hero-bg" aria-hidden="true" ref={orbRef}>
        <div className="hero-orb hero-orb--gold" style={orbParallax(20)} />
        <div className="hero-orb hero-orb--navy" style={orbParallax(-15)} />
        <div className="hero-orb hero-orb--accent" style={orbParallax(10)} />
        <div className="hero-pattern" />
        <div className="hero-bg-overlay" />
      </div>

      {/* ── Slide Container ── */}
      <div className="hero-slider__stage">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`hero-slide ${idx === current ? "hero-slide--active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-hidden={idx !== current}
            aria-label={`Slide ${idx + 1} of ${total}`}
          >
            <div className="container hero-container">
              {/* ════ Text Column ════ */}
              <div className="hero-text">
                {/* Eyebrow */}
                <div className="slide-eyebrow">
                  <span className="hero-eyebrow-dot" />
                  {slide.eyebrow}
                </div>

                {/* Headline */}
                <h1 className="slide-title">
                  {slide.titleBefore}{" "}
                  <span className="hero-title-accent">{slide.accent}</span>
                </h1>

                <p className="slide-desc">{slide.desc}</p>

                {/* Feature pills */}
                <div className="slide-features">
                  {slide.features.map((f, i) => (
                    <span key={i} className="slide-feature">
                      <IconCheckCircle size={14} className="hero-badge-icon" />
                      {f}
                    </span>
                  ))}
                </div>

                {/* Availability */}
                <div className="slide-availability">
                  <span className="hero-availability-dot" />
                  <span className="hero-availability-text">{slide.availability}</span>
                </div>

                {/* CTA Buttons */}
                <div className="slide-btns">
                  <a
                    href="tel:4706664097"
                    className="btn-hero btn-hero--primary btn-hero--glow"
                  >
                    <span className="btn-hero-label">📞 CALL NOW</span>
                  </a>
                  <button
                    className="btn-hero btn-hero--secondary btn-hero--pulse"
                    onClick={() => setQuoteOpen(true)}
                  >
                    <span className="btn-hero-label">GET FREE ESTIMATE</span>
                    <IconArrowRight size={16} className="btn-hero-arrow" />
                  </button>
                </div>
              </div>

              {/* ════ Visual Column ════ */}
              <div className="hero-visual">
                <div className="hero-image-wrapper">
                  {/* Ken Burns image frame */}
                  <div className="hero-image-frame">
                    <div className="hero-image-mask">
                      <img
                        src={slide.image}
                        alt=""
                        className="hero-img-el hero-img-kenburns"
                        loading={idx === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  </div>

                  {/* Stat card */}
                  <div className="hero-stat-card slide-stat">
                    <div className="hero-stat-stars">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <IconStar key={s} size={16} className="hero-stat-star" />
                      ))}
                    </div>
                    <span className="hero-stat-num">{slide.statRating}</span>
                    <span className="hero-stat-label">{slide.statLabel}</span>
                  </div>
                </div>

                {/* Floating badges */}
                {slide.badges.map((b, i) => (
                  <div
                    key={i}
                    className={`hero-float slide-float slide-float--${i + 1}`}
                    style={badgePosStyles(b.pos)}
                  >
                    <span className="hero-float-icon">
                      <BadgeIcon name={b.icon} size={16} />
                    </span>
                    <span className="hero-float-label">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Navigation Arrows ── */}
      <button
        className="hero-slider__arrow hero-slider__arrow--left"
        onClick={prev}
        aria-label="Previous slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        className="hero-slider__arrow hero-slider__arrow--right"
        onClick={next}
        aria-label="Next slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* ── Dot Indicators ── */}
      <div className="hero-slider__dots" role="tablist" aria-label="Slide indicators">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            className={`hero-slider__dot ${idx === current ? "hero-slider__dot--active" : ""}`}
            onClick={() => goTo(idx)}
            role="tab"
            aria-selected={idx === current}
            aria-label={`Slide ${idx + 1}`}
          >
            {idx === current && (
              <span
                className="hero-slider__dot-progress"
                key={progressKey}
              />
            )}
          </button>
        ))}
      </div>

      {/* Request a Quote modal */}
      <RequestQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </header>
  );
}
