"use client";

import { CheatSheet } from "@/lib/cheatsheets";

interface RightSidebarProps {
  sheet: CheatSheet;
  activeSection: string;
  onSectionClick: (id: string) => void;
}

export default function RightSidebar({
  sheet,
  activeSection,
  onSectionClick,
}: RightSidebarProps) {
  const handleClick = (sectionId: string) => {
    onSectionClick(sectionId);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      style={{
        width: "220px",
        minWidth: "220px",
        height: "calc(100vh - 56px)",
        position: "sticky",
        top: "56px",
        overflowY: "auto",
        padding: "16px 0",
        borderLeft: "1px solid var(--border)",
        background: "var(--surface)",
      }}
    >
      {/* Sheet info */}
      <div style={{ padding: "0 16px 16px", borderBottom: "1px solid var(--border)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "8px",
          }}
        >
          <span style={{ fontSize: "18px" }}>{sheet.icon}</span>
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "14px",
              color: sheet.color,
            }}
          >
            {sheet.title}
          </span>
        </div>
        <p
          style={{
            fontSize: "11px",
            color: "var(--muted)",
            lineHeight: 1.5,
            fontFamily: "'Geist', sans-serif",
          }}
        >
          {sheet.desc}
        </p>
      </div>

      {/* TOC label */}
      <div
        style={{
          padding: "12px 16px 8px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "10px",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "var(--muted)",
        }}
      >
        On This Page
      </div>

      {/* Sections */}
      {sheet.sections.map((section, idx) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
              padding: "7px 16px",
              cursor: "pointer",
              border: "none",
              background: isActive ? `rgba(${hexToRgb(sheet.color)}, 0.06)` : "transparent",
              textAlign: "left",
              transition: "all 0.15s ease",
              borderRight: isActive ? `2px solid ${sheet.color}` : "2px solid transparent",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                color: isActive ? sheet.color : "var(--muted)",
                marginTop: "2px",
                flexShrink: 0,
                transition: "color 0.15s ease",
              }}
            >
              {String(idx + 1).padStart(2, "0")}
            </span>
            <div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? sheet.color : "var(--muted2)",
                  fontFamily: "'Geist', sans-serif",
                  lineHeight: 1.4,
                  transition: "color 0.15s ease",
                }}
              >
                {section.title}
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  color: "var(--muted)",
                  marginTop: "2px",
                }}
              >
                {section.commands.length} cmds
              </div>
            </div>
          </button>
        );
      })}

      {/* Stats */}
      <div
        style={{
          margin: "16px",
          padding: "12px",
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            color: "var(--muted)",
            marginBottom: "8px",
            letterSpacing: "1px",
          }}
        >
          STATS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <StatRow
            label="Sections"
            value={sheet.sections.length}
            color={sheet.color}
          />
          <StatRow
            label="Commands"
            value={sheet.sections.reduce((a, s) => a + s.commands.length, 0)}
            color={sheet.color}
          />
        </div>
      </div>
    </aside>
  );
}

function StatRow({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: "11px", color: "var(--muted)", fontFamily: "'Geist', sans-serif" }}>
        {label}
      </span>
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "12px",
          fontWeight: 700,
          color,
        }}
      >
        {value}
      </span>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 212, 255";
}
