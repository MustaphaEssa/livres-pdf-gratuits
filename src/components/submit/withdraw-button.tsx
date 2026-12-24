"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function WithdrawButton({ id, label, confirm }: { id: string; label: string; confirm: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-outline"
      disabled={busy}
      onClick={async () => {
        if (!window.confirm(confirm)) return;
        setBusy(true);
        await fetch(`/api/soumissions/${id}`, { method: "DELETE" });
        router.refresh();
        setBusy(false);
      }}
    >
      {label}
    </button>
  );
}
