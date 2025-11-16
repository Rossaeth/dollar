"use client";

import { MiniKitProvider } from "@farcaster/minikit-react";

export default function MiniKitWrapper({ children }: { children: React.ReactNode }) {
  return <MiniKitProvider>{children}</MiniKitProvider>;
}
