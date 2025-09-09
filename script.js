document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // animasi sekali aja
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach(el => observer.observe(el));
});



// visi misi

document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .vm__card");
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add("active");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  targets.forEach(t=>io.observe(t));
});

// PRODUK
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-up, .vm__card");
  const io = new IntersectionObserver((entries)=>{
    entries.forEach((entry, i)=>{
      if(entry.isIntersecting){
        entry.target.classList.add("active");
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.2 });

  targets.forEach(t=>io.observe(t));
});

// sertifikasi
document.addEventListener("DOMContentLoaded", () => {
  // elemen yang perlu fade/slide (sudah dipakai sebelumnya)
  const revealTargets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-up, .vm__card, .product__card");
  const io1 = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add("active");
        io1.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  revealTargets.forEach(t=>io1.observe(t));

  // garis timeline: aktifkan saat container masuk viewport
  const trackContainers = document.querySelectorAll(".cert__timeline");
  const io2 = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add("active");
        io2.unobserve(e.target);
      }
    });
  }, { threshold: 0.25 });
  trackContainers.forEach(t=>io2.observe(t));
});

// kontak dan footer 
// Tahun di footer
document.getElementById('yearNow')?.append(new Date().getFullYear());

// Kirim form ke WhatsApp
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.nama.value.trim();
    const email = form.email.value.trim();
    const msg = form.pesan.value.trim();

    if (!name || !email || !msg) {
      alert('Lengkapi semua kolom dulu ya 🙏');
      return;
    }

    const waBtn = form.querySelector('.contact__btn');
    const waNum = waBtn.getAttribute('data-wa') || '6281234567890'; // ganti nomor WA
    const text = `Halo Jambuku,%0A%0ANama: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APesan:%0A${encodeURIComponent(msg)}`;
    const url = `https://wa.me/${6285155058633}?text=${text}`;
    window.open(url, '_blank');
  });
}
