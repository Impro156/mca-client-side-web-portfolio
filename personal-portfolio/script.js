(() => {
  const d = window.PORTFOLIO;
  const projects = document.querySelector('#projects');
  projects.innerHTML = d.projects.map((p, i) => `<article class="project" data-reveal><div class="project-number">${p.number}</div><div class="project-main"><div class="project-mark ${p.color}">${p.mark}</div><div><h3>${p.name}</h3><span class="project-kind">${p.kind.toUpperCase()}</span><p>${p.summary}</p><span class="project-stack">${p.stack}</span>${p.link?`<a class="project-link" href="${p.link}" target="_blank" rel="noopener noreferrer">View source on GitHub <span>↗</span></a>`:''}</div></div><div><ul class="project-details">${p.details.map(x=>`<li>${x}</li>`).join('')}</ul><button class="project-toggle" aria-expanded="false">View project details <span>＋</span></button></div></article>`).join('');
  document.querySelector('#skills').innerHTML = d.skills.map(([n,t,v])=>`<div class="skill-row" data-reveal><span>${n}</span><h3>${t}</h3><p>${v}</p></div>`).join('');
  document.querySelector('#education-list').innerHTML = d.education.map(e=>`<article class="education-item" data-reveal><span>${e.dates}</span><h3>${e.credential}</h3><p>${e.school}</p><p class="edu-meta">${e.note}</p></article>`).join('') + `<article class="education-item" data-reveal><span>HIGHER SECONDARY</span><h3>Class XII</h3><p>54.6%</p></article><article class="education-item" data-reveal><span>SECONDARY</span><h3>Class X</h3><p>60%</p></article>`;
  document.querySelector('#email-link').href = `mailto:${d.email}`; document.querySelector('#email-link').firstChild.textContent = d.email+' ';
  document.querySelector('#phone-link').href = `tel:${d.phone}`; document.querySelector('#linkedin-link').href = d.linkedin;
  document.querySelector('#year').textContent = new Date().getFullYear();
  const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#nav');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); menu.innerHTML = open ? 'Close <span>×</span>' : 'Menu <span>＋</span>'; });
  nav.addEventListener('click', e => { if(e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.innerHTML='Menu <span>＋</span>'; }});
  projects.addEventListener('click', e => { const b=e.target.closest('.project-toggle'); if(!b)return; const card=b.closest('.project'), open=card.classList.toggle('open'); b.setAttribute('aria-expanded',open); b.innerHTML=open?'Hide project details <span>−</span>':'View project details <span>＋</span>'; });
  const toast=document.querySelector('.toast'), copy=document.querySelector('#copy-email');
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(d.email); toast.textContent='Email copied to clipboard'; } catch { toast.textContent=d.email; } toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),2200); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
    document.documentElement.classList.add('reveal-enabled');
    document.querySelectorAll('.project,.skill-row,.education-item').forEach(el=>{el.setAttribute('data-reveal','');observer.observe(el)});
  }
  const sections=[...document.querySelectorAll('main section[id]')], links=[...nav.querySelectorAll('a')];
  const active = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash===`#${entry.target.id}`))}}),{rootMargin:'-35% 0px -55%'}); sections.forEach(s=>active.observe(s));
})();
