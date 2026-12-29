/**
 * ========================================================================
 * INTERACTIVE "SHOOT WEB" CANVAS ANIMATION
 * ========================================================================
 */
function setupWebShooterEffect() {
  const btn = document.getElementById("shoot-web-btn");
  const canvas = document.getElementById("web-canvas");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  btn.addEventListener("click", () => {
    const rect = btn.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    const targetX = Math.random() > 0.5 ? canvas.width * 0.85 : canvas.width * 0.15;
    const targetY = 40;

    let progress = 0;
    const isSpiderverse = document.body.getAttribute("data-theme") === "spiderverse";
    const webColor = isSpiderverse ? "#00f0ff" : "#ffffff";
    const outlineColor = isSpiderverse ? "#ff007f" : "#09090b";

    function animateShot() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      progress += 0.08;
      const currentX = startX + (targetX - startX) * Math.min(progress, 1);
      const currentY = startY + (targetY - startY) * Math.min(progress, 1);

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(currentX, currentY);
      ctx.lineWidth = 8;
      ctx.strokeStyle = outlineColor;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(currentX, currentY);
      ctx.lineWidth = 4;
      ctx.strokeStyle = webColor;
      ctx.stroke();

      if (progress >= 1) {
        ctx.beginPath();
        ctx.arc(targetX, targetY, 22, 0, Math.PI * 2);
        ctx.fillStyle = webColor;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = outlineColor;
        ctx.stroke();
      }

      if (progress < 1.6) {
        requestAnimationFrame(animateShot);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    animateShot();
  });
}
