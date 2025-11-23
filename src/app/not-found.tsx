"use client";

import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-neutral-950 text-neutral-50">

      {/* Animated Background Gradient Spotlights */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">

        {/* Animated 404 with stagger effect */}
        <div className="flex items-center justify-center overflow-hidden">
          {["4", "0", "4"].map((char, index) => (
            <motion.span
              key={index}
              className="text-[12rem] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-neutral-200 to-neutral-600 opacity-80 select-none"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 0.8 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.6, -0.05, 0.01, 0.99],
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Animated Divider */}
        <motion.div
          className="h-px w-24 bg-linear-to-r from-transparent via-neutral-700 to-transparent my-8"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 96, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Animated Message */}
        <motion.h2
          className="text-3xl font-light tracking-wide mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Page Not Found
        </motion.h2>

        <motion.p
          className="text-neutral-400 max-w-md mb-10 font-light leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </motion.p>

        {/* Animated Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <motion.a
            href="/"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-medium tracking-wide transition-all duration-300 ease-out border border-neutral-800 rounded-full hover:bg-neutral-100 hover:text-neutral-950 hover:border-transparent overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Button Shine Effect */}
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-transparent via-neutral-100/10 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />

            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Return Home
          </motion.a>
        </motion.div>
      </div>

      {/* Animated Footer */}
      <motion.div
        className="absolute bottom-10 text-xs text-neutral-700 font-mono tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        ERR_CODE: 0x404_NOT_FOUND
      </motion.div>

      {/* Floating Particles Effect (Optional) */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-neutral-500/30 rounded-full"
          style={{
            left: `${ Math.random() * 100 }%`,
            top: `${ Math.random() * 100 }%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}