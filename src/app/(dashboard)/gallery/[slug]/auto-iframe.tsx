"use client";

import { useRef, useEffect, useState } from "react";

interface AutoIframeProps {
  html: string;
  title: string;
  width: number;
}

export function AutoIframe({ html, title, width }: AutoIframeProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(400);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    function resize() {
      try {
        const doc = iframe!.contentDocument;
        if (doc?.body) {
          const h = doc.body.scrollHeight;
          if (h > 0) setHeight(h);
        }
      } catch {
        // cross-origin safety
      }
    }

    iframe.addEventListener("load", resize);

    // Also poll briefly in case load fires before content renders
    const t1 = setTimeout(resize, 100);
    const t2 = setTimeout(resize, 500);
    const t3 = setTimeout(resize, 1500);

    return () => {
      iframe.removeEventListener("load", resize);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [html]);

  return (
    <iframe
      ref={iframeRef}
      srcDoc={html}
      title={title}
      className="mx-auto block border-0 bg-white shadow-md"
      style={{ width, height }}
      sandbox=""
    />
  );
}
