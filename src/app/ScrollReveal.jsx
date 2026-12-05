import { useEffect, useRef, useState } from "react";

export default function ScrollReveal({ children }) {
  const [nakyvissa, setNakyvissa] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNakyvissa(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`fade-in-osio ${nakyvissa ? "nakyvissa" : ""}`}>
      {children}
    </div>
  );
}