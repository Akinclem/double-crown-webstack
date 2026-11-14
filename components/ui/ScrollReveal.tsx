"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  className?: string;
  threshold?: number;
}

function getAnimate(direction: Direction) {
  switch (direction) {
    case "up":
    case "down":
      return { opacity: 1, y: 0 };
    case "left":
    case "right":
      return { opacity: 1, x: 0 };
    case "none":
      return { opacity: 1 };
  }
}

const enterTransition = {
  duration: 0.35,
  ease: [0.16, 1, 0.3, 1],
} as const;

export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = enterTransition.duration,
  once = true,
  className,
  threshold = 0.1,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once, amount: threshold });

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={isInView ? getAnimate(direction) : undefined}
      transition={{
        duration,
        delay,
        ease: enterTransition.ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Stagger container — wrap children in ScrollRevealItem */
export function ScrollRevealGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  threshold?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function ScrollRevealItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  distance?: number;
}) {
  return <div className={className}>{children}</div>;
}
