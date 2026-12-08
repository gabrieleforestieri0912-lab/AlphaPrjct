import type { Metadata } from "next";
import { AccessForm } from "@/components/AccessForm";
import "./page.css";

export const metadata: Metadata = { title: "Accesso al Template" };

export default function AccessPage() {
  return (
    <div className="page-access">
      <AccessForm
        area="standard"
        title="💥 ACCEDI AD ALPHAPRJCT.it"
        description="Inserisci il codice di accesso per continuare."
        placeholder="Inserisci il codice..."
        buttonLabel="Accedi"
        inputGroupClassName="input-group"
      />
    </div>
  );
}
