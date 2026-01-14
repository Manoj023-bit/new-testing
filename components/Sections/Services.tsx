"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem, hoverScale } from "@/lib/utils/animations";

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="mt-20"
    >
      <motion.h2
        variants={staggerItem}
        className="animated-heading text-4xl font-bold mb-4 text-center"
      >
        Our Services
      </motion.h2>
      <motion.p
        variants={staggerItem}
        className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto"
      >
        Comprehensive web solutions tailored for businesses worldwide
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.id}
            variants={staggerItem}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ 
              y: -15, 
              scale: 1.02,
              transition: { duration: 0.3, type: "spring", stiffness: 300 }
            }}
            className="p-6 border border-white/10 rounded-lg hover:border-blue-500/50 transition-all duration-300 bg-white/5 backdrop-blur-sm group cursor-pointer relative overflow-hidden flex flex-col h-full"
          >
            {/* Animated background gradient on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.5 }}
            />

            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 rounded-lg"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              style={{
                background: "linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.3) 50%, transparent 70%)",
                backgroundSize: "200% 200%",
              }}
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />

            <div className="relative z-10 flex flex-col flex-grow">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={isVisible ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                className="text-5xl mb-4"
              >
                {service.icon}
              </motion.div>

              {/* Animated underline */}
              <motion.div
                initial={{ width: 0 }}
                animate={isVisible ? { width: 60 } : {}}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mb-4 rounded-full"
              />

              <motion.h3
                className="animated-heading text-xl font-semibold mb-3"
                whileHover={{ x: 5 }}
              >
                {service.title}
              </motion.h3>
              <motion.p
                className="text-zinc-400 leading-relaxed flex-grow"
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : {}}
                transition={{ delay: index * 0.1 + 0.4 }}
              >
                {service.description}
              </motion.p>

              {/* Hover arrow */}
              <motion.div
                className="mt-4 flex items-center gap-2 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ x: -10 }}
                whileHover={{ x: 0 }}
              >
                <span className="text-sm font-semibold">Learn more</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
