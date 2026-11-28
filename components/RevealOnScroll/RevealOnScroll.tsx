"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./RevealOnScroll.module.css";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number; // Затримка перед появою (в мс), для ефекту "каскаду"
}

export default function RevealOnScroll({
  children,
  delay = 0,
}: RevealOnScrollProps) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Якщо елемент з'явився в полі зору, додаємо затримку і робимо видимим
            setTimeout(() => {
              setIsVisible(true);
            }, delay);
            // Відключаємо спостерігач, щоб анімація спрацювала лише один раз
            if (domRef.current) observer.unobserve(domRef.current);
          }
        });
      },
      {
        threshold: 0.1, // Спрацьовує, коли 10% елемента видно
        rootMargin: "0px 0px -50px 0px", // Спрацьовує трохи раніше, ніж елемент повністю з'явиться
      },
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [delay]);

  return (
    <div
      ref={domRef}
      className={`${styles.reveal} ${isVisible ? styles.visible : ""}`}
    >
      {children}
    </div>
  );
}
