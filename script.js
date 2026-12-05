const openButton = document.getElementById('openInvitation');
const audio = document.getElementById('backgroundMusic');
const musicButton = document.getElementById('musicToggle');
const musicHelp = document.getElementById('musicHelp');

// La reproducción se solicita dentro del mismo gesto del usuario que abre la invitación.
openButton?.addEventListener('click', async () => {
  document.getElementById('invitacion')?.scrollIntoView({ behavior: 'smooth' });
  if (audio) {
    audio.loop = true;
    try {
      await audio.play();
      musicButton?.setAttribute('aria-pressed', 'true');
      if (musicButton) musicButton.textContent = 'Ⅱ Pausar música';
      if (musicHelp) musicHelp.textContent = 'Disfruta la melodía de esta noche mágica.';
    } catch (error) {
      if (musicHelp) musicHelp.textContent = 'No se pudo iniciar el audio. Comprueba que assets/esto-es-amor.mp3 esté subido y vuelve a tocar el botón de música.';
      if (musicButton) musicButton.textContent = '♫ Activar música';
    }
  }
});

musicButton?.addEventListener('click', async () => {
  if (!audio) return;
  try {
    if (audio.paused) {
      await audio.play();
      musicButton.textContent = 'Ⅱ Pausar música';
      musicButton.setAttribute('aria-pressed', 'true');
      if (musicHelp) musicHelp.textContent = 'La canción está sonando en bucle.';
    } else {
      audio.pause();
      musicButton.textContent = '♫ Activar música';
      musicButton.setAttribute('aria-pressed', 'false');
    }
  } catch {
    if (musicHelp) musicHelp.textContent = 'Verifica que exista el archivo assets/esto-es-amor.mp3.';
  }
});

audio?.addEventListener('error', () => {
  if (musicHelp) musicHelp.textContent = 'Falta el archivo assets/esto-es-amor.mp3. Súbelo a esa carpeta para escuchar la canción.';
});

const eventDate = new Date('2026-12-19T19:00:00-05:00').getTime();
const countdownIds = ['days', 'hours', 'minutes', 'seconds'];
function updateCountdown() {
  const distance = Math.max(0, eventDate - Date.now());
  const values = [Math.floor(distance / 86400000), Math.floor((distance % 86400000) / 3600000), Math.floor((distance % 3600000) / 60000), Math.floor((distance % 60000) / 1000)];
  countdownIds.forEach((id, index) => {
    const node = document.getElementById(id);
    if (node) node.textContent = String(values[index]).padStart(2, '0');
  });
  if (distance === 0) {
    const heading = document.querySelector('.countdown-section .script-heading');
    if (heading) heading.textContent = '¡Hoy es la noche!';
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Diciembre de 2026 empieza martes; el sábado 19 queda destacado.
const calendarDays = document.getElementById('calendarDays');
if (calendarDays) {
  for (let day = 1; day <= 31; day++) {
    const cell = document.createElement('span');
    cell.textContent = day;
    if (day === 19) { cell.className = 'selected-day'; cell.setAttribute('aria-label', '19 de diciembre, día de la celebración'); }
    calendarDays.appendChild(cell);
  }
  calendarDays.style.setProperty('--empty-days', '2');
}

const phone = '573103149164';
const message = '¡Hola! Confirmo mi asistencia a tus quince años, Daniela. ¡Gracias por la invitación!';
const whatsapp = document.getElementById('whatsappLink');
if (whatsapp) whatsapp.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
