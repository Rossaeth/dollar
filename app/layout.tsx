import "./globals.css";
import MiniKitProvider from "@/components/MiniKitProvider";

export const metadata = {
  title: "Dollar Waitlist",
  description: "On-chain waitlist for Dollar Mini App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gradient-to-b from-[#0e1220] to-[#05070d] text-white min-h-screen">
        <MiniKitProvider>
          {children}
        </MiniKitProvider>
      </body>
    </html>
  );
}
