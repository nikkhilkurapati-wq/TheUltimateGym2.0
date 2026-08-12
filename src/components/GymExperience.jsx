import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import strengthImg from '../assets/images/athlete-portrait.jpeg';
import disciplineImg from '../assets/images/athlete-flex-red.jpeg';
import communityImg from '../assets/images/gymrats-group.jpeg';
import resultsImg from '../assets/images/gymrats-mirror.jpeg';
import './GymExperience.css';

const PILLARS = [
  {
    n: '01',
    tag: 'Strength',
    title: 'Build more than muscle.',
    body: 'Every session is built around real, progressive strength work — the kind that carries into the rest of your life.',
    img: strengthImg,
    alt: 'Member focused on strength training at The Ultimate Gym 2.0',
  },
  {
    n: '02',
    tag: 'Discipline',
    title: 'Show up. Every day.',
    body: 'Results come from repetition, not intensity alone. The floor rewards the people who keep coming back.',
    img: disciplineImg,
    alt: 'Athlete training with focus and discipline',
  },
  {
    n: '03',
    tag: 'Community',
    title: 'Train with people who push you.',
    body: 'This is a floor full of people chasing the same standard — pushing each other past what they\u2019d do alone.',
    img: communityImg,
    alt: 'Group of members training together at The Ultimate Gym 2.0',
  },
  {
    n: '04',
    tag: 'Results',
    title: 'Make the work visible.',
    body: 'The proof is on the floor, in the mirror, and in the numbers on the bar. Consistency shows.',
    img: resultsImg,
    alt: 'Members showing the results of consistent training',
  },
];

export default function GymExperience() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.pillar-row');
      rows.forEach((row) => {
        gsap.fromTo(
          row.querySelector('.pillar-media'),
          { clipPath: 'inset(8% 8% 8% 8%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 78%' },
          }
        );
        gsap.fromTo(
          row.querySelectorAll('.pillar-fade'),
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 78%' },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="gym" ref={rootRef} className="gym-exp">
      <div className="container">
        <div className="gym-exp-head">
          <span className="eyebrow">The Gym Experience</span>
          <h2 className="section-heading" style={{ fontSize: 'clamp(38px, 5.5vw, 72px)' }}>
            What you&rsquo;ll find on the floor.
          </h2>
        </div>
      </div>

      <div className="pillar-list">
        {PILLARS.map((p, i) => (
          <div className={`pillar-row ${i % 2 === 1 ? 'pillar-row-reverse' : ''}`} key={p.n}>
            <div className="pillar-media">
              <img src={p.img} alt={p.alt} data-cursor="image" />
            </div>
            <div className="pillar-text">
              <span className="pillar-num pillar-fade">{p.n}</span>
              <span className="pillar-tag pillar-fade">{p.tag}</span>
              <h3 className="pillar-fade">{p.title}</h3>
              <p className="pillar-fade">{p.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
