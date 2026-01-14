"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem } from "@/lib/utils/animations";
import StartProject from "./StartProject";

export default function ProcessTimeline() {
  const { ref, isVisible } = useScrollAnimation();

  const steps = [
    {
      id: 1,
      icon: "💡",
      title: "Discovery & Strategy",
      description: "We analyze your business goals, target audience, and market to create a solid foundation.",
      features: ["Market Research", "Competitor Analysis", "User Personas"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      icon: "🎨",
      title: "Design & Prototyping",
      description: "Create beautiful, responsive designs with interactive prototypes and animations planned.",
      features: ["UI/UX Design", "Wireframes", "Animations Planning"],
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      icon: "⚙️",
      title: "Development",
      description: "Build with modern frameworks, clean code, and best practices for performance and scalability.",
      features: ["Frontend Dev", "Backend Integration", "API Setup"],
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 4,
      icon: "🧪",
      title: "Testing & QA",
      description: "Rigorous testing across all devices, browsers, and user scenarios to ensure perfection.",
      features: ["Performance Testing", "Cross-browser Testing", "Security Audit"],
      color: "from-orange-500 to-red-500",
    },
    {
      id: 5,
      icon: "🚀",
      title: "Launch & Deployment",
      description: "Deploy to production with monitoring, analytics setup, and performance optimization.",
      features: ["CI/CD Pipeline", "Monitoring Setup", "Performance Optimization"],
      color: "from-indigo-500 to-blue-500",
    },
    {
      id: 6,
      icon: "📊",
      title: "Support & Growth",
      description: "Ongoing maintenance, updates, analytics review, and continuous improvement.",
      features: ["Analytics Tracking", "Maintenance", "Feature Updates"],
      color: "from-teal-500 to-cyan-500",
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="mt-32 mb-20 relative"
    >
      <motion.h2 variants={staggerItem} className="animated-heading text-4xl font-bold mb-4 text-center">
        How We Build Your Website
      </motion.h2>
      <motion.p variants={staggerItem} className="text-zinc-400 text-center mb-16 max-w-2xl mx-auto">
        A detailed look at our proven development process that transforms your vision into reality
      </motion.p>

      {/* Vertical Timeline */}
      <div className="relative">
        {/* Center line - visible on desktop */}
        <motion.div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"
          initial={{ height: 0 }}
          animate={isVisible ? { height: "100%" } : { height: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Timeline Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={staggerItem}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
            >
              {/* Content */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="w-full md:w-1/2 p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm hover:border-white/30 transition-colors"
              >
                <div className="flex gap-4">
                  <span className="text-4xl">{step.icon}</span>
                  <div className="flex-1">
                    <h3 className="animated-heading text-2xl font-bold mb-2">{step.title}</h3>
                    <p className="text-zinc-400 mb-4">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.features.map((feature, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.1 + i * 0.1 }}
                          className="px-3 py-1 bg-gradient-to-r from-blue-600/30 to-purple-600/30 border border-blue-500/30 rounded-full text-xs font-semibold text-blue-300"
                        >
                          {feature}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Center Circle */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.2 }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center font-bold text-2xl text-white border-4 border-black hidden md:flex flex-shrink-0 z-10"
              >
                {step.id}
              </motion.div>

              {/* Spacer for mobile */}
              <div className="w-full md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        variants={staggerItem}
        className="mt-20 p-8 border border-blue-500/30 rounded-lg bg-blue-500/10 backdrop-blur-sm text-center"
      >
        <h3 className="animated-heading text-2xl font-bold mb-3">Ready to Start Your Project?</h3>
        <p className="text-zinc-300 mb-6">
          Let's take your project through this proven process and deliver something amazing.
        </p>
        <StartProject />
      </motion.div>
    </motion.div>
  );
}
