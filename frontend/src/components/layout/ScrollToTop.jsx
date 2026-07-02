import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    console.log("Route changed to:", pathname); // Check your browser console to see if this runs

    // Method 1: Scroll the main window element
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // Forces immediate jump rather than smooth scroll
    });

    // Method 2: Fallback for setups where CSS makes HTML/Body scroll instead of window
    document.documentElement.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.body.scrollTo({ top: 0, left: 0, behavior: "instant" });
    
  }, [pathname]);

  return null;
};

export default ScrollToTop;