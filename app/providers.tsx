"use client";

import { MiniKitProvider } from "@farcaster/minikit";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <MiniKitProvider>{children}</MiniKitProvider>;
}
