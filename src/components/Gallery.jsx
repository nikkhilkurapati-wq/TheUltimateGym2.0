import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import img1 from '../assets/images/gymrats-group.jpeg';
import img2 from '../assets/images/gymrats-mirror.jpeg';
import img3 from '../assets/images/athlete-portrait.jpeg';
import img4 from '../assets/images/athlete-flex-red.jpeg';
import img5 from '../assets/images/scroll-ref.jpeg';
import './Gallery.css';

const IMAGES = [
  { src: img4, alt: 'Athletes flexing at The Ultimate Gym 2.0', span: 'tall' },
  { src: img1, alt: 'Group of members training together', span: 'wide' },
  { src: img3, alt: 'Member preparing for a lift', span: 'normal' },
  { src: img2, alt: 'Members posing at the gym', span: 'tall' },
  { src: img5, alt: 'Member striking a sledgehammer on the gym floor', span: 'normal' },
];

export default function Gallery() {
  const rootRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gallery-grid', start: 'top 82%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(() => setOpenIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length), []);
  const next = useCallback(() => setOpenIndex((i) => (i + 1) % IMAGES.length), []);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, close, prev, next]);

  const touchStartX = useRef(0);
  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) prev();
    if (delta < -50) next();
  };

  return (
    <section id="gallery" ref={rootRef} className="gallery">
      <div className="container">
        <div className="gallery-head">
          <span className="eyebrow">Gallery</span>
          <h2 className="section-heading" style={{ fontSize: 'clamp(38px, 5.5vw, 72px)' }}>
            On the floor.
          </h2>
        </div>

        <div className="gallery-grid">
          {IMAGES.map((img, i) => (
            <button
              key={img.src}
              className={`gallery-item gallery-${img.span}`}
              onClick={() => setOpenIndex(i)}
              data-cursor="image"
              aria-label={`View image: ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <span className="gallery-view">View</span>
            </button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button className="lightbox-close" onClick={close} aria-label="Close">
            <X size={28} />
          </button>
          <button className="lightbox-nav lightbox-prev" onClick={prev} aria-label="Previous image">
            <ChevronLeft size={30} />
          </button>
          <img src={IMAGES[openIndex].src} alt={IMAGES[openIndex].alt} className="lightbox-img" />
          <button className="lightbox-nav lightbox-next" onClick={next} aria-label="Next image">
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </section>
  );
}
