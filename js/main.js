document.addEventListener('DOMContentLoaded',()=>{
const menu=document.getElementById('navMenu'), toggle=document.getElementById('hamburger');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','navMenu');const close=()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')};toggle.addEventListener('click',()=>{toggle.setAttribute('aria-expanded',String(menu.classList.toggle('open')))});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.querySelectorAll('[data-count]').forEach(el=>el.textContent=el.dataset.count);
 const form=document.getElementById('serviceForm'),select=document.getElementById('serviceSelect');document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{const panel=document.getElementById('service-inquiry');if(panel.open && select.value===btn.dataset.service){panel.open=false;return;}select.value=btn.dataset.service;panel.open=true;panel.scrollIntoView({block:'start'});form.elements.name.focus({preventScroll:true})}));
 form.addEventListener('submit',async e=>{
 e.preventDefault();
 const note=document.getElementById('formNote'), button=form.querySelector('button[type="submit"]');
 if(form.action.includes('YOUR_FORM_ID')){note.textContent='Online submission is not available yet. Please email codecomet.query@gmail.com directly.';return;}
 button.disabled=true;button.textContent='Sending…';note.textContent='Submitting your inquiry…';
 try{
 const data=new FormData(form);data.append('_subject','Portfolio inquiry: '+data.get('service'));
 const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
 if(!response.ok) throw new Error('Submission failed');
 form.reset();note.textContent='Thank you! Your inquiry has been submitted successfully.';
 }catch(error){note.textContent='Unable to submit your inquiry. Please try again or email codecomet.query@gmail.com directly.';}
 finally{button.disabled=false;button.textContent='Submit Inquiry →';}
 });
});

// Original 3D particle network, pointer tilt, and progressive scroll effects.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.querySelector('.reading-progress');
  const nav = document.getElementById('navbar');
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    nav.classList.toggle('scrolled', scrollY > 30);
  };
  addEventListener('scroll', update, {passive:true}); addEventListener('resize', update); update();
  if (reduced.matches) return;
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); }
    }), {threshold:0, rootMargin:'0px 0px -30px 0px'});
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    document.documentElement.classList.add('motion-ready');
  }
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.profile-card,.skill-card,.project-card,.service-card,.edu-card,.cert-card,.contact-card').forEach(card => {
      let bounds;
      card.addEventListener('pointerenter', () => { bounds = card.getBoundingClientRect(); });
      card.addEventListener('pointermove', e => {
        if (reduced.matches || !bounds) return;
        const x = Math.max(0,Math.min(1,(e.clientX-bounds.left)/bounds.width));
        const y = Math.max(0,Math.min(1,(e.clientY-bounds.top)/bounds.height));
        card.style.setProperty('--rx',`${(0.5-y)*12}deg`);
        card.style.setProperty('--ry',`${(x-0.5)*12}deg`);
        card.style.setProperty('--mx',`${x*100}%`); card.style.setProperty('--my',`${y*100}%`);
      });
      card.addEventListener('pointerleave', () => { card.style.setProperty('--rx','0deg'); card.style.setProperty('--ry','0deg'); });
    });
  }
  const canvas = document.getElementById('networkScene'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w,h,points=[],raf=0,last=0,angle=0,px=0,py=0;
  function resize(){
    w=innerWidth; h=innerHeight; const dpr=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=w<820?34:76;
    points=Array.from({length:count},(_,i)=>{const a=i*2.399963, y=1-2*(i+.5)/count, r=Math.sqrt(1-y*y);return {x:Math.cos(a)*r,y,z:Math.sin(a)*r};});
  }
  function draw(time){
    raf=0; if(document.hidden||reduced.matches)return;
    angle+=Math.min(40,time-(last||time))*.00015; last=time;
    ctx.clearRect(0,0,w,h);
    const radius=Math.min(w,h)*.37, cx=w*(w<820?.58:.76), cy=h*.37;
    const projected=points.map(p=>{const x=p.x*Math.cos(angle)-p.z*Math.sin(angle), z=p.x*Math.sin(angle)+p.z*Math.cos(angle);const k=2.9/(3.5-z);return {x:cx+x*radius*k+px*18,y:cy+p.y*radius*k+py*18,z,k};});
    for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
      const a=points[i],b=points[j],d=Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
      if(d>.55)continue;
      const u=projected[i],v=projected[j];ctx.strokeStyle=`rgba(140,182,255,${(.55-d)*.55})`;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(v.x,v.y);ctx.stroke();
    }
    projected.sort((a,b)=>a.z-b.z).forEach(p=>{ctx.fillStyle=`rgba(133,241,221,${.24+(p.z+1)*.28})`;ctx.beginPath();ctx.arc(p.x,p.y,1.7*p.k,0,Math.PI*2);ctx.fill();});
    raf=requestAnimationFrame(draw);
  }
  function start(){if(!raf&&!document.hidden&&!reduced.matches){last=0;raf=requestAnimationFrame(draw);}}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  addEventListener('resize',resize,{passive:true});
  addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;},{passive:true});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  reduced.addEventListener('change',()=>reduced.matches?stop():start());
  resize();start();
})();
// Procedural 3D data sculpture: perspective-projected, depth-sorted metallic tiles.
(()=>{
 const c=document.getElementById('dataSculpture'),ctx=c.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');if(!ctx)return;
 let w,h,dpr,frame=0,phase=0,last=0;const sections=[...document.querySelectorAll('section[id]')];
 sections.forEach((s,i)=>{const e=s.querySelector('.section-eyebrow');if(e)e.textContent=String(i+1).padStart(2,'0')+' / '+e.textContent;});
 function size(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
 function draw(t){frame=0;if(document.hidden||motion.matches)return;phase+=Math.min(40,t-(last||t))*.00024;last=t;ctx.clearRect(0,0,w,h);
 const sc=scrollY/Math.max(1,h),a=phase+sc*.58,b=.35+Math.sin(sc*.7)*.3, radius=Math.min(w,h)*.27, cx=w*(.76-.22*Math.sin(sc*.8)),cy=h*(.42+.12*Math.sin(sc*.55));
 const project=(x,y,z)=>{let X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(b)-Z*Math.sin(b);Z=y*Math.sin(b)+Z*Math.cos(b);let k=3.4/(4-Z);return{x:cx+X*radius*k,y:cy+Y*radius*k,z:Z};};
 const faces=[];const n=24,m=9;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const pts=[];for(const [du,dv] of [[.08,.08],[.92,.08],[.92,.92],[.08,.92]]){let u=(i+du)*Math.PI*2/n,v=(j+dv)*Math.PI*2/m;let r=1+.32*Math.cos(v);pts.push(project(r*Math.cos(u),.32*Math.sin(v),r*Math.sin(u)));}faces.push({pts,z:pts.reduce((a,p)=>a+p.z,0)/4,i,j});}
 faces.sort((a,b)=>a.z-b.z);for(const f of faces){const l=(f.z+1.6)/3.2, p=f.pts;let g=ctx.createLinearGradient(p[0].x,p[0].y,p[2].x+.01,p[2].y+.01);g.addColorStop(0,`hsla(${215+f.j*4},85%,${30+l*36}%,${.18+l*.44})`);g.addColorStop(1,`hsla(245,80%,${15+l*25}%,.2)`);ctx.beginPath();p.forEach((v,i)=>i?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y));ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=`rgba(155,204,255,${.08+l*.35})`;ctx.lineWidth=.75;ctx.stroke();}
 frame=requestAnimationFrame(draw);}
 function start(){if(!frame&&!motion.matches&&!document.hidden){last=0;frame=requestAnimationFrame(draw)}}function stop(){cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,w,h)}size();addEventListener('resize',size,{passive:true});document.addEventListener('visibilitychange',()=>document.hidden?stop():start());motion.addEventListener('change',()=>motion.matches?stop():start());start();
})();
