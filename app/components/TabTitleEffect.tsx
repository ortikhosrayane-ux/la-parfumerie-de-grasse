"use client";

import { useEffect, useRef } from "react";

export default function TabTitleEffect() {
  const originalTitle = useRef("");

  useEffect(() => {
    originalTitle.current = document.title;

    function onVisibilityChange() {
      if (document.hidden) {
        document.title = "👋 Revenez ! Vos parfums vous attendent — VPS DIRECT";
      } else {
        document.title = originalTitle.current;
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return null;
}
