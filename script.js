window.addEventListener('scroll', function() {
  const scroll = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = Math.round((scroll / docHeight) * 100);
  document.getElementById('progress').style.width = progress + '%';
  const nav = document.getElementById('navbar');
  if (scroll > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in, .slide-left, .slide-right').forEach(el => observer.observe(el));

function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showSchedule(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  ['sch-morning-early','sch-morning','sch-evening'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  const el = document.getElementById('sch-' + tab);
  if (el) el.style.display = 'block';
}

function openPopup() {
  document.getElementById('popup').classList.add('show');
}

function closePopup() {
  document.getElementById('popup').classList.remove('show');
}

function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');
  btn.textContent = '✓ Booked! We\'ll call you shortly.';
  btn.style.background = '#22c55e';
  setTimeout(() => { btn.textContent = 'Book My Free Trial →'; btn.style.background = ''; }, 4000);
}

function calcBMI() {
  const h = parseInt(document.getElementById('bmiH').value);
  const w = parseInt(document.getElementById('bmiW').value);
  document.getElementById('bmiHv').textContent = h + ' cm';
  document.getElementById('bmiWv').textContent = w + ' kg';
  const bmi = w / ((h/100) * (h/100));
  const rounded = Math.round(bmi * 10) / 10;
  document.getElementById('bmiVal').textContent = rounded;
  let cat = '', pct = 0;
  if (bmi < 18.5) { cat = 'Underweight'; pct = (bmi/18.5) * 25; }
  else if (bmi < 25) { cat = 'Normal Weight ✓'; pct = 25 + ((bmi-18.5)/6.5)*25; }
  else if (bmi < 30) { cat = 'Overweight'; pct = 50 + ((bmi-25)/5)*25; }
  else { cat = 'Obese'; pct = Math.min(100, 75 + ((bmi-30)/10)*25); }
  document.getElementById('bmiCat').textContent = cat;
  document.getElementById('bmiNeedle').style.left = Math.round(pct) + '%';
}

function calcCal() {
  const age = parseInt(document.getElementById('calAge').value);
  const w = parseInt(document.getElementById('calW').value);
  const act = parseFloat(document.getElementById('calAct').value);
  document.getElementById('calAgeV').textContent = age + ' yrs';
  document.getElementById('calWV').textContent = w + ' kg';
  const bmr = (10 * w) + (6.25 * 170) - (5 * age) + 5;
  const tdee = Math.round(bmr * act);
  document.getElementById('calVal').textContent = tdee.toLocaleString('en-IN');
}

function calcEMI() {
  const val = document.getElementById('planSel').value.split(',');
  const cost = parseInt(val[0]);
  const months = parseInt(val[1]);
  const v = parseInt(document.getElementById('visits').value);
  document.getElementById('visitsV').textContent = v + 'x';
  const weeks = months * 4.33;
  const sessions = Math.round(weeks * v);
  const perSession = Math.round(cost / sessions);
  document.getElementById('emiCost').textContent = '₹' + perSession;
}

function startCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 5);
  target.setHours(23, 59, 59, 0);
  function update() {
    const now = new Date();
    let diff = Math.max(0, Math.floor((target - now) / 1000));
    const d = Math.floor(diff / 86400); diff %= 86400;
    const h = Math.floor(diff / 3600); diff %= 3600;
    const m = Math.floor(diff / 60);
    const s = diff % 60;
    const pad = n => String(n).padStart(2,'0');
    document.getElementById('ct-d').textContent = pad(d);
    document.getElementById('ct-h').textContent = pad(h);
    document.getElementById('ct-m').textContent = pad(m);
    document.getElementById('ct-s').textContent = pad(s);
  }
  update();
  setInterval(update, 1000);
}

startCountdown();
calcBMI();
calcCal();
calcEMI();

function openLightbox(el) {
  const img = el.querySelector('img');
  if (!img) return;
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
});
