export function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

export function syncLength(rangeEl, numberEl, valueEl, value) {
  let v = Number(value);
  if (!Number.isFinite(v)) v = 20;
  v = Math.max(4, Math.min(128, v));

  rangeEl.value = String(v);
  numberEl.value = String(v);
  valueEl.textContent = String(v);
}

export function animateCopySuccess(copyBtn, copiedText, normalText) {
  copyBtn.dataset.copied = "true";
  copyBtn.textContent = copiedText;

  setTimeout(() => {
    copyBtn.dataset.copied = "false";
    copyBtn.textContent = normalText;
  }, 1400);
}

export function renderHistory(historyListEl, history, t, onClickItem) {
  historyListEl.innerHTML = "";

  if (!history.length) {
    const empty = document.createElement("div");
    empty.className = "history-item";
    empty.textContent = t("emptyHistory");
    historyListEl.appendChild(empty);
    return;
  }

  history.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "history-item";

    const pwd = document.createElement("div");
    pwd.className = "history-password";
    pwd.textContent = item.password;

    const meta = document.createElement("div");
    meta.className = "history-meta";

    const date = new Date(item.date);

    const left = document.createElement("span");
    left.textContent = `${t("generatedAt")}: ${date.toLocaleString()}`;

    const right = document.createElement("span");
    right.textContent = `${item.length} chars`;

    meta.append(left, right);
    wrapper.append(pwd, meta);

    wrapper.addEventListener("click", () => onClickItem(item));
    historyListEl.appendChild(wrapper);
  });
}