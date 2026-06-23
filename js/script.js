/* ============================================================
   OMKAR SARGAR — PORTFOLIO — shared behavior
   ============================================================ */

/* ---------- mobile nav ---------- */
(function(){
  const burger = document.querySelector('.nav-burger');
  const links = document.querySelector('.nav-links');
  if(burger && links){
    burger.addEventListener('click', ()=>{
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>links.classList.remove('open')));
  }
})();

/* ---------- scroll reveal ---------- */
(function(){
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.reveal-stagger').forEach(group=>{
    Array.from(group.children).forEach((child, i)=>{
      child.style.setProperty('--i', i);
    });
  });

  const items = document.querySelectorAll('.reveal, .reveal-stagger');
  if(prefersReduced){ items.forEach(el=>el.classList.add('in')); return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -60px 0px'});
  items.forEach(el=>io.observe(el));
})();

/* ---------- skill bars: animate width on reveal ---------- */
(function(){
  const bars = document.querySelectorAll('.skill-fill');
  if(!bars.length) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  bars.forEach(b=>{ b.style.setProperty('--w', b.dataset.value + '%'); });
  if(prefersReduced){ bars.forEach(b=>b.style.width = b.dataset.value + '%'); return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const bar = entry.target;
        requestAnimationFrame(()=>{ bar.style.width = bar.dataset.value + '%'; });
        io.unobserve(bar);
      }
    });
  }, {threshold:0.4});
  bars.forEach(b=>io.observe(b));
})();

/* ---------- counter / odometer numbers ---------- */
(function(){
  const counters = document.querySelectorAll('[data-count]');
  if(!counters.length) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate = (el)=>{
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    if(prefersReduced){ el.textContent = target.toFixed(decimals); return; }
    let start = 0;
    const dur = 1100;
    const t0 = performance.now();
    function tick(now){
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (start + (target - start) * eased).toFixed(decimals);
      if(p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ animate(entry.target); io.unobserve(entry.target); }
    });
  }, {threshold:0.6});
  counters.forEach(c=>io.observe(c));
})();

/* ---------- typing effect ---------- */
(function(){
  const el = document.querySelector('[data-typer]');
  if(!el) return;
  const phrases = JSON.parse(el.dataset.typer);
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(prefersReduced){ el.textContent = phrases[0]; return; }
  let pi = 0, ci = 0, deleting = false;
  function step(){
    const phrase = phrases[pi];
    if(!deleting){
      ci++;
      el.textContent = phrase.slice(0, ci);
      if(ci === phrase.length){ deleting = true; setTimeout(step, 1500); return; }
    } else {
      ci--;
      el.textContent = phrase.slice(0, ci);
      if(ci === 0){ deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(step, deleting ? 30 : 55);
  }
  step();
})();

/* ---------- tilt cards (lightweight 3D, CSS perspective) ---------- */
(function(){
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(prefersReduced) return;
  const cards = document.querySelectorAll('.tilt');
  cards.forEach(card=>{
    let rect;
    card.addEventListener('mouseenter', ()=>{ rect = card.getBoundingClientRect(); });
    card.addEventListener('mousemove', (e)=>{
      if(!rect) rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -8;
      const ry = (px - 0.5) * 10;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      card.style.setProperty('--mx', `${px*100}%`);
      card.style.setProperty('--my', `${py*100}%`);
    });
    card.addEventListener('mouseleave', ()=>{
      card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
})();

/* ---------- hero panel parallax tilt ---------- */
(function(){
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const panel = document.getElementById('hero-visual-3d');
  const wrap = document.querySelector('.hero-visual');
  if(!panel || !wrap || prefersReduced) return;
  wrap.addEventListener('mousemove', (e)=>{
    const rect = wrap.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    panel.style.setProperty('--ry', `${(px - 0.5) * 14}deg`);
    panel.style.setProperty('--rx', `${(py - 0.5) * -14}deg`);
  });
  wrap.addEventListener('mouseleave', ()=>{
    panel.style.setProperty('--ry', '0deg');
    panel.style.setProperty('--rx', '0deg');
  });
})();

/* ---------- scroll parallax (background grid drift) ---------- */
(function(){
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(prefersReduced) return;
  let ticking = false;
  window.addEventListener('scroll', ()=>{
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(()=>{
      document.documentElement.style.setProperty('--scroll', window.scrollY);
      ticking = false;
    });
  }, {passive:true});
})();
(function(){
  const here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const target = a.getAttribute('href');
    if(target === here || (here === '' && target === 'index.html')){
      a.classList.add('active');
    }
  });
})();

/* ============================================================
   NEURAL NETWORK CANVAS
   Nodes = data points, edges = active connections, with
   periodic "signal pulses" traveling along edges — a literal,
   subject-grounded visual rather than generic particles.
   ============================================================ */
function initNeuralCanvas(canvasId, opts){
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const settings = Object.assign({
    density: 0.00009,   // nodes per px^2
    maxNodes: 70,
    linkDist: 150,
    interactive: false,
    pulseRate: 0.012,
    colorA: [45,217,255],
    colorB: [155,123,255],
    speed: 0.18,
    fullpage: false
  }, opts || {});

  let nodes = [], pulses = [], w, h, dpr, mouse = {x:-9999,y:-9999, active:false};

  function resize(){
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width; h = rect.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    seed();
  }

  function seed(){
    const count = Math.min(settings.maxNodes, Math.max(18, Math.floor(w*h*settings.density)));
    nodes = Array.from({length:count}, ()=>({
      x: Math.random()*w, y: Math.random()*h,
      vx:(Math.random()-0.5)*settings.speed, vy:(Math.random()-0.5)*settings.speed,
      r: 1.1 + Math.random()*1.6
    }));
  }

  function step(){
    ctx.clearRect(0,0,w,h);

    nodes.forEach(n=>{
      n.x += n.vx; n.y += n.vy;
      if(n.x < 0 || n.x > w) n.vx *= -1;
      if(n.y < 0 || n.y > h) n.vy *= -1;
      if(settings.interactive && mouse.active){
        const dx = n.x - mouse.x, dy = n.y - mouse.y;
        const d = Math.hypot(dx,dy);
        if(d < 90){ n.x += dx/d*0.6; n.y += dy/d*0.6; }
      }
    });

    // edges
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if(d < settings.linkDist){
          const alpha = (1 - d/settings.linkDist) * 0.5;
          ctx.strokeStyle = `rgba(${settings.colorA[0]},${settings.colorA[1]},${settings.colorA[2]},${alpha*0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.stroke();
          if(!prefersReduced && Math.random() < settings.pulseRate*0.02){
            pulses.push({ax:a.x,ay:a.y,bx:b.x,by:b.y,t:0});
          }
        }
      }
    }

    // pulses traveling along an edge
    pulses.forEach(p=>{
      p.t += 0.02;
      const x = p.ax + (p.bx-p.ax)*p.t;
      const y = p.ay + (p.by-p.ay)*p.t;
      ctx.beginPath();
      ctx.arc(x,y,2.1,0,Math.PI*2);
      ctx.fillStyle = `rgba(${settings.colorB[0]},${settings.colorB[1]},${settings.colorB[2]},${1-p.t})`;
      ctx.fill();
    });
    pulses = pulses.filter(p=>p.t < 1);

    // nodes
    nodes.forEach(n=>{
      ctx.beginPath();
      ctx.arc(n.x,n.y,n.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(${settings.colorA[0]},${settings.colorA[1]},${settings.colorA[2]},0.85)`;
      ctx.fill();
    });

    if(!prefersReduced){ requestAnimationFrame(step); }
  }

  window.addEventListener('resize', resize);
  if(settings.interactive){
    canvas.addEventListener('mousemove', (e)=>{
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; mouse.active = true;
    });
    canvas.addEventListener('mouseleave', ()=>{ mouse.active = false; });
  }

  resize();
  if(prefersReduced){ step(); } else { requestAnimationFrame(step); }
}

/* ambient full-page network (very sparse, behind everything) */
document.addEventListener('DOMContentLoaded', ()=>{
  initNeuralCanvas('net-canvas', {
    density:0.000035, maxNodes:42, linkDist:170, speed:0.08, pulseRate:0.4,
    colorA:[45,217,255], colorB:[155,123,255]
  });
  initNeuralCanvas('hero-net', {
    density:0.00022, maxNodes:46, linkDist:120, speed:0.16, interactive:true, pulseRate:1,
    colorA:[45,217,255], colorB:[155,123,255]
  });
});

/* ---------- contact form (front-end only, mailto fallback) ---------- */
(function(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const status = document.getElementById('form-status');
    if(!name || !email || !message){
      status.textContent = 'error: all fields are required.';
      status.style.color = '#ff6b6b';
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:omkarsargar51@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'opening your mail client...';
    status.style.color = '#2dd9ff';
  });
})();

/* ---------- copy email to clipboard ---------- */
(function(){
  const btn = document.getElementById('copy-email');
  if(!btn) return;
  btn.addEventListener('click', ()=>{
    navigator.clipboard.writeText('omkarsargar51@gmail.com').then(()=>{
      const original = btn.textContent;
      btn.textContent = 'copied ✓';
      setTimeout(()=>{ btn.textContent = original; }, 1600);
    });
  });
})();