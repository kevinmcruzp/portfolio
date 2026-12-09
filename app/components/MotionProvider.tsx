"use client";
import { MotionConfig } from "framer-motion";

/** Respeita o "reduzir movimento" do sistema em todas as animações do framer-motion. */
export const MotionProvider = ({ children }: { children: React.ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
