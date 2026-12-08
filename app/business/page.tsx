import type { Metadata } from "next";
import { VideoBanner } from "@/components/banners";
import "./business.css";
import { Icon } from "@/components/icons";
import { MenuItem } from "@/components/MenuItem";

export const metadata: Metadata = { title: "ALPHA PRJCT BUSINESS ROOM" };

export default function BusinessPage() {
  return (
    <>
      <div className="theme-business">
        <VideoBanner />
        <div className="page-container">
          <div className="card card-center">
            <div className="card-header">
              <div className="card-header-icon">
                <Icon name="circleDown" />
              </div>
              <div className="card-title">AUTOREALIZZAZIONE</div>
            </div>
            <div className="menu-list">
              <MenuItem href="/item/start?source=business" icon="circlePlay">
                INIZIA DA QUI
              </MenuItem>
              <MenuItem
                href="/item/upgrade?source=business"
                icon="circleUpOutline"
              >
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
                <MenuItem href="/item/benefits?source=business" icon="star">
                  Vantaggi Esclusivi
                </MenuItem>
              </div>
            </div>
            <div className="right-column">
              <div className="card card-blu">
                <div className="card-header">
                  <div className="card-header-icon">
                    <Icon name="pen" />
                  </div>
                  <div className="card-title title-white">PERCORSI</div>
                </div>
                <MenuItem href="/item/business-info" icon="circleInfo" fill>
                  Informazione e Corsi
                </MenuItem>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
