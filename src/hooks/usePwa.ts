"use client";

import { useEffect, useState } from "react";

export function usePwa() {
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    const swUrl = "/sw.js"; // Default service worker URL from next-pwa
    if (typeof window !== "undefined" && "serviceWorker" in navigator && (window as any).workbox !== undefined) {
      const wb = (window as any).workbox;

      wb.addEventListener("waiting", (event: any) => {
        setWaitingWorker(event.sw);
        setIsUpdateAvailable(true);
      });

      wb.register(swUrl);
    }
  }, []);

  const handleUpdate = () => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: "SKIP_WAITING" });
      setIsUpdateAvailable(false);
      // Reload the page to apply the update
      window.location.reload();
    }
  };

  return {
    isUpdateAvailable,
    handleUpdate,
  };
}


















