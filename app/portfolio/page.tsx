"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/utils/animations";
import Button from "@/components/UI/Button";
import StartProject from "@/components/Sections/StartProject";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  results: string;
  challenge?: string;
  solution?: string;
  techStack?: string[];
  impact?: string;
}

export default function Portfolio() {
  const { ref, isVisible } = useScrollAnimation();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "TechFlow Analytics",
      category: "SaaS",
      image: "🚀",
      description: "Data visualization platform with smooth animations",
      results: "3x increase in user engagement",
      challenge: "The client needed a modern data visualization platform that could handle complex datasets while maintaining smooth performance.",
      solution: "We built a responsive web application using React, Three.js, and D3.js to create interactive charts and real-time data visualizations.",
      techStack: ["React", "Three.js", "D3.js", "TypeScript", "Framer Motion"],
      impact: "3x increase in user engagement, 45% faster load times, and 200% increase in user retention.",
    },
    {
      id: 2,
      title: "EcoShop",
      category: "E-Commerce",
      image: "🛍️",
      description: "Sustainable fashion brand with immersive animations",
      results: "45% increase in conversions",
      challenge: "Creating an e-commerce platform that reflects the brand's sustainable values while maintaining a modern, engaging shopping experience.",
      solution: "Developed a custom e-commerce solution with animated product showcases, seamless checkout flow, and mobile-first responsive design.",
      techStack: ["Next.js", "Stripe", "Framer Motion", "Tailwind CSS", "TypeScript"],
      impact: "45% increase in conversions, 60% reduction in bounce rate, and 80% improvement in mobile sales.",
    },
    {
      id: 3,
      title: "MusicFlow",
      category: "Web App",
      image: "🎵",
      description: "Music streaming platform with animated UI",
      results: "100K+ monthly active users",
      challenge: "Building a music streaming platform with smooth playback, intuitive UI, and engaging animations.",
      solution: "Created a full-featured music streaming application with real-time playback, personalized recommendations, and beautiful animated interfaces.",
      techStack: ["React", "Node.js", "Web Audio API", "Framer Motion", "MongoDB"],
      impact: "100K+ monthly active users, 4.8★ rating, and 85% user retention rate.",
    },
    {
      id: 4,
      title: "DesignStudio",
      category: "Portfolio",
      image: "🎨",
      description: "Creative agency showcase with parallax effects",
      results: "150+ client inquiries/month",
      challenge: "Showcasing creative work in an innovative way that stands out from typical portfolio websites.",
      solution: "Built an immersive portfolio website with parallax scrolling, interactive 3D elements, and smooth animations.",
      techStack: ["Next.js", "Three.js", "GSAP", "Framer Motion", "TypeScript"],
      impact: "150+ client inquiries per month, 300% increase in website engagement, and 50% more qualified leads.",
    },
    {
      id: 5,
      title: "FitFlow",
      category: "Mobile App",
      image: "💪",
      description: "Fitness app with engaging animations",
      results: "4.8★ rating, 50K downloads",
      challenge: "Developing a fitness app with engaging animations and intuitive workout tracking features.",
      solution: "Created a mobile-first fitness application with animated workout guides, progress tracking, and social features.",
      techStack: ["React Native", "Firebase", "Framer Motion", "Redux", "TypeScript"],
      impact: "4.8★ rating, 50K+ downloads, and 70% user retention after 3 months.",
    },
    {
      id: 6,
      title: "GlobalConnect",
      category: "Enterprise",
      image: "🌐",
      description: "Communication platform for enterprises",
      results: "5000+ organizations using",
      challenge: "Building a scalable enterprise communication platform that supports thousands of organizations.",
      solution: "Developed a robust enterprise solution with real-time messaging, video conferencing, and advanced collaboration tools.",
      techStack: ["Next.js", "WebSocket", "PostgreSQL", "Redis", "Docker"],
      impact: "5000+ organizations using the platform, 99.9% uptime, and 90% user satisfaction rate.",
    },
  ];

  return (
    <main className="min-h-screen bg-black pt-20">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isVisible ? "animate" : "initial"}
          variants={staggerContainer}
        >
          <motion.h1 variants={staggerItem} className="text-5xl md:text-6xl font-bold mb-6">
            Our Portfolio
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-zinc-300 mb-16">
            Explore some of our favorite projects. Each one represents our commitment to excellence 
            in design, animation, and user experience. Serving businesses worldwide with 
            cutting-edge web solutions powered by Three.js and Framer Motion.
          </motion.p>

          {/* Projects Grid */}
          <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={staggerItem}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group cursor-pointer relative overflow-hidden rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-all"
              >
                <div className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <p className="text-5xl mb-4">{project.image}</p>
                    <h3 className="animated-heading text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-blue-400 text-sm mb-3">{project.category}</p>
                    <p className="text-zinc-400 mb-6">{project.description}</p>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-green-400 font-semibold text-sm mb-4">{project.results}</p>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="primary" 
                        className="w-full"
                        onClick={() => setSelectedProject(project)}
                      >
                        View Case Study
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div variants={staggerContainer} className="mb-20">
            <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-12">
              What Our Clients Say
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: "Emma Rodriguez",
                  role: "CEO, TechFlow",
                  quote: "Mitgub transformed our vision into reality. The attention to detail is incredible.",
                },
                {
                  name: "James Wilson",
                  role: "Founder, EcoShop",
                  quote: "Our conversion rate tripled after launching with Mitgub. Highly recommended!",
                },
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm flex flex-col h-full"
                >
                  <p className="text-zinc-300 mb-4 italic flex-grow">"{testimonial.quote}"</p>
                  <div className="mt-auto pt-4 border-t border-white/10">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-blue-400 text-sm">{testimonial.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={staggerContainer}
            className="p-8 border border-blue-500/30 rounded-lg bg-blue-500/10 backdrop-blur-sm text-center"
          >
            <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-4">
              Let's Create Your Success Story
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-zinc-300 mb-6">
              Join 50+ brands that trust us with their digital presence.
            </motion.p>
            <StartProject />
          </motion.div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              {/* Modal Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-black border border-white/20 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
              >
                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white z-10"
                  aria-label="Close case study"
                >
                  ✕
                </motion.button>

                <div className="p-8 md:p-12">
                  {/* Header */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-6xl">{selectedProject.image}</span>
                      <div>
                        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                          {selectedProject.title}
                        </h2>
                        <p className="text-blue-400 text-lg mt-1">{selectedProject.category}</p>
                      </div>
                    </div>
                    <p className="text-xl text-zinc-300">{selectedProject.description}</p>
                  </motion.div>

                  {/* Challenge */}
                  {selectedProject.challenge && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="mb-8"
                    >
                      <h3 className="text-2xl font-bold text-white mb-3">The Challenge</h3>
                      <p className="text-zinc-300 leading-relaxed">{selectedProject.challenge}</p>
                    </motion.div>
                  )}

                  {/* Solution */}
                  {selectedProject.solution && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mb-8"
                    >
                      <h3 className="text-2xl font-bold text-white mb-3">Our Solution</h3>
                      <p className="text-zinc-300 leading-relaxed">{selectedProject.solution}</p>
                    </motion.div>
                  )}

                  {/* Tech Stack */}
                  {selectedProject.techStack && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mb-8"
                    >
                      <h3 className="text-2xl font-bold text-white mb-4">Tech Stack</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech, index) => (
                          <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 + index * 0.05 }}
                            className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-blue-300 font-semibold"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Results */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mb-8 p-6 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg"
                  >
                    <h3 className="text-2xl font-bold text-white mb-4">Results & Impact</h3>
                    <div className="space-y-2">
                      <p className="text-green-400 font-semibold text-lg">✓ {selectedProject.results}</p>
                      {selectedProject.impact && (
                        <p className="text-zinc-300">{selectedProject.impact}</p>
                      )}
                    </div>
                  </motion.div>

                  {/* Close Button */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex justify-end"
                  >
                    <Button
                      variant="secondary"
                      onClick={() => setSelectedProject(null)}
                    >
                      Close
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
