"use client";

import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { login } from "@/app/actions/access";
import type { AccessArea } from "@/lib/access-areas";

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
            <FontAwesomeIcon icon={visible ? faEye : faEyeSlash} />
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
