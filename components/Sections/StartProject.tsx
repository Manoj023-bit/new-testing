"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/utils/animations";
import Button from "../UI/Button";
import BookingCalendar from "./BookingCalendar";

interface StartProjectProps {
  trigger?: React.ReactNode;
}

export default function StartProject({ trigger }: StartProjectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectType: "",
    budget: "",
    timeline: "",
  });
  const { ref, isVisible } = useScrollAnimation();


  const projectTypes = [
    { id: "website", label: "🌐 Website Design & Development", icon: "🌐" },
    { id: "ecommerce", label: "🛍️ E-Commerce Platform", icon: "🛍️" },
    { id: "webapp", label: "⚡ Web Application", icon: "⚡" },
    { id: "mobile", label: "📱 Mobile App", icon: "📱" },
    { id: "animation", label: "✨ Animation & Motion Design", icon: "✨" },
    { id: "redesign", label: "🎨 Website Redesign", icon: "🎨" },
    { id: "other", label: "💼 Other Project", icon: "💼" },
  ];

  const budgetRanges = [
    { id: "5k-10k", label: "$5K - $10K", value: "5k-10k" },
    { id: "10k-25k", label: "$10K - $25K", value: "10k-25k" },
    { id: "25k-50k", label: "$25K - $50K", value: "25k-50k" },
    { id: "50k+", label: "$50K+", value: "50k+" },
    { id: "discuss", label: "Let's Discuss", value: "discuss" },
  ];

  const timelines = [
    { id: "asap", label: "🚀 ASAP (1-2 weeks)", value: "asap" },
    { id: "1month", label: "📅 1 Month", value: "1month" },
    { id: "2-3months", label: "📆 2-3 Months", value: "2-3months" },
    { id: "3-6months", label: "🗓️ 3-6 Months", value: "3-6months" },
    { id: "flexible", label: "⏰ Flexible", value: "flexible" },
  ];

  const handleNext = () => {
    if (currentStep === 1 && !formData.projectType) {
      alert("Please select a project type");
      return;
    }
    if (currentStep === 2 && !formData.budget) {
      alert("Please select a budget range");
      return;
    }
    if (currentStep === 3 && !formData.timeline) {
      alert("Please select a timeline");
      return;
    }
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };


  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <>
      {/* Trigger Button */}
      {trigger ? (
        <div onClick={() => setIsOpen(true)} className="cursor-pointer">
          {trigger}
        </div>
      ) : (
        <motion.div
          ref={ref}
          initial="initial"
          animate={isVisible ? "animate" : "initial"}
          variants={staggerContainer}
          className="relative"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="relative cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            <motion.div
              className="absolute inset-0 bg-blue-500 rounded-lg blur-xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.7, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <Button variant="primary" className="relative">
              Start Your Project
            </Button>
          </motion.div>
        </motion.div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              {/* Modal Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-black border border-white/20 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
              >
                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white z-10"
                  aria-label="Close modal"
                >
                  ✕
                </motion.button>

                {/* Progress Bar */}
                <div className="h-1 bg-white/10 relative overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(currentStep / 4) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                <div className="p-8">
                  {/* Header */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8"
                  >
                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                      Start Your Project
                    </h2>
                    <p className="text-zinc-400">Step {currentStep} of 4</p>
                  </motion.div>

                  <div>
                    <AnimatePresence mode="wait">
                      {/* Step 1: Project Type */}
                      {currentStep === 1 && (
                        <motion.div
                          key="step1"
                          variants={stepVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="space-y-6"
                        >
                          <h3 className="text-xl font-semibold text-white mb-4">What type of project do you need?</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {projectTypes.map((type, index) => (
                              <motion.button
                                key={type.id}
                                type="button"
                                onClick={() => setFormData({ ...formData, projectType: type.id })}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className={`p-4 rounded-lg text-left transition-all border-2 ${
                                  formData.projectType === type.id
                                    ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/50"
                                    : "bg-white/5 text-zinc-300 border-white/10 hover:border-blue-400/50 hover:bg-white/10"
                                }`}
                              >
                                <span className="text-2xl mr-2">{type.icon}</span>
                                <span className="font-semibold">{type.label.replace(type.icon + " ", "")}</span>
                              </motion.button>
                            ))}
                          </div>
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-end pt-4"
                          >
                            <Button
                              type="button"
                              onClick={handleNext}
                              variant="primary"
                              disabled={!formData.projectType}
                            >
                              Next →
                            </Button>
                          </motion.div>
                        </motion.div>
                      )}

                      {/* Step 2: Budget */}
                      {currentStep === 2 && (
                        <motion.div
                          key="step2"
                          variants={stepVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="space-y-6"
                        >
                          <h3 className="text-xl font-semibold text-white mb-4">What's your budget range?</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {budgetRanges.map((range, index) => (
                              <motion.button
                                key={range.id}
                                type="button"
                                onClick={() => setFormData({ ...formData, budget: range.id })}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className={`p-4 rounded-lg font-semibold transition-all border-2 ${
                                  formData.budget === range.id
                                    ? "bg-purple-600 text-white border-purple-400 shadow-lg shadow-purple-500/50"
                                    : "bg-white/5 text-zinc-300 border-white/10 hover:border-purple-400/50 hover:bg-white/10"
                                }`}
                              >
                                {range.label}
                              </motion.button>
                            ))}
                          </div>
                          <div className="flex justify-between pt-4">
                            <Button type="button" onClick={handleBack} variant="secondary">
                              ← Back
                            </Button>
                            <Button
                              type="button"
                              onClick={handleNext}
                              variant="primary"
                              disabled={!formData.budget}
                            >
                              Next →
                            </Button>
                          </div>
                        </motion.div>
                      )}

                      {/* Step 3: Timeline */}
                      {currentStep === 3 && (
                        <motion.div
                          key="step3"
                          variants={stepVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="space-y-6"
                        >
                          <h3 className="text-xl font-semibold text-white mb-4">What's your timeline?</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {timelines.map((timeline, index) => (
                              <motion.button
                                key={timeline.id}
                                type="button"
                                onClick={() => setFormData({ ...formData, timeline: timeline.id })}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className={`p-4 rounded-lg text-left font-semibold transition-all border-2 ${
                                  formData.timeline === timeline.id
                                    ? "bg-pink-600 text-white border-pink-400 shadow-lg shadow-pink-500/50"
                                    : "bg-white/5 text-zinc-300 border-white/10 hover:border-pink-400/50 hover:bg-white/10"
                                }`}
                              >
                                {timeline.label}
                              </motion.button>
                            ))}
                          </div>
                          <div className="flex justify-between pt-4">
                            <Button type="button" onClick={handleBack} variant="secondary">
                              ← Back
                            </Button>
                            <Button
                              type="button"
                              onClick={handleNext}
                              variant="primary"
                              disabled={!formData.timeline}
                            >
                              Next →
                            </Button>
                          </div>
                        </motion.div>
                      )}

                      {/* Step 4: Booking Calendar */}
                      {currentStep === 4 && (
                        <motion.div
                          key="step4"
                          variants={stepVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="space-y-6"
                        >
                          <div className="flex justify-start mb-4">
                            <Button type="button" onClick={handleBack} variant="secondary">
                              ← Back
                            </Button>
                          </div>
                          <BookingCalendar />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

