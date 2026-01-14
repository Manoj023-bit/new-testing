"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { staggerContainer, staggerItem } from "@/lib/utils/animations";

// Typing animation hook
const useTypingAnimation = (text: string, startTyping: boolean, speed: number = 50) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!startTyping) {
      setDisplayedText("");
      return;
    }

    let currentIndex = 0;
    setDisplayedText("");

    const typingInterval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [startTyping, text, speed]);

  return displayedText;
};

// Code typing animation component
interface CodeTypingAnimationProps {
  code: string;
  startTyping: boolean;
  delay?: number;
  speed?: number;
}

const CodeTypingAnimation = ({ code, startTyping, delay = 0, speed = 20 }: CodeTypingAnimationProps) => {
  const [displayedCode, setDisplayedCode] = useState("");
  const lines = code.split("\n");

  useEffect(() => {
    if (!startTyping) {
      setDisplayedCode("");
      return;
    }

    let typingInterval: NodeJS.Timeout;
    
    const timer = setTimeout(() => {
      let currentIndex = 0;
      setDisplayedCode("");

      typingInterval = setInterval(() => {
        if (currentIndex < code.length) {
          setDisplayedCode(code.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
        }
      }, speed);
    }, delay * 1000);

    return () => {
      clearTimeout(timer);
      if (typingInterval) {
        clearInterval(typingInterval);
      }
    };
  }, [startTyping, code, delay, speed]);

  // Split displayed code into lines and render with line numbers
  const displayedLines = displayedCode.split("\n");
  const isTyping = displayedCode.length < code.length;

  return (
    <>
      {lines.map((_, lineIndex) => {
        const lineNumber = lineIndex + 1;
        const lineContent = displayedLines[lineIndex] || "";
        
        return (
          <div key={lineIndex} className="flex items-start">
            <span className="text-zinc-500 select-none flex-shrink-0 w-8">{String(lineNumber).padStart(2, "0")}</span>
            <span className="text-cyan-400 flex-1 whitespace-pre">{lineContent}</span>
            {lineIndex === displayedLines.length - 1 && isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                className="inline-block w-2 h-4 bg-cyan-400 ml-0.5 flex-shrink-0"
              />
            )}
          </div>
        );
      })}
    </>
  );
};

export default function CodeVisualization() {
  const { ref, isVisible } = useScrollAnimation();
  
  const headingText = "Built with Modern Technology";
  const descriptionText = "We use cutting-edge frameworks and best practices to build performant, scalable applications";
  
  // Calculate when description should start (after heading finishes)
  const headingDuration = headingText.length * 80;
  const [descriptionStartTime, setDescriptionStartTime] = useState(false);
  
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setDescriptionStartTime(true);
      }, headingDuration);
      return () => clearTimeout(timer);
    } else {
      setDescriptionStartTime(false);
    }
  }, [isVisible, headingDuration]);
  
  const displayedHeading = useTypingAnimation(headingText, isVisible, 80);
  const displayedDescription = useTypingAnimation(descriptionText, descriptionStartTime, 30);

  // Calculate when code blocks should start typing (after description finishes)
  const descriptionDuration = descriptionText.length * 30;
  const [codeBlocksStartTime, setCodeBlocksStartTime] = useState(false);
  
  useEffect(() => {
    if (descriptionStartTime) {
      const timer = setTimeout(() => {
        setCodeBlocksStartTime(true);
      }, descriptionDuration);
      return () => clearTimeout(timer);
    } else {
      setCodeBlocksStartTime(false);
    }
  }, [descriptionStartTime, descriptionDuration]);

  const codeBlocks = [
    {
      id: 1,
      lang: "React",
      code: `const Hero = () => {
  return (
    <motion.div
      animate={{ opacity: 1 }}
    >
      Animated Component
    </motion.div>
  );
};`,
      color: "from-blue-500 to-cyan-400",
    },
    {
      id: 2,
      lang: "CSS",
      code: `@keyframes slideIn {
  from { 
    transform: translateX(-100px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}`,
      color: "from-purple-500 to-pink-400",
    },
    {
      id: 3,
      lang: "TypeScript",
      code: `interface Component {
  animate: boolean;
  duration?: number;
  delay?: number;
}

const createAnimation = 
  (config: Component) => {
    return { ...config };
  };`,
      color: "from-orange-500 to-red-400",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={staggerContainer}
      className="mt-32 mb-20"
    >
      <motion.h2 
        variants={staggerItem} 
        className="animated-heading text-3xl md:text-4xl font-bold mb-4 text-center min-h-[3rem] flex items-center justify-center px-4"
      >
        {displayedHeading}
        {displayedHeading.length < headingText.length && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="ml-1"
          >
            |
          </motion.span>
        )}
      </motion.h2>
      <motion.p 
        variants={staggerItem} 
        className="text-zinc-400 text-center mb-12 md:mb-16 max-w-2xl mx-auto min-h-[4rem] flex items-center justify-center px-4 text-sm md:text-base"
      >
        {displayedDescription}
        {displayedDescription.length < descriptionText.length && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="ml-1"
          >
            |
          </motion.span>
        )}
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-16 px-4 md:px-0">
        {codeBlocks.map((block, index) => (
          <motion.div
            key={block.id}
            variants={staggerItem}
            whileHover={{ scale: 1.05, y: -10 }}
            className="relative overflow-hidden rounded-lg border border-white/10 bg-black/50 backdrop-blur-sm"
          >
            {/* Animated background gradient */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-br ${block.color} opacity-0 group-hover:opacity-20`}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.1 }}
            />

            {/* Language Badge */}
            <div className={`absolute top-6 right-4 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${block.color} text-white z-20`}>
              {block.lang}
            </div>

            {/* Code Content */}
            <div className="p-4 md:p-6 pt-10 md:pt-10 relative z-10">
              <pre className="text-xs md:text-sm font-mono text-zinc-300 overflow-x-auto whitespace-pre">
                <CodeTypingAnimation 
                  code={block.code} 
                  startTyping={codeBlocksStartTime}
                  delay={index * 0.5}
                  speed={20}
                />
              </pre>
            </div>

            {/* Bottom gradient line */}
            <motion.div
              className={`h-1 bg-gradient-to-r ${block.color}`}
              initial={{ scaleX: 0 }}
              animate={isVisible ? { scaleX: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
            />
          </motion.div>
        ))}
      </div>


      {/* Tech Stack */}
      <motion.div variants={staggerItem} className="p-4 md:p-8 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm mx-4 md:mx-0">
        <h3 className="animated-heading text-xl md:text-2xl font-bold mb-6 md:mb-8 text-center">Our Tech Stack</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { name: "React", icon: "⚛️" },
            { name: "Next.js", icon: "▲" },
            { name: "TypeScript", icon: "🔵" },
            { name: "Framer Motion", icon: "✨" },
            { name: "Tailwind CSS", icon: "🎨" },
            { name: "Node.js", icon: "🟢" },
            { name: "PostgreSQL", icon: "🐘" },
            { name: "Docker", icon: "🐳" },
          ].map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex flex-col items-center gap-2 p-4 rounded-lg border border-white/10 hover:border-blue-500/50 transition-colors cursor-pointer bg-white/5"
            >
              <span className="text-3xl">{tech.icon}</span>
              <span className="text-sm font-semibold text-zinc-300">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
