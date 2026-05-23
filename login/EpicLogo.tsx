"use client";

export function EpicLogo() {
  return (
    <div className="flex justify-center mb-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/epic-logo.png"
        alt="Epic Games"
        width={88}
        height={100}
        className="h-[80px] w-auto object-contain"
        draggable={false}
      />
    </div>
  );
}
