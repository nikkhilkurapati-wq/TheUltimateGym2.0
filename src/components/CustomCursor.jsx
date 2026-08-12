import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

// Desktop-only custom cursor: a small dot with inertia + a lagging ring.
// Expands and labels itself over interactive elements. Disabled entirely
// on touch devices.
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);
  const [state, setState] = useState('default'); // default | link | image

  useEffect(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(touch);
    if (touch) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    let raf;
    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      setState(target ? target.getAttribute('data-cursor') : 'default');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div ref={dotRef} className={`cursor-dot cursor-${state}`} aria-hidden="true" />
      <div ref={ringRef} className={`cursor-ring cursor-${state}`} aria-hidden="true">
        {state === 'image' && <span>VIEW</span>}
        {state === 'link' && <span>OPEN</span>}
      </div>
    </>
  );
}
