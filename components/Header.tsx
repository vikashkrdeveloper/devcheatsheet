"use client";

import { useState } from "react";
import { Terminal, Menu, X, GitBranch } from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
  menuOpen: boolean;
}

export default function Header({ onMenuToggle, menuOpen }: HeaderProps) {
  return (
    <header
      style={{
        background: "rgba(10, 14, 26, 0.95)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        height: "56px",
      }}
    >
      <div
        style={{
          maxWidth: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          gap: "16px",
        }}
      >
        {/* Left — Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={onMenuToggle}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "32px",
              height: "32px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              cursor: "pointer",
              color: "var(--muted2)",
            }}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "28px",
                height: "28px",
                background: "linear-gradient(135deg, var(--accent), var(--accent2))",
                borderRadius: "7px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Terminal size={14} color="#fff" />
            </div>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "16px",
                background: "linear-gradient(135deg, #fff, var(--accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              DevCheatSheet
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                color: "var(--muted)",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: "2px 6px",
                borderRadius: "4px",
              }}
            >
              v1.0
            </span>
          </div>
        </div>

        {/* Center — Search hint */}
        <div
          style={{
            flex: 1,
            maxWidth: "360px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "7px 12px",
            cursor: "pointer",
            color: "var(--muted)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
          }}
        >
          <span style={{ opacity: 0.5 }}>$</span>
          <span>Search commands...</span>
          <span
            style={{
              marginLeft: "auto",
              background: "var(--surface2)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              padding: "1px 5px",
              fontSize: "10px",
            }}
          >
            ⌘K
          </span>
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "var(--muted)",
            }}
          >
            vikash@sewacity
          </span>
          <a
            href="https://github.com/vikash-kumar"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              padding: "5px 10px",
              color: "var(--text)",
              textDecoration: "none",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            <GitBranch size={13} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
