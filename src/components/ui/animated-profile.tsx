"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AnimatedProfile() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Floating rings/orbit effect */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary/20"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-cyber-400/20"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Main profile image with 3D float */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -10, 0],
        }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 0.8 },
          y: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <div className="relative w-full aspect-square">
          {/* Futuristic rotating orbit rings */}
          <div className="absolute inset-[-20px] pointer-events-none z-0">
            {/* Clockwise Ring */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <svg className="w-full h-full opacity-70 drop-shadow-[0_0_6px_rgba(14,165,233,0.4)]" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="gradient-cw" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#14b8a6" />
                  </linearGradient>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  stroke="url(#gradient-cw)"
                  strokeWidth="1.5"
                  fill="transparent"
                  strokeDasharray="40 180 20 180"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Counter-Clockwise Ring */}
            <motion.div
              className="absolute inset-[6px]"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              <svg className="w-full h-full opacity-60 drop-shadow-[0_0_6px_rgba(20,184,166,0.3)]" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="gradient-ccw" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="50%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  stroke="url(#gradient-ccw)"
                  strokeWidth="1"
                  fill="transparent"
                  strokeDasharray="60 140 30 140"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          </div>

          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-cyber-400/30 rounded-full blur-3xl" />

          {/* Image container with gradient border */}
          <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-br from-primary via-ai-400 to-cyber-400">
            <div className="w-full h-full rounded-full overflow-hidden bg-background p-2">
              <Image
                src="/vishal-profile.png"
                alt="Vishal Patel - AI/ML Engineer"
                width={400}
                height={400}
                className="w-full h-full object-cover rounded-full"
                priority
              />
            </div>
          </div>

          {/* Floating particles around image */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/60 rounded-full"
              style={{
                top: `${20 + Math.sin(i * Math.PI / 3) * 40}%`,
                left: `${50 + Math.cos(i * Math.PI / 3) * 45}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Status indicator */}
      <motion.div
        className="absolute bottom-8 right-8 z-20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        <div className="relative">
          <div className="w-6 h-6 bg-green-500 rounded-full border-4 border-background" />
          <motion.div
            className="absolute inset-0 bg-green-500 rounded-full"
            animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  );
}
