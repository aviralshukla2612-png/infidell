'use client';

import React, { useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';

export function EVerifyBadge() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <aside
      aria-label="E-Verify Employer Participation"
      className="everify-widget fixed left-0 top-1/2 -translate-y-1/2 z-40 select-none"
    >
      {/* Pinned Upper-Left E-Verify Card */}
      <button
        type="button"
        onClick={() => setShowInfo((prev) => !prev)}
        aria-expanded={showInfo}
        aria-label="E-Verify — We E-Verify Employment"
        className="everify-card group relative block text-left rounded-r-2xl bg-[#070D10]/95 dark:bg-[#070D10]/95 backdrop-blur-md border border-l-0 border-[#203536] shadow-[0_10px_30px_rgba(0,213,223,0.14)] hover:border-[#00D5DF]/60 hover:shadow-[0_12px_34px_rgba(0,213,223,0.25)] transition-all duration-300 hover:pl-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#087FCB] dark:focus:ring-[#00D5DF] overflow-hidden"
      >
        {/* Top Infidell Brand Gradient Accent Stripe */}
        <div
          className="h-[3.5px] w-full bg-gradient-to-r from-[#102B50] via-[#087FCB] to-[#00D5DF]"
          aria-hidden="true"
        />

        {/* Badge Content */}
        <div className="px-3.5 py-2.5 sm:px-4 sm:py-3">
          {/* Header Row: Stylized Brand Bars + E-Verify + Active Cyan Dot */}
          <div className="flex items-center gap-2">
            {/* Stylized E-Verify Stair-Step Bars in Brand Cyan/Blue */}
            <svg
              width="16"
              height="14"
              viewBox="0 0 16 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="everify-bars shrink-0 text-[#00D5DF]"
            >
              <rect x="8" y="0.5" width="8" height="2.6" rx="1.3" fill="currentColor" />
              <rect x="4" y="5.7" width="12" height="2.6" rx="1.3" fill="currentColor" opacity="0.85" />
              <rect x="0" y="10.9" width="16" height="2.6" rx="1.3" fill="currentColor" opacity="0.7" />
            </svg>

            <span className="everify-title text-[16px] sm:text-[18px] font-extrabold tracking-tight leading-none text-white">
              E-Verify
            </span>

            {/* Active Brand Cyan Verification Dot */}
            <span className="relative flex h-2.5 w-2.5 ml-0.5 shrink-0" aria-hidden="true">
              <span className="everify-dot-ping animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D5DF] opacity-65" />
              <span className="everify-dot relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00D5DF]" />
            </span>
          </div>

          {/* Subtitle: Two Lines Matching Reference */}
          <div className="everify-subtitle mt-1.5 text-[11px] sm:text-[12px] font-medium leading-[1.3] tracking-[-0.01em] text-[#A5B2B3]">
            We E-Verify
            <br />
            Employment
          </div>
        </div>
      </button>

      {/* Expanded Compliance Info Popover (Opens to the Right without shifting badge) */}
      {showInfo && (
        <div
          role="dialog"
          aria-label="E-Verify Employment Verification Details"
          className="everify-popover absolute left-full top-1/2 -translate-y-1/2 ml-3 w-72 sm:w-80 rounded-2xl bg-[#070D10]/95 backdrop-blur-md border border-[#203536] shadow-[0_14px_40px_rgba(0,0,0,0.4)] overflow-hidden animate-fadeIn"
        >
          {/* Top Infidell Gradient Bar */}
          <div className="h-[3.5px] w-full bg-gradient-to-r from-[#102B50] via-[#087FCB] to-[#00D5DF]" />

          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="everify-bars w-4 h-4 shrink-0 text-[#00D5DF]" />
                <span className="everify-title text-xs font-bold uppercase tracking-wider text-white">
                  Official E-Verify Employer
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowInfo(false)}
                aria-label="Close E-Verify information"
                className="p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer text-neutral-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="everify-subtitle text-xs leading-relaxed text-[#A5B2B3]">
              Infidell Technology participates in the U.S. Department of Homeland Security&apos;s{' '}
              <strong className="everify-title text-white">E-Verify®</strong> program to electronically
              confirm the employment eligibility of all newly hired employees in the United States.
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
