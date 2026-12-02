/*document.addEventListener('DOMContentLoaded',()=>{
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
*/

/* =====================================================
   ABHISHEK KUMAR — PORTFOLIO JAVASCRIPT
   Mobile Navigation | Formspree | 3D Animations
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================================================
     1. MOBILE NAVIGATION
     ===================================================== */

  const menu = document.getElementById('navMenu');
  const toggle = document.getElementById('hamburger');
  const navbar = document.getElementById('navbar');

  if (menu && toggle) {

    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'navMenu');

    const closeMenu = () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    };

    const openMenu = () => {
      menu.classList.add('open');
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
    };

    // Open and close mobile menu
    toggle.addEventListener('click', () => {

      const isOpen = menu.classList.contains('open');

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    // Close menu after selecting a navigation link
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', event => {

      if (
        menu.classList.contains('open') &&
        !menu.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    // Close menu using Escape key
    document.addEventListener('keydown', event => {

      if (event.key === 'Escape') {
        closeMenu();
      }

    });

    // Close mobile menu when switching to desktop
    window.addEventListener('resize', () => {

      if (window.innerWidth > 768) {
        closeMenu();
      }

    });

    // Ensure menu remains closed on initial load
    closeMenu();

  }


  /* =====================================================
     2. HERO STATISTICS
     ===================================================== */

  document.querySelectorAll('[data-count]').forEach(el => {
    el.textContent = el.dataset.count;
  });


  /* =====================================================
     3. SERVICE INQUIRY — EXPAND / COLLAPSE
     ===================================================== */

  const form = document.getElementById('serviceForm');
  const select = document.getElementById('serviceSelect');
  const panel = document.getElementById('service-inquiry');

  if (form && select && panel) {

    document.querySelectorAll('[data-service]').forEach(btn => {

      btn.addEventListener('click', () => {

        const selectedService = btn.dataset.service;

        // Close form if the same service is clicked again
        if (panel.open && select.value === selectedService) {
          panel.open = false;
          return;
        }

        // Automatically select the requested service
        select.value = selectedService;

        // Expand the inquiry form
        panel.open = true;

        // Scroll smoothly to the inquiry section
        panel.scrollIntoView({
          behavior: window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches ? 'auto' : 'smooth',
          block: 'start'
        });

        // Focus name field only on desktop
        // Prevents the mobile keyboard from opening automatically
        if (window.innerWidth > 768 && form.elements.name) {

          form.elements.name.focus({
            preventScroll: true
          });

        }

      });

    });

  }


  /* =====================================================
     4. FORMSPREE EMAIL SUBMISSION
     ===================================================== */

  if (form) {

    form.addEventListener('submit', async event => {

      event.preventDefault();

      const note = document.getElementById('formNote');

      const button = form.querySelector(
        'button[type="submit"]'
      );

      if (!note || !button) return;

      // Verify that Formspree is configured
      if (form.action.includes('YOUR_FORM_ID')) {

        note.textContent =
          'Online submission is not available yet. Please email codecomet.query@gmail.com directly.';

        note.style.color = '#fbbf24';

        return;

      }

      // Prevent duplicate submissions
      button.disabled = true;
      button.textContent = 'Sending…';

      note.textContent = 'Submitting your inquiry…';
      note.style.color = '#93c5fd';

      try {

        const data = new FormData(form);

        data.set(
          '_subject',
          'Portfolio inquiry: ' + data.get('service')
        );

        const response = await fetch(form.action, {

          method: 'POST',

          body: data,

          headers: {
            Accept: 'application/json'
          }

        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        // Reset form after successful submission
        form.reset();

        note.textContent =
          'Thank you! Your inquiry has been submitted successfully. We will get back to you soon.';

        note.style.color = '#34d399';

      } catch (error) {

        console.error('Form submission error:', error);

        note.textContent =
          'Unable to submit your inquiry. Please try again or email codecomet.query@gmail.com directly.';

        note.style.color = '#f87171';

      } finally {

        button.disabled = false;
        button.textContent = 'Submit Inquiry →';

      }

    });

  }


  /* =====================================================
     5. SCROLL PROGRESS AND NAVBAR
     ===================================================== */

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const progress = document.querySelector(
    '.reading-progress'
  );

  const updateScroll = () => {

    const max =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const scrollProgress =
      max > 0
        ? Math.max(0, Math.min(1, window.scrollY / max))
        : 0;

    if (progress) {

      progress.style.transform =
        `scaleX(${scrollProgress})`;

    }

    if (navbar) {

      navbar.classList.toggle(
        'scrolled',
        window.scrollY > 30
      );

    }

  };

  window.addEventListener(
    'scroll',
    updateScroll,
    { passive: true }
  );

  window.addEventListener(
    'resize',
    updateScroll
  );

  updateScroll();


  /* =====================================================
     6. SCROLL REVEAL ANIMATIONS
     ===================================================== */

  const revealElements = document.querySelectorAll(
    '.scroll-reveal'
  );

  if (
    !reduced.matches &&
    'IntersectionObserver' in window
  ) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('revealed');

          observer.unobserve(entry.target);

        }

      });

    }, {

      threshold: 0,
      rootMargin: '0px 0px -20px 0px'

    });

    revealElements.forEach(element => {
      observer.observe(element);
    });

    document.documentElement.classList.add(
      'motion-ready'
    );

    reduced.addEventListener('change', event => {

      if (event.matches) {

        observer.disconnect();

        document.documentElement.classList.remove(
          'motion-ready'
        );

        revealElements.forEach(element => {
          element.classList.add('revealed');
        });

      }

    });

  } else {

    revealElements.forEach(element => {
      element.classList.add('revealed');
    });

  }


  /* =====================================================
     7. INTERACTIVE 3D CARD ANIMATIONS
     Desktop only
     ===================================================== */

  const desktopPointer = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  );

  if (desktopPointer.matches) {

    const cards = document.querySelectorAll(
      '.profile-card, .skill-card, .project-card, ' +
      '.service-card, .edu-card, .cert-card, .contact-card'
    );

    cards.forEach(card => {

      let bounds;

      card.addEventListener('pointerenter', () => {

        bounds = card.getBoundingClientRect();

      });

      card.addEventListener('pointermove', event => {

        if (
          reduced.matches ||
          !desktopPointer.matches ||
          window.innerWidth <= 768 ||
          !bounds
        ) return;

        const x = Math.max(
          0,
          Math.min(
            1,
            (event.clientX - bounds.left) / bounds.width
          )
        );

        const y = Math.max(
          0,
          Math.min(
            1,
            (event.clientY - bounds.top) / bounds.height
          )
        );

        card.style.setProperty(
          '--rx',
          `${(0.5 - y) * 12}deg`
        );

        card.style.setProperty(
          '--ry',
          `${(x - 0.5) * 12}deg`
        );

        card.style.setProperty(
          '--mx',
          `${x * 100}%`
        );

        card.style.setProperty(
          '--my',
          `${y * 100}%`
        );

      });

      const resetCard = () => {

        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');

      };

      card.addEventListener(
        'pointerleave',
        resetCard
      );

      window.addEventListener('resize', () => {

        if (window.innerWidth <= 768) {
          resetCard();
        }

      });

    });

  }


  /* =====================================================
     8. ORIGINAL 3D PARTICLE NETWORK
     ===================================================== */

  (() => {

    const canvas = document.getElementById(
      'networkScene'
    );

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    let w = 0;
    let h = 0;
    let points = [];
    let raf = 0;
    let last = 0;
    let angle = 0;
    let px = 0;
    let py = 0;

    function resize() {

      w = window.innerWidth;
      h = window.innerHeight;

      const isMobile = w <= 768;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        isMobile ? 1 : 1.5
      );

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      ctx.setTransform(
        dpr, 0, 0, dpr, 0, 0
      );

      // Fewer particles on mobile for better performance
      const count = isMobile ? 24 : 76;

      points = Array.from(
        { length: count },
        (_, i) => {

          const a = i * 2.399963;

          const y =
            1 - 2 * (i + 0.5) / count;

          const r = Math.sqrt(1 - y * y);

          return {

            x: Math.cos(a) * r,

            y: y,

            z: Math.sin(a) * r

          };

        }
      );

    }


    function draw(time) {

      raf = 0;

      if (document.hidden || reduced.matches) return;

      const isMobile = w <= 768;

      angle +=
        Math.min(40, time - (last || time)) *
        (isMobile ? 0.00008 : 0.00015);

      last = time;

      ctx.clearRect(0, 0, w, h);

      const radius =
        Math.min(w, h) *
        (isMobile ? 0.25 : 0.37);

      const cx =
        w * (isMobile ? 0.72 : 0.76);

      const cy = h * 0.37;

      const projected = points.map(point => {

        const x =
          point.x * Math.cos(angle) -
          point.z * Math.sin(angle);

        const z =
          point.x * Math.sin(angle) +
          point.z * Math.cos(angle);

        const k = 2.9 / (3.5 - z);

        return {

          x: cx + x * radius * k + px * 18,

          y: cy + point.y * radius * k + py * 18,

          z: z,

          k: k

        };

      });


      // Draw connections between particles
      for (let i = 0; i < points.length; i++) {

        for (
          let j = i + 1;
          j < points.length;
          j++
        ) {

          const a = points[i];
          const b = points[j];

          const distance = Math.hypot(

            a.x - b.x,

            a.y - b.y,

            a.z - b.z

          );

          if (distance > 0.55) continue;

          const u = projected[i];
          const v = projected[j];

          const opacity =
            (0.55 - distance) *
            (isMobile ? 0.25 : 0.55);

          ctx.strokeStyle =
            `rgba(140,182,255,${opacity})`;

          ctx.lineWidth = isMobile ? 0.5 : 0.8;

          ctx.beginPath();

          ctx.moveTo(u.x, u.y);

          ctx.lineTo(v.x, v.y);

          ctx.stroke();

        }

      }


      // Draw particles with perspective depth
      projected
        .sort((a, b) => a.z - b.z)
        .forEach(point => {

          const opacity =
            (0.24 + (point.z + 1) * 0.28) *
            (isMobile ? 0.45 : 1);

          ctx.fillStyle =
            `rgba(133,241,221,${opacity})`;

          ctx.beginPath();

          ctx.arc(

            point.x,

            point.y,

            (isMobile ? 1.2 : 1.7) * point.k,

            0,

            Math.PI * 2

          );

          ctx.fill();

        });

      raf = requestAnimationFrame(draw);

    }


    function start() {

      if (
        !raf &&
        !document.hidden &&
        !reduced.matches
      ) {

        last = 0;

        raf = requestAnimationFrame(draw);

      }

    }


    function stop() {

      if (raf) {
        cancelAnimationFrame(raf);
      }

      raf = 0;

      ctx.clearRect(0, 0, w, h);

    }


    window.addEventListener(
      'resize',
      resize,
      { passive: true }
    );


    window.addEventListener(
      'pointermove',
      event => {

        if (window.innerWidth <= 768) {

          px = 0;
          py = 0;

          return;

        }

        px =
          event.clientX / window.innerWidth - 0.5;

        py =
          event.clientY / window.innerHeight - 0.5;

      },
      { passive: true }
    );


    document.addEventListener(
      'visibilitychange',
      () => {

        if (document.hidden) {
          stop();
        } else {
          start();
        }

      }
    );


    reduced.addEventListener(
      'change',
      () => {

        if (reduced.matches) {
          stop();
        } else {
          start();
        }

      }
    );


    resize();
    start();

  })();


  /* =====================================================
     9. CINEMATIC 3D DATA SCULPTURE
     Perspective, metallic tiles and scroll rotation
     ===================================================== */

  (() => {

    const canvas = document.getElementById(
      'dataSculpture'
    );

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let w = 0;
    let h = 0;
    let dpr = 1;
    let frame = 0;
    let phase = 0;
    let last = 0;


    // Number the website sections
    const sections = [
      ...document.querySelectorAll('section[id]')
    ];

    sections.forEach((section, index) => {

      const eyebrow = section.querySelector(
        '.section-eyebrow'
      );

      if (
        eyebrow &&
        !eyebrow.dataset.numbered
      ) {

        eyebrow.textContent =

          String(index + 1).padStart(2, '0') +

          ' / ' +

          eyebrow.textContent;

        eyebrow.dataset.numbered = 'true';

      }

    });


    function size() {

      w = window.innerWidth;

      h = window.innerHeight;

      const isMobile = w <= 768;

      dpr = Math.min(

        window.devicePixelRatio || 1,

        isMobile ? 1 : 1.5

      );

      canvas.width = Math.round(w * dpr);

      canvas.height = Math.round(h * dpr);

      ctx.setTransform(
        dpr, 0, 0, dpr, 0, 0
      );

    }


    function draw(time) {

      frame = 0;

      if (
        document.hidden ||
        motion.matches
      ) return;

      const isMobile = w <= 768;

      phase +=

        Math.min(40, time - (last || time)) *

        (isMobile ? 0.00010 : 0.00024);

      last = time;

      ctx.clearRect(0, 0, w, h);


      // Scroll-based 3D rotation
      const scroll =
        window.scrollY / Math.max(1, h);

      const a =
        phase + scroll * 0.58;

      const b =
        0.35 + Math.sin(scroll * 0.7) * 0.3;


      // Smaller 3D object for mobile readability
      const radius =

        Math.min(w, h) *

        (isMobile ? 0.16 : 0.27);


      const cx =

        w *

        (
          isMobile
            ? 0.85
            : 0.76 - 0.22 * Math.sin(scroll * 0.8)
        );


      const cy =

        h *

        (
          0.42 +
          0.12 * Math.sin(scroll * 0.55)
        );


      // 3D perspective projection
      const project = (x, y, z) => {

        let X =
          x * Math.cos(a) + z * Math.sin(a);

        let Z =
          -x * Math.sin(a) + z * Math.cos(a);

        let Y =
          y * Math.cos(b) - Z * Math.sin(b);

        Z =
          y * Math.sin(b) + Z * Math.cos(b);

        const k = 3.4 / (4 - Z);

        return {

          x: cx + X * radius * k,

          y: cy + Y * radius * k,

          z: Z

        };

      };


      const faces = [];

      // Reduce polygon count on mobile
      const n = isMobile ? 14 : 24;

      const m = isMobile ? 5 : 9;


      for (let i = 0; i < n; i++) {

        for (let j = 0; j < m; j++) {

          const points = [];

          const corners = [

            [0.08, 0.08],

            [0.92, 0.08],

            [0.92, 0.92],

            [0.08, 0.92]

          ];


          for (const [du, dv] of corners) {

            const u =

              (i + du) * Math.PI * 2 / n;

            const v =

              (j + dv) * Math.PI * 2 / m;

            const r =

              1 + 0.32 * Math.cos(v);


            points.push(

              project(

                r * Math.cos(u),

                0.32 * Math.sin(v),

                r * Math.sin(u)

              )

            );

          }


          faces.push({

            points: points,

            z: points.reduce(
              (sum, point) => sum + point.z,
              0
            ) / 4,

            i: i,

            j: j

          });

        }

      }


      // Sort surfaces according to 3D depth
      faces.sort((a, b) => a.z - b.z);


      for (const face of faces) {

        const light = Math.max(

          0,

          Math.min(
            1,
            (face.z + 1.6) / 3.2
          )

        );

        const p = face.points;

        const gradient = ctx.createLinearGradient(

          p[0].x,

          p[0].y,

          p[2].x + 0.01,

          p[2].y + 0.01

        );


        const opacity = isMobile ? 0.30 : 1;


        gradient.addColorStop(

          0,

          `hsla(
            ${215 + face.j * 4},
            85%,
            ${30 + light * 36}%,
            ${(0.18 + light * 0.44) * opacity}
          )`

        );


        gradient.addColorStop(

          1,

          `hsla(
            245,
            80%,
            ${15 + light * 25}%,
            ${0.2 * opacity}
          )`

        );


        ctx.beginPath();


        p.forEach((vertex, index) => {

          if (index === 0) {

            ctx.moveTo(
              vertex.x,
              vertex.y
            );

          } else {

            ctx.lineTo(
              vertex.x,
              vertex.y
            );

          }

        });


        ctx.closePath();

        ctx.fillStyle = gradient;

        ctx.fill();


        ctx.strokeStyle =

          `rgba(
            155,
            204,
            255,
            ${(0.08 + light * 0.35) * opacity}
          )`;


        ctx.lineWidth = isMobile ? 0.4 : 0.75;

        ctx.stroke();

      }


      frame = requestAnimationFrame(draw);

    }


    function start() {

      if (

        !frame &&

        !motion.matches &&

        !document.hidden

      ) {

        last = 0;

        frame = requestAnimationFrame(draw);

      }

    }


    function stop() {

      if (frame) {

        cancelAnimationFrame(frame);

      }

      frame = 0;

      ctx.clearRect(0, 0, w, h);

    }


    window.addEventListener(

      'resize',

      size,

      { passive: true }

    );


    document.addEventListener(

      'visibilitychange',

      () => {

        if (document.hidden) {

          stop();

        } else {

          start();

        }

      }

    );


    motion.addEventListener(

      'change',

      () => {

        if (motion.matches) {

          stop();

        } else {

          start();

        }

      }

    );


    size();

    start();

  })();

});
