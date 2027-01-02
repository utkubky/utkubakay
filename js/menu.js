// The column on the left, the same on every page.
// To add, remove or reorder a project, change this list. Nothing else needs to change.
//   page:   the file in "projects/"
//   photo:  shown on the home page when you point at the name
//           (phones show a small copy next to the name: images/small/, same name as the page)
//   colour: behind that photo;  text: the colour of the column's text on top of it

const projectList = [
  {page: 'dize',             name: 'DIZE',                  photo: 'dize/dize-2.jpg',                         colour: '#e4641c', text: '#101a18'},
  {page: 'les-filles-desir', name: 'Les Filles Désir',      photo: 'les-filles-desir/les-filles-desir-1.jpg', colour: '#101a18', text: '#e9e4d6'},
  {page: 'identity',         name: 'Identity',              photo: 'identity/identity-1.jpg',                 colour: '#1c2421', text: '#dde0d4'},
  {page: 'portraits',        name: 'Portraits',             photo: 'portraits/portraits-1.jpg',               colour: '#ecebe8', text: '#161616'},
  {page: 'still-life',       name: 'Still Life',            photo: 'still-life/still-life-1.jpg',             colour: '#060606', text: '#f1eee8'},
  {page: 'street',           name: 'Street',                photo: 'street/street-1.jpg',                     colour: '#cbd9e6', text: '#18212d'},
  {page: 'cologne',          name: 'Reportageweek Cologne', photo: 'cologne/cologne-4.jpg',                   colour: '#2b1e13', text: '#f4ddaa'},
  {page: 'doors',            name: 'Doors',                 photo: 'doors/doors-2.jpg',                       colour: '#e8dcc9', text: '#40201a'},
  {page: 'experiment',       name: 'Experiment',            photo: 'experiment/experiment-4.jpg?v=2',         colour: '#e2ee58', text: '#17190a'},
];

const root = document.currentScript.dataset.root || '';
const here = document.body.dataset.page;
const isHome = here === 'home';
const current = page => page === here ? ' aria-current="page"' : '';

// The home page also gets each project's colours and small photo, for the list on phones.
const projectLink = (p, i) => `<li><a href="${root}projects/${p.page}.html" data-number="${i}"${current(p.page)}`
  + (isHome ? ` style="--row:${p.colour};--row-text:${p.text}">${p.name}<img src="images/small/${p.page}.jpg" alt="" loading="lazy">` : `>${p.name}`) + '</a></li>';
const nameTag = isHome ? 'h1' : 'p';

document.getElementById('side').innerHTML = `
  <a class="skip" href="#${isHome ? 'opening' : here}">Skip to content</a>
  <${nameTag} class="brand"><a href="${root}index.html">Utku<br>Bakay</a><span>Photography</span></${nameTag}>
  <button class="menu-button" aria-expanded="false" aria-controls="links">Menu</button>
  <nav id="links" aria-label="Main">
    <ul class="project-links">
      ${projectList.map(projectLink).join('')}
    </ul>
    <ul>
      <li><a href="${root}about.html"${current('about')}><i aria-hidden="true">→</i>About me</a></li>
      <li><a href="mailto:utkubakay0810@outlook.com"><i aria-hidden="true">→</i>Email</a></li>
      <li><a href="https://www.instagram.com/utkubaka.y/"><i aria-hidden="true">↗</i>Instagram</a></li>
    </ul>
  </nav>
  <div class="lane" aria-hidden="true"><div class="jogger"><img src="${root}images/dize/runner-a.webp" alt=""><img src="${root}images/dize/runner-b.webp" alt=""></div></div>
  <small>© Utku Bakay</small>`;


// Phone: the Menu button opens and closes the list.

const menuButton = document.querySelector('.menu-button');
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? 'Close' : 'Menu';
}
menuButton.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menuButton.focus(); }
});


// The small figure at the bottom of the column. 0 is the start of her run, 1 is the end.

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const lane = document.querySelector('.lane');
const jogger = document.querySelector('.jogger');

// On dark pages she gets a paper-cut outline, because her clothes are black.
function outline() {
  const [r, g, b] = getComputedStyle(document.body).backgroundColor.match(/\d+/g);
  jogger.classList.toggle('cut-out', r * 0.3 + g * 0.6 + b * 0.1 < 90);
}
outline();

function runTo(progress) {
  const x = (lane.clientWidth - jogger.clientWidth) * (1 - (calm.matches ? 0 : progress));
  jogger.style.transform = `translateX(${x}px)`;
  jogger.classList.toggle('b', Math.round(x / 14) % 2 !== 0);
}

if (!isHome) {
  // She runs as far as you have scrolled.
  const follow = () => runTo(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  addEventListener('scroll', follow, {passive: true});
  addEventListener('resize', follow);
  addEventListener('load', follow);
}


// Home page: pointing at a project shows its photo and its colours, and she runs along.

if (isHome) {
  addEventListener('load', () => {
    runTo(0);
    // Without a mouse there is nothing to point with, so don't download the photos.
    if (!matchMedia('(hover: hover) and (min-width: 821px)').matches) return;
    const opening = document.getElementById('opening');
    const colours = document.body.style.cssText;
    const previews = projectList.map(p => {
      const photo = new Image();
      photo.src = 'images/' + p.photo;
      photo.alt = '';
      photo.className = 'preview';
      opening.append(photo);
      return photo;
    });
    const show = number => {
      previews.forEach((photo, i) => photo.classList.toggle('on', i === number));
      opening.classList.toggle('previewing', number >= 0);
      document.body.style.cssText = number < 0 ? colours : `--bg:${projectList[number].colour};--fg:${projectList[number].text}`;
      outline();
      runTo((number + 1) / projectList.length);
    };
    const list = document.querySelector('.project-links');
    list.addEventListener('mouseover', e => { const a = e.target.closest('a'); if (a) show(+a.dataset.number); });
    list.addEventListener('mouseleave', () => show(-1));
    list.addEventListener('focusin', e => show(+e.target.dataset.number));
    list.addEventListener('focusout', () => show(-1));
  });
}
