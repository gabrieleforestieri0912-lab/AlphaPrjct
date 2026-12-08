import type { Metadata } from "next";
import { AdaptiveBanner } from "@/components/banners";
import { MenuItem } from "@/components/MenuItem";

export const metadata: Metadata = { title: "Allenamento e Alimentazione" };

export default function WarriorBodyWorkoutNutricionPage() {
  return (
    <>
      <AdaptiveBanner />
      <section className="container-content">
        <section className="wrapper-content">
          <div className="info-list">
            <h2>✅ Pilastri alimentazione</h2>
            <MenuItem href="/warrior-body/macros" icon="folderPlus">
              Come funzionano i macros
            </MenuItem>
            <MenuItem href="/warrior-body/important" icon="folderPlus">
              L'importanza dell'allenamento
            </MenuItem>
            <MenuItem href="/warrior-body/myths" icon="folderPlus">
              I miti più grandi da sfatare
            </MenuItem>
          </div>
          <div className="info-list">
            <h2>⭕ Pilastri Allenamento</h2>
            <MenuItem href="/warrior-body/mentality" icon="network">
              Mentalità giusta
            </MenuItem>
            <MenuItem href="/warrior-body/p1" icon="hexagon">
              Pilastro 1
            </MenuItem>
            <MenuItem href="/warrior-body/p2" icon="hexagon">
              Pilastro 2
            </MenuItem>
            <MenuItem href="/warrior-body/p3" icon="hexagon">
              Pilastro 3
            </MenuItem>
            <MenuItem href="/warrior-body/p4" icon="hexagon">
              Pilastro 4
            </MenuItem>
            <MenuItem href="/warrior-body/p5" icon="hexagon">
              Pilastro 5
            </MenuItem>
          </div>
          <div className="info-list">
            <h2>❌ Chiarimenti</h2>
            <MenuItem href="/warrior-body/schedule" icon="file">
              Durata della scheda
            </MenuItem>
            <MenuItem href="/warrior-body/old-school" icon="file">
              Allenamento Scientifico o Old School?
            </MenuItem>
            <MenuItem href="/warrior-body/types-work" icon="file">
              Tipi di Lavori
            </MenuItem>
            <MenuItem href="/warrior-body/step" icon="file">
              Step Strutturali
            </MenuItem>
          </div>
        </section>
      </section>
    </>
  );
}
