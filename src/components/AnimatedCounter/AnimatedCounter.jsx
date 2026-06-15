import React, { useState, useEffect, useRef } from 'react';

const AnimatedCounter = ({ end, duration = 1500, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          const endVal = parseInt(end, 10);
          if (isNaN(endVal)) {
            // Non-numeric fallback
            setCount(end);
            return;
          }

          let startTime = null;

          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            // Ease out quad formula
            const easeProgress = progress * (2 - progress);
            setCount(Math.floor(easeProgress * endVal));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(endVal);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [end, duration]);

  return (
    <span ref={containerRef}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
