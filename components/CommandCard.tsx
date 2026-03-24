"use client";

import { useState, useCallback } from "react";
import { Copy, Check, AlertTriangle, Info, Lightbulb, Zap } from "lucide-react";
import { Command } from "@/lib/cheatsheets";

interface CommandCardProps {
  command: Command;
  color: string;
}

export default function CommandCard({ command, color }: CommandCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(command.cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const el = document.createElement("textarea");
      el.value = command.cmd;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [command.cmd]);

  const tagConfig = {
    tip: { color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.25)", icon: <Lightbulb size={10} />, label: "TIP" },
    warn: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)", icon: <AlertTriangle size={10} />, label: "WARN" },
    danger: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)", icon: <Zap size={10} />, label: "DANGER" },
    note: { color: "#00d4ff", bg: "rgba(0,212,255,0.08)", border: "rgba(0,212,255,0.2)", icon: <Info size={10} />, label: "NOTE" },
  };

  const tag = command.tag ? tagConfig[command.tag] : null;
  const isMultiLine = command.cmd.includes("\n");

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        overflow: "hidden",
        transition: "border-color 0.2s, transform 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = `${color}40`;
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
      }}
    >
      {/* Code block */}
      <div
        style={{
          background: "var(--code-bg)",
          padding: "12px 14px",
          position: "relative",
          display: "flex",
          alignItems: isMultiLine ? "flex-start" : "center",
          gap: "10px",
          minHeight: "44px",
        }}
      >
        {/* Prompt */}
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "13px",
            color: `${color}80`,
            flexShrink: 0,
            marginTop: isMultiLine ? "1px" : "0",
            userSelect: "none",
          }}
        >
          $
        </span>

        {/* Command */}
        <code
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12.5px",
            color: "#e2e8f0",
            flex: 1,
            wordBreak: "break-all",
            whiteSpace: isMultiLine ? "pre" : "normal",
            lineHeight: 1.6,
            overflow: "auto",
          }}
          dangerouslySetInnerHTML={{
            __html: highlightCommand(command.cmd, color),
          }}
        />

        {/* Copy button */}
        <button
          onClick={handleCopy}
          title={copied ? "Copied!" : "Copy command"}
          style={{
            flexShrink: 0,
            width: "28px",
            height: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: copied ? `rgba(${hexToRgb(color)}, 0.15)` : "var(--surface2)",
            border: `1px solid ${copied ? color : "var(--border)"}`,
            borderRadius: "6px",
            cursor: "pointer",
            color: copied ? color : "var(--muted2)",
            transition: "all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: copied ? "scale(1.1)" : "scale(1)",
            alignSelf: "flex-start",
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
        </button>
      </div>

      {/* Description + tag */}
      <div
        style={{
          padding: "10px 14px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "8px",
        }}
      >
        <span
          style={{
            fontSize: "12.5px",
            color: "var(--muted2)",
            lineHeight: 1.5,
            fontFamily: "'Geist', sans-serif",
          }}
        >
          {command.desc}
        </span>

        {tag && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "1px",
              padding: "3px 7px",
              borderRadius: "4px",
              background: tag.bg,
              color: tag.color,
              border: `1px solid ${tag.border}`,
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}
          >
            {tag.icon}
            {tag.label}
          </span>
        )}
      </div>
    </div>
  );
}

function highlightCommand(cmd: string, color: string): string {
  // Simple syntax highlighting
  return cmd
    .split("\n")
    .map((line) => {
      // Comments
      if (line.trim().startsWith("#")) {
        return `<span style="color: var(--muted)">${escapeHtml(line)}</span>`;
      }
      // Highlight flags (-d, --name, etc)
      let highlighted = escapeHtml(line);
      // Flags
      highlighted = highlighted.replace(
        /(\s)(--?[\w-]+)/g,
        `$1<span style="color: ${color}cc">$2</span>`
      );
      // Strings in quotes
      highlighted = highlighted.replace(
        /('([^']*)'|"([^"]*)")/g,
        `<span style="color: #a78bfa">$1</span>`
      );
      // Base docker/git/kubectl command (first word)
      highlighted = highlighted.replace(
        /^(docker|git|kubectl|npm|pnpm|node|pm2|aws|nginx|sudo|curl|wget|ssh|tar|chmod|chown|mkdir|cp|mv|rm|cat|grep|find|sed|awk|systemctl|mongosh|docker compose)([\s|$])/,
        `<span style="color: ${color}">$1</span>$2`
      );
      return highlighted;
    })
    .join("\n");
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 212, 255";
}
