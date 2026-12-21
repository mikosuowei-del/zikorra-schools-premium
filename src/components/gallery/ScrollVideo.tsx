"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollVideo() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.55 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const command = (func: string, args: unknown[] = []) => {
      iframe.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args }),
        "https://www.youtube.com"
      );
    };

    const handleMessage = (event: MessageEvent<string>) => {
      if (event.origin !== "https://www.youtube.com" || event.source !== iframe.contentWindow) return;

      let payload: { event?: string };
      try {
        payload = JSON.parse(event.data) as { event?: string };
      } catch {
        return;
      }

      if (payload.event === "onReady" && active) {
        command("unloadModule", ["captions"]);
        command("playVideo");
        command("unMute");
        command("setVolume", [50]);
        window.setTimeout(() => {
          command("unMute");
          command("setVolume", [50]);
        }, 800);
        window.setTimeout(() => command("unloadModule", ["captions"]), 1500);
      }
    };

    window.addEventListener("message", handleMessage);
    if (active) {
      iframe.src = "https://www.youtube.com/embed/kyb3_CMyWzo?enablejsapi=1&autoplay=1&mute=0&playsinline=1&rel=0&cc_load_policy=0&origin=" + encodeURIComponent(window.location.origin);
    } else if (iframe.src) {
      command("pauseVideo");
    }

    return () => window.removeEventListener("message", handleMessage);
  }, [active]);

  return (
    <div ref={wrapperRef} className="card scroll-video">
      <iframe
        ref={iframeRef}
        width="100%"
        height="100%"
        title="City of London secondary school admissions video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
