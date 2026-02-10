import { HASH_CORRETTO_BUSINESS } from "./env-config.js";

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verificaCodiceBusiness() {
  const input = document.getElementById("codiceInput");
  const messaggio = document.getElementById("messaggio");
  const codiceInserito = input.value.trim();

  messaggio.className = "errore";
  messaggio.style.display = "none";

  const hashInserito = await sha256(codiceInserito);

  if (hashInserito === HASH_CORRETTO_BUSINESS) {
    messaggio.textContent = "Accesso consentito! Reindirizzamento...";
    messaggio.className = "success";
    messaggio.style.display = "block";

    sessionStorage.setItem("accessoConcessoBusiness", "true");

    setTimeout(() => {
      window.location.href = "business-homepage.html";
    }, 1000);
  } else {
    messaggio.textContent = "Codice non valido. Riprova.";
    messaggio.style.display = "block";
    input.value = "";
    input.focus();
  }
}

document.getElementById("codiceInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") verificaCodiceBusiness();
});

document
  .getElementById("accediBusinessButton")
  .addEventListener("click", verificaCodiceBusiness);

window.onload = () => {
  document.getElementById("codiceInput").focus();
};

const togglePasswordBusiness = document.getElementById('togglePasswordBusiness');
const passwordInputBusiness = document.getElementById('codiceInput');

togglePasswordBusiness.addEventListener('click', function () {
    // toggle the type attribute
    const type = passwordInputBusiness.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInputBusiness.setAttribute('type', type);

    // toggle the eye / eye slash icon
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

