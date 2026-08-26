"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { value: 25, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 150, suffix: "+", label: "Team Members" },
];

function useCountUp(
  target: number,
  duration: number = 1800,
  triggered: boolean = false,
) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, triggered]);

  return count;
}

function StatCard({
  value,
  suffix,
  label,
  triggered,
}: StatItem & { triggered: boolean }) {
  const displayValue = useCountUp(value, 1800, triggered);

  return (
    <div className="flex flex-col items-center text-center px-4">
      <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
        {displayValue}
        {suffix}
      </span>
      <span className="mt-2 text-blue-100 text-sm font-medium uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

export default function StatsCounter() {
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full bg-linear-to-r from-blue-900 to-blue-950 py-16 overflow-hidden"
    >
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/bgimage.avif"
          alt="Background Image"
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,transparent_100%)] pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 divide-y-2 md:divide-y-0 md:divide-x divide-blue-500/40">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} triggered={triggered} />
          ))}
        </div>
      </div>
    </section>
  );
}
