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