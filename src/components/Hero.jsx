import { useEffect, useRef } from 'react';
import { gsap } from '../gsapSetup';
import { ArrowDown } from 'lucide-react';
import heroImg from '../assets/images/athlete-flex-red.jpeg';
import './Hero.css';

export default function Hero() {
  const rootRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.3 })
        .fromTo(
          '.hero-word',
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
          '-=0.35'
        )
        .fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
        .fromTo('.hero-cta', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.35')
        .fromTo('.hero-scroll-cue', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');

      gsap.to(imgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={rootRef} className="hero">
      <div className="hero-media">
        <img ref={imgRef} src={heroImg} alt="Athletes flexing at The Ultimate Gym 2.0 in Hyderabad" data-cursor="image" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
      </div>

      <div className="container hero-content">
        <span className="hero-eyebrow eyebrow">Hyderabad&rsquo;s Hardcore Fitness Community</span>

        <h1 className="hero-heading">
          <span className="hero-word">The</span>
          <span className="hero-word hero-word-accent">Ultimate</span>
          <span className="hero-word">Gym 2.0</span>
        </h1>

        <p className="hero-sub">
          Train hard. Build yourself. Become your ultimate.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary hero-cta" data-cursor="link">
            Start Your Journey
          </a>
          <a href="#gym" className="btn btn-outline hero-cta" data-cursor="link">
            Explore The Gym
          </a>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
