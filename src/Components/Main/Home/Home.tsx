// import React, { useState } from 'react};
import hero from '@/assets/Images/Hero/hero.png';
import hero1 from '@/assets/Images/Hero/hero1.jpg';
import hero2 from '@/assets/Images/Hero/hero2.jpg';
import hero3 from '@/assets/Images/Hero/hero3.jpg';
import hero4 from '@/assets/Images/Hero/hero4.jpg';
import hero5 from '@/assets/Images/Hero/hero5.jpg';
import hero6 from '@/assets/Images/Hero/hero6.jpg';
import hero7 from '@/assets/Images/Hero/hero7.jpg';
import hero8 from '@/assets/Images/Hero/hero8.jpg';
import hero9 from '@/assets/Images/Hero/hero9.jpg';
import hero10 from '@/assets/Images/Hero/hero10.jpg';
import hero11 from '@/assets/Images/Hero/hero11.jpg';
import hero12 from '@/assets/Images/Hero/hero12.jpg';
import hero13 from '@/assets/Images/Hero/hero13.jpg';
import hero14 from '@/assets/Images/Hero/hero14.jpg';
import hero15 from '@/assets/Images/Hero/hero15.jpg';
import SectionWrapper from '../SectionWrapper';
import AnchorLink from 'react-anchor-link-smooth-scroll';
// import Appointment from '@/Components/Main/Appointment/Appointment';
import { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { createPortal } from 'react-dom';

const heroImages = [
  hero, hero1, hero2, hero3, hero4, hero5, hero6, hero7, hero8, hero9, hero10, hero11, hero12, hero13, hero14, hero15
];

const Home: React.FC = () => {
  // const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const totalSlides = heroImages.length;
  const sliderRef = useRef<HTMLDivElement>(null);
  const lightboxImgRef = useRef<HTMLImageElement>(null);

  // const openAppointment = () => setAppointmentOpen(true);
  // const closeAppointment = () => setAppointmentOpen(false);
  const goToSlide = (idx: number) => setCurrentSlide(idx);
  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };
  const closeLightbox = () => setLightboxOpen(false);

  // Swipe for small view
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    let startX = 0;
    let endX = 0;
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      endX = e.changedTouches[0].clientX;
      if (endX - startX > 50) {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      } else if (startX - endX > 50) {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }
    };
    slider.addEventListener('touchstart', onTouchStart);
    slider.addEventListener('touchend', onTouchEnd);
    return () => {
      slider.removeEventListener('touchstart', onTouchStart);
      slider.removeEventListener('touchend', onTouchEnd);
    };
  }, [totalSlides]);

  // Swipe for full view
  useEffect(() => {
    if (!isLightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const img = lightboxImgRef.current;
    if (!img) return;
    let startX = 0;
    let endX = 0;
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      endX = e.changedTouches[0].clientX;
      if (endX - startX > 50) {
        setLightboxIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
      } else if (startX - endX > 50) {
        setLightboxIndex((prev) => (prev + 1) % totalSlides);
      }
    };
    img.addEventListener('touchstart', onTouchStart);
    img.addEventListener('touchend', onTouchEnd);
    return () => {
      img.removeEventListener('touchstart', onTouchStart);
      img.removeEventListener('touchend', onTouchEnd);
    };
  }, [isLightboxOpen, totalSlides]);

  // Auto-slide every 2s for small view
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  return (
    <>
      <Helmet>
        <title>Mavintop Hospital Davanagere | Mother, Child &amp; Infertility Care</title>
        <meta name="description" content="Mavintop Hospital in Davanagere provides maternity, gynecology, infertility, IVF, neonatal, pediatric, emergency, and intensive care. Book an appointment or call 08192-222266." />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <SectionWrapper id="home">
        <div className="grid min-h-[560px] items-center gap-8 md:grid-cols-[0.82fr_1.18fr] lg:gap-12 text-center md:text-left animate-fadeInUp">
          <div className="mx-auto w-full max-w-xl md:mx-0 md:pr-2">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8e8f5] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1d4d85] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#128ef3]" />
              Mavintop Hospital
            </p>
            <h1 className="font-display text-[3.1rem] leading-[0.94] sm:text-[4.1rem] lg:text-[5.25rem] font-bold tracking-[-0.055em] text-[#18324f]">
              Care that begins <span className="italic text-[#128ef3]">with life.</span>
            </h1>
            <h2 className="mt-6 text-lg sm:text-xl font-bold text-[#1d4d85]">Maternal and Child Health | Infertility Care Unit (MICU)</h2>
            <h3 className="mt-2 text-base sm:text-lg leading-relaxed text-[#64748b]">Where Every Life Begins with Care and Compassion</h3>
            <p className="mt-5 max-w-lg text-sm sm:text-base leading-7 text-[#52677d]">Dedicated to excellence in maternal, child, and infertility care, empowering families with advanced medical expertise and unwavering compassion.</p>
            <div id="hero-actions" className="mt-7 grid w-full grid-cols-1 gap-3 min-[900px]:grid-cols-2 md:max-w-[430px]">
              <AnchorLink href="#contact" className="inline-flex h-[48px] min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#128ef3] px-3 text-center text-sm font-bold text-white shadow-[0_14px_30px_rgba(18,142,243,0.25)] hover:-translate-y-0.5 hover:bg-[#0d78cd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128ef3]">Contact Us</AnchorLink>
              <AnchorLink href="#services" className="inline-flex h-[48px] min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-full border border-[#d6e5f2] bg-white px-3 text-center text-sm font-bold text-[#1d4d85] shadow-sm hover:-translate-y-0.5 hover:border-[#128ef3]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128ef3]">Explore services</AnchorLink>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-2 border-t border-[#dfeaf4] pt-5 text-center md:text-left">
              <div>
                <p className="text-lg sm:text-xl font-bold text-[#18324f]">Since 2010</p>
                <p className="mt-1 text-[11px] sm:text-xs text-[#64748b]">Trusted care</p>
              </div>
              <div className="border-x border-[#dfeaf4] px-2">
                <p className="text-lg sm:text-xl font-bold text-[#18324f]">24×7</p>
                <p className="mt-1 text-[11px] sm:text-xs text-[#64748b]">Emergency care</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-bold text-[#18324f]">MICU</p>
                <p className="mt-1 text-[11px] sm:text-xs text-[#64748b]">Infertility unit</p>
              </div>
            </div>
          </div>
          <div
            ref={sliderRef}
            className="relative w-full max-w-4xl mx-auto min-h-[280px] sm:min-h-[360px] md:min-h-0"
          >
            <div className="absolute -inset-8 -z-10 rounded-full bg-[#75c6fc]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_28px_70px_rgba(29,77,133,0.16)] ring-1 ring-[#dfeaf4] aspect-[4/3] sm:aspect-[16/10] md:aspect-[4/3] bg-[#edf5fb] cursor-pointer group" onClick={() => openLightbox(currentSlide)}>
              {heroImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Mavintop Hospital facilities and patient care in Davanagere — view ${idx + 1}`}
                  decoding="async"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`absolute top-0 left-0 w-full h-full object-cover object-center [backface-visibility:hidden] [transform:translateZ(0)] transition-opacity duration-700 ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  style={{ pointerEvents: idx === currentSlide ? 'auto' : 'none' }}
                />
              ))}
              {/* Overlay for click hint */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 z-20">
                <span className="text-white text-xs sm:text-lg font-semibold bg-black/50 rounded px-2 sm:px-4 py-1 sm:py-2">Click to view full screen</span>
              </div>
            </div>
            {/* Slide Indicators */}
            <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-2 z-20">
              {heroImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`h-2 rounded-full border border-white/90 transition-all duration-300 ${idx === currentSlide ? 'w-7 bg-[#128ef3] shadow' : 'w-2 bg-white/80 hover:bg-[#75c6fc]'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            {/* Lightbox Overlay */}
            {isLightboxOpen && createPortal(
              <div
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                onClick={closeLightbox}
                role="dialog"
                aria-modal="true"
                aria-label="Hospital photo gallery"
                tabIndex={-1}
              >
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
                  className="absolute right-4 top-4 z-[110] grid h-12 w-12 place-items-center rounded-full bg-black/60 text-4xl font-bold leading-none text-white shadow-lg hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:top-6"
                  aria-label="Close"
                >
                  &times;
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
                  }}
                  className="absolute left-2 top-1/2 z-[110] rounded-full bg-black/60 p-2 text-white hover:bg-black/80 sm:left-6 sm:p-3"
                  style={{ transform: 'translateY(-50%)', transition: 'none' }}
                  aria-label="Previous image"
                  tabIndex={0}
                  type="button"
                >
                  <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7"/></svg>
                </button>
                <img
                  ref={lightboxImgRef}
                  src={heroImages[lightboxIndex]}
                  alt={`Mavintop Hospital Davanagere gallery image ${lightboxIndex + 1}`}
                  className="max-h-[85vh] max-w-[96vw] rounded-2xl bg-white object-contain shadow-2xl sm:max-h-[90vh]"
                  onClick={e => e.stopPropagation()}
                  tabIndex={0}
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev + 1) % totalSlides);
                  }}
                  className="absolute right-2 top-1/2 z-[110] rounded-full bg-black/60 p-2 text-white hover:bg-black/80 sm:right-6 sm:p-3"
                  style={{ transform: 'translateY(-50%)', transition: 'none' }}
                  aria-label="Next image"
                  tabIndex={0}
                  type="button"
                >
                  <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>,
              document.body
            )}
          </div>
        </div>
        <div className="relative overflow-hidden bg-white/90 p-6 sm:p-10 md:p-12 rounded-[2rem] border border-[#dfeaf4] shadow-[0_20px_60px_rgba(29,77,133,0.08)] max-w-5xl mx-auto text-left mt-10 sm:mt-16 animate-fadeIn">
          <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#128ef3] to-[#75c6fc]" />
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#128ef3]">About Mavintop</p>
          <h5 className="font-display text-3xl sm:text-5xl font-bold mb-6 text-[#18324f] tracking-tight">About Mavintop Hospital</h5>
          <p className="text-sm sm:text-base md:text-lg leading-8 text-[#52677d]">
            <span className="font-bold text-[#1d4d85]">Mavintop Hospital</span> is a specialty hospital dedicated to women's health, maternal and child health, established in 2010. We provide care in preconception counseling, complete evaluation of infertile couples, and services such as ART treatment (IVF and ICSI), IUI, antenatal ultrasound, antenatal care (maternal and fetal workup), genetic evaluation of couples and fetuses, high-risk pregnancy management, intrapartum care, labor analgesia, delivery services (24×7), equipped with HDU, obstetric ICU (24×7), and NICU, postnatal care, and family planning services.
          </p>
          <p className="text-sm sm:text-base md:text-lg leading-8 text-[#52677d] mt-4 sm:mt-5">
            Routine gynecological care, perimenopausal and postmenopausal care, menstrual disorders, routine gynecological cancer screening, HPV vaccination, gyne-oncology services, surgeries for gynecological conditions, minimally invasive surgery (hysteroscopy and laparoscopy), and specialized vaginal surgeries.
          </p>
          <p className="text-sm sm:text-base md:text-lg leading-8 text-[#52677d] mt-4 sm:mt-5">
            We specialize in perinatal counseling and evaluation, newborn intensive care, neonatal ventilators and incubators, complete childhood vaccination, lactation counseling, high-risk neonate follow-up, newborn screening for metabolic disorders, and preterm care.
          </p>
        </div>
        {/* <Appointment isOpen={isAppointmentOpen} onClose={closeAppointment} /> */}
      </SectionWrapper>
    </>
  );
};

export default Home;
