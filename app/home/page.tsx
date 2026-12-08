import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import { Icon } from "@/components/icons";
import { MenuItem } from "@/components/MenuItem";

export const metadata: Metadata = { title: "ALPHA PRJCT" };

export default function HomePage() {
  return (
    <>
      <SiteBanner />
      <div className="page-container">
        <div className="card card-center">
          <div className="card-header">
            <div className="card-header-icon">
              <Icon name="circleDown" />
            </div>
            <div className="card-title">AUTOREALIZZAZIONE</div>
          </div>
          <div className="menu-list">
            <MenuItem href="/item/start" icon="circlePlay">
              INIZIA DA QUI
            </MenuItem>
            <MenuItem href="/item/alpha-prjct-30" icon="bolt">
              ALPHA PRJCT 30
            </MenuItem>
            <MenuItem href="/item/body" icon="universalAccess">
              MIGLIORA IL TUO CORPO
            </MenuItem>
            <MenuItem href="/item/upgrade" icon="circleUpOutline">
              UPGRADE E ESTENSIONI
            </MenuItem>
          </div>
        </div>
        <div className="cards-row">
          <div className="left-column">
            <div className="card">
              <div className="card-header">
                <div className="card-header-icon">
                  <Icon name="download" />
                </div>
                <div className="card-title">GENERALI</div>
              </div>
              <MenuItem href="/item/benefits" icon="star">
                Vantaggi Esclusivi
              </MenuItem>
            </div>
          </div>
          <div className="right-column">
            <div className="card card-red">
              <div className="card-header">
                <div className="card-header-icon">
                  <Icon name="pen" />
                </div>
                <div className="card-title title-white">PERCORSI</div>
              </div>
              <MenuItem href="/item/info" icon="circleInfo" fill>
                Informazione e Corsi
              </MenuItem>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
