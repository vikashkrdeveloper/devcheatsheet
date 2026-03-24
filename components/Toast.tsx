"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";

interface ToastProps {
  message: string;
  visible: boolean;
}

export default function Toast({ message, visible }: ToastProps) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "#0f1c2e",
        border: "1px solid rgba(16, 185, 129, 0.4)",
        borderRadius: "8px",
        padding: "10px 14px",
        color: "#10b981",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "12px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(8px) scale(0.97)",
        transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: "rgba(16, 185, 129, 0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Check size={11} />
      </div>
      {message}
    </div>
  );
}
