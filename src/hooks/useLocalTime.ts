"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

function now() {
  try {
    return new Date().toLocaleTimeString("en-GB", { timeZone: site.timezone, hour: "2-digit", minute: "2-digit" });
  } catch {
    return "12:00";
  }
}

/** Live HH:MM in the site's timezone, refreshed every 15s. "--:--" until mounted (no hydration mismatch). */
export function useLocalTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTime(now());
    const id = window.setInterval(() => setTime(now()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}
