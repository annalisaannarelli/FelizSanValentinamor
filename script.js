const envelope = document.getElementById("envelope");
const msg = document.getElementById("msg");

let openedOnce = false;

function popHearts(x, y, count = 18, power = 240) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "heart";

    // Random "explosion" direction
    const angle = Math.random() * Math.PI * 2; // 0..2π
    const radius = (Math.random() * 0.65 + 0.35) * power; // 35%..100% of power
    const dx = Math.cos(angle) * radius;
    const dy = Math.sin(angle) * radius - (power * 0.35); // bias upward a bit

    h.style.setProperty("--dx", `${dx.toFixed(0)}px`);
    h.style.setProperty("--dy", `${dy.toFixed(0)}px`);

    // Duration variety
    const dur = (Math.random() * 0.6 + 1.4).toFixed(2);
    h.style.setProperty("--dur", `${dur}s`);

    // Spawn at click point
    h.style.left = `${x}px`;
    h.style.top = `${y}px`;

    // Slight stagger so it feels like a burst
    h.style.animationDelay = `${(Math.random() * 0.08).toFixed(2)}s`;

    document.body.appendChild(h);
    h.addEventListener("animationend", () => h.remove());
  }
}

envelope.addEventListener("click", (e) => {
  if (!envelope.classList.contains("open")) {
    envelope.classList.add("open");
  }

  if (!openedOnce) {
    openedOnce = true;
    msg.textContent =
      "Me haces tan feliz amor, te amo de aca para toda la vida. Amo tu sonrisa y tus ojos, y te amo a ti completo. Gracias por siempre estar a mi lado. Eres espacial 💜";
    popHearts(e.clientX, e.clientY, 40, 320); // BIG explosion
  } else {
    popHearts(e.clientX, e.clientY, 18, 240); // smaller explosion
  }
});

document.addEventListener("click", (e) => {
  // Don't double-trigger when clicking the envelope
  if (e.target.closest(".envelope")) return;

  popHearts(e.clientX, e.clientY, 16, 240); // explosion anywhere
});


