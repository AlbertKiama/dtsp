"use client";

import { useRef, useEffect, useState, ReactNode, CSSProperties } from "react";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function useIntersection(ref: React.RefObject<HTMLElement | null>, once = true, disabled = false) {
  const [visible, setVisible] = useState(disabled);
  useEffect(() => {
    if (disabled) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { rootMargin: "-50px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, once, disabled]);
  return visible;
}

interface ScrollAnimationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  once?: boolean;
}

export function ScrollAnimation({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.5,
  once = true,
}: ScrollAnimationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const visible = useIntersection(ref, once, reducedMotion);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : `var(--scroll-from-${direction})`,
    transition: `opacity ${duration}s cubic-bezier(0.25,0.4,0.25,1) ${delay}s, transform ${duration}s cubic-bezier(0.25,0.4,0.25,1) ${delay}s`,
    willChange: visible ? undefined : "opacity, transform",
  };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className = "",
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const visible = useIntersection(ref, true, reducedMotion);

  return (
    <div
      ref={ref}
      className={className}
      data-stagger-visible={reducedMotion || visible ? "true" : "false"}
    >
      {children}
    </div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

export function StaggerItem({
  children,
  className = "",
  index = 0,
}: StaggerItemProps) {
  return (
    <div
      className={`stagger-item ${className}`}
      style={{ "--stagger-index": index } as CSSProperties}
    >
      {children}
    </div>
  );
}
