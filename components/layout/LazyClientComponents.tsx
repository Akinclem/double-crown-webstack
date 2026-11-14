"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const BackToTop = dynamic(
  () => import("@/components/ui/BackToTop").then((m) => m.BackToTop),
  { ssr: false }
);
const ChatWidget = dynamic(
  () => import("@/components/ChatWidget").then((m) => m.ChatWidget),
  { ssr: false }
);

export function LazyClientComponents() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    const activate = () => {
      if (mounted) setReady(true);
    };

    const timer = window.setTimeout(activate, 2800);
    const events = ["scroll", "pointerdown", "keydown"] as const;
    events.forEach((evt) => window.addEventListener(evt, activate, { once: true, passive: true }));

    return () => {
      mounted = false;
      window.clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, activate));
    };
  }, []);

  if (!ready) return null;

  return (
    <>
      <BackToTop />
      <ChatWidget />
    </>
  );
}
