const toggle = document.querySelector("#enabled");
const status = document.querySelector("[role=status]");

function showError(message) {
  status.textContent = message;
  status.hidden = false;
}

chrome.storage.local.get("enabled").then(({ enabled }) => {
  toggle.checked = enabled !== false;
  toggle.disabled = false;
}).catch(() => showError("Could not load the setting."));

toggle.addEventListener("change", async () => {
  const enabled = toggle.checked;
  status.hidden = true;
  try {
    await chrome.storage.local.set({ enabled });
  } catch {
    if (toggle.checked === enabled) toggle.checked = !enabled;
    showError("Could not save the setting.");
  }
});
