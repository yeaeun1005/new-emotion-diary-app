"use client";

export function Navbar() {
  return (
    <nav
      id="navbar"
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* ── Left: Logo ── */}
        <a href="/" className="flex items-center gap-3 group">
          {/* Logo icon */}
          <div className="relative w-10 h-10 shrink-0">
            <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
              <circle
                cx="20"
                cy="20"
                r="18"
                fill="url(#navLogoGrad)"
                fillOpacity="0.15"
                className="transition-all duration-300 group-hover:fill-opacity-25"
              />
              <path
                d="M12 24C14 18 17 20 20 14C23 20 26 18 28 24"
                stroke="url(#navLogoStroke)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="20" cy="16" r="3" fill="#22d3ee" fillOpacity="0.6" />
              <defs>
                <linearGradient id="navLogoGrad" x1="2" y1="2" x2="38" y2="38">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#a78bfa" />
                </linearGradient>
                <linearGradient id="navLogoStroke" x1="12" y1="14" x2="28" y2="24">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#4f8fff" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          {/* Logo text */}
          <span className="text-lg font-bold tracking-tight">
            <span className="gradient-text">마음바다</span>
            <span className="text-zinc-300">탐험대</span>
          </span>
        </a>

        {/* ── Right: CTA Button ── */}
        <a
          href="#cta"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            background: "linear-gradient(135deg, #4f8fff, #a78bfa)",
            boxShadow: "0 4px 20px -4px rgba(79,143,255,0.4)",
          }}
        >
          <span>시작하기</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M4 10H16M16 10L11 5M16 10L11 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </nav>
  );
}
