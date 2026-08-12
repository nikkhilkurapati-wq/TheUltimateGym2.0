import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import scrollHero from '../assets/images/scroll-hero.png';
import scrollColor from '../assets/images/scroll-ref.jpeg';
import './ScrollExperience.css';

// The centerpiece scroll-driven sequence: a pinned "hammer strike" moment
// built from the supplied scroll-hero image. Grayscale -> color as the
// visitor scrolls, punctuated by staggered typography, mirroring the
// discipline-to-payoff arc of the brand.
export default function ScrollExperience() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const baseImgRef = useRef(null);
  const colorImgRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 900px)',
        isMobile: '(max-width: 899px)',
      },
      (context) => {
        const { isMobile } = context.conditions;
        const scrollLength = isMobile ? '+=220%' : '+=340%';

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: scrollLength,
            scrub: 0.6,
            pin: pinRef.current,
            anticipatePin: 1,
          },
        });

        tl.fromTo('.se-phase-1', { opacity: 1 }, { opacity: 0, duration: 1 }, 0.35)
          .fromTo(
            baseImgRef.current,
            { opacity: 0, scale: 1.12, filter: 'grayscale(1) brightness(0.55)' },
            { opacity: 1, scale: 1, filter: 'grayscale(1) brightness(0.85)', duration: 1.6 },
            0.15
          )
          .to(colorImgRef.current, { opacity: 1, duration: 1.4 }, 1.6)
          .fromTo('.se-phase-2 .se-line', { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.15, duration: 1 }, 1.4)
          .to('.se-phase-2 .se-line', { opacity: 0, y: -30, stagger: 0.08, duration: 0.7 }, 2.6)
          .fromTo(
            '.se-word',
            { opacity: 0, y: 50, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.9 },
            2.8
          )
          .to(baseImgRef.current, { scale: 1.06, duration: 1.6 }, 2.8)
          .to('.se-media', { opacity: 0.35, duration: 1 }, 3.9);

        return () => tl.scrollTrigger?.kill();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="discipline" ref={sectionRef} className="scroll-exp">
      <div ref={pinRef} className="scroll-exp-pin">
        <div className="se-media">
          <img ref={baseImgRef} className="se-img se-img-base" src={scrollHero} alt="" role="presentation" />
          <img ref={colorImgRef} className="se-img se-img-color" src={scrollColor} alt="Athlete striking a sledgehammer at The Ultimate Gym 2.0" role="presentation" />
          <div className="se-vignette" aria-hidden="true" />
        </div>

        <div className="se-phase se-phase-1">
          <span className="se-eyebrow">The Ultimate Gym 2.0</span>
          <h2>Discipline starts here.</h2>
        </div>

        <div className="se-phase se-phase-2">
          <p className="se-line">No shortcuts.</p>
          <p className="se-line">No excuses.</p>
          <p className="se-line">Just the work.</p>
        </div>

        <div className="se-phase se-phase-3">
          <h2 className="se-headline">
            <span className="se-word">Train.</span>
            <span className="se-word">Push.</span>
            <span className="se-word se-word-accent">Repeat.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
