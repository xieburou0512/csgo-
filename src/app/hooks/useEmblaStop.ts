import { EmblaCarouselType } from 'embla-carousel';
import { useCallback, useRef, useEffect } from 'react';

// Easing function for a smooth "ease-out" effect, mimicking a bezier curve.
// As input 'x' (time progress) goes from 0 to 1, the output (speed factor)
// goes from 1 to 0, slowing down more towards the end.
const speedOutEasing = (x: number): number => {
  // This is a quartic ease-out curve, which provides a nice deceleration.
  return Math.pow(1 - x, 4);
};

/**
 * Provides a method to gracefully slow down and stop the Embla carousel.
 * This hook stops the default autoscroll plugin and then runs a custom,
 * time-based animation loop that manually scrolls the carousel with a
 * decelerating speed, following a "cubic-bezier"-like easing curve.
 *
 * @param emblaApi The embla carousel API instance from useEmblaCarousel.
 * @returns An object containing the `slowDownAndStop` function.
 */
export const useEmblaStop = (emblaApi: EmblaCarouselType | undefined) => {
  const animationFrameId = useRef<number | null>(null);
  const startTime = useRef<number | null>(null);

  const slowDownAndStop = useCallback(() => {
    if (!emblaApi) return;
    // Stop any previously running custom animation
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }

    // Immediately stop the auto-scroll plugin if it's running
    const autoScroll = emblaApi.plugins().autoScroll;
    if (autoScroll) {
      autoScroll.stop();
    }

    // --- Custom Time-Based Deceleration Logic ---
    startTime.current = performance.now();
    const duration = 3000; // Animation duration in ms.
    const startSpeed = 15; // Initial speed in pixels per frame.

    const animate = (currentTime: number) => {
      if (!startTime.current) return;

      const elapsed = currentTime - startTime.current;
      const timeProgress = Math.min(elapsed / duration, 1);

      // Calculate current speed using the easing function
      const speed = startSpeed * speedOutEasing(timeProgress);

      if (timeProgress >= 1) {
        // Animation finished
        animationFrameId.current = null;
        emblaApi.scrollTo(emblaApi.selectedScrollSnap(), false);
        return;
      }

      // Move the carousel by the current speed.
      // @ts-ignore - scrollBy is a valid method but not exposed in the core type.
      emblaApi.scrollBy(speed);

      animationFrameId.current = requestAnimationFrame(animate);
    };

    // Start the animation loop
    animationFrameId.current = requestAnimationFrame(animate);
  }, [emblaApi]);

  // Clean up the animation frame when the component unmounts
  useEffect(() => {
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return { slowDownAndStop };
};

export default useEmblaStop;