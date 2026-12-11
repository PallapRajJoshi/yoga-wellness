"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}

/** Wrap a list of <StaggerItem> to reveal them one after another. */
export function Stagger({ children, className, as = "div" }: StaggerProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  id,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag data-reveal id={id} className={className} variants={item}>
      {children}
    </Tag>
  );
}
