const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent='☰';
  }));
}

// Smooth reveal as each section enters the viewport.
const revealTargets=document.querySelectorAll('.section-heading,.about-grid,.timeline-item,.project-card,.skill-group,.education-item,.credentials,.contact-wrap');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  revealTargets.forEach(el=>revealObserver.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add('is-visible'));
}

// Reading progress indicator.
const progress=document.querySelector('.reading-progress');
const updateProgress=()=>{
  if(!progress)return;
  const scrollable=document.documentElement.scrollHeight-window.innerHeight;
  const amount=scrollable>0?(window.scrollY/scrollable)*100:0;
  progress.style.width=amount+'%';
};
window.addEventListener('scroll',updateProgress,{passive:true});
updateProgress();

// Highlight the navigation item for the section currently in view.
const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.nav a[href^="#"]')];
if('IntersectionObserver' in window){
  const activeObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
      }
    });
  },{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>activeObserver.observe(section));
}
