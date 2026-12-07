// ===== SecurePass - Générateur de mots de passe =====

// ---------- Jeux de caractères ----------
const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/"
};

const AMBIGUOUS = /[O0lI1]/g; // caractères qu'on peut confondre

// ---------- Éléments du DOM ----------
const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const errorMsg = document.getElementById("error");
const toast = document.getElementById("toast");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const entropyText = document.getElementById("entropyText");

const checkboxes = {
  uppercase: document.getElementById("uppercase"),
  lowercase: document.getElementById("lowercase"),
  numbers: document.getElementById("numbers"),
  symbols: document.getElementById("symbols")
};
const excludeAmbiguous = document.getElementById("ambiguous");

let animationTimer = null;
let toastTimer = null;

// ---------- Fonctions utilitaires ----------

// Retourne un entier aléatoire entre 0 et max - 1 (avec Math.random)
function randomInt(max) {
  return Math.floor(Math.random() * max);
}

// Retourne un caractère aléatoire d'une chaîne
function randomChar(str) {
  return str.charAt(randomInt(str.length));
}

// Mélange un tableau (algorithme de Fisher-Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Construit la liste des jeux de caractères choisis par l'utilisateur
function getSelectedSets() {
  const sets = [];
  for (const key in checkboxes) {
    if (checkboxes[key].checked) {
      let chars = CHARSETS[key];
      if (excludeAmbiguous.checked) {
        chars = chars.replace(AMBIGUOUS, "");
      }
      sets.push(chars);
    }
  }
  return sets;
}

// ---------- Génération du mot de passe ----------
function generatePassword(length, sets) {
  const pool = sets.join("");
  const result = [];

  // 1) Garantir au moins un caractère de chaque type choisi
  sets.forEach(set => result.push(randomChar(set)));

  // 2) Compléter jusqu'à la longueur demandée
  while (result.length < length) {
    result.push(randomChar(pool));
  }

  // 3) Mélanger pour que les caractères garantis ne soient pas toujours au début
  return shuffle(result).join("");
}

// ---------- Force du mot de passe ----------
function evaluateStrength(length, poolSize) {
  // Entropie = longueur x log2(taille de l'alphabet)
  const entropy = length * Math.log2(poolSize);
  let label, color, percent;

  if (entropy < 40) {
    label = "Faible"; color = "var(--weak)"; percent = 25;
  } else if (entropy < 60) {
    label = "Moyen"; color = "var(--medium)"; percent = 50;
  } else if (entropy < 80) {
    label = "Fort"; color = "var(--strong)"; percent = 75;
  } else {
    label = "Très fort"; color = "var(--very-strong)"; percent = 100;
  }

  strengthFill.style.width = percent + "%";
  strengthFill.style.background = color;
  strengthText.textContent = label;
  entropyText.textContent = Math.round(entropy) + " bits";
}

// ---------- Animation « déchiffrement » ----------
function animatePassword(finalPassword, pool) {
  clearInterval(animationTimer);
  let step = 0;
  const totalSteps = 12;

  animationTimer = setInterval(() => {
    step++;
    // On révèle progressivement les vrais caractères de gauche à droite
    const revealed = Math.floor((step / totalSteps) * finalPassword.length);
    let display = finalPassword.slice(0, revealed);
    for (let i = revealed; i < finalPassword.length; i++) {
      display += randomChar(pool);
    }
    passwordInput.value = display;

    if (step >= totalSteps) {
      clearInterval(animationTimer);
      passwordInput.value = finalPassword;
    }
  }, 40);

  // Petit flash autour du champ
  passwordInput.classList.remove("flash");
  void passwordInput.offsetWidth; // force le redémarrage de l'animation
  passwordInput.classList.add("flash");
}
// ---------- Gestion de l'erreur ----------
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("shake");
  void errorMsg.offsetWidth;
  errorMsg.classList.add("shake");
}

function clearError() {
  errorMsg.textContent = "";
}

// ---------- Action : générer ----------
function handleGenerate() {
  const sets = getSelectedSets();

  if (sets.length === 0) {
    showError("⚠️ Choisissez au moins un type de caractères.");
    return;
  }
  clearError();

  const length = parseInt(lengthSlider.value, 10);
  const pool = sets.join("");
  const password = generatePassword(length, sets);

  animatePassword(password, pool);
  evaluateStrength(length, pool.length);
}

// ---------- Action : copier ----------
async function copyPassword() {
  const password = passwordInput.value;
  if (!password) {
    showError("⚠️ Générez d'abord un mot de passe.");
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
  } catch (e) {
    // Solution de secours pour les anciens navigateurs
    passwordInput.select();
    document.execCommand("copy");
    window.getSelection().removeAllRanges();
  }

  // Feedback visuel
  copyBtn.classList.add("copied");
  copyBtn.querySelector(".icon").textContent = "✔️";
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    copyBtn.classList.remove("copied");
    copyBtn.querySelector(".icon").textContent = "📋";
  }, 1800);
}

// ---------- Effet ripple sur le bouton ----------
function createRipple(event) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);

  const circle = document.createElement("span");
  circle.classList.add("ripple");
  circle.style.width = circle.style.height = size + "px";
  circle.style.left = event.clientX - rect.left - size / 2 + "px";
  circle.style.top = event.clientY - rect.top - size / 2 + "px";

  button.appendChild(circle);
  setTimeout(() => circle.remove(), 600);
}

// ---------- Événements ----------
generateBtn.addEventListener("click", (e) => {
  createRipple(e);
  handleGenerate();
});

copyBtn.addEventListener("click", copyPassword);

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
  lengthValue.classList.remove("bump");
  void lengthValue.offsetWidth;
  lengthValue.classList.add("bump");
});

// Effacer l'erreur dès que l'utilisateur modifie un critère
Object.values(checkboxes).forEach(cb => cb.addEventListener("change", clearError));

// Générer un premier mot de passe au chargement de la page
handleGenerate();
