"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/utils/animations";
import Button from "@/components/UI/Button";
import BookingCalendar from "@/components/Sections/BookingCalendar";

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Get more specific error message from API
        const errorMsg = data.error || "Failed to send message. Please try again.";
        throw new Error(errorMsg);
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      // Show user-friendly error message
      const errorMessage = err?.message || "Failed to send message. Please try again later or contact us directly at hr@mitgub.com";
      setError(errorMessage);
      console.error("Contact form error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black pt-20">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isVisible ? "animate" : "initial"}
          variants={staggerContainer}
        >
          <motion.h1 variants={staggerItem} className="text-5xl md:text-6xl font-bold mb-6 text-center">
            Let's Connect
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-zinc-300 mb-16 text-center max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear about it. Get in touch with our team 
            and let's create something amazing together.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            {/* Contact Info */}
            <motion.div variants={staggerContainer} className="space-y-6">
              <motion.h2 variants={staggerItem} className="animated-heading text-2xl font-bold">
                Contact Information
              </motion.h2>

              {[
                { icon: "📧", label: "Email", value: "hr@mitgub.com" },
                { icon: "📱", label: "Phone", value: "+91 7387792023" },
                { icon: "📍", label: "Address", value: "Sangamner, Kolhewadi, Maharashtra 422605, India" },
              ].map((item, i) => (
                <motion.div key={i} variants={staggerItem} className="flex gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-zinc-400">{item.label}</p>
                    <p className="text-white font-semibold">{item.value}</p>
                  </div>
                </motion.div>
              ))}

              <motion.div variants={staggerItem} className="pt-6 border-t border-white/10">
                <p className="text-zinc-400 mb-4">Follow us on social media</p>
                <div className="flex gap-4">
                  {[
                    { name: "Twitter", icon: "𝕏", url: "https://twitter.com" },
                    { name: "LinkedIn", icon: "in", url: "https://linkedin.com" },
                    { name: "Instagram", icon: "📷", url: "https://instagram.com" },
                  ].map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-blue-600 flex items-center justify-center transition-colors text-sm font-semibold"
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              variants={staggerContainer}
              onSubmit={handleSubmit}
              className="space-y-4 p-8 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm"
            >
              <motion.div variants={staggerItem}>
                <label className="block text-white font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500"
                  placeholder="Your name"
                  required
                />
              </motion.div>

              <motion.div variants={staggerItem}>
                <label className="block text-white font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500"
                  placeholder="your@email.com"
                  required
                />
              </motion.div>

              <motion.div variants={staggerItem}>
                <label className="block text-white font-semibold mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500 resize-none"
                  placeholder="Tell us about your project..."
                  rows={5}
                  required
                />
              </motion.div>

              <motion.div variants={staggerItem}>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full py-3 bg-red-600 text-white text-center rounded-lg font-semibold mb-4"
                  >
                    ✗ {error}
                  </motion.div>
                )}
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full py-3 bg-green-600 text-white text-center rounded-lg font-semibold"
                  >
                    ✓ Message sent successfully!
                  </motion.div>
                ) : (
                  <Button
                    variant="primary"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                )}
              </motion.div>
            </motion.form>
          </div>

          {/* Booking Calendar */}
          <motion.div variants={staggerItem} className="my-20" id="booking">
            <BookingCalendar />
          </motion.div>

          {/* FAQ */}
          <motion.div variants={staggerContainer}>
            <motion.h2 variants={staggerItem} className="animated-heading text-3xl font-bold mb-12">
              Frequently Asked Questions
            </motion.h2>
            <div className="space-y-4">
              {[
                {
                  q: "How long does a typical project take?",
                  a: "Most projects take 4-12 weeks depending on scope and complexity.",
                },
                {
                  q: "What's your pricing model?",
                  a: "We offer flexible pricing based on project requirements. Get in touch for a custom quote.",
                },
                {
                  q: "Do you provide ongoing support?",
                  a: "Yes! We offer maintenance and support packages for all projects.",
                },
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm"
                >
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-zinc-400">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
