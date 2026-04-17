"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const DURATION_MS = 3200;

export function SplashGate({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            aria-hidden
            className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-black overflow-hidden"
          >
            <div className="absolute inset-0 noise pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center gap-5">
              {/* Silhueta do carro (recortada do logo-vertical.png) */}
              <motion.div
                initial={{ scale: 0.15, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  scale: { duration: 1.6, ease: "easeInOut" },
                  opacity: { duration: 0.5, ease: "easeOut" },
                }}
                className="relative h-[60px] w-[240px] overflow-hidden"
                style={{
                  filter: "drop-shadow(0 0 30px rgba(220,38,38,0.35))",
                }}
              >
                <Image
                  src="/logo-vertical.png"
                  alt=""
                  width={1080}
                  height={1920}
                  priority
                  className="absolute left-1/2 -translate-x-1/2"
                  style={{ width: "240px", height: "auto", top: "-147px" }}
                />
              </motion.div>

              {/* Nome */}
              <div className="flex flex-col items-center">
                <motion.h1
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.35, duration: 0.9, ease: "easeOut" }}
                  className="text-4xl text-white tracking-tight leading-none"
                >
                  <span className="font-black">AUTO</span>
                  <span className="font-light">SAMPA</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.85, duration: 0.8, ease: "easeOut" }}
                  className="mt-2 text-[10px] font-light uppercase tracking-[0.45em] text-white/70"
                >
                  Intermediação
                </motion.p>
              </div>
            </div>

            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: (DURATION_MS - 200) / 1000,
                  ease: "easeInOut",
                }}
                className="h-full bg-primary"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
