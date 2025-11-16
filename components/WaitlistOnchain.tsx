"use client";

import { useState } from "react";
import { ConnectButton } from "@coinbase/onchainkit/wallet";
import { transaction, TransactionButton } from "@coinbase/onchainkit/transaction";
import { base } from "viem/chains";
import { parseAbi } from "viem";

const CONTRACT_ADDRESS =
  "0xcDE56e7fa8235552960C625E3115De123ED4EB92"; // ganti jika kontrak berubah

export default function WaitlistOnchain() {
  const [joined, setJoined] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6 p-6 text-white">
      <h1 className="text-3xl font-bold">🚀 Dollar On-Chain Waitlist</h1>
      <p className="text-center opacity-80 max-w-sm">
        Join waitlist on-chain di Base. Wallet kamu akan tercatat langsung di smart contract.
      </p>

      <ConnectButton />

      <TransactionButton
        disabled={joined}
        chainId={base.id}
        className="bg-blue-500 px-6 py-3 rounded-xl text-white font-semibold"
        tx={{
          to: CONTRACT_ADDRESS,
          abi: parseAbi(["function join()"]),
          functionName: "join",
        }}
        onSuccess={() => setJoined(true)}
      >
        {joined ? "✔ Kamu sudah join" : "Join On-Chain Waitlist"}
      </TransactionButton>
    </div>
  );
}
