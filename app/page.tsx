"use client";

import WaitlistOnchain from "../components/WaitlistOnchain";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-black via-[#050510] to-[#0d0d1f] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-extrabold text-white drop-shadow-lg"
          >
            Dollar
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/70 mt-2 text-sm"
          >
            Exclusive On‑Chain Waitlist • Farcaster Mini App Ready
          </motion.p>
        </div>

        {/* Waitlist Component */}
        <WaitlistOnchain />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-10 text-white/30 text-xs"
        >
          Powered by Base • Optimized for Farcaster
        </motion.div>
      </motion.div>
    </main>
  );
}
