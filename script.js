document.addEventListener("DOMContentLoaded", () => {
  /* ===========================
     1. LOGIKA UI (NAVBAR & SCROLL)
     =========================== */

  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const navbar = document.querySelector(".navbar");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // Smooth Scroll & Close Mobile Menu
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }

      if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
      }
    });
  });

  // Efek Shadow Navbar
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)";
    } else {
      navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
    }
  });

  /* ===========================
     2. LOGIKA USER VS ADMIN
     =========================== */

  const authBtn = document.getElementById("authBtn");
  const menuDashboard = document.getElementById("menuDashboard");
  const welcomeText = document.getElementById("welcomeText");

  // Ambil Data Login
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role"); // 'admin' atau 'user'

  if (isLoggedIn === "true") {
    // --- KONDISI: SUDAH LOGIN (Siapapun) ---

    // 1. Ubah tombol Masuk jadi Keluar
    if (authBtn) {
      authBtn.textContent = "Keluar";
      authBtn.href = "#";
      authBtn.classList.add("btn-logout");

      authBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (confirm("Apakah Anda yakin ingin keluar?")) {
          localStorage.clear(); // Hapus semua data sesi
          window.location.reload();
        }
      });
    }

    // 2. Ubah Sapaan Selamat Datang
    if (welcomeText && username) {
      welcomeText.innerHTML = `Halo, ${username}!<br>Mau cari kost apa hari ini?`;
    }

    // 3. LOGIKA KHUSUS: Tampilkan Menu Dashboard HANYA jika ADMIN
    if (menuDashboard) {
      if (role === "admin") {
        menuDashboard.style.display = "block"; // Admin lihat ini
      } else {
        menuDashboard.style.display = "none"; // User biasa TIDAK lihat ini
      }
    }
  } else {
    // --- KONDISI: BELUM LOGIN ---
    if (authBtn) {
      authBtn.textContent = "Masuk";
      authBtn.href = "login.html";
      authBtn.classList.remove("btn-logout");
    }
    if (menuDashboard) {
      menuDashboard.style.display = "none";
    }
  }

  /* ===========================
     3. LOGIKA PENCARIAN (SEARCH) - BARU
     =========================== */
  
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');

  function performSearch() {
      const query = searchInput.value.trim();
      if (query) {
          // Redirect ke halaman search.html dengan kata kunci
          window.location.href = `search.html?q=${encodeURIComponent(query)}`;
      } else {
          alert("Silakan ketik nama lokasi atau kost terlebih dahulu!");
      }
  }

  // Event Klik Tombol Cari
  if (searchBtn) {
      searchBtn.addEventListener('click', performSearch);
  }

  // Event Tekan Enter di Input
  if (searchInput) {
      searchInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') {
              performSearch();
          }
      });
  }

});