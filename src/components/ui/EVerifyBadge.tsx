'use client';

import React, { useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';

export function EVerifyBadge() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <aside
      aria-label="E-Verify Employer Participation"
      className="everify-widget fixed left-0 bottom-6 sm:bottom-8 z-40 select-none"
    >
      {/* Expanded Compliance Info Popover */}
      {showInfo && (
        <div
          role="dialog"
          aria-label="E-Verify Employment Verification Details"
          className="mb-2.5 ml-3 w-72 sm:w-80 rounded-2xl bg-white border border-slate-200 shadow-[0_14px_40px_rgba(16,43,80,0.22)] overflow-hidden animate-fadeIn"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          {/* Top Flag Accent Bar */}
          <div className="flex h-1 w-full">
            <span className="w-1/3" style={{ backgroundColor: '#265196' }} />
            <span className="w-1/3" style={{ backgroundColor: '#FFFFFF' }} />
            <span className="w-1/3" style={{ backgroundColor: '#C4362C' }} />
          </div>

          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: '#265196' }} />
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: '#265196' }}
                >
                  Official E-Verify Employer
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowInfo(false)}
                aria-label="Close E-Verify information"
                className="p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                style={{ color: '#475569' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: '#334155' }}>
              Infidell Technology participates in the U.S. Department of Homeland Security&apos;s{' '}
              <strong style={{ color: '#0F172A' }}>E-Verify®</strong> program to electronically confirm
              the employment eligibility of all newly hired employees in the United States.
            </p>
          </div>
        </div>
      )}

      {/* Pinned Left-Edge E-Verify Card */}
      <button
        type="button"
        onClick={() => setShowInfo((prev) => !prev)}
        aria-expanded={showInfo}
        aria-label="E-Verify — We E-Verify Employment"
        className="everify-card group relative block text-left rounded-r-2xl border border-l-0 border-slate-200/90 shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:shadow-[0_12px_34px_rgba(38,81,150,0.28)] transition-all duration-300 hover:pl-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#265196] overflow-hidden"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        {/* Top 3-Segment US Accent Stripe (Blue / White / Red) */}
        <div className="flex h-[4px] w-full" aria-hidden="true">
          <span className="w-[34%]" style={{ backgroundColor: '#265196' }} />
          <span className="w-[32%]" style={{ backgroundColor: '#FFFFFF' }} />
          <span className="w-[34%]" style={{ backgroundColor: '#C4362C' }} />
        </div>

        {/* Badge Content */}
        <div className="px-3.5 py-2.5 sm:px-4 sm:py-3">
          {/* Header Row: Stylized Red Bars + Blue E-Verify + Green Status Dot */}
          <div className="flex items-center gap-2">
            {/* Stylized E-Verify Red Stair-Step Bars */}
            <svg
              width="16"
              height="14"
              viewBox="0 0 16 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="8" y="0.5" width="8" height="2.6" rx="1.3" fill="#C4362C" />
              <rect x="4" y="5.7" width="12" height="2.6" rx="1.3" fill="#C4362C" />
              <rect x="0" y="10.9" width="16" height="2.6" rx="1.3" fill="#C4362C" />
            </svg>

            <span
              className="text-[17px] sm:text-[19px] font-extrabold tracking-tight leading-none"
              style={{ color: '#234E96' }}
            >
              E-Verify
            </span>

            {/* Active Green Verification Dot */}
            <span className="relative flex h-2.5 w-2.5 ml-0.5 shrink-0" aria-hidden="true">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ backgroundColor: '#4EB677' }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: '#4EB677' }}
              />
            </span>
          </div>

          {/* Subtitle: Two Lines Matching Reference */}
          <div
            className="mt-1.5 text-[11.5px] sm:text-[12.5px] font-medium leading-[1.3] tracking-[-0.01em]"
            style={{ color: '#475569' }}
          >
            We E-Verify
            <br />
            Employment
          </div>
        </div>
      </button>
    </aside>
  );
}
