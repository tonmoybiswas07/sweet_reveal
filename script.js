// Simple screen router
const s1 = document.getElementById('screen1');
const s2 = document.getElementById('screen2');
const s3 = document.getElementById('screen3');
const floatLayer = document.getElementById('float-layer');
const bgm = document.getElementById('bgm');

const show = (el) => { el.classList.remove('hidden'); el.classList.add('fade-in'); }
const hide = (el) => { el.classList.add('fade-out'); setTimeout(() => el.classList.add('hidden'), 480); }

// Start music on first user gesture for autoplay policy
let musicStarted = false;
const startMusic = async () => {
  if (musicStarted) return;
  musicStarted = true;
  try { await bgm.play(); } catch (e) { /* ignore */ }
};

document.getElementById('btn1').addEventListener('click', async () => {
  hide(s1);
  setTimeout(() => show(s2), 480);
});

document.getElementById('btn2').addEventListener('click', async () => {
  hide(s2);
  setTimeout(() => {
    show(s3);
    launchFloatingBackground();
    startLyrics();
  }, 480);
});

// Lyrics sequence (timed)
const lyrics = [
  "Tu haseen tera naam haseen ae",
  "Tere ishq da jaam haseen ae",
  "Eh be-matlabi zindagi",
  "Jado di tere naam haseen ae",
];

function startLyrics() {
  const container = document.getElementById('lyrics');
  // Ensure music starts together with the first lyric
  startMusic();
  let i = 0;
  const render = () => {
    if (i >= lyrics.length) {
      // Safety: ensure container is clear before showing ending
      container.innerHTML = '';
      // Stop and reset music when lyrics have completed
      try { bgm.pause(); } catch (e) {}
      try { bgm.currentTime = 0; } catch (e) {}
      showEnding();
      return;
    }
    container.innerHTML = '';
    const h1 = document.createElement('h1');
    h1.className = 'text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-wide rise-in';
    h1.style.textShadow = '0 0 30px rgba(255,255,255,.5), 0 0 60px rgba(255,192,203,.3)';
    h1.textContent = lyrics[i];
    container.appendChild(h1);
    i++;
    const isLast = i >= lyrics.length;
    setTimeout(() => {
      if (container.firstChild) {
        container.firstChild.classList.add('fade-out');
      }
      setTimeout(() => {
        if (isLast) {
          // Remove any remaining nodes and then show the ending overlay
          container.innerHTML = '';
          showEnding();
        } else {
          render();
        }
      }, 520); // match fade-out duration
    }, 2100); // display duration per line
  };
  render();
}

function showEnding() {
  document.getElementById('ending').classList.remove('hidden');
}

// Floating items + twinkles for screen 3
function launchFloatingBackground() {
  floatLayer.classList.remove('hidden');
  const width = window.innerWidth;
  const height = window.innerHeight;
  // Create floating shapes
  const shapes = 12;
  for (let i = 0; i < shapes; i++) {
    const el = document.createElement('div');
    const isHeart = i % 3 === 0;
    el.textContent = isHeart ? '❤' : (i % 3 === 1 ? '✦' : '✨');
    el.className = 'absolute opacity-30 text-rose-300';
    el.style.left = Math.random() * width + 'px';
    el.style.top = (height + 50) + 'px';
    el.style.fontSize = (Math.random() * 10 + 10) + 'px';
    el.style.setProperty('--float-duration', (8 + Math.random() * 8) + 's');
    el.style.setProperty('--float-delay', (Math.random() * 10) + 's');
    el.classList.add('float-up');
    floatLayer.appendChild(el);
  }
  // Twinkle stars
  const twinkles = 30;
  for (let i = 0; i < twinkles; i++) {
    const star = document.createElement('div');
    star.className = 'absolute w-1 h-1 bg-white rounded-full opacity-30';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--twinkle-delay', (Math.random() * 2) + 's');
    star.style.setProperty('--twinkle-duration', (3 + Math.random() * 4) + 's');
    star.classList.add('twinkle');
    floatLayer.appendChild(star);
  }
}
