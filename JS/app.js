import { i18n } from "./i18n.js";
import { generatePasswordFromOptions, assessStrength } from "./password.js";
import { setText, syncLength, animateCopySuccess, renderHistory } from "./ui.js";

const state = {
  lang: localStorage.getItem("dupass_lang") || "pt",
  history: JSON.parse(localStorage.getItem("dupass_history") || "[]")
};

const els = {
  language: document.getElementById("language"),
  passwordOutput: document.getElementById("passwordOutput"),
  copyBtn: document.getElementById("copyBtn"),
  generateBtn: document.getElementById("generateBtn"),
  lengthRange: document.getElementById("lengthRange"),
  lengthNumber: document.getElementById("lengthNumber"),
  lengthValue: document.getElementById("lengthValue"),
  includeUppercase: document.getElementById("includeUppercase"),
  includeLowercase: document.getElementById("includeLowercase"),
  includeNumbers: document.getElementById("includeNumbers"),
  includeSymbols: document.getElementById("includeSymbols"),
  excludeSimilar: document.getElementById("excludeSimilar"),
  excludeAmbiguous: document.getElementById("excludeAmbiguous"),
  requireEveryType: document.getElementById("requireEveryType"),
  strengthLabel: document.getElementById("strengthLabel"),
  strengthMeta: document.getElementById("strengthMeta"),
  meterBar: document.getElementById("meterBar"),
  historyList: document.getElementById("historyList"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn")
};

function t(key) {
  return i18n[state.lang][key];
}

function getOptions() {
  return {
    length: Number(els.lengthRange.value),
    includeUppercase: els.includeUppercase.checked,
    includeLowercase: els.includeLowercase.checked,
    includeNumbers: els.includeNumbers.checked,
    includeSymbols: els.includeSymbols.checked,
    excludeSimilar: els.excludeSimilar.checked,
    excludeAmbiguous: els.excludeAmbiguous.checked,
    requireEveryType: els.requireEveryType.checked
  };
}

function saveHistory(password) {
  const entry = {
    password,
    date: new Date().toISOString(),
    length: password.length
  };

  state.history.unshift(entry);
  state.history = state.history.slice(0, 12);
  localStorage.setItem("dupass_history", JSON.stringify(state.history));
}

function updateStrength() {
  const data = assessStrength(getOptions(), t);
  els.strengthLabel.textContent = data.label;
  els.meterBar.style.width = `${data.width}%`;
  els.meterBar.style.background = data.color;
  els.strengthMeta.textContent = `${t("scoreMessage")(data.entropy)} ${t("optionsMessage")(data.activeSets)}`;
}

function updateHistory() {
  renderHistory(els.historyList, state.history, t, async (item) => {
    els.passwordOutput.value = item.password;
    try {
      await navigator.clipboard.writeText(item.password);
      animateCopySuccess(els.copyBtn, t("copiedBtn"), t("copyBtn"));
    } catch (_) {}
  });
}

function applyLanguage() {
  const dict = i18n[state.lang];
  document.documentElement.lang = state.lang;
  els.language.value = state.lang;

  [
    "appTitle", "appSubtitle", "languageLabel", "generatedPasswordLabel",
    "copyBtn", "generateBtn", "lengthLabel", "lengthInputLabel",
    "presetLabel", "presetBalanced", "presetStrong", "presetMemorable", "presetPin",
    "settingsLabel", "uppercaseTitle", "uppercaseDesc", "lowercaseTitle", "lowercaseDesc",
    "numbersTitle", "numbersDesc", "symbolsTitle", "symbolsDesc",
    "excludeSimilarTitle", "excludeSimilarDesc", "excludeAmbiguousTitle", "excludeAmbiguousDesc",
    "requireEveryTypeTitle", "requireEveryTypeDesc", "strengthTitle", "tip1Title", "tip1Text",
    "tip2Title", "tip2Text", "footerNote", "historyTitle", "historySubtitle",
    "clearHistoryBtn", "historyNote"
  ].forEach((key) => setText(key, dict[key]));

  if (els.copyBtn.dataset.copied === "true") {
    els.copyBtn.textContent = dict.copiedBtn;
  }

  updateHistory();
  updateStrength();
}

function generatePassword() {
  const options = getOptions();

  if (
    !options.includeUppercase &&
    !options.includeLowercase &&
    !options.includeNumbers &&
    !options.includeSymbols
  ) {
    alert(t("needCharType"));
    return;
  }

  const password = generatePasswordFromOptions(options);

  els.passwordOutput.value = password;
  saveHistory(password);
  updateHistory();
  updateStrength();
}

async function copyPassword() {
  const value = els.passwordOutput.value.trim();
  if (!value) return;

  try {
    await navigator.clipboard.writeText(value);
    animateCopySuccess(els.copyBtn, t("copiedBtn"), t("copyBtn"));
  } catch (error) {
    alert(t("copyFailed"));
  }
}

function applyPreset(type) {
  switch (type) {
    case "balanced":
      syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, 16);
      els.includeUppercase.checked = true;
      els.includeLowercase.checked = true;
      els.includeNumbers.checked = true;
      els.includeSymbols.checked = true;
      els.excludeSimilar.checked = false;
      els.excludeAmbiguous.checked = false;
      els.requireEveryType.checked = true;
      break;

    case "strong":
      syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, 24);
      els.includeUppercase.checked = true;
      els.includeLowercase.checked = true;
      els.includeNumbers.checked = true;
      els.includeSymbols.checked = true;
      els.excludeSimilar.checked = true;
      els.excludeAmbiguous.checked = false;
      els.requireEveryType.checked = true;
      break;

    case "memorable":
      syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, 18);
      els.includeUppercase.checked = true;
      els.includeLowercase.checked = true;
      els.includeNumbers.checked = true;
      els.includeSymbols.checked = false;
      els.excludeSimilar.checked = true;
      els.excludeAmbiguous.checked = true;
      els.requireEveryType.checked = true;
      break;

    case "pin":
      syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, 6);
      els.includeUppercase.checked = false;
      els.includeLowercase.checked = false;
      els.includeNumbers.checked = true;
      els.includeSymbols.checked = false;
      els.excludeSimilar.checked = false;
      els.excludeAmbiguous.checked = false;
      els.requireEveryType.checked = false;
      break;
  }

  updateStrength();
  generatePassword();
}

function bindEvents() {
  els.language.addEventListener("change", () => {
    state.lang = els.language.value;
    localStorage.setItem("dupass_lang", state.lang);
    applyLanguage();
  });

  els.lengthRange.addEventListener("input", (e) => {
    syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, e.target.value);
    updateStrength();
  });

  els.lengthNumber.addEventListener("input", (e) => {
    syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, e.target.value);
    updateStrength();
  });

  [
    els.includeUppercase,
    els.includeLowercase,
    els.includeNumbers,
    els.includeSymbols,
    els.excludeSimilar,
    els.excludeAmbiguous,
    els.requireEveryType
  ].forEach((el) => {
    el.addEventListener("change", updateStrength);
  });

  els.generateBtn.addEventListener("click", generatePassword);
  els.copyBtn.addEventListener("click", copyPassword);

  document.querySelectorAll("[data-length]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, btn.dataset.length);
      updateStrength();
      generatePassword();
    });
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyPreset(btn.dataset.preset);
    });
  });

  els.clearHistoryBtn.addEventListener("click", () => {
    state.history = [];
    localStorage.setItem("dupass_history", JSON.stringify(state.history));
    updateHistory();
  });
}

function init() {
  state.lang = i18n[state.lang] ? state.lang : "pt";
  syncLength(els.lengthRange, els.lengthNumber, els.lengthValue, 20);
  bindEvents();
  applyLanguage();
  generatePassword();
}

init();