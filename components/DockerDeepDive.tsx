"use client";

import { useState } from "react";
import { Copy, Check, Network, Database, Layers, ChevronDown, ChevronRight } from "lucide-react";
import {
  dockerCommunicationExamples,
  lightweightImages,
} from "@/lib/cheatsheets";

export default function DockerDeepDive() {
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);
  const [expandedExample, setExpandedExample] = useState<number>(0);
  const [showCompose, setShowCompose] = useState<number | null>(null);

  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopiedIdx(key);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div style={{ padding: "32px 28px", maxWidth: "960px" }}>
      {/* Header */}
      <div style={{ marginBottom: "36px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "8px",
          }}
        >
          <Network size={22} style={{ color: "#00d4ff" }} />
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "26px",
              background: "linear-gradient(135deg, #fff, #00d4ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Docker — Deep Dive
          </h1>
        </div>
        <p style={{ color: "var(--muted2)", fontSize: "13px" }}>
          Container communication, lightweight images & command internals
        </p>
      </div>

      {/* ── Section 1: Container Communication ── */}
      <Section
        icon={<Network size={16} style={{ color: "#00d4ff" }} />}
        title="Container-to-Container Communication"
        color="#00d4ff"
      >
        {/* How it works */}
        <div
          style={{
            background: "var(--code-bg)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "18px 20px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "var(--muted)",
              letterSpacing: "1px",
              marginBottom: "12px",
            }}
          >
            HOW IT WORKS
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "Container A", color: "#00d4ff" },
              { label: "→ Same Network →", color: "var(--muted)", small: true },
              { label: "Container B", color: "#10b981" },
              { label: "→ Use container name →", color: "var(--muted)", small: true },
              { label: "Resolved by Docker DNS", color: "#f59e0b" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: item.small ? "transparent" : "var(--surface2)",
                  border: item.small ? "none" : "1px solid var(--border)",
                  borderRadius: "6px",
                  padding: item.small ? "0" : "6px 12px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: item.small ? "12px" : "13px",
                  color: item.color,
                  fontWeight: item.small ? 400 : 600,
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
          <p
            style={{
              marginTop: "12px",
              fontSize: "13px",
              color: "var(--muted2)",
              lineHeight: 1.6,
            }}
          >
            Docker has a built-in DNS server. Same network pe dono containers ek doosre ko{" "}
            <code
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "#00d4ff",
                background: "var(--surface2)",
                padding: "1px 5px",
                borderRadius: "3px",
              }}
            >
              container-name:port
            </code>{" "}
            se reach kar sakte hain. <strong style={{ color: "#ef4444" }}>localhost</strong> use
            mat karo — wo container ke andar hi point karega.
          </p>
        </div>

        {/* Examples */}
        {dockerCommunicationExamples.map((example, idx) => (
          <div
            key={idx}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              marginBottom: "16px",
              overflow: "hidden",
            }}
          >
            {/* Example header */}
            <button
              onClick={() =>
                setExpandedExample(expandedExample === idx ? -1 : idx)
              }
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 18px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "var(--text)",
              }}
            >
              <Database size={16} style={{ color: "#00d4ff", flexShrink: 0 }} />
              <div style={{ flex: 1, textAlign: "left" }}>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "14px",
                    fontFamily: "'Geist', sans-serif",
                  }}
                >
                  {example.title}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--muted)",
                    marginTop: "2px",
                  }}
                >
                  {example.desc}
                </div>
              </div>
              {expandedExample === idx ? (
                <ChevronDown size={14} style={{ color: "var(--muted)" }} />
              ) : (
                <ChevronRight size={14} style={{ color: "var(--muted)" }} />
              )}
            </button>

            {expandedExample === idx && (
              <div
                style={{ padding: "0 18px 18px", borderTop: "1px solid var(--border)" }}
              >
                {/* Steps */}
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    color: "var(--muted)",
                    letterSpacing: "1px",
                    margin: "14px 0 10px",
                  }}
                >
                  MANUAL STEPS
                </div>
                {example.steps.map((s, si) => (
                  <div key={si} style={{ marginBottom: "10px" }}>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#00d4ff",
                        fontFamily: "'JetBrains Mono', monospace",
                        marginBottom: "5px",
                      }}
                    >
                      {s.step}
                    </div>
                    <div
                      style={{
                        background: "var(--code-bg)",
                        border: "1px solid var(--border)",
                        borderRadius: "6px",
                        padding: "9px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          color: "rgba(0,212,255,0.5)",
                          fontSize: "12px",
                          flexShrink: 0,
                        }}
                      >
                        $
                      </span>
                      <code
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "12px",
                          color: "#e2e8f0",
                          flex: 1,
                          wordBreak: "break-all",
                          lineHeight: 1.5,
                        }}
                      >
                        {s.cmd}
                      </code>
                      <CopyBtn
                        text={s.cmd}
                        id={`step-${idx}-${si}`}
                        copiedIdx={copiedIdx}
                        onCopy={copy}
                      />
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--muted2)",
                        marginTop: "5px",
                        paddingLeft: "4px",
                      }}
                    >
                      💡 {s.explain}
                    </div>
                  </div>
                ))}

                {/* Compose toggle */}
                <button
                  onClick={() =>
                    setShowCompose(showCompose === idx ? null : idx)
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "rgba(0,212,255,0.08)",
                    border: "1px solid rgba(0,212,255,0.25)",
                    borderRadius: "6px",
                    padding: "7px 12px",
                    cursor: "pointer",
                    color: "#00d4ff",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    marginTop: "12px",
                  }}
                >
                  <Layers size={12} />
                  {showCompose === idx ? "Hide" : "Show"} docker-compose.yml
                </button>

                {showCompose === idx && (
                  <div
                    style={{
                      marginTop: "10px",
                      background: "var(--code-bg)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      padding: "14px",
                      position: "relative",
                    }}
                  >
                    <CopyBtn
                      text={example.compose}
                      id={`compose-${idx}`}
                      copiedIdx={copiedIdx}
                      onCopy={copy}
                      style={{ position: "absolute", top: "10px", right: "10px" }}
                    />
                    <pre
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "11.5px",
                        color: "#e2e8f0",
                        lineHeight: 1.7,
                        overflow: "auto",
                        whiteSpace: "pre",
                      }}
                    >
                      {example.compose}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Key rule box */}
        <div
          style={{
            background: "rgba(239,68,68,0.06)",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: "8px",
            padding: "14px 16px",
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "#ef4444",
              letterSpacing: "1px",
              marginBottom: "8px",
            }}
          >
            ⚡ GOLDEN RULES
          </div>
          {[
            "Same network = container name as hostname",
            "localhost = container ke andar khud — KABHI use mat karo inter-container communication ke liye",
            "Docker Compose = automatically same network pe sab services",
            "Manual run = explicitly --network flag dena padega",
            "depends_on = container start order control karo",
          ].map((rule, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "8px",
                marginBottom: "5px",
                fontSize: "12.5px",
                color: "var(--muted2)",
              }}
            >
              <span style={{ color: "#10b981", flexShrink: 0 }}>✓</span>
              {rule}
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 2: Lightweight Images ── */}
      <Section
        icon={<Layers size={16} style={{ color: "#10b981" }} />}
        title="Lightweight Docker Hub Images"
        color="#10b981"
      >
        <p
          style={{
            fontSize: "13px",
            color: "var(--muted2)",
            marginBottom: "16px",
            lineHeight: 1.6,
          }}
        >
          Heavy images = slow CI/CD, more storage, bigger attack surface.{" "}
          <span style={{ color: "#10b981" }}>Alpine</span> variants are 5–10x
          smaller. Always pin versions — never use{" "}
          <code
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#ef4444",
              background: "var(--surface2)",
              padding: "1px 5px",
              borderRadius: "3px",
            }}
          >
            :latest
          </code>{" "}
          in production.
        </p>

        <div
          style={{
            background: "var(--code-bg)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          {/* Table header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "120px 1fr 90px 1fr 90px 1fr",
              gap: "0",
              padding: "10px 16px",
              borderBottom: "1px solid var(--border)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "var(--muted)",
              letterSpacing: "1px",
            }}
          >
            <div>USE CASE</div>
            <div>HEAVY IMAGE</div>
            <div style={{ color: "#ef4444" }}>SIZE</div>
            <div style={{ color: "#10b981" }}>LIGHTWEIGHT</div>
            <div style={{ color: "#10b981" }}>SIZE</div>
            <div>NOTE</div>
          </div>

          {lightweightImages.map((img, idx) => (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr 90px 1fr 90px 1fr",
                gap: "0",
                padding: "10px 16px",
                borderBottom:
                  idx < lightweightImages.length - 1
                    ? "1px solid rgba(30,45,69,0.5)"
                    : "none",
                alignItems: "center",
                background:
                  idx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background =
                  "rgba(0,212,255,0.03)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background =
                  idx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)")
              }
            >
              {/* Use case */}
              <div
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "12px",
                  color: "var(--text)",
                  fontWeight: 500,
                }}
              >
                {img.use}
              </div>

              {/* Heavy */}
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12px",
                  color: "var(--muted2)",
                }}
              >
                {img.heavy}
              </div>

              {/* Heavy size */}
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12px",
                  color: "#ef4444",
                }}
              >
                {img.heavySize}
              </div>

              {/* Light */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <code
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px",
                    color: "#10b981",
                    background: "rgba(16,185,129,0.08)",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    border: "1px solid rgba(16,185,129,0.2)",
                  }}
                >
                  {img.light}
                </code>
                <CopyBtn
                  text={img.cmd}
                  id={`img-${idx}`}
                  copiedIdx={copiedIdx}
                  onCopy={copy}
                  mini
                />
              </div>

              {/* Light size */}
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12px",
                  color: "#10b981",
                  fontWeight: 700,
                }}
              >
                {img.lightSize}
              </div>

              {/* Note */}
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  lineHeight: 1.4,
                }}
              >
                {img.note}
              </div>
            </div>
          ))}
        </div>

        {/* Alpine warning */}
        <div
          style={{
            background: "rgba(245,158,11,0.06)",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: "8px",
            padding: "12px 16px",
            marginTop: "14px",
            fontSize: "12.5px",
            color: "var(--muted2)",
            lineHeight: 1.6,
          }}
        >
          <span style={{ color: "#f59e0b", fontWeight: 600 }}>⚠️ Alpine caveat:</span>{" "}
          Alpine uses <code style={{ fontFamily: "'JetBrains Mono', monospace", color: "#f59e0b" }}>musl libc</code> instead of{" "}
          <code style={{ fontFamily: "'JetBrains Mono', monospace" }}>glibc</code>. Agar koi native npm module (bcrypt, sharp, canvas) build nahi ho raha — to{" "}
          <code style={{ fontFamily: "'JetBrains Mono', monospace", color: "#10b981" }}>node:20-slim</code> use karo alpine ki jagah.
        </div>
      </Section>
    </div>
  );
}

/* ── Helper components ── */

function Section({
  icon,
  title,
  color,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "40px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "20px",
          paddingBottom: "12px",
          borderBottom: `1px solid ${color}33`,
        }}
      >
        {icon}
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: "18px",
            color: "#fff",
          }}
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

function CopyBtn({
  text,
  id,
  copiedIdx,
  onCopy,
  style,
  mini,
}: {
  text: string;
  id: string;
  copiedIdx: string | null;
  onCopy: (text: string, id: string) => void;
  style?: React.CSSProperties;
  mini?: boolean;
}) {
  const copied = copiedIdx === id;
  return (
    <button
      onClick={() => onCopy(text, id)}
      title="Copy"
      style={{
        width: mini ? "22px" : "28px",
        height: mini ? "22px" : "28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: copied ? "rgba(16,185,129,0.15)" : "var(--surface2)",
        border: `1px solid ${copied ? "#10b981" : "var(--border)"}`,
        borderRadius: "5px",
        cursor: "pointer",
        color: copied ? "#10b981" : "var(--muted2)",
        transition: "all 0.2s cubic-bezier(0.34,1.56,0.64,1)",
        transform: copied ? "scale(1.1)" : "scale(1)",
        flexShrink: 0,
        ...style,
      }}
    >
      {copied ? <Check size={mini ? 10 : 12} /> : <Copy size={mini ? 10 : 12} />}
    </button>
  );
}
