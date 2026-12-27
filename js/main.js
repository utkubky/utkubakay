// Shared by every page. Does four things: old links, the running figures, the photo viewer, protecting photos.

const stillMotion = matchMedia('(prefers-reduced-motion: reduce)');


// 1. Old links. Projects used to live at "/#street"; send those to "/projects/street.html".

const projects = ['les-filles-desir', 'identity', 'portraits', 'still-life', 'street', 'cologne', 'doors', 'experiment'];
const oldLink = location.hash.slice(1);
if (projects.includes(oldLink) && !document.querySelector('main.project, #les-filles-desir')) {
  location.replace('projects/' + oldLink + '.html');
}


// 2. Running figures on the home page.
// Their position follows the scroll, and the two poses alternate like stop-motion.

const tracks = [...document.querySelectorAll('.track')];

function moveRunners() {
  for (const track of tracks) {
    const runner = track.querySelector('.runner');
    const box = track.getBoundingClientRect();
    if (!box.height) continue;

    // The last track can't scroll past the top, so its run ends when the page does.
    const remaining = document.documentElement.scrollHeight - innerHeight - scrollY;
    const end = Math.max(-box.height, box.top - remaining);
    const isLast = end > -box.height;

    const progress = Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight - end)));
    const from = box.width;
    const to = isLast ? box.width * 0.12 : box.height * -0.55;
    const x = stillMotion.matches ? box.width * 0.6 : from + (to - from) * progress;

    runner.style.transform = `translateX(${x}px)`;
    const secondPose = Math.floor(x / (box.height * 0.28)) % 2 !== 0;
    runner.classList.toggle('b', !stillMotion.matches && secondPose);
  }
}

if (tracks.length) {
  let waiting = false;
  const update = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; moveRunners(); });
  };
  addEventListener('scroll', update, {passive: true});
  addEventListener('resize', update);
  addEventListener('load', update);
  moveRunners();
}


// 3. Photo viewer. Every <button class="photo"> on the page is included, in page order.

const viewer = document.getElementById('viewer');
const reel = document.getElementById('reel');
const photos = [...document.querySelectorAll('button.photo')];

function showPhoto(number, smooth) {
  const behavior = smooth && !stillMotion.matches ? 'smooth' : 'instant';
  reel.scrollTo({left: number * reel.clientWidth, behavior});
}

function step(direction) {
  const current = Math.round(reel.scrollLeft / reel.clientWidth);
  showPhoto(Math.min(photos.length - 1, Math.max(0, current + direction)), true);
}

photos.forEach((button, number) => {
  button.addEventListener('click', () => {
    reel.replaceChildren(...photos.map(photo => {
      const small = photo.querySelector('img');
      const large = new Image();
      large.src = small.src;
      large.alt = small.alt;
      return large;
    }));
    viewer.showModal();
    showPhoto(number);
  });
});

document.getElementById('prev').onclick = () => step(-1);
document.getElementById('next').onclick = () => step(1);
document.getElementById('close').onclick = () => viewer.close();

viewer.addEventListener('keydown', event => {
  const direction = {ArrowLeft: -1, ArrowRight: 1}[event.key];
  if (direction) { event.preventDefault(); step(direction); }
});


// 4. Protecting photos. Blocks the right-click menu and dragging on images.
// This discourages saving; it can't stop screenshots or someone technical.

for (const type of ['contextmenu', 'dragstart']) {
  document.addEventListener(type, event => {
    if (event.target.closest('img, button.photo, #reel')) event.preventDefault();
  });
}
