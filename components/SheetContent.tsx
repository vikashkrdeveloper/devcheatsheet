"use client";

import { useEffect, useRef } from "react";
import { CheatSheet } from "@/lib/cheatsheets";
import CommandCard from "./CommandCard";

interface SheetContentProps {
  sheet: CheatSheet;
  onSectionInView: (id: string) => void;
}

export default function SheetContent({ sheet, onSectionInView }: SheetContentProps) {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onSectionInView(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    const sections = document.querySelectorAll("[data-section]");
    sections.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [sheet.id, onSectionInView]);

  return (
    <main style={{ flex: 1, overflowY: "auto", padding: "32px 28px" }}>
      {/* Sheet Header */}
      <div
        style={{
          marginBottom: "32px",
          paddingBottom: "24px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              background: `rgba(${hexToRgb(sheet.color)}, 0.12)`,
              border: `1px solid rgba(${hexToRgb(sheet.color)}, 0.3)`,
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
            }}
          >
            {sheet.icon}
          </div>
          <div>
            <h1
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "28px",
                background: `linear-gradient(135deg, #fff, ${sheet.color})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1.2,
              }}
            >
              {sheet.title}
            </h1>
            <p
              style={{
                fontSize: "13px",
                color: "var(--muted2)",
                marginTop: "4px",
                fontFamily: "'Geist', sans-serif",
              }}
            >
              {sheet.desc}
            </p>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "16px" }}>
          {[
            { label: "sections", value: sheet.sections.length },
            {
              label: "commands",
              value: sheet.sections.reduce((a, s) => a + s.commands.length, 0),
            },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "6px",
                padding: "5px 10px",
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: sheet.color,
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  fontFamily: "'Geist', sans-serif",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Sections */}
      {sheet.sections.map((section) => (
        <div
          key={section.id}
          id={section.id}
          data-section
          style={{ marginBottom: "40px" }}
        >
          {/* Section header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                width: "3px",
                height: "20px",
                background: sheet.color,
                borderRadius: "2px",
                flexShrink: 0,
              }}
            />
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "17px",
                color: "#fff",
              }}
            >
              {section.title}
            </h2>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                color: "var(--muted)",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: "2px 8px",
                borderRadius: "4px",
              }}
            >
              {section.commands.length} commands
            </span>
          </div>

          {/* Commands grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: "10px",
            }}
          >
            {section.commands.map((cmd, idx) => (
              <CommandCard key={idx} command={cmd} color={sheet.color} />
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 212, 255";
}
