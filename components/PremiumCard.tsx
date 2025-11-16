import { motion } from "framer-motion";

export default function PremiumCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative p-6 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-xl overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-emerald-400/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
