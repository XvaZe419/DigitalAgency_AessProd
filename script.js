/* ============================
   ПАРТИКЛЫ (фон)
   ============================ */
   const canvas = document.getElementById("bgCanvas");
   const ctx = canvas.getContext("2d");
   
   let particles = [];
   let DPR = window.devicePixelRatio || 1;
   
   function resizeCanvas() {
       DPR = window.devicePixelRatio || 1;
       canvas.width = window.innerWidth * DPR;
       canvas.height = window.innerHeight * DPR;
       canvas.style.width = window.innerWidth + "px";
       canvas.style.height = window.innerHeight + "px";
       ctx.scale(DPR, DPR);
   }
   window.addEventListener('resize', () => {
       resizeCanvas();
       initParticles();
   });
   
   class Particle {
       constructor(x,y,r,vx,vy,alpha){
           this.x = x; this.y = y; this.r = r; this.vx = vx; this.vy = vy; this.alpha = alpha;
       }
       update(){
           this.x += this.vx;
           this.y += this.vy;
           if(this.x < -10) this.x = window.innerWidth + 10;
           if(this.x > window.innerWidth + 10) this.x = -10;
           if(this.y < -10) this.y = window.innerHeight + 10;
           if(this.y > window.innerHeight + 10) this.y = -10;
       }
       draw(){
           ctx.beginPath();
           ctx.fillStyle = `rgba(59,130,246,${this.alpha})`;
           ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
           ctx.fill();
       }
   }
   
   function initParticles(){
       particles = [];
       resizeCanvas();
       // density: примерно 1 частичка на 14k px^2
       const area = window.innerWidth * window.innerHeight;
       const count = Math.max(20, Math.floor(area / 14000));
       for(let i=0;i<count;i++){
           const r = Math.random()*3 + 0.6;
           const x = Math.random()*window.innerWidth;
           const y = Math.random()*window.innerHeight;
           const vx = (Math.random()-0.5) * 0.6;
           const vy = (Math.random()-0.5) * 0.6;
           const alpha = 0.18 + Math.random()*0.6;
           particles.push(new Particle(x,y,r,vx,vy,alpha));
       }
   }
   
   function animateParticles(){
       ctx.clearRect(0,0,canvas.width,canvas.height);
       particles.forEach(p => { p.update(); p.draw(); });
       requestAnimationFrame(animateParticles);
   }
   
   /* ============================
      REVEAL ON SCROLL (IntersectionObserver)
      ============================ */
   const revealElements = document.querySelectorAll('.reveal');
   const revealObserver = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
           if(entry.isIntersecting){
               entry.target.classList.add('visible');
               revealObserver.unobserve(entry.target);
           }
       });
   },{threshold:0.12});
   
   document.addEventListener('DOMContentLoaded', () => {
       // init particles
       initParticles();
       animateParticles();
   
       // observe reveal
       revealElements.forEach(el => revealObserver.observe(el));
   
       // tilt effect for elements with data-tilt
       initTilt(document.querySelectorAll('[data-tilt]'));
   });
   
   /* ============================
      TILT (микро-анимация при наведении)
      ============================ */
   function initTilt(nodes){
       nodes.forEach(node => {
           node.addEventListener('mousemove', (e) => {
               const rect = node.getBoundingClientRect();
               const sx = (e.clientX - rect.left) / rect.width;
               const sy = (e.clientY - rect.top) / rect.height;
               const rx = (sy - 0.5) * 8; // tilt X
               const ry = (sx - 0.5) * -8; // tilt Y
               node.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
               node.style.boxShadow = `${(ry*2)}px ${(rx*2)}px 30px rgba(2,6,23,0.45)`;
           });
           node.addEventListener('mouseleave', () => {
               node.style.transform = '';
               node.style.boxShadow = '';
           });
       });
   }
   
   /* ============================
      ДОП. УТИЛИТЫ
      ============================ */
   // включим ресайз и инициализацию при загрузке
   window.addEventListener('load', () => {
       resizeCanvas();
       initParticles();
   });
   