"use client";

import { useState, useCallback } from "react";
import { cheatsheets } from "@/lib/cheatsheets";
import Header from "@/components/Header";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";
import SheetContent from "@/components/SheetContent";
import DockerDeepDive from "@/components/DockerDeepDive";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";
import { Network } from "lucide-react";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSheetId, setActiveSheetId] = useState(cheatsheets[0].id);
  const [activeSectionId, setActiveSectionId] = useState(cheatsheets[0].sections[0].id);
  const [activeView, setActiveView] = useState<"sheets" | "docker-deep">("sheets");
  const [toastVisible, setToastVisible] = useState(false);

  const activeSheet = cheatsheets.find((s) => s.id === activeSheetId)!;

  const handleSheetChange = (id: string) => {
    setActiveSheetId(id);
    setActiveView("sheets");
    const sheet = cheatsheets.find((s) => s.id === id);
    if (sheet) setActiveSectionId(sheet.sections[0].id);
  };

  const handleSectionInView = useCallback((id: string) => {
    setActiveSectionId(id);
  }, []);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header onMenuToggle={() => setSidebarOpen((v) => !v)} menuOpen={sidebarOpen} />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left sidebar */}
        <aside
          style={{
            width: sidebarOpen ? "260px" : "0",
            minWidth: sidebarOpen ? "260px" : "0",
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
          {/* Docker Deep Dive special link */}
          <div style={{ padding: "12px 12px 0" }}>
            <button
              onClick={() => setActiveView("docker-deep")}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 10px",
                borderRadius: "7px",
                cursor: "pointer",
                border: "none",
                background: activeView === "docker-deep"
                  ? "rgba(0,212,255,0.1)"
                  : "rgba(0,212,255,0.04)",
                color: activeView === "docker-deep" ? "#00d4ff" : "var(--muted2)",
                marginBottom: "8px",
                transition: "all 0.15s ease",
              }}
            >
              <Network size={14} />
              <span style={{ fontSize: "12px", fontWeight: 600, fontFamily: "'Geist', sans-serif" }}>
                Docker Deep Dive
              </span>
              <span style={{
                marginLeft: "auto",
                fontSize: "9px",
                background: "rgba(0,212,255,0.15)",
                color: "#00d4ff",
                border: "1px solid rgba(0,212,255,0.3)",
                padding: "1px 5px",
                borderRadius: "3px",
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                NEW
              </span>
            </button>

            <div style={{
              height: "1px",
              background: "var(--border)",
              margin: "0 0 8px",
            }} />
          </div>

          <div style={{ flex: 1, overflow: "hidden" }}>
            <LeftSidebar
              activeSheet={activeSheetId}
              activeSection={activeSectionId}
              onSheetChange={handleSheetChange}
              onSectionChange={setActiveSectionId}
              open={true}
            />
          </div>
        </aside>

        {/* Main content */}
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          overflowY: "auto",
          height: "calc(100vh - 56px)",
        }}>
          <div style={{ display: "flex", flex: 1, minWidth: 0 }}>
            {activeView === "docker-deep" ? (
              <DockerDeepDive />
            ) : (
              <>
                <SheetContent
                  key={activeSheetId}
                  sheet={activeSheet}
                  onSectionInView={handleSectionInView}
                />
                <RightSidebar
                  sheet={activeSheet}
                  activeSection={activeSectionId}
                  onSectionClick={setActiveSectionId}
                />
              </>
            )}
          </div>
          <Footer />
        </div>
      </div>

      <Toast visible={toastVisible} message="Copied to clipboard!" />
    </div>
  );
}
