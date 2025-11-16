"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MiniKit } from "@farcaster/minikit";

export default function ConnectWallet({ onConnected }: { onConnected: (address: string) => void }) {
  const [loading, setLoading] = useState(false);

  const connect = async () => {
    try {
      setLoading(true);

      // Connect via Farcaster Mini App
      const mini = MiniKit();
      const res = await mini?.actions?.signIn();

      if (res?.address) {
        onConnected(res.address);
        setLoading(false);
        return;
      }

      alert("Tidak bisa connect lewat MiniKit. Coba wallet lain.");
      setLoading(false);

    } catch (err) {
      console.error(err);
      alert("Gagal connect wallet");
      setLoading(false);
    }
  };

  return (
    <motion.button
      onClick={connect}
      disabled={loading}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full py-3 text-lg font-semibold rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 shadow-lg hover:opacity-90 active:scale-95 transition"
    >
      {loading ? "Connecting..." : "Connect Wallet"}
    </motion.button>
  );
}
