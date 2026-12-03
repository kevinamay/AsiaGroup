// Five radically different UI variants of the Asia Group Company Profile, switchable via ?variant=A..E, on the throwaway /prototype route.
import { Suspense } from "react";
import { PrototypeShell } from "@/components/prototypes/PrototypeShell";

export default function PrototypePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
          Memuat prototipe Asia Group...
        </div>
      }
    >
      <PrototypeShell />
    </Suspense>
  );
}
