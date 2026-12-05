const eventDate = new Date('2026-12-19T19:00:00-05:00').getTime();
const ids = ['days','hours','minutes','seconds'];
function updateCountdown(){
  const distance = Math.max(0,eventDate-Date.now());
  const values=[Math.floor(distance/86400000),Math.floor(distance%86400000/3600000),Math.floor(distance%3600000/60000),Math.floor(distance%60000/1000)];
  ids.forEach((id,i)=>{const el=document.getElementById(id);if(el)el.textContent=String(values[i]).padStart(2,'0')});
  if(distance===0){const h=document.querySelector('.countdown-section .script-heading');if(h)h.textContent='¡Hoy es la noche!'}
}
updateCountdown();setInterval(updateCountdown,1000);

// Calendario real de diciembre de 2026, con el día 19 resaltado.
const calendar=document.getElementById('calendar');
if(calendar){
  ['D','L','M','M','J','V','S'].forEach(d=>{const s=document.createElement('span');s.className='weekday';s.textContent=d;calendar.appendChild(s)});
  const firstDay=new Date(2026,11,1).getDay();
  const totalDays=new Date(2027,0,0).getDate();
  for(let i=0;i<firstDay;i++)calendar.appendChild(document.createElement('span'));
  for(let day=1;day<=totalDays;day++){const s=document.createElement('span');s.textContent=day;if(day===19)s.className='chosen';calendar.appendChild(s)}
}

const phone='573103149164';
const message='¡Hola! Confirmo mi asistencia a los quince años de Darley. ¡Gracias por la invitación!';
const whatsapp=document.getElementById('whatsappLink');
if(whatsapp)whatsapp.href=`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const audio=document.getElementById('backgroundMusic');
const openButton=document.getElementById('openInvitation');
const musicButton=document.getElementById('musicToggle');
const musicHelp=document.getElementById('musicHelp');
let musicStarted=false;
async function startMusic(){
  if(!audio)return;
  audio.loop=true;
  try{await audio.play();musicStarted=true;if(musicButton)musicButton.textContent='Ⅱ Pausar música';if(musicHelp)musicHelp.textContent='La melodía acompaña esta noche mágica.'}
  catch{if(musicHelp)musicHelp.textContent='Tu navegador bloqueó el inicio automático. Toca “Reproducir música” para escucharla.';if(musicButton)musicButton.textContent='♫ Reproducir música'}
}
openButton?.addEventListener('click',()=>{
  document.getElementById('invitacion')?.scrollIntoView({behavior:'smooth'});
  // La reproducción se solicita dentro del toque del usuario para respetar las reglas del navegador.
  startMusic();
});
musicButton?.addEventListener('click',async()=>{
  if(!audio)return;
  if(audio.paused){await startMusic()}else{audio.pause();if(musicButton)musicButton.textContent='♫ Reproducir música'}
});
