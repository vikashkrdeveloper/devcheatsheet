"use client";

import { Terminal, GitBranch, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        padding: "16px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Terminal size={14} style={{ color: "var(--accent)" }} />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            color: "var(--muted)",
          }}
        >
          Built by{" "}
          <span style={{ color: "var(--accent)" }}>Vikash Kumar</span> —
          GEC Siwan · Sewacity Technologies · IIT BHU Hackathon Winner
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            color: "var(--muted)",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          Made with <Heart size={11} style={{ color: "#ef4444" }} /> for developers
        </span>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            color: "var(--muted2)",
            textDecoration: "none",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
          }}
        >
          <GitBranch size={12} />
          Open Source
        </a>
      </div>
    </footer>
  );
}
