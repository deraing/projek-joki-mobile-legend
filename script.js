/* =============================
   AOS INIT
============================= */
AOS.init({
  duration: 1000,
  once: true
});

/* =============================
   HERO IMAGE TILT
============================= */
const card = document.querySelector('.image-card');

if (card) {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * 10;
    const rotateY = (x / rect.width - 0.5) * -10;

    card.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0) rotateY(0)';
  });
}

/* =============================
   SMOOTH SCROLL
============================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      ?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Efek Glow pada Navbar saat scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 5px 20px rgba(0, 210, 255, 0.1)";
    } else {
        nav.style.boxShadow = "none";
    }
});
  const cards = document.querySelectorAll('.game-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(40px)';
    observer.observe(card);
  });


// Simulasi Order
function prosesOrder() {
    const paket = document.getElementById('paket-joki').value;
    alert("Pesanan " + paket + " sedang diproses. Admin akan menghubungi Anda!");
}

function selectTesti(element) {
    // Hapus class active dari semua kartu
    document.querySelectorAll('.testi-card').forEach(card => {
        card.classList.remove('active');
    });
    
    // Tambahkan class active ke kartu yang diklik
    element.classList.add('active');
    
    // Tambahkan efek getar (optional)
    element.style.animation = 'none';
    element.offsetHeight; /* trigger reflow */
    element.style.animation = 'clickShake 0.4s ease';
}

function selectGame(rankName) {
    // 1. Masukkan nama rank ke input text khusus rank
    const rankInput = document.getElementById('selected-rank-input');
    rankInput.value = "Joki Rank: " + rankName;

    // 2. Beri efek highlight pada input agar user sadar ada perubahan
    rankInput.style.borderColor = "#0ea5e9";
    rankInput.style.boxShadow = "0 0 10px rgba(14, 165, 233, 0.5)";

    // 3. Tambahkan logika otomatis ganti select option jika perlu
    // Contoh: Jika user klik Mythic, select box di bawah otomatis pindah ke Mythic-Glory
    const paketSelect = document.getElementById('paket-joki');
    if (rankName === 'Mythic') {
        paketSelect.value = 'mythic-glory';
    } else if (rankName === 'Epic') {
        paketSelect.value = 'epic-mythic';
    } else {
        paketSelect.value = 'joki-per-star';
    }
function prosesOrder() {
  const email = document.querySelector('#order input[placeholder*="Email"]');
  const phone = document.querySelector('#order input[placeholder*="No HP"]');
  const stars = document.querySelector('#order input[placeholder*="Bintang"]');
  const rank  = document.getElementById('selected-rank-input');

  // reset error style
  [email, phone, stars, rank].forEach(i => {
    i.style.border = '';
  });

  // VALIDASI
  if (!email.value.trim()) {
    return showFormError(email, 'Email / Username wajib diisi');
  }

  if (!phone.value.trim()) {
    return showFormError(phone, 'No Telephone wajib diisi');
  }

  if (!rank.value.trim()) {
    alert('Silakan pilih rank terlebih dahulu');
    return;
  }

  if (!stars.value.trim() || isNaN(stars.value)) {
    return showFormError(stars, 'Jumlah bintang wajib angka');
  }

  // LOLOS VALIDASI → LANJUT KE PEMBAYARAN
  document.getElementById('pembayaran')
    .scrollIntoView({ behavior: 'smooth' });
}

/* NOTIF ERROR */
function showFormError(input, message) {
  input.style.border = '2px solid #ef4444';
  alert(message);
  input.focus();
}

    // 4. Scroll Otomatis ke section Order
    const orderSection = document.getElementById('order');
    orderSection.scrollIntoView({ behavior: 'smooth' });

    // 5. Opsional: Tambahkan class active pada kartu yang dipilih
    document.querySelectorAll('.game-card').forEach(card => {
        card.classList.remove('active-card');
    });
    event.currentTarget.classList.add('active-card');
}
function selectPayment(element, methodName) {
    // 1. Hapus class selected dari semua item
    document.querySelectorAll('.payment-item').forEach(item => {
        item.classList.remove('selected');
    });

    // 2. Tambah class selected ke yang diklik
    element.classList.add('selected');

    // 3. Simpan nilai metode ke hidden input
    document.getElementById('selected-method').value = methodName;

    // 4. Animasi feedback (Opsional: Bunyi klik atau getar)
    if (window.navigator.vibrate) {
        window.navigator.vibrate(20); 
    }
}
/* =============================
   GLOBAL STATE
============================= */
let selectedRank = null;
let pricePerStar = 0;
let selectedPayment = null;

/* =============================
   SELECT RANK
============================= */
function selectGame(rank) {
  document.querySelectorAll('.game-card')
    .forEach(c => c.classList.remove('active'));

  event.currentTarget.classList.add('active');

  selectedRank = rank;

  const prices = {
    GrandMaster: 3000,
    Epic: 5000,
    Legend: 8000,
    Mythic: 10000
  };

  pricePerStar = prices[rank] || 0;

  document.getElementById('selected-rank-input').value = rank;

  updateTotal();
}

/* =============================
   HITUNG TOTAL
============================= */
const starInput = document.querySelector('#order input[placeholder*="Bintang"]');

starInput.addEventListener('input', updateTotal);

function updateTotal() {
  const stars = parseInt(starInput.value) || 0;
  const total = stars * pricePerStar;

  document.getElementById('total-harga').innerText =
    'Rp ' + total.toLocaleString('id-ID');
}

/* =============================
   LANJUT KE PEMBAYARAN
============================= */
function prosesOrder() {
  if (!selectedRank || !pricePerStar) {
    alert('Pilih rank terlebih dahulu!');
    return;
  }

  document.getElementById('pembayaran')
    .scrollIntoView({ behavior: 'smooth' });
}

/* =============================
   SELECT PAYMENT
============================= */
function selectPayment(el, method) {
  document.querySelectorAll('.payment-item')
    .forEach(p => p.classList.remove('active'));

  el.classList.add('active');
  selectedPayment = method;
  document.getElementById('selected-method').value = method;

  // Simulasi pembayaran berhasil
}

/* =============================
   PAYMENT SUCCESS
============================= */
function konfirmasiPembayaran() {
  if (!selectedPayment) {
    alert('Silakan pilih metode pembayaran terlebih dahulu');
    return;
  }

  const email = document.querySelector('#order input[placeholder*="Email"]').value;
  const phone = document.querySelector('#order input[placeholder*="No HP"]').value;
  const stars = parseInt(
    document.querySelector('#order input[placeholder*="Bintang"]').value
  ) || 0;

  if (!email || !phone || !stars || !selectedRank) {
    alert('Data order belum lengkap');
    return;
  }

  // 🔥 KIRIM KE BACKEND
  fetch('http://localhost:3000/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: email,
      phone: phone,
      rank: selectedRank,
      stars: stars,
      pricePerStar: pricePerStar,
      paymentMethod: selectedPayment
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      showSuccess(); // tampilkan UI sukses
    } else {
      alert('Order gagal disimpan');
    }
  })
  .catch(err => {
    console.error(err);
    alert('Gagal terhubung ke server');
  });
}


function showSuccess() {
  const overlay = document.createElement('div');
  overlay.className = 'payment-success';

  overlay.innerHTML = `
    <div class="box">
      <h2>✅ Pembayaran Berhasil</h2>
      <p>Rank: <b>${selectedRank}</b></p>
      <p>Total: <b>${document.getElementById('total-harga').innerText}</b></p>
      <small>Terima kasih telah menggunakan K7-JOKI</small>
      <small>Admin akan menghubungi anda</small>
    </div>
  `;

  document.body.appendChild(overlay);

  setTimeout(() => overlay.remove(), 3500);
}
function goOrder() {
  const hero = document.querySelector('.hero-new');
  hero.style.transition = 'all .5s ease';
  hero.style.transform = 'scale(0.95)';
  hero.style.opacity = '0.6';

  setTimeout(() => {
    document.querySelector('#order').scrollIntoView({
      behavior: 'smooth'
    });

    hero.style.transform = 'scale(1)';
    hero.style.opacity = '1';
  }, 500);
}

function goHarga() {
  document.getElementById('Harga')
    .scrollIntoView({ behavior: 'smooth' });
}


const hero = document.querySelector('.hero-new');

hero.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});

