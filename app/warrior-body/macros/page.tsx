import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Come funzionano i macros" };

export default function WarriorBodyMacrosPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="paragraph small-note">
          I macros, abbreviazione di macronutrienti, sono i tre nutrienti
          principali che il nostro corpo usa per avere energia e funzionare
          bene. Quest'ultimi sono:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            <span>🔹Carboidrati</span>
          </li>
          <li className="icon-list-item">
            <span>🔹Proteine</span>
          </li>
          <li className="icon-list-item">
            <span>🔹Grassi</span>
          </li>
        </ul>
        <div className="title-medium">A cosa servono?</div>
        <div className="paragraph">
          🥞 Carboidrati: sono la fonte principale di energia. Il corpo li
          trasforma in zuccheri semplici che danno energia ai muscoli e al
          cervello. Li trovi in alimenti come pane, pasta, riso, frutta e
          verdura.
        </div>
        <div className="paragraph">
          🐟 Proteine: sono importanti per costruire e riparare i muscoli, la
          pelle, i capelli e altri tessuti. Le trovi in carne, pesce, uova,
          latte, legumi.
        </div>
        <div className="paragraph">
          🥑 Grassi: danno energia, aiutano il corpo a funzionare bene e
          proteggono gli organi. Si trovano in olio, burro, noci, avocado.
        </div>
        <div className="title-medium"></div>
        <div className="paragraph">
          🍖 Carboidrati e proteine: 4 calorie per ogni grammo.
          <br />
          🥑 Grassi: 9 calorie per grammo (quasi il doppio).
        </div>
        <div className="title-medium">
          ⁉️ Perché è importante sapere quanti macros mangiare?
        </div>
        <div className="paragraph small-note">
          Perché sapere quanti carboidrati, proteine e grassi mangi ogni giorno
          ti aiuta a raggiungere i tuoi obiettivi, per esempio:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            <span>
              Se vuoi dimagrire, magari mangi meno carboidrati e grassi.
            </span>
          </li>
          <li className="icon-list-item">
            <span>
              Se vuoi aumentare i muscoli, mangi più proteine e carboidrati.
            </span>
          </li>
          <li className="icon-list-item">
            <span>
              Se vuoi solo stare in forma, cerchi un equilibrio tra tutti e tre.
            </span>
          </li>
        </ul>
        <div className="title-medium">🕵🏻‍♂️ Come si calcolano?</div>
        <div className="paragraph small-note">
          Immagina che tu abbia bisogno di 2000 calorie al giorno: Se vuoi il
          40% delle calorie dai carboidrati, prendi il 40% di 2000 (cioè 800
          calorie) e lo dividi per 4 (perché ogni grammo di carboidrati ha 4
          calorie): così ottieni quanti grammi di carboidrati mangiare. Fai lo
          stesso per proteine e grassi (ma con 9 calorie per grammo per i
          grassi).
        </div>
        <div className="title-medium">✍🏻 Riassumendo:</div>
        <div className="paragraph small-note">
          I macros sono i nutrienti principali che danno energia e fanno
          funzionare il corpo.
          <br />
          Controllare i macros ti aiuta a mangiare in modo giusto per i tuoi
          obiettivi.
          <br />
          Ognuno ha bisogno di quantità diverse a seconda di chi è e cosa vuole
          fare.
        </div>
      </div>
    </>
  );
}
