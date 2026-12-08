import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";

/** Voce di menu con icona e link (classi .menu-item di globals.css). */
export function MenuItem({
  href,
  icon,
  fill = false,
  children,
}: {
  href: string;
  icon: IconName;
  /** Variante con sfondo in hover (.menu-fill). */
  fill?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={fill ? "menu-item menu-fill" : "menu-item"}>
      <div className="menu-item-icon">
        <Icon name={icon} />
      </div>
      <Link href={href} className="menu-item-text">
        {children}
      </Link>
    </div>
  );
}
