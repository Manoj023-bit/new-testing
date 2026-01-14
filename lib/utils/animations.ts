// Animation variants for Framer Motion
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export const fadeInDown = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0 },
};

export const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 30, scale: 0.95 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
  },
  transition: { 
    duration: 0.6,
    ease: "easeOut"
  },
};

export const scaleIn = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: { duration: 0.5, type: "spring", stiffness: 200 } },
};

export const slideInLeft = {
  initial: { x: -100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.8, ease: "easeOut" },
};

export const slideInRight = {
  initial: { x: 100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.8, ease: "easeOut" },
};

export const hoverScale = {
  whileHover: { scale: 1.05, y: -5, transition: { duration: 0.3, type: "spring", stiffness: 300 } },
  whileTap: { scale: 0.98 },
};

export const pulseGlow = {
  initial: { boxShadow: "0 0 0 0 rgba(59, 130, 246, 0.7)" },
  animate: {
    boxShadow: "0 0 0 15px rgba(59, 130, 246, 0)",
  },
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
};

// New enhanced animations
export const rotateIn = {
  initial: { rotate: -180, opacity: 0, scale: 0.5 },
  animate: { rotate: 0, opacity: 1, scale: 1, transition: { duration: 0.8, type: "spring", stiffness: 150 } },
};

export const bounceIn = {
  initial: { y: -50, opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1,
    transition: { 
      type: "spring",
      stiffness: 300,
      damping: 20
    }
  },
};

export const floatAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const shimmerAnimation = {
  animate: {
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

export const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(59, 130, 246, 0.5)",
      "0 0 40px rgba(139, 92, 246, 0.8)",
      "0 0 20px rgba(59, 130, 246, 0.5)",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};
