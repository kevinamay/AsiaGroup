"use client";

import { useState } from "react";
import { AiAssistantPanel, AiAssistantTrigger } from "./AiAssistantWidget";
import {
  WhatsAppDialogPanel,
  WhatsAppTrigger,
} from "./FloatingWhatsAppWidget";

type ActivePanel = "ai" | "whatsapp" | null;

export function FloatingActionDock() {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  return (
    <div className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-1.75rem)] pb-[env(safe-area-inset-bottom)] print:hidden">
      {/* Dialog Slot (renders cleanly above both stacked orbs) */}
      <AiAssistantPanel
        isOpen={activePanel === "ai"}
        onClose={() => setActivePanel(null)}
      />

      {activePanel === "whatsapp" && (
        <WhatsAppDialogPanel onClose={() => setActivePanel(null)} />
      )}

      {/* Vertical Stack: Expanding Minimal Orbs (AI on top, Sales B2B below) */}
      <div className="flex flex-col items-end gap-2">
        <AiAssistantTrigger
          isOpen={activePanel === "ai"}
          onClick={() =>
            setActivePanel((prev) => (prev === "ai" ? null : "ai"))
          }
        />
        <WhatsAppTrigger
          isOpen={activePanel === "whatsapp"}
          onClick={() =>
            setActivePanel((prev) => (prev === "whatsapp" ? null : "whatsapp"))
          }
        />
      </div>
    </div>
  );
}
