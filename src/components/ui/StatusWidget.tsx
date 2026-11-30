"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/contexts/LanguageContext";

export function StatusWidget() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      // Istanbul, Turkey is in UTC+3 (same as Riyadh, KSA)
      const date = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/Istanbul',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(date));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const { isRTL, lang } = useLang();

  return (
    <div className={`fixed bottom-5 ${isRTL ? "left-6" : "right-6"} z-40 hidden 2xl:flex items-center gap-3.5 bg-surface border border-border py-2 px-3.5 shadow-xl`}>
      <div className="flex items-center gap-2">
        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        <span className="text-xs font-mono uppercase tracking-widest text-foreground">
          {lang === "ar" ? "متاح" : lang === "tr" ? "Müsait" : "Available"}
        </span>
      </div>
      <div className="w-px h-4 bg-border" />
      <div className="text-xs font-mono tracking-widest text-muted-foreground uppercase flex gap-2 tabular-nums">
        <span>{lang === "ar" ? "إسطنبول، تركيا" : lang === "tr" ? "İstanbul, TR" : "Istanbul, TR"}</span>
        <span className="text-foreground">{time}</span>
      </div>
    </div>
  );
}
