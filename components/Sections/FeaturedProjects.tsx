"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem } from "@/lib/utils/animations";
import Button from "../UI/Button";

export default function FeaturedProjects() {
  const { ref, isVisible } = useScrollAnimation();

  const projects = [
    {
      id: 1,
      title: "TechFlow Analytics",
      description: "Real-time data visualization platform with smooth Three.js animations. Resulting in 250% increase in user engagement.",
      icon: "📊",
      location: "Global",
      flag: "🌍",
      tech: ["Next.js", "Three.js", "Framer Motion"],
    },
    {
      id: 2,
      title: "EcoShop Store",
      description: "Sustainable fashion e-commerce with immersive 3D product showcases. Achieving 180% conversion rate improvement.",
      icon: "🛍️",
      location: "Global",
      flag: "🌍",
      tech: ["React", "Three.js", "Stripe"],
    },
    {
      id: 3,
      title: "MusicFlow App",
      description: "Music streaming platform with animated UI interactions and 3D visualizations. Reaching 50K+ active users worldwide.",
      icon: "🎵",
      location: "Global",
      flag: "🌍",
      tech: ["Next.js", "Framer Motion", "Web Audio API"],
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="mt-32 mb-20"
    >
      <motion.h2 variants={staggerItem} className="animated-heading text-4xl font-bold mb-12">
        Featured Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={staggerItem}
            initial={{ opacity: 0, y: 50, rotateY: -15 }}
            animate={isVisible ? { opacity: 1, y: 0, rotateY: 0 } : {}}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            whileHover={{ 
              scale: 1.05, 
              y: -15,
              rotateY: 5,
              transition: { duration: 0.3, type: "spring", stiffness: 300 }
            }}
            className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 cursor-pointer group relative overflow-hidden flex flex-col h-full"
            style={{ perspective: "1000px" }}
          >
            {/* Animated background gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.5 }}
            />

            {/* Glowing border effect */}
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
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />

            <div className="relative z-10 flex flex-col flex-grow">
              {/* Icon with animation */}
              <motion.div
                className="text-5xl mb-4"
                initial={{ scale: 0, rotate: -180 }}
                animate={isVisible ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: index * 0.15 + 0.2, type: "spring", stiffness: 200 }}
                whileHover={{ rotate: 360, scale: 1.2 }}
              >
                {project.icon}
              </motion.div>

              {/* Location badge */}
              <motion.div
                className="flex items-center gap-2 mb-3"
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.15 + 0.3 }}
              >
                <span className="text-xl">{project.flag}</span>
                <span className="text-xs text-zinc-400 font-semibold">{project.location}</span>
              </motion.div>

              <h3 className="animated-heading text-xl font-semibold mb-3">{project.title}</h3>
              <p className="text-zinc-400 mb-4 leading-relaxed flex-grow">{project.description}</p>

              {/* Tech stack */}
              <motion.div
                className="flex flex-wrap gap-2 mb-4"
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : {}}
                transition={{ delay: index * 0.15 + 0.4 }}
              >
                {project.tech.map((tech, i) => (
                  <motion.span
                    key={i}
                    className="px-2 py-1 text-xs bg-blue-500/20 border border-blue-500/30 rounded text-blue-300"
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.15 + 0.5 + i * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              {/* CTA Link */}
              <motion.div
                className="mt-auto pt-4 border-t border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15 + 0.6 }}
              >
                <Link href="/portfolio">
                  <motion.div
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm group/link"
                    whileHover={{ x: 5 }}
                  >
                    <span>View Case Study</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={staggerItem} className="text-center">
        <Link href="/portfolio">
          <Button variant="secondary">View All Projects</Button>
        </Link>
      </motion.div>
    </motion.div>
  );
}
