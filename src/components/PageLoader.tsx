"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function PayerMdSpinner({ size = 56 }: { size?: number }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div
        className="relative flex items-center justify-center"
        style={{ width: size + 28, height: size + 28 }}
      >
        {/* Outer rotating CureMD-style arc ring */}
        <svg
          className="absolute inset-0 w-full h-full animate-ring-spin"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="46" stroke="#E2EBF2" strokeWidth="3" />
          <path
            d="M50 4 A46 46 0 0 1 96 50"
            stroke="url(#payermdRingGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="payermdRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#005BB5" />
              <stop offset="55%" stopColor="#00767A" />
              <stop offset="100%" stopColor="#14C4C0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Rotating PayerMD Icon */}
        <Image
          src="/images/payermd-icon.png"
          alt="PayerMD"
          width={size}
          height={size}
          priority
          className="animate-logo-spin object-contain drop-shadow-sm"
        />
      </div>

      <div className="flex items-center gap-0.5 text-lg font-extrabold tracking-tight">
        <span className="text-navy">Payer</span>
        <span className="text-teal">MD</span>
      </div>
    </div>
  );
}

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let minTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;

    const hide = () => {
      setFading(true);
      removeTimer = setTimeout(() => setVisible(false), 380);
    };

    const onReady = () => {
      minTimer = setTimeout(hide, 380);
    };

    if (document.readyState === "complete") {
      onReady();
    } else {
      window.addEventListener("load", onReady, { once: true });
      minTimer = setTimeout(hide, 1200);
    }

    return () => {
      window.removeEventListener("load", onReady);
      clearTimeout(minTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading PayerMD"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-350 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <PayerMdSpinner size={52} />
    </div>
  );
}
