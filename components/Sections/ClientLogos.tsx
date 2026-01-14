"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem } from "@/lib/utils/animations";

export default function ClientLogos() {
  const { ref, isVisible } = useScrollAnimation();

  // Placeholder logos - replace with actual client logos
  const clients = [
    { name: "TechFlow", logo: "🚀" },
    { name: "EcoShop", logo: "🌱" },
    { name: "MusicFlow", logo: "🎵" },
    { name: "DesignStudio", logo: "🎨" },
    { name: "FitFlow", logo: "💪" },
    { name: "GlobalConnect", logo: "🌐" },
    { name: "InnovateHub", logo: "💡" },
    { name: "StartupLab", logo: "⚡" },
  ];

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="my-32"
    >
      <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-4 text-center">
        Trusted by Leading Brands
      </motion.h2>
      <motion.p variants={staggerItem} className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
        We've helped businesses worldwide transform their digital presence
      </motion.p>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
        {clients.map((client, index) => (
          <motion.div
            key={client.name}
            variants={staggerItem}
            initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
            animate={isVisible ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ 
              scale: 1.1, 
              rotateY: 10,
              z: 50,
            }}
            className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-all cursor-pointer group"
            style={{ perspective: "1000px" }}
          >
            <div className="text-center">
              <motion.div
                className="text-4xl mb-2"
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {client.logo}
              </motion.div>
              <p className="text-xs text-zinc-400 font-semibold group-hover:text-white transition-colors">
                {client.name}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

