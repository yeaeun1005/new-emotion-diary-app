"use client";

import { useEffect, useState, useRef } from "react";

/* ─────────── Animated Bubble Background ─────────── */
function Bubbles() {
  const bubbles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: 4 + Math.random() * 18,
    duration: 10 + Math.random() * 20,
    delay: Math.random() * 15,
    opacity: 0.15 + Math.random() * 0.25,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble"
          style={{
            left: b.left,
            bottom: "-10%",
            width: `${b.size}px`,
            height: `${b.size}px`,
            opacity: b.opacity,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────── Animated Counter ─────────── */
function AnimatedCounter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const step = Math.ceil(end / 60);
          const interval = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(interval);
            } else {
              setCount(start);
            }
          }, 25);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-sm text-zinc-400">{label}</div>
    </div>
  );
}

/* ─────────── Section Reveal Wrapper ─────────── */
function RevealSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {children}
    </div>
  );
}

/* ─────────── Wave SVG ─────────── */
function WaveSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M0,40 C360,120 720,0 1080,60 C1260,90 1380,30 1440,50 L1440,120 L0,120 Z"
        fill="url(#waveGrad)"
        fillOpacity="0.08"
      />
      <defs>
        <linearGradient id="waveGrad" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#4f8fff" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─────────── Service Card Icons ─────────── */
const serviceData = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="url(#g1)" strokeWidth="2" />
        <path d="M14 20C14 16.6863 16.6863 14 20 14C23.3137 14 26 16.6863 26 20" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 25C13.5 21 16.5 18 20 18C23.5 18 26.5 21 28 25" stroke="#4f8fff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="22" r="3" fill="#a78bfa" fillOpacity="0.6" />
        <defs><linearGradient id="g1" x1="2" y1="2" x2="38" y2="38"><stop stopColor="#22d3ee"/><stop offset="1" stopColor="#a78bfa"/></linearGradient></defs>
      </svg>
    ),
    title: "감정 다이브",
    desc: "AI가 당신의 감정을 깊이 탐색하고, 숨겨진 패턴을 발견합니다. 마음속 깊은 바다에서 진짜 나를 만나보세요.",
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M8 28C12 20 16 24 20 16C24 8 28 20 32 12" stroke="url(#g2)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="8" cy="28" r="2.5" fill="#f472b6" />
        <circle cx="20" cy="16" r="2.5" fill="#a78bfa" />
        <circle cx="32" cy="12" r="2.5" fill="#22d3ee" />
        <defs><linearGradient id="g2" x1="8" y1="28" x2="32" y2="12"><stop stopColor="#f472b6"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
      </svg>
    ),
    title: "감정 파도 리포트",
    desc: "일상의 감정 흐름을 시각화하여 파도 리포트로 제공합니다. 나의 감정 패턴을 한눈에 파악하세요.",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 6L23 14H31L25 19L27 27L20 23L13 27L15 19L9 14H17L20 6Z" stroke="url(#g3)" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="20" cy="18" r="4" fill="#4f8fff" fillOpacity="0.4" />
        <defs><linearGradient id="g3" x1="9" y1="6" x2="31" y2="27"><stop stopColor="#4f8fff"/><stop offset="1" stopColor="#f472b6"/></linearGradient></defs>
      </svg>
    ),
    title: "마음 항해 가이드",
    desc: "AI 가이드가 맞춤형 마음 케어 루틴을 추천합니다. 매일 작은 실천으로 마음의 바다를 평온하게 만들어요.",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="8" y="10" width="24" height="20" rx="4" stroke="url(#g4)" strokeWidth="2" />
        <path d="M14 18H26M14 23H22" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="10" r="4" fill="#f472b6" fillOpacity="0.6" />
        <defs><linearGradient id="g4" x1="8" y1="10" x2="32" y2="30"><stop stopColor="#a78bfa"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
      </svg>
    ),
    title: "마음 일기 분석",
    desc: "일기를 작성하면 AI가 감정을 분석하고 인사이트를 제공합니다. 글쓰기를 통해 마음을 정리하세요.",
    color: "from-pink-500/20 to-purple-500/20",
  },
];

/* ─────────── Main Page Component ─────────── */
export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ━━━━━━━━━━ NAVBAR ━━━━━━━━━━ */}
      <nav
        id="navbar"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrollY > 50 ? "rgba(3, 8, 22, 0.85)" : "transparent",
          backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
          borderBottom: scrollY > 50 ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                <circle cx="20" cy="20" r="18" fill="url(#logoGrad)" fillOpacity="0.15" />
                <path
                  d="M12 24C14 18 17 20 20 14C23 20 26 18 28 24"
                  stroke="url(#logoStroke)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="16" r="3" fill="#22d3ee" fillOpacity="0.6" />
                <defs>
                  <linearGradient id="logoGrad" x1="2" y1="2" x2="38" y2="38">
                    <stop stopColor="#22d3ee" />
                    <stop offset="1" stopColor="#a78bfa" />
                  </linearGradient>
                  <linearGradient id="logoStroke" x1="12" y1="14" x2="28" y2="24">
                    <stop stopColor="#22d3ee" />
                    <stop offset="1" stopColor="#4f8fff" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="gradient-text">마음바다</span>
              <span className="text-zinc-300">탐험대</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">서비스</a>
            <a href="#stats" className="hover:text-white transition-colors">성과</a>
            <a href="#cta" className="hover:text-white transition-colors">시작하기</a>
          </div>
          <a
            href="#cta"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full border border-white/10 text-white/80 hover:bg-white/5 hover:text-white transition-all"
          >
            무료 체험
          </a>
        </div>
      </nav>

      {/* ━━━━━━━━━━ HERO SECTION ━━━━━━━━━━ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Orbs */}
        <div className="orb w-[600px] h-[600px] bg-cyan-500/20 -top-40 -left-40 animate-pulse-glow" />
        <div className="orb w-[500px] h-[500px] bg-purple-500/20 top-20 -right-40 animate-pulse-glow delay-200" style={{ animationDelay: "2s" }} />
        <div className="orb w-[400px] h-[400px] bg-blue-500/15 bottom-20 left-1/3 animate-pulse-glow" style={{ animationDelay: "4s" }} />

        <Bubbles />

        {/* Grid lines background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(79, 143, 255, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(79, 143, 255, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            <span className="text-sm text-zinc-400">AI 기반 감정 탐색 서비스</span>
          </div>

          {/* Heading */}
          <h1 className="animate-fade-up delay-100 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight mb-6" style={{ animationFillMode: "backwards" }}>
            <span className="block text-white">마음의 바다를</span>
            <span className="block gradient-text mt-2">탐험하세요</span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-up delay-300 max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 leading-relaxed mb-10"
            style={{ animationFillMode: "backwards" }}
          >
            AI와 함께 내면의 감정을 깊이 탐색하고, 마음의 파도를 이해하며,
            <br className="hidden md:block" />
            더 나은 나를 만나는 여정을 시작하세요.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-fade-up delay-500 flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animationFillMode: "backwards" }}
          >
            <a href="#cta" className="cta-button">
              <span>탐험 시작하기</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="transition-transform group-hover:translate-x-1"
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
            <a href="#services" className="secondary-button">
              서비스 알아보기
            </a>
          </div>

          {/* Floating decorative elements */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full max-w-3xl" aria-hidden="true">
            <WaveSVG className="w-full h-20" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float-slow">
          <span className="text-xs text-zinc-500 tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-zinc-600 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-zinc-500 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ SERVICES SECTION ━━━━━━━━━━ */}
      <section id="services" className="relative py-32 px-6">
        <div className="orb w-[300px] h-[300px] bg-blue-500/10 top-0 right-0" />

        <div className="max-w-7xl mx-auto">
          <RevealSection className="text-center mb-20">
            <p className="text-sm font-medium tracking-widest uppercase text-cyan-400 mb-4">
              Services
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              마음의 깊이를 <span className="gradient-text-warm">발견하다</span>
            </h2>
            <p className="max-w-2xl mx-auto text-zinc-400 text-lg">
              마음바다탐험대만의 AI 기술로, 당신의 감정 세계를 새로운 시각에서 탐험합니다.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {serviceData.map((service, i) => (
              <RevealSection key={i}>
                <div className="glass-card p-8 md:p-10 h-full group">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{service.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ STATS SECTION ━━━━━━━━━━ */}
      <section id="stats" className="relative py-24 px-6">
        <div className="section-divider max-w-5xl mb-24" />
        <RevealSection>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <AnimatedCounter end={15000} suffix="+" label="탐험 참여자" />
            <AnimatedCounter end={98} suffix="%" label="만족도" />
            <AnimatedCounter end={500000} suffix="+" label="감정 분석 건수" />
            <AnimatedCounter end={42} suffix="개" label="감정 카테고리" />
          </div>
        </RevealSection>
        <div className="section-divider max-w-5xl mt-24" />
      </section>

      {/* ━━━━━━━━━━ HOW IT WORKS ━━━━━━━━━━ */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="orb w-[400px] h-[400px] bg-purple-500/10 bottom-0 left-0" />

        <div className="max-w-5xl mx-auto">
          <RevealSection className="text-center mb-20">
            <p className="text-sm font-medium tracking-widest uppercase text-purple-400 mb-4">
              How It Works
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              3단계로 시작하는 <span className="gradient-text">마음 탐험</span>
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection line */}
            <div
              className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(79,143,255,0.3), rgba(167,139,250,0.3), transparent)",
              }}
              aria-hidden="true"
            />

            {[
              {
                step: "01",
                title: "마음 기록",
                desc: "오늘 하루 느낀 감정을 자유롭게 기록하세요. 글, 음성, 이모지 모두 가능합니다.",
                gradient: "from-cyan-500 to-blue-500",
              },
              {
                step: "02",
                title: "AI 분석",
                desc: "마음바다 AI가 당신의 감정을 깊이 분석하고, 감정의 흐름과 패턴을 파악합니다.",
                gradient: "from-blue-500 to-purple-500",
              },
              {
                step: "03",
                title: "인사이트 발견",
                desc: "맞춤형 인사이트와 케어 가이드로 더 건강한 마음의 항해를 시작하세요.",
                gradient: "from-purple-500 to-pink-500",
              },
            ].map((item, i) => (
              <RevealSection key={i}>
                <div className="text-center relative">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-6 text-white font-bold text-lg shadow-lg`}
                    style={{
                      boxShadow: `0 8px 30px -5px rgba(79, 143, 255, 0.3)`,
                    }}
                  >
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ TESTIMONIAL / QUOTE ━━━━━━━━━━ */}
      <section className="relative py-24 px-6">
        <RevealSection>
          <div className="max-w-3xl mx-auto text-center">
            <div className="glass-card p-10 md:p-14">
              <svg
                className="w-10 h-10 text-cyan-500/40 mx-auto mb-6"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M10 8C5 8 2 12 2 17c0 4 2 7 5 7s4-2 4-4-1-4-3-4c0 0 0-1 1-3s3-3 3-3l-2-2zm16 0c-5 0-8 4-8 9 0 4 2 7 5 7s4-2 4-4-1-4-3-4c0 0 0-1 1-3s3-3 3-3l-2-2z" />
              </svg>
              <p className="text-xl md:text-2xl text-zinc-200 leading-relaxed font-light italic mb-8">
                &ldquo;마음바다탐험대와 함께한 지 한 달, 매일 기록하는 습관이 생기면서
                내 감정을 객관적으로 바라볼 수 있게 되었어요. 마음의 파도가 거세질 때도
                이제는 당황하지 않아요.&rdquo;
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                  J
                </div>
                <div className="text-left">
                  <div className="text-white font-medium text-sm">지민 님</div>
                  <div className="text-zinc-500 text-xs">마음바다 탐험가 · 32일째 항해 중</div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ━━━━━━━━━━ FINAL CTA ━━━━━━━━━━ */}
      <section id="cta" className="relative py-32 px-6 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
          <div className="w-[800px] h-[400px] rounded-full bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 blur-[120px]" />
        </div>

        <Bubbles />

        <RevealSection>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              당신의 마음 바다,
              <br />
              <span className="gradient-text">지금 탐험을 시작하세요</span>
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-xl mx-auto">
              무료로 시작하고, AI와 함께 내면의 깊은 바다를 항해해 보세요.
              당신만의 감정 지도가 완성됩니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button id="start-button" className="cta-button text-lg">
                <span>무료로 시작하기</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10H16M16 10L11 5M16 10L11 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <span className="text-sm text-zinc-500">신용카드 불필요 · 언제든 해지 가능</span>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ━━━━━━━━━━ FOOTER ━━━━━━━━━━ */}
      <footer className="relative border-t border-white/[0.06] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
              <circle cx="20" cy="20" r="18" fill="url(#footerGrad)" fillOpacity="0.15" />
              <path
                d="M12 24C14 18 17 20 20 14C23 20 26 18 28 24"
                stroke="url(#footerStroke)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="footerGrad" x1="2" y1="2" x2="38" y2="38">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#a78bfa" />
                </linearGradient>
                <linearGradient id="footerStroke" x1="12" y1="14" x2="28" y2="24">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#4f8fff" />
                </linearGradient>
              </defs>
            </svg>
            <span className="font-semibold text-zinc-400">마음바다탐험대</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-zinc-300 transition-colors">이용약관</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">고객센터</a>
          </div>
          <p className="text-xs text-zinc-600">
            © 2026 마음바다탐험대. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
