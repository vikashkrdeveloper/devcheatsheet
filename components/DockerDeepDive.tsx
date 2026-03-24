"use client";

import { useState, useCallback } from "react";
import {
  Copy, Check, Network, Database, Layers, Server,
  Trash2, HardDrive, GitBranch, Zap, AlertTriangle,
  ChevronDown, ChevronRight, Package, Wrench, BookOpen
} from "lucide-react";
import {
  dockerCategories, composeSyntaxGuide, fullStackCompose,
  networkTypes, networkCommands, volumeCommands, cleanupCommands,
  dockerCommunicationExamples
} from "@/lib/docker-data";

// ─── Copy Hook ───────────────────────────────────────────────────────────────
function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = useCallback(async (text: string, id: string) => {
    try { await navigator.clipboard.writeText(text); } catch {
      const el = document.createElement("textarea");
      el.value = text; document.body.appendChild(el);
      el.select(); document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }, []);
  return { copied, copy };
}

// ─── Reusable Components ─────────────────────────────────────────────────────
function CopyBtn({ text, id, copied, onCopy, size = "sm" }: {
  text: string; id: string; copied: string | null;
  onCopy: (t: string, id: string) => void; size?: "sm" | "xs";
}) {
  const isCopied = copied === id;
  const s = size === "xs" ? 22 : 28;
  const i = size === "xs" ? 10 : 13;
  return (
    <button onClick={() => onCopy(text, id)} title="Copy" style={{
      width: s, height: s, display: "flex", alignItems: "center",
      justifyContent: "center", flexShrink: 0, cursor: "pointer",
      background: isCopied ? "rgba(16,185,129,.15)" : "var(--surface2)",
      border: `1px solid ${isCopied ? "#10b981" : "var(--border)"}`,
      borderRadius: 6, color: isCopied ? "#10b981" : "var(--muted2)",
      transition: "all .2s cubic-bezier(.34,1.56,.64,1)",
      transform: isCopied ? "scale(1.12)" : "scale(1)",
    }}>
      {isCopied ? <Check size={i} /> : <Copy size={i} />}
    </button>
  );
}

function CodeBlock({ code, id, copied, onCopy, lang = "bash" }: {
  code: string; id: string; copied: string | null;
  onCopy: (t: string, id: string) => void; lang?: string;
}) {
  return (
    <div style={{
      background: "var(--code-bg)", border: "1px solid var(--border)",
      borderRadius: 8, overflow: "hidden", position: "relative",
    }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "7px 12px", borderBottom: "1px solid rgba(30,45,69,.6)",
        background: "rgba(0,0,0,.2)",
      }}>
        <span style={{
          fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
          color: "var(--muted)", letterSpacing: "1px",
        }}>{lang.toUpperCase()}</span>
        <CopyBtn text={code} id={id} copied={copied} onCopy={onCopy} />
      </div>
      <pre style={{
        padding: "14px 16px", margin: 0, overflow: "auto",
        fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
        color: "#e2e8f0", lineHeight: 1.7, whiteSpace: "pre",
      }}>{code}</pre>
    </div>
  );
}

function SectionHeader({ icon, title, desc, color }: {
  icon: React.ReactNode; title: string; desc?: string; color: string;
}) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      marginBottom: 20, paddingBottom: 16,
      borderBottom: `1px solid ${color}33`,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 9, flexShrink: 0,
        background: `rgba(${hexRgb(color)},.12)`,
        border: `1px solid ${color}40`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>{icon}</div>
      <div>
        <h2 style={{
          fontFamily: "'Syne',sans-serif", fontWeight: 800,
          fontSize: 20, color: "#fff", lineHeight: 1.2,
        }}>{title}</h2>
        {desc && <p style={{ fontSize: 13, color: "var(--muted2)", marginTop: 4 }}>{desc}</p>}
      </div>
    </div>
  );
}

function Tag({ label, type }: { label: string; type: "danger" | "warn" | "tip" | "note" }) {
  const cfg = {
    danger: { bg: "rgba(239,68,68,.1)", color: "#ef4444", border: "rgba(239,68,68,.25)" },
    warn:   { bg: "rgba(245,158,11,.1)", color: "#f59e0b", border: "rgba(245,158,11,.25)" },
    tip:    { bg: "rgba(16,185,129,.1)", color: "#10b981", border: "rgba(16,185,129,.25)" },
    note:   { bg: "rgba(0,212,255,.08)", color: "#00d4ff", border: "rgba(0,212,255,.2)" },
  }[type];
  return (
    <span style={{
      fontFamily: "'JetBrains Mono',monospace", fontSize: 9, fontWeight: 700,
      letterSpacing: "1px", padding: "2px 7px", borderRadius: 3,
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function DockerDeepDive() {
  const { copied, copy } = useCopy();
  const [activeTab, setActiveTab] = useState("images");
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const [expandedExample, setExpandedExample] = useState(0);
  const [showCompose, setShowCompose] = useState<number | null>(null);

  const tabs = [
    { id: "images", label: "Dev Images", icon: <Package size={13} /> },
    { id: "compose", label: "Compose Guide", icon: <Layers size={13} /> },
    { id: "network", label: "Networks", icon: <Network size={13} /> },
    { id: "volumes", label: "Volumes", icon: <HardDrive size={13} /> },
    { id: "communication", label: "Container Comms", icon: <GitBranch size={13} /> },
    { id: "cleanup", label: "Cleanup", icon: <Trash2 size={13} /> },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      {/* Page Header */}
      <div style={{
        padding: "28px 28px 0",
        borderBottom: "1px solid var(--border)",
        background: "linear-gradient(180deg, rgba(0,212,255,.04) 0%, transparent 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: "rgba(0,212,255,.1)", border: "1px solid rgba(0,212,255,.3)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
          }}>🐳</div>
          <div>
            <h1 style={{
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 26,
              background: "linear-gradient(135deg,#fff,#00d4ff)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Docker Deep Dive</h1>
            <p style={{ fontSize: 13, color: "var(--muted2)", marginTop: 3 }}>
              Developer images · Compose syntax · Networks · Volumes · Cleanup
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: "flex", alignItems: "center", gap: 6, padding: "9px 14px",
              cursor: "pointer", border: "none", borderRadius: "8px 8px 0 0",
              fontFamily: "'Geist',sans-serif", fontSize: 12.5, fontWeight: 500,
              background: activeTab === tab.id
                ? "var(--surface)" : "transparent",
              color: activeTab === tab.id ? "#00d4ff" : "var(--muted2)",
              borderBottom: activeTab === tab.id
                ? "2px solid #00d4ff" : "2px solid transparent",
              transition: "all .15s ease",
            }}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>

        {/* ── TAB: IMAGES ── */}
        {activeTab === "images" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 13, color: "var(--muted2)", lineHeight: 1.7, marginBottom: 16 }}>
                Sab images pinned version ke saath — <code style={{ fontFamily: "'JetBrains Mono',monospace", color: "#ef4444", background: "var(--surface)", padding: "1px 5px", borderRadius: 3 }}>:latest</code> kabhi production mein mat use karo.
                Har card mein <strong style={{ color: "#00d4ff" }}>docker run</strong> + <strong style={{ color: "#10b981" }}>compose snippet</strong> copy karo.
              </p>
            </div>

            {dockerCategories.map(cat => (
              <div key={cat.id} style={{ marginBottom: 36 }}>
                {/* Category header */}
                <div style={{
                  display: "flex", alignItems: "center", gap: 10, marginBottom: 14,
                  paddingBottom: 12, borderBottom: `1px solid ${cat.color}33`,
                }}>
                  <span style={{ fontSize: 18 }}>{cat.icon}</span>
                  <h3 style={{
                    fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 17,
                    color: cat.color,
                  }}>{cat.title}</h3>
                  <span style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
                    color: "var(--muted)", background: "var(--surface)",
                    border: "1px solid var(--border)", padding: "2px 8px", borderRadius: 4,
                  }}>{cat.images.length} images</span>
                </div>

                {/* Image cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {cat.images.map(img => {
                    const key = `${cat.id}-${img.tag}`;
                    const isExpanded = expandedImage === key;
                    return (
                      <div key={key} style={{
                        background: "var(--surface)", border: `1px solid ${isExpanded ? cat.color + "40" : "var(--border)"}`,
                        borderRadius: 10, overflow: "hidden", transition: "border-color .2s",
                      }}>
                        {/* Card header */}
                        <button onClick={() => setExpandedImage(isExpanded ? null : key)}
                          style={{
                            width: "100%", display: "flex", alignItems: "center", gap: 12,
                            padding: "12px 16px", background: "transparent", border: "none",
                            cursor: "pointer", textAlign: "left",
                          }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                              <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "'Geist',sans-serif", color: "#fff" }}>
                                {img.name}
                              </span>
                              {img.recommended && <Tag label="RECOMMENDED" type="tip" />}
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <code style={{
                                fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
                                color: cat.color, background: `rgba(${hexRgb(cat.color)},.08)`,
                                padding: "2px 7px", borderRadius: 4,
                                border: `1px solid ${cat.color}33`,
                              }}>{img.tag}</code>
                              <span style={{
                                fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
                                color: "var(--muted)",
                              }}>{img.size}</span>
                            </div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <CopyBtn text={img.pullCmd} id={`pull-${key}`} copied={copied} onCopy={copy} size="xs" />
                            {isExpanded ? <ChevronDown size={14} style={{ color: "var(--muted)" }} /> : <ChevronRight size={14} style={{ color: "var(--muted)" }} />}
                          </div>
                        </button>

                        {/* Expanded content */}
                        {isExpanded && (
                          <div style={{ padding: "0 16px 16px", borderTop: "1px solid var(--border)" }}>
                            <p style={{ fontSize: 12, color: "var(--muted2)", margin: "12px 0", lineHeight: 1.5 }}>
                              💡 {img.notes}
                            </p>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                              <div>
                                <div style={{
                                  fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
                                  color: "var(--muted)", letterSpacing: "1px", marginBottom: 8,
                                }}>DOCKER RUN</div>
                                <CodeBlock code={img.runCmd} id={`run-${key}`} copied={copied} onCopy={copy} />
                              </div>
                              <div>
                                <div style={{
                                  fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
                                  color: "var(--muted)", letterSpacing: "1px", marginBottom: 8,
                                }}>COMPOSE SNIPPET</div>
                                <CodeBlock code={img.composeSnippet} id={`compose-${key}`} copied={copied} onCopy={copy} lang="yaml" />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── TAB: COMPOSE ── */}
        {activeTab === "compose" && (
          <div>
            <SectionHeader
              icon={<Layers size={18} style={{ color: "#7c3aed" }} />}
              title="docker-compose.yml — Complete Guide"
              desc="Syntax, execution commands aur full-stack example"
              color="#7c3aed"
            />

            {/* Compose commands */}
            <div style={{ marginBottom: 28 }}>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 12 }}>
                Compose Execution Commands
              </h3>
              <div style={{
                background: "var(--code-bg)", border: "1px solid var(--border)",
                borderRadius: 10, overflow: "hidden",
              }}>
                {[
                  { cmd: "docker compose up", desc: "Start all services (foreground)" },
                  { cmd: "docker compose up -d", desc: "Start in background (detached)" },
                  { cmd: "docker compose up --build", desc: "Rebuild images then start" },
                  { cmd: "docker compose up --build -d", desc: "Rebuild + background start" },
                  { cmd: "docker compose up api", desc: "Start single service only" },
                  { cmd: "docker compose down", desc: "Stop + remove containers & networks" },
                  { cmd: "docker compose down -v", desc: "Also remove named volumes", },
                  { cmd: "docker compose down --rmi all", desc: "Also remove images" },
                  { cmd: "docker compose ps", desc: "Service status" },
                  { cmd: "docker compose logs -f", desc: "Follow all logs" },
                  { cmd: "docker compose logs -f api", desc: "Follow specific service" },
                  { cmd: "docker compose exec api bash", desc: "Shell into service" },
                  { cmd: "docker compose restart api", desc: "Restart single service" },
                  { cmd: "docker compose pull", desc: "Pull latest images" },
                  { cmd: "docker compose config", desc: "Validate + view resolved config" },
                  { cmd: "docker compose top", desc: "Running processes in all services" },
                  { cmd: "docker compose port api 3000", desc: "Check published port for service" },
                  { cmd: "docker compose scale api=3", desc: "Scale service to 3 instances" },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "1fr auto 1fr",
                    alignItems: "center", padding: "9px 14px",
                    borderBottom: i < 17 ? "1px solid rgba(30,45,69,.5)" : "none",
                    background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,.01)",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: "rgba(124,58,237,.5)", fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>$</span>
                      <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, color: "#e2e8f0" }}>{item.cmd}</code>
                    </div>
                    <CopyBtn text={item.cmd} id={`cc-${i}`} copied={copied} onCopy={copy} size="xs" />
                    <span style={{ fontSize: 12, color: "var(--muted2)", paddingLeft: 12 }}>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Syntax guide */}
            <div style={{ marginBottom: 28 }}>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 12 }}>
                Complete Syntax Reference
              </h3>
              <CodeBlock code={composeSyntaxGuide} id="compose-syntax" copied={copied} onCopy={copy} lang="yaml" />
            </div>

            {/* Full stack compose */}
            <div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 6 }}>
                Full Developer Stack — docker-compose.yml
              </h3>
              <p style={{ fontSize: 12, color: "var(--muted2)", marginBottom: 12 }}>
                Node API + MongoDB + MySQL + Redis + NGINX + phpMyAdmin + Mongo Express + Mailhog
              </p>
              <CodeBlock code={fullStackCompose} id="fullstack-compose" copied={copied} onCopy={copy} lang="yaml" />
            </div>
          </div>
        )}

        {/* ── TAB: NETWORKS ── */}
        {activeTab === "network" && (
          <div>
            <SectionHeader
              icon={<Network size={18} style={{ color: "#00d4ff" }} />}
              title="Docker Networks"
              desc="Container ko connect karne ka mechanism — DNS, isolation, types"
              color="#00d4ff"
            />

            {/* How DNS works */}
            <div style={{
              background: "var(--code-bg)", border: "1px solid rgba(0,212,255,.2)",
              borderRadius: 10, padding: "18px 20px", marginBottom: 24,
            }}>
              <div style={{
                fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
                color: "#00d4ff", letterSpacing: "1px", marginBottom: 12,
              }}>HOW DOCKER DNS WORKS</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                {["Container A (api)", "→", "http://mysql:3306", "→", "Docker DNS resolves", "→", "Container B (mysql) IP"].map((item, i) => (
                  <span key={i} style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
                    color: i % 2 === 0 ? (i === 0 ? "#00d4ff" : i === 6 ? "#10b981" : "#f59e0b") : "var(--muted)",
                    background: i % 2 === 0 ? "var(--surface2)" : "transparent",
                    padding: i % 2 === 0 ? "5px 10px" : "0",
                    borderRadius: i % 2 === 0 ? 6 : 0,
                    border: i % 2 === 0 ? "1px solid var(--border)" : "none",
                  }}>{item}</span>
                ))}
              </div>
              <p style={{ fontSize: 12.5, color: "var(--muted2)", lineHeight: 1.6 }}>
                Same network pe containers ek doosre ko <strong style={{ color: "#00d4ff" }}>container name</strong> se reach kar sakte hain.{" "}
                Docker automatically DNS resolution karta hai. <strong style={{ color: "#ef4444" }}>localhost</strong> = container ke andar khud — kabhi inter-container ke liye mat use karo.
              </p>
            </div>

            {/* Network types */}
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 12 }}>
                Network Types
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {networkTypes.map((nt, i) => (
                  <div key={i} style={{
                    background: "var(--surface)", border: "1px solid var(--border)",
                    borderRadius: 8, padding: "12px 16px",
                    display: "grid", gridTemplateColumns: "160px 1fr auto",
                    alignItems: "center", gap: 12,
                  }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", fontFamily: "'Geist',sans-serif" }}>
                        {nt.name}
                      </div>
                      <code style={{
                        fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
                        color: "#00d4ff",
                      }}>--driver {nt.driver}</code>
                    </div>
                    <p style={{ fontSize: 12.5, color: "var(--muted2)", lineHeight: 1.5 }}>{nt.useCase}</p>
                    <CopyBtn text={nt.cmd} id={`nt-${i}`} copied={copied} onCopy={copy} size="xs" />
                  </div>
                ))}
              </div>
            </div>

            {/* Network commands */}
            <div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 12 }}>
                Network Commands
              </h3>
              <div style={{
                background: "var(--code-bg)", border: "1px solid var(--border)",
                borderRadius: 10, overflow: "hidden",
              }}>
                {networkCommands.map((nc, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "1fr auto 1fr",
                    alignItems: "center", padding: "9px 14px",
                    borderBottom: i < networkCommands.length - 1 ? "1px solid rgba(30,45,69,.5)" : "none",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: "rgba(0,212,255,.4)", fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>$</span>
                      <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#e2e8f0" }}>{nc.cmd}</code>
                    </div>
                    <CopyBtn text={nc.cmd} id={`nc-${i}`} copied={copied} onCopy={copy} size="xs" />
                    <span style={{ fontSize: 12, color: "var(--muted2)", paddingLeft: 10 }}>{nc.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: VOLUMES ── */}
        {activeTab === "volumes" && (
          <div>
            <SectionHeader
              icon={<HardDrive size={18} style={{ color: "#10b981" }} />}
              title="Docker Volumes"
              desc="Data persistence — named volumes vs bind mounts vs anonymous"
              color="#10b981"
            />

            {/* Volume types comparison */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
              {[
                {
                  title: "Named Volume", color: "#10b981",
                  example: "-v mydata:/app/data",
                  pros: ["Docker manages location", "Persistent data", "Easy backup", "Works on NTFS too"],
                  cons: ["Can't browse easily"],
                  useFor: "Databases, persistent state",
                },
                {
                  title: "Bind Mount", color: "#00d4ff",
                  example: "-v $(pwd):/app",
                  pros: ["Full control", "Easy to edit", "Dev workflow"],
                  cons: ["NTFS = permission issues for DB", "Platform specific"],
                  useFor: "Source code in development",
                },
                {
                  title: "Anonymous Volume", color: "#f59e0b",
                  example: "-v /app/node_modules",
                  pros: ["Protect from override", "Container-specific"],
                  cons: ["No name = hard to manage", "Auto-deleted with container"],
                  useFor: "node_modules protection",
                },
              ].map((vt, i) => (
                <div key={i} style={{
                  background: "var(--surface)", border: `1px solid ${vt.color}33`,
                  borderRadius: 10, padding: "16px",
                }}>
                  <h4 style={{
                    fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14,
                    color: vt.color, marginBottom: 8,
                  }}>{vt.title}</h4>
                  <code style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
                    color: "var(--muted2)", display: "block",
                    background: "var(--code-bg)", padding: "5px 8px", borderRadius: 5,
                    marginBottom: 10,
                  }}>{vt.example}</code>
                  <div style={{ marginBottom: 8 }}>
                    {vt.pros.map((p, pi) => (
                      <div key={pi} style={{ fontSize: 11.5, color: "#10b981", marginBottom: 2 }}>✓ {p}</div>
                    ))}
                    {vt.cons.map((c, ci) => (
                      <div key={ci} style={{ fontSize: 11.5, color: "#ef4444", marginBottom: 2 }}>✗ {c}</div>
                    ))}
                  </div>
                  <div style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
                    color: "var(--muted)", borderTop: "1px solid var(--border)",
                    paddingTop: 8, marginTop: 8,
                  }}>Use for: {vt.useFor}</div>
                </div>
              ))}
            </div>

            {/* NTFS note */}
            <div style={{
              background: "rgba(245,158,11,.06)", border: "1px solid rgba(245,158,11,.2)",
              borderRadius: 8, padding: "12px 16px", marginBottom: 24,
              display: "flex", gap: 10, alignItems: "flex-start",
            }}>
              <AlertTriangle size={14} style={{ color: "#f59e0b", flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ fontSize: 12.5, color: "#f59e0b" }}>NTFS Partition Warning (Tera setup):</strong>
                <p style={{ fontSize: 12, color: "var(--muted2)", marginTop: 4, lineHeight: 1.5 }}>
                  MySQL/PostgreSQL ke liye <strong style={{ color: "#10b981" }}>named volume use karo</strong> — bind mount NTFS pe UID mismatch deta hai.
                  Named volumes Docker ke internal ext4 filesystem pe store hote hain (jo DEVELOPER pe hai).
                  Run command mein <code style={{ fontFamily: "'JetBrains Mono',monospace", color: "#00d4ff" }}>--user 1000:1000</code> add karo.
                </p>
              </div>
            </div>

            {/* Volume commands */}
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 12 }}>
              Volume Commands
            </h3>
            <div style={{
              background: "var(--code-bg)", border: "1px solid var(--border)",
              borderRadius: 10, overflow: "hidden",
            }}>
              {volumeCommands.map((vc, i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "1fr auto 1fr",
                  alignItems: "center", padding: "9px 14px",
                  borderBottom: i < volumeCommands.length - 1 ? "1px solid rgba(30,45,69,.5)" : "none",
                  background: (vc as any).danger ? "rgba(239,68,68,.03)" : "transparent",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ color: "rgba(16,185,129,.4)", fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>$</span>
                    <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: (vc as any).danger ? "#fca5a5" : "#e2e8f0" }}>{vc.cmd}</code>
                  </div>
                  <CopyBtn text={vc.cmd} id={`vc-${i}`} copied={copied} onCopy={copy} size="xs" />
                  <span style={{ fontSize: 12, color: "var(--muted2)", paddingLeft: 10 }}>{vc.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB: COMMUNICATION ── */}
        {activeTab === "communication" && (
          <div>
            <SectionHeader
              icon={<Server size={18} style={{ color: "#f97316" }} />}
              title="Container-to-Container Communication"
              desc="Same network pe containers naam se baat karte hain — localhost nahi"
              color="#f97316"
            />

            {/* Visual diagram */}
            <div style={{
              background: "var(--code-bg)", border: "1px solid rgba(249,115,22,.2)",
              borderRadius: 10, padding: 20, marginBottom: 24,
            }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#f97316", letterSpacing: "1px", marginBottom: 14 }}>
                COMMUNICATION FLOW
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                {[
                  { label: "phpmyadmin\ncontainer", color: "#f97316" },
                  { label: "→", arrow: true },
                  { label: "mysql:3306", color: "#00d4ff", code: true },
                  { label: "→", arrow: true },
                  { label: "Docker DNS\nresolves name", color: "#7c3aed" },
                  { label: "→", arrow: true },
                  { label: "mysql\ncontainer IP", color: "#10b981" },
                ].map((item, i) => (
                  <div key={i} style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: item.arrow ? 16 : 12,
                    color: item.arrow ? "var(--muted)" : item.color,
                    background: !item.arrow ? "var(--surface2)" : "transparent",
                    border: !item.arrow ? "1px solid var(--border)" : "none",
                    padding: !item.arrow ? "8px 12px" : "0",
                    borderRadius: !item.arrow ? 7 : 0,
                    whiteSpace: "pre-line", textAlign: "center",
                    lineHeight: 1.4,
                  }}>{item.label}</div>
                ))}
              </div>
              <p style={{ fontSize: 12.5, color: "var(--muted2)", marginTop: 14, lineHeight: 1.6 }}>
                Container ke andar <strong style={{ color: "#ef4444" }}>localhost</strong> = container itself. 
                Dusre container ke liye hamesha <strong style={{ color: "#00d4ff" }}>container-name:port</strong> use karo.
              </p>
            </div>

            {/* Examples */}
            {dockerCommunicationExamples.map((example, idx) => (
              <div key={idx} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 10, marginBottom: 16, overflow: "hidden",
              }}>
                <button onClick={() => setExpandedExample(expandedExample === idx ? -1 : idx)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 10,
                    padding: "14px 18px", background: "transparent", border: "none",
                    cursor: "pointer", textAlign: "left",
                  }}>
                  <Database size={16} style={{ color: "#f97316", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, fontFamily: "'Geist',sans-serif", color: "#fff" }}>{example.title}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{example.desc}</div>
                  </div>
                  {expandedExample === idx ? <ChevronDown size={14} style={{ color: "var(--muted)" }} /> : <ChevronRight size={14} style={{ color: "var(--muted)" }} />}
                </button>

                {expandedExample === idx && (
                  <div style={{ padding: "0 18px 18px", borderTop: "1px solid var(--border)" }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "var(--muted)", letterSpacing: "1px", margin: "14px 0 10px" }}>MANUAL STEPS</div>
                    {example.steps.map((s, si) => (
                      <div key={si} style={{ marginBottom: 12 }}>
                        <div style={{ fontSize: 11, color: "#f97316", fontFamily: "'JetBrains Mono',monospace", marginBottom: 5 }}>{s.step}</div>
                        <div style={{
                          background: "var(--code-bg)", border: "1px solid var(--border)",
                          borderRadius: 6, padding: "9px 12px", display: "flex", alignItems: "flex-start", gap: 8,
                        }}>
                          <span style={{ color: "rgba(249,115,22,.4)", fontFamily: "'JetBrains Mono',monospace", fontSize: 12, flexShrink: 0, marginTop: 1 }}>$</span>
                          <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#e2e8f0", flex: 1, wordBreak: "break-all", lineHeight: 1.5 }}>{s.cmd}</code>
                          <CopyBtn text={s.cmd} id={`step-${idx}-${si}`} copied={copied} onCopy={copy} size="xs" />
                        </div>
                        <div style={{ fontSize: 12, color: "var(--muted2)", marginTop: 5, paddingLeft: 4 }}>💡 {s.explain}</div>
                      </div>
                    ))}

                    <button onClick={() => setShowCompose(showCompose === idx ? null : idx)} style={{
                      display: "flex", alignItems: "center", gap: 6,
                      background: "rgba(249,115,22,.08)", border: "1px solid rgba(249,115,22,.25)",
                      borderRadius: 6, padding: "7px 12px", cursor: "pointer", color: "#f97316",
                      fontFamily: "'JetBrains Mono',monospace", fontSize: 11, marginTop: 12,
                    }}>
                      <Layers size={12} />
                      {showCompose === idx ? "Hide" : "Show"} docker-compose.yml
                    </button>

                    {showCompose === idx && (
                      <div style={{ marginTop: 10 }}>
                        <CodeBlock code={example.compose} id={`ecompose-${idx}`} copied={copied} onCopy={copy} lang="yaml" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Shared volumes between containers */}
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 12 }}>
                Shared Volume Between Containers
              </h3>
              <CodeBlock
                code={`# Same named volume = shared data between containers
docker volume create shared-uploads

docker run -d --name api \\
  -v shared-uploads:/app/uploads \\
  node:20-alpine

docker run -d --name nginx \\
  -v shared-uploads:/usr/share/nginx/html/uploads:ro \\
  nginx:alpine

# In compose:
services:
  api:
    volumes:
      - shared-uploads:/app/uploads
  nginx:
    volumes:
      - shared-uploads:/usr/share/nginx/html/uploads:ro

volumes:
  shared-uploads:   # Both containers share this`}
                id="shared-volume"
                copied={copied}
                onCopy={copy}
                lang="bash"
              />
            </div>
          </div>
        )}

        {/* ── TAB: CLEANUP ── */}
        {activeTab === "cleanup" && (
          <div>
            <SectionHeader
              icon={<Trash2 size={18} style={{ color: "#ef4444" }} />}
              title="Docker Cleanup Commands"
              desc="Space reclaim karo — containers, images, volumes, networks, build cache"
              color="#ef4444"
            />

            {/* Space check first */}
            <div style={{
              background: "rgba(0,212,255,.05)", border: "1px solid rgba(0,212,255,.2)",
              borderRadius: 8, padding: "12px 16px", marginBottom: 20,
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12.5, color: "var(--muted2)" }}>
                  Cleanup se pehle pehle ye run karo — kya kha raha hai space:
                </p>
                <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: "#00d4ff" }}>docker system df</code>
              </div>
              <CopyBtn text="docker system df" id="sysdf" copied={copied} onCopy={copy} />
            </div>

            {/* Cleanup table */}
            <div style={{
              background: "var(--code-bg)", border: "1px solid var(--border)",
              borderRadius: 10, overflow: "hidden",
            }}>
              {/* Header */}
              <div style={{
                display: "grid", gridTemplateColumns: "2fr 2fr 80px 60px 60px",
                padding: "9px 14px", borderBottom: "1px solid var(--border)",
                fontFamily: "'JetBrains Mono',monospace", fontSize: 10,
                color: "var(--muted)", letterSpacing: "1px",
                background: "rgba(0,0,0,.2)",
              }}>
                <div>COMMAND</div>
                <div>WHAT IT DOES</div>
                <div>FREES</div>
                <div></div>
                <div>COPY</div>
              </div>

              {cleanupCommands.map((cc, i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "2fr 2fr 80px 60px 60px",
                  alignItems: "center", padding: "10px 14px",
                  borderBottom: i < cleanupCommands.length - 1 ? "1px solid rgba(30,45,69,.4)" : "none",
                  background: cc.nuclear
                    ? "rgba(239,68,68,.06)"
                    : cc.danger
                    ? "rgba(245,158,11,.03)"
                    : "transparent",
                }}>
                  <code style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
                    color: cc.nuclear ? "#fca5a5" : cc.danger ? "#fcd34d" : "#e2e8f0",
                    paddingRight: 8,
                  }}>{cc.cmd}</code>
                  <span style={{ fontSize: 12, color: "var(--muted2)", paddingRight: 8 }}>{cc.desc}</span>
                  <span style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
                    color: cc.frees === "—" ? "var(--muted)" : cc.frees.includes("High") || cc.frees === "Maximum" ? "#10b981" : "#f59e0b",
                    fontWeight: 700,
                  }}>{cc.frees}</span>
                  <div>
                    {cc.nuclear
                      ? <Tag label="NUCLEAR" type="danger" />
                      : cc.danger
                      ? <Tag label="DANGER" type="warn" />
                      : null}
                  </div>
                  <CopyBtn text={cc.cmd} id={`cu-${i}`} copied={copied} onCopy={copy} size="xs" />
                </div>
              ))}
            </div>

            {/* Nuclear warning */}
            <div style={{
              background: "rgba(239,68,68,.06)", border: "1px solid rgba(239,68,68,.2)",
              borderRadius: 8, padding: "14px 16px", marginTop: 16,
              display: "flex", gap: 10,
            }}>
              <Zap size={16} style={{ color: "#ef4444", flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ fontSize: 13, color: "#ef4444", display: "block", marginBottom: 6 }}>
                  Safe Cleanup Script — Monthly Run Karo
                </strong>
                <CodeBlock
                  code={`# Safe monthly cleanup — running containers safe hain
docker container prune -f      # Stopped containers
docker image prune -f          # Dangling images
docker network prune -f        # Unused networks  
docker builder prune -f        # Build cache
docker system df               # Check space after

# Output:
# Total reclaimed space: 2.5GB`}
                  id="safe-cleanup"
                  copied={copied}
                  onCopy={copy}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function hexRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : "0,212,255";
}
