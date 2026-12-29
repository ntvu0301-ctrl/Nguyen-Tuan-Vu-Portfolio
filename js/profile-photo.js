function setupProfileReveal() {
  const frame = document.getElementById("profile-photo-frame");
  const burst = document.getElementById("pfp-burst");
  if (!frame) return;

  const toggle = () => {
    const nowRevealed = frame.classList.toggle("revealed");
    frame.setAttribute("aria-pressed", String(nowRevealed));
    frame.setAttribute("aria-label", nowRevealed ? "Hide profile photo" : "Reveal profile photo");
    if (nowRevealed && burst) {
      burst.classList.remove("pop");
      void burst.offsetWidth; // restart animation
      burst.classList.add("pop");
    }
  };

  frame.addEventListener("click", toggle);
  frame.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
}

function setupProfilePhoto() {
  const image = document.getElementById("profile-photo");
  const placeholder = document.getElementById("profile-photo-placeholder");
  const photoUrl = String(PORTFOLIO_CONFIG.profileImageUrl || "").trim();

  image.alt = PORTFOLIO_CONFIG.profileImageAlt || "Profile photo";
  if (!photoUrl) return;

  image.addEventListener("load", () => {
    image.classList.remove("hidden");
    placeholder.classList.add("hidden");
  }, { once: true });
  image.addEventListener("error", () => {
    image.classList.add("hidden");
    placeholder.classList.remove("hidden");
  }, { once: true });
  image.src = photoUrl;
}
