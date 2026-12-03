import { useState, useEffect, useMemo } from 'react';
import { breakpoints } from "@/styles/breakpoints";

export function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(() => 
    typeof window !== 'undefined' ? window.innerHeight : 0
  );

  function convertRemToPixels(rem: string) {    
    // Get the computed font size of the <html> element
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    
    // Multiply the rem value by the root font size
    return parseInt(rem) * rootFontSize;
  }

  const windowBreakPoints = useMemo(() => {
    const isXS = width < convertRemToPixels(breakpoints.bpSM);
    const isSM = width >= convertRemToPixels(breakpoints.bpSM) && width < convertRemToPixels(breakpoints.bpMD);
    const isMD = width >= convertRemToPixels(breakpoints.bpMD) && width < convertRemToPixels(breakpoints.bpLG);
    const isLG = width >= convertRemToPixels(breakpoints.bpLG) && width < convertRemToPixels(breakpoints.bpXL);
    const isXL = width >= convertRemToPixels(breakpoints.bpXL) && width < convertRemToPixels(breakpoints.bpXXL);
    const isXXL = width >= convertRemToPixels(breakpoints.bpXXL);

    const isMobile = isXS || isSM;
    const isTablet = isMobile || isMD;
    const isMaxSmallDesktop = isMobile || isMD || isLG;

    return {
      isMobile,
      isTablet,
      isMaxSmallDesktop,
      isXS,
      isSM,
      isMD,
      isLG,
      isXL,
      isXXL,
    }
  }, [width]);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    }
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup event listener on component unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { width, height, windowBreakPoints };
}
