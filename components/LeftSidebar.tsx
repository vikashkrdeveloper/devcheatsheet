"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cheatsheets } from "@/lib/cheatsheets";

interface LeftSidebarProps {
  activeSheet: string;
  activeSection: string;
  onSheetChange: (id: string) => void;
  onSectionChange: (id: string) => void;
  open: boolean;
}

export default function LeftSidebar({
  activeSheet,
  activeSection,
  onSheetChange,
  onSectionChange,
  open,
}: LeftSidebarProps) {
  const [expandedSheets, setExpandedSheets] = useState<Set<string>>(
    new Set([activeSheet])
  );

  const toggleSheet = (id: string) => {
    const next = new Set(expandedSheets);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setExpandedSheets(next);
    onSheetChange(id);
  };

  const handleSectionClick = (sheetId: string, sectionId: string) => {
    if (activeSheet !== sheetId) {
      onSheetChange(sheetId);
      const next = new Set(expandedSheets);
      next.add(sheetId);
      setExpandedSheets(next);
    }
    onSectionChange(sectionId);
    // Scroll to section
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      style={{
        width: open ? "260px" : "0",
        minWidth: open ? "260px" : "0",
        overflow: "hidden",
        transition: "width 0.25s ease, min-width 0.25s ease",
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        height: "calc(100vh - 56px)",
        position: "sticky",
        top: "56px",
      }}
    >
      <div
        style={{
          padding: "16px 12px 8px",
          overflowY: "auto",
          flex: 1,
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "var(--muted)",
            padding: "0 8px",
            marginBottom: "12px",
          }}
        >
          Cheat Sheets
        </div>

        {cheatsheets.map((sheet) => {
          const isExpanded = expandedSheets.has(sheet.id);
          const isActive = activeSheet === sheet.id;

          return (
            <div key={sheet.id} style={{ marginBottom: "2px" }}>
              {/* Sheet header */}
              <button
                onClick={() => toggleSheet(sheet.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 10px",
                  borderRadius: "7px",
                  cursor: "pointer",
                  border: "none",
                  background: isActive
                    ? `rgba(${hexToRgb(sheet.color)}, 0.1)`
                    : "transparent",
                  color: isActive ? sheet.color : "var(--text)",
                  transition: "all 0.15s ease",
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: "14px" }}>{sheet.icon}</span>
                <span
                  style={{
                    flex: 1,
                    fontSize: "13px",
                    fontWeight: 600,
                    fontFamily: "'Geist', sans-serif",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {sheet.title}
                </span>
                <span style={{ color: "var(--muted)", flexShrink: 0 }}>
                  {isExpanded ? (
                    <ChevronDown size={13} />
                  ) : (
                    <ChevronRight size={13} />
                  )}
                </span>
              </button>

              {/* Sections tree */}
              {isExpanded && (
                <div
                  style={{
                    marginLeft: "12px",
                    paddingLeft: "12px",
                    borderLeft: `1px solid ${sheet.color}33`,
                    marginTop: "2px",
                    marginBottom: "6px",
                  }}
                >
                  {sheet.sections.map((section) => {
                    const isSectionActive = activeSection === section.id;
                    return (
                      <button
                        key={section.id}
                        onClick={() =>
                          handleSectionClick(sheet.id, section.id)
                        }
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "5px 8px",
                          borderRadius: "5px",
                          cursor: "pointer",
                          border: "none",
                          background: isSectionActive
                            ? `rgba(${hexToRgb(sheet.color)}, 0.08)`
                            : "transparent",
                          color: isSectionActive
                            ? sheet.color
                            : "var(--muted2)",
                          fontSize: "12px",
                          textAlign: "left",
                          transition: "all 0.15s ease",
                          fontFamily: "'Geist', sans-serif",
                        }}
                      >
                        <span
                          style={{
                            width: "5px",
                            height: "5px",
                            borderRadius: "50%",
                            background: isSectionActive
                              ? sheet.color
                              : "var(--border2)",
                            flexShrink: 0,
                            transition: "all 0.15s ease",
                          }}
                        />
                        <span
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {section.title}
                        </span>
                        <span
                          style={{
                            marginLeft: "auto",
                            fontSize: "10px",
                            color: "var(--muted)",
                            flexShrink: 0,
                          }}
                        >
                          {section.commands.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "12px",
          borderTop: "1px solid var(--border)",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "10px",
          color: "var(--muted)",
          textAlign: "center",
        }}
      >
        {cheatsheets.reduce((acc, s) => acc + s.sections.reduce((a, sec) => a + sec.commands.length, 0), 0)} commands across {cheatsheets.length} sheets
      </div>
    </aside>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 212, 255";
}
