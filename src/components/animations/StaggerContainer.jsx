import { Children, cloneElement } from 'react';
import FadeIn from './FadeIn';

function StaggerContainer({ children, staggerDelay = 100, direction = 'up' }) {
  return (
    <>
      {Children.map(children, (child, index) => (
        <FadeIn delay={index * staggerDelay} direction={direction}>
          {child}
        </FadeIn>
      ))}
    </>
  );
}

export default StaggerContainer;
