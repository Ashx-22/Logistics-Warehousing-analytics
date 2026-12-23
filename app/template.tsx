"use client";
import { motion, MotionConfig } from "framer-motion";
export default function Template({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><motion.main initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{children}</motion.main></MotionConfig>;
}
