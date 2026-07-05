import { useState, useEffect, useCallback } from "react";

export function useClipboard() {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const copyToClipboard = useCallback((text: string, type: string) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopiedType(type);
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
      });
  }, []);

  useEffect(() => {
    if (!copiedType) return;
    const timer = setTimeout(() => setCopiedType(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedType]);

  return { copiedType, copyToClipboard };
}
