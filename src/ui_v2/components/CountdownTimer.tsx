"use client";
import React, { useState, useEffect } from "react";
import { CountdownTime } from "../types";
import { CARNIVAL_METADATA } from "../data/carnivalData";

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date(CARNIVAL_METADATA.targetDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60),
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days, igboLabel: "Ụbọchị" },
    { label: "Hours", value: timeLeft.hours, igboLabel: "Awa" },
    { label: "Minutes", value: timeLeft.minutes, igboLabel: "Nkeji" },
    { label: "Seconds", value: timeLeft.seconds, igboLabel: "Sẹkọnd" },
  ];

  return (
    <div className="relative mx-auto my-6 max-w-4xl rounded-2xl border border-[#E8B923]/30 bg-black/40 p-6 backdrop-blur-md shadow-2xl shadow-[#E8B923]/10 transition-all hover:border-[#E8B923]/60">
      {/* Top Banner Tag */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E8B923]/20 pb-3">
        <div className="flex items-center space-x-2">
          <span className="inline-block h-2.5 w-2.5 animate-ping rounded-full bg-[#E8B923]"></span>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#E8B923]">
            Official Countdown to Grand Opening
          </span>
        </div>
        <span className="rounded-full bg-[#E8B923]/10 px-3 py-1 text-xs font-medium text-amber-200 border border-[#E8B923]/20">
          {CARNIVAL_METADATA.hostCity}
        </span>
      </div>

      {/* Countdown Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {timeUnits.map((unit) => (
          <div
            key={unit.label}
            className="group relative flex flex-col items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-stone-900/80 to-black/90 p-4 transition-transform duration-300 hover:-translate-y-1 hover:border-[#E8B923]/50 hover:shadow-lg hover:shadow-[#E8B923]/20"
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-[#E8B923]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>

            <span className="font-serif text-3xl font-extrabold tracking-tight text-amber-100 sm:text-5xl drop-shadow-[0_2px_10px_rgba(232,185,35,0.3)]">
              {String(unit.value).padStart(2, "0")}
            </span>

            <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#E8B923]">
              {unit.label}
            </span>
            <span className="text-[10px] italic text-amber-200/50">
              ({unit.igboLabel})
            </span>
          </div>
        ))}
      </div>

      {/* Inspirational Footer Statement */}
      <div className="mt-4 pt-3 text-center">
        <p className="text-xs italic text-amber-100/80 sm:text-sm">
          "Igbo Kwezuenu! Bringing together 50+ million Igbo sons, daughters,
          and friends of Igbo land across the 7 continents."
        </p>
      </div>
    </div>
  );
};
