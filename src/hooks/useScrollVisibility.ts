import { useEffect, useState } from "react";

/**
 * Custom hook to track whether the window has been scrolled past a certain threshold.
 * 
 * @param threshold The scroll threshold in pixels (default: 300)
 * @returns boolean indicating if the window scroll is greater than the threshold
 */
export function useScrollVisibility(threshold = 300): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > threshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Add passive event listener for scroll optimization
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Check initial scroll position immediately
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return isVisible;
}
