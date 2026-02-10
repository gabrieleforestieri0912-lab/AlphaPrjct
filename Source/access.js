import { HASH_CORRETTO } from "./env-config.js";

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verificaCodice() {
  const input = document.getElementById("codiceInput");
  const messaggio = document.getElementById("messaggio");
  const codiceInserito = input.value.trim();

  messaggio.className = "errore";
  messaggio.style.display = "none";

  const hashInserito = await sha256(codiceInserito);

  if (hashInserito === HASH_CORRETTO) {
    messaggio.textContent = "Accesso consentito! Reindirizzamento...";
    messaggio.className = "success";
    messaggio.style.display = "block";

    sessionStorage.setItem("accessoConcesso", "true");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } else {
    messaggio.textContent = "Codice non valido. Riprova.";
    messaggio.style.display = "block";
    input.value = "";
    input.focus();
  }
}

document.getElementById("codiceInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") verificaCodice();
});

document
  .getElementById("accediButton")
  .addEventListener("click", verificaCodice);

window.onload = () => {
  document.getElementById("codiceInput").focus();
};

const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('codiceInput');

togglePassword.addEventListener('click', function () {
    // toggle the type attribute
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // toggle the eye / eye slash icon
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

