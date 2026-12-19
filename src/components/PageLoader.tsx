"use client";

import { useEffect, useState } from "react";

export function PayerMdSpinner({ size = 64 }: { size?: number }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div
        className="relative flex items-center justify-center"
        style={{ width: size + 24, height: size + 24 }}
      >
        {/* Outer rotating CureMD-style arc ring */}
        <svg
          className="absolute inset-0 w-full h-full animate-ring-spin"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="#E2EBF2"
            strokeWidth="3"
          />
          <path
            d="M50 4 A46 46 0 0 1 96 50"
            stroke="url(#payermdRingGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="payermdRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066CC" />
              <stop offset="55%" stopColor="#00A3A6" />
              <stop offset="100%" stopColor="#14C4C0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Rotating PayerMD Emblem Mark */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          className="animate-logo-spin drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pmdCobalt" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066CC" />
              <stop offset="100%" stopColor="#002657" />
            </linearGradient>
            <linearGradient id="pmdTeal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14C4C0" />
              <stop offset="100%" stopColor="#00A3A6" />
            </linearGradient>
          </defs>
          {/* Outer stylized medical shield/orbit ribbon */}
          <path
            d="M40 8C57.673 8 72 22.327 72 40C72 48.2 68.9 55.68 63.8 61.34"
            stroke="url(#pmdCobalt)"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M40 72C22.327 72 8 57.673 8 40C8 31.8 11.1 24.32 16.2 18.66"
            stroke="url(#pmdTeal)"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          {/* Inner medical cross */}
          <rect x="35.5" y="25" width="9" height="30" rx="2.5" fill="#002657" />
          <rect x="25" y="35.5" width="30" height="9" rx="2.5" fill="#00A3A6" />
        </svg>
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
      // Fallback safety so loader never blocks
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
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-350 ${fading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
    >
      <PayerMdSpinner size={60} />
    </div>
  );
}

