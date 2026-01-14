"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Button from "../UI/Button";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem, fadeInUp, pulseGlow } from "@/lib/utils/animations";
import StartProject from "./StartProject";

export default function CTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="mt-32 mb-20 p-8 md:p-12 border border-blue-500/30 rounded-lg bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm relative overflow-hidden group"
    >
      {/* Animated background gradients */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0"
        animate={{ x: [-1000, 1000] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-purple-500/0 via-purple-500/15 to-purple-500/0"
        animate={{ y: [-500, 500] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating particles effect */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-blue-400 rounded-full"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 2) * 40}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="relative z-10 text-center">
        <motion.h2
          variants={staggerItem}
          className="animated-heading text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Ready to Transform Your Online Presence?
        </motion.h2>
        <motion.p 
          variants={fadeInUp} 
          className="text-zinc-300 mb-4 text-lg md:text-xl max-w-2xl mx-auto"
        >
          Let's create an animated website that stands out and delivers results for your business.
          Serving clients worldwide.
        </motion.p>


        <motion.div
          variants={staggerItem}
          className="flex flex-wrap justify-center gap-4"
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
                <Button variant="primary" className="relative">Get Started Today</Button>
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

        {/* Trust indicators */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap justify-center items-center gap-6 mt-8 text-sm text-zinc-400"
        >
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-green-400">✓</span>
            <span>Free Consultation</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-blue-400">✓</span>
            <span>24/7 Support</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-purple-400">✓</span>
            <span>Money-Back Guarantee</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
