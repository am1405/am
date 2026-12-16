// ===== ذرات شناور =====
const notes = ['♪', '♫', '♬', '♩', '🎵', '🎶'];
const particles = document.getElementById('particles');

function createNote() {
  const el = document.createElement('span');
  el.className = 'note';
  el.textContent = notes[Math.floor(Math.random() * notes.length)];
  el.style.left = Math.random() * 100 + '%';
  el.style.fontSize = (1 + Math.random() * 2) + 'rem';
  el.style.animationDuration = (8 + Math.random() * 10) + 's';
  el.style.animationDelay = Math.random() * 5 + 's';
  particles.appendChild(el);
  setTimeout(() => el.remove(), 20000);
}

for (let i = 0; i < 18; i++) createNote();
setInterval(createNote, 1500);

// ===== ساخت میله‌های اکولایزر =====
const wave = document.getElementById('wave');
const barCount = 60;
const bars = [];
for (let i = 0; i < barCount; i++) {
  const bar = document.createElement('div');
  bar.className = 'bar';
  wave.appendChild(bar);
  bars.push(bar);
}

// ===== پخش موزیک =====
const audio = document.getElementById('bgMusic');

function startMusic() {
  audio.play().catch(() => {});
}

if (audio.readyState >= 2) startMusic();
else audio.addEventListener('canplay', startMusic, { once: true });

// با اولین لمس/کلیک/کلید روی صفحه هم شروع کن
const unlock = () => { if (audio.paused) startMusic(); };
document.addEventListener('click', unlock);
document.addEventListener('touchstart', unlock);
document.addEventListener('keydown', unlock);

// ===== اکولایزر متناسب با موزیک =====
let phase = 0;
const smooth = new Array(barCount).fill(8);

function renderEqualizer() {
  requestAnimationFrame(renderEqualizer);
  const playing = !audio.paused && !audio.ended;
  phase += 0.06;

  for (let i = 0; i < barCount; i++) {
    let target;
    if (playing) {
      // ترکیب دو موج برای الگوی طبیعی‌تر
      const w1 = Math.sin(phase + i * 0.25) * 0.5 + 0.5;
      const w2 = Math.sin(phase * 1.7 + i * 0.13) * 0.5 + 0.5;
      const amp = (w1 * 0.6 + w2 * 0.4);
      target = 8 + amp * 80 + Math.random() * 12;
    } else {
      target = 8;
    }
    smooth[i] += (target - smooth[i]) * 0.25;
    bars[i].style.height = smooth[i] + 'px';
  }
}

renderEqualizer();
