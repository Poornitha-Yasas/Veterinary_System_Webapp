import React, { useId } from "react";

/**
 * BlueCross Veterinary Hospital — Crisp Vector Brand Emblem
 * Replaces all raster PNG clinic logos across Dashboard, Login, Topbar & Prescriptions.
 */
export function BlueCrossLogo({ size, className = "", style }) {
  const uid = useId().replace(/:/g, "");
  const gradBg = `vet-grad-bg-${uid}`;
  const gradCross = `vet-grad-cross-${uid}`;
  const gradRing = `vet-grad-ring-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      style={style}
      role="img"
      aria-label="BlueCross Veterinary Hospital Logo"
    >
      <defs>
        <linearGradient id={gradBg} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="52%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id={gradCross} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient id={gradRing} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Rounded clinical emblem base */}
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="16"
        fill={`url(#${gradBg})`}
        stroke={`url(#${gradRing})`}
        strokeWidth="2"
      />

      {/* Subtle diagonal glass sheen */}
      <path
        d="M19 5 H45 A14 14 0 0 1 59 19 V26 C44 22 26 26 5 34 V19 A14 14 0 0 1 19 5 Z"
        fill="#ffffff"
        fillOpacity="0.09"
      />

      {/* Rounded Veterinary Medical Cross */}
      <path
        d="M25.5 13 H38.5 A3.5 3.5 0 0 1 42 16.5 V22 H47.5 A3.5 3.5 0 0 1 51 25.5 V38.5 A3.5 3.5 0 0 1 47.5 42 H42 V47.5 A3.5 3.5 0 0 1 38.5 51 H25.5 A3.5 3.5 0 0 1 22 47.5 V42 H16.5 A3.5 3.5 0 0 1 13 38.5 V25.5 A3.5 3.5 0 0 1 16.5 22 H22 V16.5 A3.5 3.5 0 0 1 25.5 13 Z"
        fill={`url(#${gradCross})`}
      />

      {/* Stylized Veterinary Paw Emblem inside the cross */}
      <g fill="#1d4ed8">
        {/* Main pad */}
        <path d="M32 32.5 C28.6 32.5 26 35.4 26 38.1 C26 40 27.6 41.2 29.5 41.2 C30.6 41.2 31.3 40.7 32 40.7 C32.7 40.7 33.4 41.2 34.5 41.2 C36.4 41.2 38 40 38 38.1 C38 35.4 35.4 32.5 32 32.5 Z" />
        {/* Four toe beans */}
        <ellipse cx="24.2" cy="30.6" rx="2.3" ry="3" transform="rotate(-18 24.2 30.6)" />
        <ellipse cx="29.3" cy="27.2" rx="2.3" ry="3.1" transform="rotate(-6 29.3 27.2)" />
        <ellipse cx="34.7" cy="27.2" rx="2.3" ry="3.1" transform="rotate(6 34.7 27.2)" />
        <ellipse cx="39.8" cy="30.6" rx="2.3" ry="3" transform="rotate(18 39.8 30.6)" />
      </g>
    </svg>
  );
}

/**
 * Modern Vector Clinical Billing Illustration
 * Replaces the legacy Calculation.jpg clip-art on the Payment form.
 */
export function BillingBannerSvg({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const gradCard = `vet-bill-card-${uid}`;
  const gradAccent = `vet-bill-accent-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 360 112"
      className={className}
      role="img"
      aria-label="Veterinary Consultation Billing Overview"
      style={{ width: "100%", height: "auto", maxHeight: "96px", display: "block" }}
    >
      <defs>
        <linearGradient id={gradCard} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f2340" />
          <stop offset="100%" stopColor="#16345e" />
        </linearGradient>
        <linearGradient id={gradAccent} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      <rect
        x="1"
        y="1"
        width="358"
        height="110"
        rx="12"
        fill={`url(#${gradCard})`}
        stroke="#274b7a"
        strokeWidth="1.5"
      />

      {/* Subtle ambient glow circles */}
      <circle cx="310" cy="24" r="42" fill="#38bdf8" fillOpacity="0.12" />
      <circle cx="48" cy="96" r="36" fill="#2563eb" fillOpacity="0.16" />

      {/* Stylized Invoice / Receipt Card */}
      <g transform="translate(24, 18)">
        <rect
          x="0"
          y="0"
          width="64"
          height="76"
          rx="10"
          fill="#0b172a"
          stroke="#38bdf8"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <rect x="10" y="13" width="28" height="5" rx="2.5" fill="#38bdf8" />
        <rect x="10" y="25" width="44" height="4" rx="2" fill="#64748b" fillOpacity="0.7" />
        <rect x="10" y="35" width="36" height="4" rx="2" fill="#64748b" fillOpacity="0.5" />
        <line x1="10" y1="48" x2="54" y2="48" stroke="#1e3a5f" strokeWidth="1.5" />
        <rect x="10" y="55" width="20" height="7" rx="3.5" fill={`url(#${gradAccent})`} />
        <circle cx="47" cy="58.5" r="7" fill="#10b981" fillOpacity="0.22" stroke="#34d399" strokeWidth="1.4" />
        <path d="M43.8 58.6 L46 60.8 L50.4 56.2" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Center ECG & Billing Status Visualization */}
      <g transform="translate(106, 20)">
        <rect x="0" y="0" width="136" height="22" rx="11" fill="#10294a" stroke="#2c5385" strokeWidth="1" />
        <circle cx="14" cy="11" r="4" fill="#34d399" />
        <text x="24" y="14.5" fill="#bae6fd" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontSize="10.5" fontWeight="700">
          CLINIC BILLING DESK
        </text>

        <path
          d="M2 50 H44 L52 38 L61 62 L70 30 L78 56 L86 50 H136"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="2" y="72" fill="#8ea6c4" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
          Instant Receipt &amp; Standard Consultation Fee
        </text>
      </g>

      {/* Right Shield / Card Badge */}
      <g transform="translate(274, 24)">
        <rect
          x="0"
          y="0"
          width="62"
          height="64"
          rx="14"
          fill={`url(#${gradAccent})`}
          fillOpacity="0.16"
          stroke="#38bdf8"
          strokeOpacity="0.5"
          strokeWidth="1.4"
        />
        <path
          d="M27 16 H35 V26 H45 V34 H35 V44 H27 V34 H17 V26 H27 Z"
          fill="#38bdf8"
        />
        <text x="31" y="56" textAnchor="middle" fill="#e0f2fe" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontSize="8.5" fontWeight="700">
          VERIFIED
        </text>
      </g>
    </svg>
  );
}
