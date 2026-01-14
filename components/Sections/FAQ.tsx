"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem } from "@/lib/utils/animations";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation();
  const [openId, setOpenId] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "How long does it take to build a website?",
      answer: "Typically, a custom website takes 4-12 weeks depending on complexity, features, and your requirements. We'll provide a detailed timeline during our initial consultation.",
    },
    {
      id: 2,
      question: "What's included in your web design package?",
      answer: "Our packages include custom design, responsive development, animations, SEO optimization, content management system, hosting setup, and 3 months of free support.",
    },
    {
      id: 3,
      question: "Do you provide ongoing maintenance?",
      answer: "Yes! We offer flexible maintenance plans to keep your website updated, secure, and performing at its best. Plans start from $99/month.",
    },
    {
      id: 4,
      question: "Can you redesign my existing website?",
      answer: "Absolutely! We specialize in website redesigns that improve user experience, conversion rates, and modernize your online presence while preserving your brand identity.",
    },
    {
      id: 5,
      question: "What technologies do you use?",
      answer: "We use cutting-edge technologies including Next.js, React, Three.js, Framer Motion, TypeScript, and Tailwind CSS to build fast, scalable, and beautiful websites.",
    },
    {
      id: 6,
      question: "Do you offer e-commerce solutions?",
      answer: "Yes! We build custom e-commerce platforms with payment integration, inventory management, and all the features you need to sell online successfully.",
    },
    {
      id: 7,
      question: "What's your pricing model?",
      answer: "We offer flexible pricing based on project scope. Contact us for a free consultation and we'll provide a detailed quote tailored to your needs.",
    },
    {
      id: 8,
      question: "Will my website be mobile-friendly?",
      answer: "Absolutely! All our websites are built mobile-first and are fully responsive, ensuring a perfect experience on all devices - phones, tablets, and desktops.",
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="my-32"
    >
      <motion.h2 variants={staggerItem} className="animated-heading text-4xl font-bold mb-4 text-center">
        Frequently Asked Questions
      </motion.h2>
      <motion.p variants={staggerItem} className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
        Everything you need to know about our services
      </motion.p>

      <div className="space-y-4 max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <motion.div
            key={faq.id}
            variants={staggerItem}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1 }}
            className="border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm overflow-hidden hover:border-blue-500/50 transition-all"
          >
            <motion.button
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              className="w-full p-6 text-left flex items-center justify-between group"
              whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            >
              <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
              <motion.div
                animate={{ rotate: openId === faq.id ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30"
              >
                <span className="text-blue-400 font-bold">+</span>
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {openId === faq.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-0">
                    <motion.p
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      className="text-zinc-300 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

