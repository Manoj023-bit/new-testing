"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/utils/animations";
import Button from "@/components/UI/Button";
import StartProject from "@/components/Sections/StartProject";

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      id: 1,
      icon: "🎨",
      title: "Web Design",
      description: "Beautiful, modern designs that reflect your brand and engage users from the first click.",
    },
    {
      id: 2,
      icon: "⚡",
      title: "Animation & Motion",
      description: "Smooth, frame-perfect animations that enhance UX without compromising performance.",
    },
    {
      id: 3,
      icon: "📱",
      title: "Responsive Development",
      description: "Fully responsive sites that look stunning on all devices and screen sizes.",
    },
    {
      id: 4,
      icon: "🚀",
      title: "Performance Optimization",
      description: "Lightning-fast load times and optimized code for the best user experience.",
    },
    {
      id: 5,
      icon: "🔍",
      title: "SEO & Analytics",
      description: "Built-in SEO best practices and analytics to track your site's performance.",
    },
    {
      id: 6,
      icon: "🔧",
      title: "Maintenance & Support",
      description: "Ongoing support and updates to keep your site running smoothly.",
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
            Our Services
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-zinc-300 mb-16">
            Comprehensive web solutions tailored to your business needs. From design to deployment, 
            we handle every aspect of your online presence. Serving businesses worldwide with 
            cutting-edge technology and proven results.
          </motion.p>

          {/* Services Grid */}
          <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={staggerItem}
                whileHover={{ scale: 1.05, y: -10 }}
                className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-colors cursor-pointer flex flex-col h-full"
              >
                <p className="text-4xl mb-4">{service.icon}</p>
                <h3 className="animated-heading text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-zinc-400 flex-grow">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Process Section */}
          <motion.div variants={staggerContainer} className="mb-20">
            <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-12">
              Our Process
            </motion.h2>
            <div className="space-y-4">
              {[
                { step: 1, title: "Discovery", desc: "We understand your business goals and audience" },
                { step: 2, title: "Design", desc: "Create stunning visuals and interactive prototypes" },
                { step: 3, title: "Development", desc: "Build with latest technologies and best practices" },
                { step: 4, title: "Testing", desc: "Thorough QA across all devices and browsers" },
                { step: 5, title: "Launch", desc: "Deploy your site and monitor performance" },
              ].map((item) => (
                <motion.div
                  key={item.step}
                  variants={staggerItem}
                  className="flex gap-6 p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-zinc-400">{item.desc}</p>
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
              Ready to get started?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-zinc-300 mb-6">
              Let's create something amazing together.
            </motion.p>
            <motion.div variants={staggerItem} className="flex justify-center gap-4">
              <StartProject
                trigger={<Button variant="primary">Start Your Project</Button>}
              />
              <Link href="/portfolio">
                <Button variant="secondary">View Portfolio</Button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
