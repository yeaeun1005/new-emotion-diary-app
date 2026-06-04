"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScroll() {
  return (
    <div className="flex flex-col overflow-hidden relative">
      {/* Subtle ocean ambient glow behind the scroll card */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[900px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(34,211,238,0.08) 0%, rgba(79,143,255,0.05) 40%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <ContainerScroll
        titleComponent={
          <div className="space-y-5">
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/[0.06]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-cyan-400"
              >
                <path
                  d="M8 2C4.5 5 2 8 4 11C6 14 10 14 12 11C14 8 11.5 5 8 2Z"
                  fill="currentColor"
                  fillOpacity="0.3"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-xs font-medium tracking-wide text-cyan-300/80">
                감정 다이어리 미리보기
              </span>
            </div>

            {/* Main heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              매일 기록하는 나의 감정,
              <br />
              <span className="gradient-text text-4xl sm:text-5xl md:text-[4rem] leading-[1.15]">
                AI가 읽어주는 마음의 파도
              </span>
            </h2>

            {/* Subtitle */}
            <p className="max-w-2xl mx-auto text-base md:text-lg text-zinc-400 leading-relaxed">
              하루의 감정을 일기로 기록하면, 감정 흐름을 자동 분석하고
              <br className="hidden md:block" />
              나만의 감정 바다 지도를 완성해 줍니다.
            </p>
          </div>
        }
      >
        {/* Dashboard mockup image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/emotion-dashboard.png"
          alt="마음바다탐험대 감정 분석 대시보드 — 감정 캘린더, 트렌드 차트, 일기 목록"
          className="mx-auto rounded-2xl object-cover h-full w-full object-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
