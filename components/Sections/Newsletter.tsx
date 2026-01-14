"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem } from "@/lib/utils/animations";

export default function Newsletter() {
  const { ref, isVisible } = useScrollAnimation();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would integrate with your email service
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  const benefits = [
    "🎁 Exclusive design tips & tricks",
    "💰 Special discounts on services",
    "📚 Free web design resources",
    "🚀 Early access to new features",
  ];

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="my-32 p-8 md:p-12 border border-blue-500/30 rounded-lg bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm relative overflow-hidden"
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0"
        animate={{ x: [-1000, 1000] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10">
        <motion.div
          variants={staggerItem}
          className="grid md:grid-cols-2 gap-8 items-center"
        >
          {/* Left Side - Benefits */}
          <div>
            <motion.h2
              variants={staggerItem}
              className="animated-heading text-3xl md:text-4xl font-bold mb-4"
            >
              Stay Updated
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="text-zinc-300 mb-6 text-lg"
            >
              Get the latest web design trends, exclusive tips, and special offers delivered to your inbox.
            </motion.p>
            <motion.ul
              variants={staggerContainer}
              className="space-y-3"
            >
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  variants={staggerItem}
                  className="flex items-center gap-3 text-zinc-300"
                >
                  <span>{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Right Side - Form */}
          <div>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-green-600/20 border border-green-500/50 rounded-lg text-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl mb-2"
                >
                  ✓
                </motion.div>
                <p className="text-green-400 font-semibold">Successfully subscribed!</p>
                <p className="text-zinc-300 text-sm mt-2">Check your email for confirmation.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500 transition-all text-lg"
                  />
                </motion.div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-lg text-white font-semibold text-lg transition-all relative overflow-hidden group"
                >
                  <motion.span
                    className="relative z-10 flex items-center justify-center gap-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Subscribe Now
                    <span>→</span>
                  </motion.span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
                <p className="text-xs text-zinc-400 text-center">
                  No spam. Unsubscribe anytime. We respect your privacy.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

