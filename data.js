// data.js

const kostData = [
  {
    id: 1,
    name: "Kost Melati Indah",
    slug: "kost-melati-indah",
    location: "Jakarta Selatan",
    price: 1500000,
    type: "Putri",
    // Kita tambahkan properti 'gallery' berisi array gambar
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Foto Utama (Kamar)
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", // Kamar Mandi
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Dapur
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Ruang Tamu
    ],
    // Image utama default (ambil dari gallery index ke-0)
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    facilities: ["wifi", "snowflake", "bath"],
    description:
      "Kost nyaman dengan lingkungan asri di Jakarta Selatan. Dekat dengan MRT dan pusat perbelanjaan. Cocok untuk karyawati.",
    address: "Jl. Melati No. 10, Cilandak, Jakarta Selatan",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Kost Dago Asri",
    slug: "kost-dago-asri",
    location: "Bandung",
    price: 850000,
    type: "Campur",
    gallery: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    ],
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    facilities: ["wifi", "parking"],
    description:
      "Hunian sejuk di daerah Dago atas. Udara segar, parkir luas, dan akses 24 jam. Sangat cocok untuk mahasiswa ITB/Unpad.",
    address: "Jl. Dago Pakar No. 22, Bandung",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Wisma Mahasiswa",
    slug: "wisma-mahasiswa",
    location: "Yogyakarta",
    price: 600000,
    type: "Putra",
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", // Kamar Mandi
    ],
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    facilities: ["wifi", "bed"],
    description:
      "Kost murah meriah khusus putra di Jogja. Dekat UGM dan UNY. Free listrik dan air.",
    address: "Gg. Durian, Gejayan, Yogyakarta",
    rating: 4.3,
  },
];
