// ================================================
// script.js - Shared JavaScript for ABILINCOLN ENTERPRISES
// ================================================

const EMAILJS_USER_ID     = "jsI2-IDR3gzFErYgs";       
const EMAILJS_SERVICE_ID  = "service_voxlj8i";   
const EMAILJS_TEMPLATE_ID = "template_poeoitp";  

// Safely initialize EmailJS ONLY if loaded
(function(){
  if (typeof emailjs !== 'undefined' && EMAILJS_USER_ID !== "YOUR_EMAILJS_USER_ID") {
    emailjs.init(EMAILJS_USER_ID);
  }
})();

// === Handle Service Request & Food Order Form ===
function initContactForm() {
  const form = document.getElementById('service-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    const name    = document.getElementById('name')?.value.trim()    || 'Not provided';
    const phone   = document.getElementById('phone')?.value.trim()   || 'Not provided';
    const email   = document.getElementById('email')?.value.trim()   || 'Not provided';
    const service = document.getElementById('service')?.value        || 'Not selected';
    const message = document.getElementById('message')?.value.trim() || 'No additional details';

    const formData = {
      to_email:     "ajibodeemma386@gmail.com",
      from_name:    name,
      phone:        phone,
      email:        email,
      service:      service,
      message:      message,
      sent_at:      new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })
    };

    const whatsappNumber = "2347032623229";
    const waText = `Hello ABILINCOLN ENTERPRISES,\n\nI have submitted a request/order on your website:\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*Selection:* ${service}\n*Details:* ${message}`;
    const waURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;

    if (typeof emailjs !== 'undefined') {
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData)
        .catch(err => console.error("EmailJS error:", err))
        .finally(() => {
          form.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          window.location.href = waURL;
        });
    } else {
      window.location.href = waURL;
    }
  });
}

// === Full-Page Matrix Digital Rain with Mouse Glow ===
function initMatrixRain() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const fontSize = 15;
  let columns = 0;
  let drops = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ₦アイウエオカキクケコサシスセソタチツテト";
  const charArray = chars.split("");

  let mouseX = -1000;
  let mouseY = -1000;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouseX = -1000;
    mouseY = -1000;
  });

  function drawMatrix() {
    ctx.fillStyle = "rgba(5, 13, 8, 0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `bold ${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const text = charArray[Math.floor(Math.random() * charArray.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      const distX = x - mouseX;
      const distY = y - mouseY;
      const distance = Math.sqrt(distX * distX + distY * distY);

      if (distance < 110) {
        ctx.fillStyle = "#00ff41";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#00ff41";
      } else if (Math.random() > 0.96) {
        ctx.fillStyle = "#a7f3d0";
        ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = "#16a34a";
        ctx.shadowBlur = 0;
      }

      ctx.fillText(text, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(drawMatrix, 40);
}

// === Falling Food Raindrop Animation (Homepage Showcase & Restaurant Page) ===
function initFoodRain(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const foodItems = ['🍛', '🍗', '🥘', '🍲', '🥟', '🍰', '🥤', '🍜', '🍚', '🍍'];
  let drops = [];

  function resizeCanvas() {
    if (canvas.id === 'food-rain-bg') {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    } else {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Create 35 falling food raindrops
  for (let i = 0; i < 35; i++) {
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: 1.5 + Math.random() * 2.5,
      size: 22 + Math.random() * 16,
      emoji: foodItems[Math.floor(Math.random() * foodItems.length)],
      wobble: Math.random() * Math.PI * 2
    });
  }

  function animateFoodRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.wobble += 0.03;
      const swayX = d.x + Math.sin(d.wobble) * 12;

      ctx.font = `${d.size}px Arial`;
      ctx.globalAlpha = 0.65;
      ctx.fillText(d.emoji, swayX, d.y);

      d.y += d.speed;

      if (d.y > canvas.height + 40) {
        d.y = -30;
        d.x = Math.random() * canvas.width;
        d.emoji = foodItems[Math.floor(Math.random() * foodItems.length)];
      }
    }
    requestAnimationFrame(animateFoodRain);
  }

  animateFoodRain();
}

// === Initialize everything safely ===
document.addEventListener('DOMContentLoaded', function() {
  initContactForm();
  initMatrixRain();
  initFoodRain('home-food-rain'); // Homepage restaurant showcase
  initFoodRain('food-rain-bg');   // Full restaurant page background

  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }
});