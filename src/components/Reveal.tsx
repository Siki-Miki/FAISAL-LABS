import React, { useRef } from 'react';
import { m, useInView } from 'framer-motion';

type RevealElement = 'div' | 'p' | 'h2' | 'h3';

interface RevealProps {
  children: React.ReactNode;
  as?: RevealElement;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
  whileHover?: React.ComponentProps<typeof m.div>['whileHover'];
}

const Reveal: React.FC<RevealProps> = ({
  children,
  as = 'div',
  className,
  delay = 0,
  duration = 0.6,
  y = 30,
  scale,
  whileHover,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const hasScale = scale !== undefined;
  const initial = hasScale ? { opacity: 0, y, scale } : { opacity: 0, y };
  const animate = isInView
    ? hasScale
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 1, y: 0 }
    : {};

  const motionProps = {
    ref,
    initial,
    animate,
    transition: { duration, delay },
    className,
    whileHover,
  };

  if (as === 'p') return <m.p {...motionProps}>{children}</m.p>;
  if (as === 'h2') return <m.h2 {...motionProps}>{children}</m.h2>;
  if (as === 'h3') return <m.h3 {...motionProps}>{children}</m.h3>;
  return <m.div {...motionProps}>{children}</m.div>;
};

export { Reveal };
export default Reveal;
