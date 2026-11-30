'use client';

import React, { useState } from 'react';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
  linkedInUrl?: string;
}

export function WhatsAppButton({
  phoneNumber = '919825012345',
  defaultMessage = 'Hello Infidell Team, I would like to inquire about your recruitment and career services.',
  linkedInUrl = 'https://www.linkedin.com/company/infidell-technology/home/'
}: WhatsAppButtonProps) {
  const [hoveredButton, setHoveredButton] = useState<'whatsapp' | 'linkedin' | null>(null);

  const encodedMessage = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <aside
      aria-label="Quick Connect Channels"
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-3 select-none"
    >
      {/* 1. WhatsApp Floating Action Button */}
      <div className="relative flex items-center">
        {/* Tooltip on Desktop Hover */}
        {hoveredButton === 'whatsapp' && (
          <div
            role="tooltip"
            className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#0C1517] border border-[#203536] text-white text-xs font-medium shadow-xl whitespace-nowrap pointer-events-none hidden sm:block animate-fadeIn"
          >
            <span>Chat on WhatsApp</span>
          </div>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Infidell on WhatsApp"
          onMouseEnter={() => setHoveredButton('whatsapp')}
          onMouseLeave={() => setHoveredButton(null)}
          className="group relative flex items-center justify-center bg-[#25D366] hover:bg-[#20ba5a] text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_36px_rgba(37,211,102,0.65)] transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-black cursor-pointer"
        >
          {/* Subtle Radar Pulse Ring */}
          <span
            className="absolute -inset-1 rounded-full bg-[#25D366]/35 animate-ping pointer-events-none will-change-transform"
            aria-hidden="true"
          />

          {/* Official WhatsApp Vector Logo */}
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-current shrink-0 transform transition-transform duration-300 group-hover:scale-110"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>
      </div>

      {/* 2. LinkedIn Floating Action Button (Stacked below WhatsApp as in screenshot) */}
      <div className="relative flex items-center">
        {/* Tooltip on Desktop Hover */}
        {hoveredButton === 'linkedin' && (
          <div
            role="tooltip"
            className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#0C1517] border border-[#203536] text-white text-xs font-medium shadow-xl whitespace-nowrap pointer-events-none hidden sm:block animate-fadeIn"
          >
            <span>Follow on LinkedIn</span>
          </div>
        )}

        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Infidell on LinkedIn"
          onMouseEnter={() => setHoveredButton('linkedin')}
          onMouseLeave={() => setHoveredButton(null)}
          className="group relative flex items-center justify-center bg-[#0A66C2] hover:bg-[#084e96] text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-[0_8px_30px_rgba(10,102,194,0.45)] hover:shadow-[0_12px_36px_rgba(10,102,194,0.65)] transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:ring-offset-2 focus:ring-offset-black cursor-pointer"
        >
          {/* Official LinkedIn In Vector Logo */}
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current shrink-0 transform transition-transform duration-300 group-hover:scale-110"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
