"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "../UI/Button";
import StartProject from "./StartProject";
import { SITE_DESCRIPTION } from "@/lib/constants";
import { useScrollAnimation } from "@/hooks/useAnimations";
import {
  staggerContainer,
  staggerItem,
  slideInLeft,
  slideInRight,
  fadeInUp,
} from "@/lib/utils/animations";

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="mb-12 space-y-8"
    >
      {/* Main Heading with animated gradient */}
      <motion.div
        variants={slideInLeft}
        className="space-y-4"
      >
        <motion.h1
          className="text-5xl font-bold leading-tight md:text-7xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {SITE_DESCRIPTION}
        </motion.h1>
        <motion.div
          className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={isVisible ? { width: 128 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
      </motion.div>

      {/* Subheading */}
      <motion.p
        variants={fadeInUp}
        className="text-xl md:text-2xl text-zinc-300 max-w-3xl leading-relaxed"
      >
        We craft stunning, animated web experiences that captivate your audience and drive results.
        From concept to deployment, we build modern, responsive websites tailored to your business needs.
      </motion.p>


      {/* CTA Buttons */}
      <motion.div 
        variants={staggerItem} 
        className="flex flex-wrap gap-4 pt-6"
      >
        <StartProject
          trigger={
            <motion.div 
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              <motion.div
                className="absolute inset-0 bg-blue-500 rounded-lg blur-xl opacity-50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.7, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <Button variant="primary" className="relative">Get Started</Button>
            </motion.div>
          }
        />
        <Link href="/portfolio">
          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }} 
            whileTap={{ scale: 0.98 }}
          >
            <Button variant="secondary">View Our Work</Button>
          </motion.div>
        </Link>
      </motion.div>

      {/* Trust Indicators */}
      <motion.div
        variants={fadeInUp}
        className="flex flex-wrap items-center gap-6 pt-8 text-sm text-zinc-400"
      >
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-green-400">✓</span>
          <span>98% Client Satisfaction</span>
        </motion.div>
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-blue-400">✓</span>
          <span>150+ Projects Delivered</span>
        </motion.div>
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-purple-400">✓</span>
          <span>24/7 Support Available</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
