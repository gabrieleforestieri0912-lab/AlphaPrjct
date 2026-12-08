import type { Metadata } from "next";
import { AccessForm } from "@/components/AccessForm";
import "./page.css";

export const metadata: Metadata = { title: "Accesso Template Business Room" };

export default function BusinessAccessPage() {
  return (
    <div className="page-business-access">
      <AccessForm
        area="business"
        title="🔐 SCALA IL TUO PERSONAL BRAND"
        description="Inserisci il codice per accedere al template esclusivo."
        placeholder="Inserisci codice..."
        buttonLabel="Accedi al Template"
      />
    </div>
  );
}
