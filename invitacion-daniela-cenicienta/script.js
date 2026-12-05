const openButton = document.getElementById("openInvitation");
openButton?.addEventListener("click", () => {
  document.getElementById("invitacion")?.scrollIntoView({ behavior: "smooth" });
});

const eventDate = new Date("2026-12-19T19:00:00-05:00").getTime();
const ids = ["days", "hours", "minutes", "seconds"];
function updateCountdown() {
  const now = Date.now();
  let distance = Math.max(0, eventDate - now);
  const values = [
    Math.floor(distance / 86400000),
    Math.floor((distance % 86400000) / 3600000),
    Math.floor((distance % 3600000) / 60000),
    Math.floor((distance % 60000) / 1000)
  ];
  ids.forEach((id, i) => {
    const node = document.getElementById(id);
    if (node) node.textContent = String(values[i]).padStart(2, "0");
  });
  if (distance === 0) {
    const heading = document.querySelector(".countdown-section .script-heading");
    if (heading) heading.textContent = "¡Hoy es la noche!";
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

const phone = "573103149164";
const message = "¡Hola! Confirmo mi asistencia a tus quince años, Daniela. ¡Gracias por la invitación!";
const whatsapp = document.getElementById("whatsappLink");
if (whatsapp) whatsapp.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const audio = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");
const musicHelp = document.getElementById("musicHelp");
musicButton?.addEventListener("click", async () => {
  if (!audio) return;
  try {
    if (audio.paused) {
      await audio.play();
      musicButton.textContent = "Ⅱ Pausar música";
      if (musicHelp) musicHelp.textContent = "Disfruta la melodía de esta noche mágica.";
    } else {
      audio.pause();
      musicButton.textContent = "♫ Activar música";
    }
  } catch {
    if (musicHelp) musicHelp.textContent = "Aún falta agregar assets/esto-es-amor.mp3. Usa un archivo de audio que tengas autorización para compartir.";
  }
});
audio?.addEventListener("ended", () => {
  if (musicButton) musicButton.textContent = "♫ Activar música";
});
