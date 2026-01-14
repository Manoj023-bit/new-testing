"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/utils/animations";
import Button from "@/components/UI/Button";
import Link from "next/link";
import StartProject from "@/components/Sections/StartProject";

// Animated Counter Component
function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const rounded = useTransform(springValue, (latest) => Math.round(latest));

  useEffect(() => {
    motionValue.set(value);
  }, [motionValue, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      setDisplayValue(latest);
    });
    return () => unsubscribe();
  }, [rounded]);

  return <span>{displayValue}{suffix}</span>;
}

export default function About() {
  const { ref, isVisible } = useScrollAnimation();
  const statsAnimation = useScrollAnimation();

  const team = [
    { id: 1, name: "Alex Chen", role: "Creative Director", expertise: "UI/UX Design" },
    { id: 2, name: "Sarah Williams", role: "Lead Developer", expertise: "Full-Stack Development" },
    { id: 3, name: "Mike Johnson", role: "Animation Specialist", expertise: "Motion Design" },
  ];

  return (
    <main className="min-h-screen bg-black pt-20">
      <div className="mx-auto max-w-4xl px-6 py-20">
        {/* About Header */}
        <motion.div
          ref={ref}
          initial="initial"
          animate={isVisible ? "animate" : "initial"}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h1 variants={staggerItem} className="text-5xl md:text-6xl font-bold mb-6">
            About Mitgub
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-zinc-300 mb-4">
            We're a team of passionate designers and developers dedicated to creating stunning, 
            animated web experiences that captivate audiences and drive real business results.
            Serving businesses worldwide.
          </motion.p>
          <motion.p variants={fadeInUp} className="text-lg text-zinc-400">
            Since 2020, we've worked with 150+ brands across industries, delivering award-winning 
            websites that combine cutting-edge design with seamless user experiences. Our expertise 
            in Three.js, Framer Motion, and modern web technologies helps businesses stand out in 
            competitive markets.
          </motion.p>
        </motion.div>

        {/* Our Mission */}
        <motion.div
          variants={staggerContainer}
          className="mb-20 p-8 border border-blue-500/30 rounded-lg bg-blue-500/10 backdrop-blur-sm"
        >
          <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-4">
            Our Mission
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-300">
            To transform digital experiences through innovative animation, thoughtful design, 
            and cutting-edge technology. We believe every pixel matters, and every interaction 
            should delight users. Our mission is to help businesses worldwide achieve their 
            digital goals with websites that not only look amazing but also drive measurable results.
          </motion.p>
        </motion.div>

        {/* Team Section */}
        <motion.div variants={staggerContainer} className="mb-20">
          <motion.h2 variants={staggerItem} className="animated-heading text-4xl font-bold mb-12">
            Meet the Team
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <motion.div
                key={member.id}
                variants={staggerItem}
                whileHover={{ y: -10 }}
                className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-blue-400 mb-2">{member.role}</p>
                <p className="text-zinc-400">{member.expertise}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats with Animated Counters */}
        <motion.div
          ref={statsAnimation.ref}
          initial="initial"
          animate={statsAnimation.isVisible ? "animate" : "initial"}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {[
            { label: "Projects", value: 150, suffix: "+" },
            { label: "Happy Clients", value: 50, suffix: "+" },
            { label: "Awards", value: 12, suffix: "" },
            { label: "Team Members", value: 8, suffix: "" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ scale: 1.1, y: -10 }}
              className="p-8 text-center border border-white/10 rounded-lg bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Animated background gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.5 }}
              />

              {/* Glowing border on hover */}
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

              <div className="relative z-10">
                <motion.div
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2"
                  initial={{ scale: 0 }}
                  animate={statsAnimation.isVisible ? { scale: 1 } : {}}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                >
                  {statsAnimation.isVisible && <AnimatedCounter value={stat.value} suffix={stat.suffix} />}
                </motion.div>
                <motion.p
                  className="text-zinc-400 text-sm md:text-base font-medium"
                  initial={{ opacity: 0 }}
                  animate={statsAnimation.isVisible ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.1 + 0.3 }}
                >
                  {stat.label}
                </motion.p>
              </div>

              {/* Decorative corner elements */}
              <motion.div
                className="absolute top-2 left-2 w-2 h-2 bg-blue-500 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
              <motion.div
                className="absolute bottom-2 right-2 w-2 h-2 bg-purple-500 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2 + 0.5,
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Our Values */}
        <motion.div
          variants={staggerContainer}
          className="mb-20"
        >
          <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-12 text-center">
            Our Core Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎯",
                title: "Excellence",
                description: "We strive for perfection in every project, ensuring the highest quality standards and attention to detail.",
              },
              {
                icon: "💡",
                title: "Innovation",
                description: "We embrace cutting-edge technologies and creative solutions to deliver unique digital experiences.",
              },
              {
                icon: "🤝",
                title: "Partnership",
                description: "We build lasting relationships with our clients, working together to achieve their business goals.",
              },
            ].map((value, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ scale: 1.05, y: -10 }}
                className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-all"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-zinc-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements & Milestones */}
        <motion.div
          variants={staggerContainer}
          className="mb-20 p-8 border border-purple-500/30 rounded-lg bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm"
        >
          <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-8 text-center">
            Our Journey & Achievements
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                year: "2020",
                title: "Founded",
                description: "Started with a vision to transform digital experiences through innovative design and technology.",
              },
              {
                year: "2021",
                title: "First 100 Projects",
                description: "Reached our first milestone of 100 successful project deliveries across various industries.",
              },
              {
                year: "2022",
                title: "Award Recognition",
                description: "Won our first industry award for excellence in web design and user experience.",
              },
              {
                year: "2023",
                title: "Global Expansion",
                description: "Expanded our services to serve clients across multiple countries and continents.",
              },
            ].map((milestone, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="p-6 border border-white/10 rounded-lg bg-black/30"
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-2xl font-bold text-purple-400">{milestone.year}</span>
                  <h3 className="text-xl font-bold text-white">{milestone.title}</h3>
                </div>
                <p className="text-zinc-300">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={staggerContainer}
          className="p-8 border border-blue-500/30 rounded-lg bg-blue-500/10 backdrop-blur-sm text-center"
        >
          <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-4">
            Ready to Work Together?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-300 mb-6">
            Let's create something amazing together. Join our growing list of satisfied clients.
          </motion.p>
          <motion.div variants={staggerItem} className="flex flex-wrap justify-center gap-4">
            <StartProject
              trigger={<Button variant="primary">Start Your Project</Button>}
            />
            <Link href="/portfolio">
              <Button variant="secondary">View Our Work</Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
