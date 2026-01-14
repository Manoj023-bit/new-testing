"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem } from "@/lib/utils/animations";

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      company: "TechFlow Inc.",
      title: "CEO",
      location: "New York",
      quote: "Mitgub transformed our vision into reality. The animations are smooth, the user experience is incredible, and the attention to detail is outstanding! Our website traffic increased by 300% after launch.",
      rating: 5,
      flag: "🌍",
    },
    {
      id: 2,
      name: "James Anderson",
      company: "Digital Solutions UK",
      title: "Founder",
      location: "London",
      quote: "Our conversion rate increased significantly after launching with Mitgub. The team was professional and delivered beyond our expectations. Highly recommended!",
      rating: 5,
      flag: "🌍",
    },
    {
      id: 3,
      name: "Michael Chen",
      company: "Maple Ventures",
      title: "CEO",
      location: "Toronto",
      quote: "The best investment we made for our digital transformation. Responsive, creative, and absolutely committed to our success. The 3D animations and modern design helped us stand out.",
      rating: 5,
      flag: "🌍",
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      company: "StartupHub",
      title: "CTO",
      location: "San Francisco",
      quote: "Working with Mitgub was a game-changer. Their expertise in Three.js and Framer Motion created an immersive experience that our users love. The site loads fast and converts visitors into customers.",
      rating: 5,
      flag: "🌍",
    },
    {
      id: 5,
      name: "David Thompson",
      company: "Innovate Ltd",
      title: "Marketing Director",
      location: "Manchester",
      quote: "Exceptional service from start to finish. They understood our brand and created a website that truly represents us. The animations are smooth, and the overall user experience is top-notch.",
      rating: 5,
      flag: "🌍",
    },
    {
      id: 6,
      name: "Lisa Wang",
      company: "Pacific Digital",
      title: "Founder",
      location: "Vancouver",
      quote: "Mitgub delivered exactly what we needed. The website is beautiful, fast, and perfectly optimized. Our online presence has never been stronger!",
      rating: 5,
      flag: "🌍",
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
      <motion.h2 variants={staggerItem} className="animated-heading text-4xl font-bold mb-4 text-center">
        What Our Clients Say
      </motion.h2>
      <motion.p variants={staggerItem} className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
        Trusted by businesses worldwide
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            variants={staggerItem}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ 
              y: -10, 
              scale: 1.02,
              transition: { duration: 0.3, type: "spring", stiffness: 300 }
            }}
            className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 relative overflow-hidden group flex flex-col h-full"
          >
            {/* Animated background on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.5 }}
            />

            {/* Rating Stars */}
            <motion.div
              className="flex gap-1 mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              {[...Array(testimonial.rating)].map((_, i) => (
                <motion.span
                  key={i}
                  className="text-yellow-400 text-lg"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isVisible ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.3 + i * 0.1, type: "spring", stiffness: 200 }}
                >
                  ★
                </motion.span>
              ))}
            </motion.div>

            {/* Quote */}
            <motion.p
              className="text-zinc-300 mb-6 italic leading-relaxed relative z-10 flex-grow"
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: index * 0.1 + 0.4 }}
            >
              "{testimonial.quote}"
            </motion.p>

            {/* Author Info */}
            <motion.div
              className="relative z-10 pt-4 border-t border-white/10 mt-auto"
              initial={{ opacity: 0, y: 10 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 + 0.5 }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <span className="text-2xl">{testimonial.flag}</span>
              </div>
              <p className="text-blue-400 text-sm">{testimonial.title} @ {testimonial.company}</p>
              <p className="text-zinc-500 text-xs mt-1">{testimonial.location}</p>
            </motion.div>

            {/* Decorative corner */}
            <motion.div
              className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
