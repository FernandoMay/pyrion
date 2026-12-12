import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { PyrionProvider } from "@/lib/store";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PYRION — AI Skill Evolution",
  description:
    "Diagnostica tu nivel de madurez en IA, recibe una ruta personalizada y demuestra tu avance con misiones reales.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-white">
        <PyrionProvider>{children}</PyrionProvider>
      </body>
    </html>
  );
}
