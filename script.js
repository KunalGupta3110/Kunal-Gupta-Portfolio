
    // ---------- Small helpers
    const $ = s => document.querySelector(s);
    const $$ = s => Array.from(document.querySelectorAll(s));

    // Typing effect (simple)
    (function typing(){
      const el = document.getElementById('typed');
      const words = ['animation-focused', 'performance-minded', 'detail-obsessed'];
      let wi=0,ci=0,dir=1;
      function step(){
        const w = words[wi];
        ci += dir;
        el.textContent = w.slice(0,ci);
        if(ci===w.length||ci===0){
          dir *= -1;
          if(ci===0) wi=(wi+1)%words.length;
        }
        setTimeout(step, ci===0 || ci===w.length? 900 : 65);
      }
      step();
    })();

    // Reveal on scroll
    const revealEls = $$('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('active');
          obs.unobserve(e.target);
        }
      })
    },{threshold:0.12});
    revealEls.forEach(el=>obs.observe(el));

    // Animate skill bars when visible
    const skillBars = $$('.skill .bar i');
    const skillObs = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          const target = en.target;const w = target.dataset.width || '60%';
          requestAnimationFrame(()=> target.style.width = w);
          skillObs.unobserve(target);
        }
      })
    },{threshold:0.25});
    skillBars.forEach(b=>skillObs.observe(b));

    // Parallax pointer subtle motion
    const parallax = document.querySelector('.parallax');
    window.addEventListener('pointermove', (e)=>{
      const x = (e.clientX / window.innerWidth - 0.5) * 18; // reduce intensity
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      parallax.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    // Projects keyboard accessibility - show focus outline
    document.querySelectorAll('.project').forEach(p=>{
      p.addEventListener('keydown', (ev)=>{
        if(ev.key === 'Enter') alert('Open project demo — replace with real modal for each project.');
      });
    });

    // Contact form handler (demo only)
    function handleContact(e){
      e.preventDefault();
      const data = new FormData(e.target);
      const name = data.get('name');
      // small success micro-interaction
      const btn = e.target.querySelector('.btn');
      btn.disabled = true; btn.textContent = 'Sending...';
      setTimeout(()=>{
        btn.disabled=false;btn.textContent='Send message';
        alert('Thanks '+name+' — this is a demo. Integrate an email endpoint to receive messages.');
        e.target.reset();
      },900);
    }

    // set year
    document.getElementById('year').textContent = new Date().getFullYear();

   

    // reduce motion if user prefers
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      document.querySelectorAll('.blob').forEach(b=>b.style.animation='none');
      document.querySelectorAll('.project').forEach(p=>p.style.transition='none');
    }

  // ---------------- EMAILJS CONTACT FORM ----------------

// 1. Initialize EmailJS
emailjs.init("KluCHkPO05qsf9hqu");

// 2. Get form and button
const form = document.getElementById("contact-form");
const sendBtn = document.querySelector("#contact-form button");

// 3. Handle submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending...";

  emailjs
    .sendForm(
      "service_h5vmdzq",
      "template_0lthyn3",
      this
    )
    .then(() => {
      sendBtn.textContent = "Sent ✓";
      form.reset();

      setTimeout(() => {
        sendBtn.textContent = "Send message";
        sendBtn.disabled = false;
      }, 2000);
    })
    .catch(() => {
      sendBtn.textContent = "Failed";

      setTimeout(() => {
        sendBtn.textContent = "Send message";
        sendBtn.disabled = false;
      }, 2000);
    });
});
