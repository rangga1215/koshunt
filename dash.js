document.addEventListener("DOMContentLoaded", () => {
  
  // 1. LOGIKA TAB SWITCHING
  const navItems = document.querySelectorAll(".nav-item[data-target]");
  const sections = document.querySelectorAll(".content-section");
  const subTitle = document.getElementById("page-title-sub");

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();

      // A. Update Tampilan Tombol Sidebar
      navItems.forEach((nav) => nav.classList.remove("active"));
      item.classList.add("active");

      // B. Sembunyikan Semua Section
      sections.forEach((section) => {
        section.classList.add("hidden");
      });

      // C. Munculkan Section yang Dipilih
      const targetId = item.getAttribute("data-target");
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.remove("hidden");
      }

      // D. Update Judul Kecil (Opsional)
      const titleMap = {
          'view-dashboard': 'Overview Dashboard',
          'view-favorit': 'Daftar Kost Favorit',
          'view-transaksi': 'Riwayat Transaksi Keuangan',
          'view-info': 'Informasi Aplikasi'
      };
      if(subTitle) subTitle.innerText = titleMap[targetId];
    });
  });


  // 2. LOGIKA SEARCH BUTTON (DUMMY)
  const searchBtn = document.getElementById("dashSearchBtn");
  if(searchBtn) {
      searchBtn.addEventListener("click", () => {
          const keyword = prompt("Cari data di dashboard (contoh: invoice, nama kost):");
          if(keyword) {
              alert(`Mencari data: "${keyword}"...\n(Fitur pencarian backend belum terhubung)`);
          }
      });
  }


  // 3. LOGIKA LOGOUT
  const btnLogout = document.getElementById('btnLogout');
  if(btnLogout) {
      btnLogout.addEventListener('click', (e) => {
          e.preventDefault();
          if(confirm('Yakin ingin keluar dari Dashboard?')) {
              // Hapus sesi login
              localStorage.removeItem('isLoggedIn');
              localStorage.removeItem('username');
              localStorage.removeItem('role');
              
              // Kembali ke Home
              window.location.href = 'index.html'; 
          }
      });
  }
});