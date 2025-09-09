
export function initHeader() {
  return fetch('header.html') 
    .then(res => res.text())
    .then(data => {
      document.querySelector('header').innerHTML = data;
      initNav();
      initSearchBox();
      initPageTransition();
    });
}





export function initNav() {
    const nav = document.querySelector('nav');
    const hamburger = document.querySelector('.hamburger');
    if(!nav) return;

    const links = Array.from(nav.querySelectorAll('a'));
    const currentPath = window.location.pathname.split('/').pop();
    const currentSearch = window.location.search;

    let activeLink = links.find(link => {
      const [linkPath, linkQuery] = link.getAttribute('href').split('?');
      return linkPath === currentPath && (linkQuery ? '?' + linkQuery : '') === currentSearch;
    });
    if(!activeLink) activeLink = links[0];
    activeLink.classList.add('active');

    if(hamburger){
      hamburger.addEventListener('click', () => nav.classList.toggle('active'));
    }
}

export function initSearchBox() {
  const searchInput = document.querySelector('.search-box input');
  if(!searchInput) return;
  searchInput.addEventListener('focus', () => searchInput.style.border = "2px solid teal");
  searchInput.addEventListener('blur', () => searchInput.style.border = "1px solid #ccc");
}

export function initPageTransition() {
  const overlay = document.getElementById('page-transition');
  if(!overlay) return;

  const lentElements = overlay.querySelectorAll('.lent');
  const speeds = [0.2, 0.3, 0.4];
  const offsets = [10, 15, 20];
  let angle = -270;
  let animate = true;

  function animateLents() {
    if(!animate) return;
    angle += 5;
    lentElements.forEach((lent, i) => {
      const totalAngle = angle * speeds[i] + offsets[i];
      lent.style.transform = `rotate(${totalAngle}deg) translateX(200px)`;
    });
    if(angle >= 120){
      animate = false;
      lentElements.forEach(lent => lent.style.display = 'none');
      overlay.classList.add('active');
      overlay.addEventListener('transitionend', () => overlay.style.display = 'none', {once:true});
      return;
    }
    requestAnimationFrame(animateLents);
  }
  animateLents();
}

