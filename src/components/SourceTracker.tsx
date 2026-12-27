"use client";

import { useEffect } from "react";

export default function SourceTracker() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("fbclid") || params.get("utm_source") === "facebook") {
      sessionStorage.setItem("source", "facebook");
    }
  }, []);

  return null;
}