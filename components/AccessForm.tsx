"use client";

import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import {
  ACCESS_AREAS,
  grantAccess,
  isValidCode,
  type AccessArea,
} from "@/lib/access";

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

/** Modulo di inserimento del codice (porting di Source/access*.js). */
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

  async function verify() {
    const id = (message?.id ?? 0) + 1;

    if (await isValidCode(area, code)) {
      setMessage({
        id,
        kind: "success",
        text: "Accesso consentito! Reindirizzamento...",
      });
      grantAccess(area);
      setTimeout(() => router.push(ACCESS_AREAS[area].homePath), 1000);
    } else {
      // Nuovo id a ogni tentativo: React rimonta il messaggio e l'animazione riparte.
      setMessage({ id, kind: "errore", text: "Codice non valido. Riprova." });
      setCode("");
      inputRef.current?.focus();
    }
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
