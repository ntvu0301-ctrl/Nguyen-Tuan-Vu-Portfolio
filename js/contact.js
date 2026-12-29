/**
 * ========================================================================
 * CLIPBOARD UTILITY (IFRAME-SAFE, NO ALERT())
 * ========================================================================
 */
function setupClipboardCopy() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");

  copyBtn.addEventListener("click", () => {
    const tempInput = document.createElement("textarea");
    tempInput.value = PORTFOLIO_CONFIG.email;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      copyStatus.textContent = "COPIED!";
      copyStatus.style.backgroundColor = "#16a34a";
    } catch (err) {
      copyStatus.textContent = "ERROR";
    }
    document.body.removeChild(tempInput);

    setTimeout(() => {
      copyStatus.textContent = "COPY";
      copyStatus.style.backgroundColor = "#000000";
    }, 2500);
  });
}
