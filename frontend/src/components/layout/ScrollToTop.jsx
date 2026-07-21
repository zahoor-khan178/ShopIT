import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
    const { pathname, search } = useLocation();

    useEffect(() => {
        // Wait until the new page has rendered
        requestAnimationFrame(() => {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth",
            });

            // Fallback for browsers where document is the scrolling element
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        });
    }, [pathname, search]);

    return null;
};

export default ScrollToTop;