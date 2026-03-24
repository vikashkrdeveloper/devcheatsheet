"use client";

import { useState, useCallback } from "react";
import { cheatsheets } from "@/lib/cheatsheets";
import Header from "@/components/Header";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";
import SheetContent from "@/components/SheetContent";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSheetId, setActiveSheetId] = useState(cheatsheets[0].id);
  const [activeSectionId, setActiveSectionId] = useState(cheatsheets[0].sections[0].id);
  const [toastVisible, setToastVisible] = useState(false);

  const activeSheet = cheatsheets.find((s) => s.id === activeSheetId)!;

  const handleSheetChange = (id: string) => {
    setActiveSheetId(id);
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
        <LeftSidebar
          activeSheet={activeSheetId}
          activeSection={activeSectionId}
          onSheetChange={handleSheetChange}
          onSectionChange={setActiveSectionId}
          open={sidebarOpen}
        />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflowY: "auto", height: "calc(100vh - 56px)" }}>
          <div style={{ display: "flex", flex: 1, minWidth: 0 }}>
            <SheetContent key={activeSheetId} sheet={activeSheet} onSectionInView={handleSectionInView} />
            <RightSidebar sheet={activeSheet} activeSection={activeSectionId} onSectionClick={setActiveSectionId} />
          </div>
          <Footer />
        </div>
      </div>
      <Toast visible={toastVisible} message="Copied to clipboard!" />
    </div>
  );
}
