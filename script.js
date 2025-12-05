// Simple interactions: theme toggle, mobile nav, contact form demo


const texts = [
  "Network Administrator ",
  "Web Developer ",
  "Network Administrator Web Developer"
];

const el = document.getElementById("typewriter");

let idx = 0;       // index teks
let char = 0;      // index huruf
let deleting = false;
let done = false;

function type() {
  if (done) return;

  let current = texts[idx];

  if (!deleting) {
    // proses ngetik
    el.textContent = current.substring(0, char + 1);
    char++;

    if (char === current.length) {
      if (idx === texts.length - 1) {
        // teks terakhir → berhenti
        done = true;
        return;
      }
      setTimeout(() => deleting = true, ); // jeda sebelum hapus
    }
  } else {
    // proses hapus
    el.textContent = current.substring(0, char - 1);
    char--;

    if (char === 0) {
      deleting = false;
      idx++; // lanjut ke teks berikutnya
    }
  }

  setTimeout(type, deleting ? 80: 80); // speed ketik/hapus
}

type();

/* =============== LINGKARAN ANIMASI =============== */
const circles = document.querySelectorAll(".outer-circle");

circles.forEach(circle => {
    let percent = circle.getAttribute("data-percent");
    let degree = percent * 3.6; // ubah % → derajat

    let current = 0;  
    let speed = 30;  // makin kecil makin cepat

    let anim = setInterval(() => {
        current++;

        let smallBlue = Math.min(current * 3.6, degree); 
        // warna biru muda gue kecilin area-nya

        circle.style.background = `
            conic-gradient(
                #4dc2ff ${smallBlue}deg,
                #1b1b1b ${smallBlue}deg
            )
        `;

        if (current >= percent) {
            clearInterval(anim);
        }
    }, speed);
});


/* =============== BAR ANIMASI =============== */
const fills = document.querySelectorAll(".fill");

fills.forEach(fill => {
    let target = fill.getAttribute("data-fill");

    setTimeout(() => {
        fill.style.width = target + "%";
    }, 200);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
});

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));