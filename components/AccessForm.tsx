"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { login } from "@/app/actions/access";
import type { AccessArea } from "@/lib/access-areas";

// Icone "eye" / "eye-slash" di Font Awesome Free (CC BY 4.0), viewBox 0 0 576 512.
const EYE_PATHS = {
  open: "M288 32c-80.8 0-145.5 36.8-192.6 80.6-46.8 43.5-78.1 95.4-93 131.1-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64-11.5 0-22.3-3-31.7-8.4-1 10.9-.1 22.1 2.9 33.2 13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-12.2-45.7-55.5-74.8-101.1-70.8 5.3 9.3 8.4 20.1 8.4 31.7z",
  closed:
    "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM204.5 138.7c23.5-16.8 52.4-26.7 83.5-26.7 79.5 0 144 64.5 144 144 0 31.1-9.9 59.9-26.7 83.5l-34.7-34.7c12.7-21.4 17-47.7 10.1-73.7-13.7-51.2-66.4-81.6-117.6-67.9-8.6 2.3-16.7 5.7-24 10l-34.7-34.7zM325.3 395.1c-11.9 3.2-24.4 4.9-37.3 4.9-79.5 0-144-64.5-144-144 0-12.9 1.7-25.4 4.9-37.3L69.4 139.2c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6l-64.2-64.2z",
};

const eyeIconStyle = {
  display: "inline-block",
  height: "1em",
  width: "1.25em",
  verticalAlign: "-0.125em",
  overflow: "visible",
} as const;

type Message = { id: number; kind: "errore" | "success"; text: string };

interface AccessFormProps {
  area: AccessArea;
  title: string;
  description: string;
  placeholder: string;
  buttonLabel: string;
  /** Classe del contenitore del campo (la pagina business non la usa). */
  inputGroupClassName?: string;
}

/** Modulo di inserimento del codice: la verifica avviene sul server (app/actions/access.ts). */
export function AccessForm({
  area,
  title,
  description,
  placeholder,
  buttonLabel,
  inputGroupClassName,
}: AccessFormProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState("");
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);
  const [pending, setPending] = useState(false);

  async function verify() {
    if (pending) return;
    const id = (message?.id ?? 0) + 1;
    setPending(true);
    const result = await login(area, code);

    if (result.ok) {
      setMessage({
        id,
        kind: "success",
        text: "Accesso consentito! Reindirizzamento...",
      });
      setTimeout(() => router.push(result.redirectTo), 1000);
      return;
    }

    setPending(false);
    // Nuovo id a ogni tentativo: React rimonta il messaggio e l'animazione riparte.
    setMessage({
      id,
      kind: "errore",
      text:
        result.error === "server"
          ? "Errore del server. Riprova più tardi."
          : "Codice non valido. Riprova.",
    });
    setCode("");
    inputRef.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") void verify();
  }

  return (
    <div className="container">
      <h1>{title}</h1>
      <div className="testo">{description}</div>
      <div className={inputGroupClassName}>
        <div className="password-container">
          <input
            ref={inputRef}
            type={visible ? "text" : "password"}
            id="codiceInput"
            placeholder={placeholder}
            maxLength={10}
            autoFocus
            value={code}
            onChange={(event) => setCode(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <span
            className="toggle-password"
            role="button"
            aria-label={visible ? "Nascondi codice" : "Mostra codice"}
            onClick={() => setVisible((v) => !v)}
          >
            <svg viewBox="0 0 576 512" style={eyeIconStyle} aria-hidden="true">
              <path
                fill="currentColor"
                d={visible ? EYE_PATHS.open : EYE_PATHS.closed}
              />
            </svg>
          </span>
        </div>
      </div>
      <button type="button" onClick={() => void verify()}>
        {buttonLabel}
      </button>
      {message && (
        <div
          key={message.id}
          className={message.kind}
          style={{ display: "block" }}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
