const catalogData = [
  {
    id: "engagement",
    title: "ENGAGEMENT PRICELIST",
    images: ["images/img-4.jpeg", "images/img-5.jpeg"],
    packages: [
      {
        name: "SILVER",
        price: "Rp 1.350.000",
        features: ["Photo Only", "50 File Edited", "All File Google Drive", "Durasi 4 Hours"]
      },
      {
        name: "GOLD",
        price: "Rp 1.899.000",
        features: ["Photo + Video Cinematic", "60 File Edited", "All File Google Drive", "Durasi 4 Hours"]
      },
      {
        name: "PLATINUM",
        price: "Rp 3.200.000",
        features: ["Photo + Video Cinematic", "100 File Edited", "16R Canvas Minimalis x2 + 10R x2 Tanpa Frame", "Album 80 Magnetic", "Durasi 6 Hours"]
      }
    ]
  },
  {
    id: "prewed-indoor",
    title: "PREWEDDING INDOOR",
    images: ["images/img-6.jpeg", "images/img-7.jpeg"],
    packages: [
      {
        name: "PREWED 1",
        price: "Rp 2.500.000",
        features: ["Make Up Artist", "Sepasang Gown", "16R Canvas + Frame Minimalis", "30 Edited Photos & All File Google Drive", "Max 1 Hours 30 Minutes"]
      },
      {
        name: "PREWED 2",
        price: "Rp 3.399.000",
        features: ["Make Up Artist", "Sepasang Gown / Baju Adat", "Free Casual Shoot (Baju Pribadi)", "20RS Canvas + Frame Minimalis", "40 Edited Photos & All File Google Drive", "Max 2 Hours"]
      },
      {
        name: "PREWED 3",
        price: "Rp 4.199.000",
        features: ["Make Up Artist & Cinematic Video", "Sepasang Gown / Baju Adat", "Free Casual Shoot & Free Sunting/Tingkuluak", "16R & 20RS Canvas + Frame Minimalis", "60 Edited Photos & All File Google Drive", "Max 3 Hours"]
      }
    ]
  },
  {
    id: "prewed-outdoor",
    title: "PREWEDDING OUTDOOR",
    images: ["images/img-8.jpeg", "images/img-9.jpeg"],
    packages: [
      {
        name: "OUTDOOR 1",
        price: "Rp 2.699.000",
        features: ["Photo Only", "60 Pcs Edited Photo", "All File Via Google Drive", "1 Location Outdoor", "Duration Max 4 Hours"]
      },
      {
        name: "OUTDOOR 2",
        price: "Rp 3.499.000",
        features: ["Photo Only + Make Up Artist", "Baju Kebaya / Gaun", "100 Pcs Edited Photo", "2 Location Outdoor", "2 Pcs 16R Canvas + Frame Minimalist", "Duration Max 5 Hours"]
      },
      {
        name: "OUTDOOR 3",
        price: "Rp 4.599.000",
        features: ["Photo & Cinematic Video + Make Up Artist", "Baju Kebaya / Gaun", "120 Pcs Edited Photo", "2 Location Outdoor", "1 Pcs 16R & 20R Canvas + Frame Minimalist", "Duration Max 6 Hours"]
      }
    ]
  },
  {
    id: "prewed-special",
    title: "SPECIAL PREWEDDING (INDOOR & OUTDOOR)",
    images: ["images/img-10.jpeg"],
    packages: [
      {
        name: "SPECIAL PACKAGE",
        price: "Rp 5.000.000",
        features: [
          "Make Up Artist & Free Sunting/Tingkuluak",
          "2 Sepasang Gown / Baju Adat",
          "Free Casual Shoot (Baju Pribadi)",
          "2 Hours Indoor + 4 Hours Outdoor",
          "60 Edited Photos & All File Google Drive",
          "20RS Canvas+Frame x2 & 10R x2 Tanpa Frame",
"<div style='margin-top: 12px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.3); font-weight: 700;'>Note: Add-on Video 1-2 Menit: +Rp 1.300.000</div>"
        ]
      }
    ]
  },
  {
    id: "couple",
    title: "COUPLE PRICELIST",
    images: ["images/img-11.jpeg"],
    packages: [
      {
        name: "COUPLE 1",
        price: "Rp 799.000",
        features: ["All File Google Drive", "10 Edited (Edit Tone)", "Durasi 25 Minutes"]
      },
      {
        name: "COUPLE 2",
        price: "Rp 999.000",
        features: ["All File Google Drive", "15 Edited (Edit Tone & Retouch)", "Durasi 35 Minutes"]
      }
    ]
  },
  {
    id: "maternity",
    title: "MATERNITY STUDIO",
    images: ["images/img-12.jpeg", "images/img-13.jpeg"],
    packages: [
      {
        name: "PAKET A",
        price: "Rp 699.000",
        features: ["Max 30 Minutes Konsep Studio", "10 Edited Photo", "All File Via Google Drive"]
      },
      {
        name: "PAKET B",
        price: "Rp 1.199.000",
        features: ["Max 1 Hours Konsep Studio", "10 Edited Photo", "Cetak 10RS + Frame Minimalis", "All File Via Google Drive"]
      },
      {
        name: "PAKET C",
        price: "Rp 1.999.000",
        features: ["Max 1 Hours Konsep Studio", "15 Edited Photo", "Cetak 16R + Frame Minimalis", "Free Makeup Artist", "All File Via Google Drive"]
      },
      {
        name: "PAKET D",
        price: "Rp 2.499.000",
        features: ["Max 1 Hours 30 Minutes Konsep Studio", "20 Edited Photo", "Cetak 4R (5 Pcs) & 18R + Frame Minimalis", "Free Makeup Artist", "All File Via Google Drive"]
      }
    ]
  },
  {
    id: "birthday",
    title: "BIRTHDAY PRICELIST",
    images: ["images/img-14.jpeg", "images/img-15.jpeg"],
    packages: [
      {
        name: "BIRTHDAY 1",
        price: "Rp 699.000",
        features: ["All File JPEG/JPG", "Edit 7 File (Edit Tone)", "Duration 30 Minutes"]
      },
      {
        name: "BIRTHDAY 2",
        price: "Rp 1.299.000",
        features: ["All File JPEG/JPG", "Edit 15 File (Edit Tone - Retouch)", "Duration 1 Hours"]
      },
      {
        name: "BIRTHDAY 3",
        price: "Rp 1.999.000",
        features: ["All File JPEG/JPG", "Edit 30 File (Edit Tone - Retouch)", "Duration 1 Hours 30 Minutes"]
      }
    ]
  }
];
catalogData.push(
  {
    id: "personal",
    title: "PERSONAL PRICELIST",
    images: ["images/img-16.jpeg", "images/img-17.jpeg", "images/img-18.jpeg"],
    packages: [
      {
        name: "PERSONAL 1",
        price: "Rp 699.000",
        features: ["1 Costume", "20 Minutes", "Edit Tone 15 File"]
      },
      {
        name: "PERSONAL 2",
        price: "Rp 899.000",
        features: ["2 Costume", "60 Minutes", "Edit Tone 15 File & Edit Retouch 5 File"]
      },
      {
        name: "PERSONAL 3",
        price: "Rp 999.000",
        features: ["3 - 4 Costume", "90 Minutes", "Edit Tone 20 File & Edit Retouch 10 File"]
      },
      {
        name: "PERSONAL 1 (BY ANGGAMOTRET)",
        price: "Rp 999.000",
        features: ["1 Costume", "30 Minutes", "Edit Tone 15 File & Edit Retouch 10 File"]
      },
      {
        name: "PERSONAL 2 (BY ANGGAMOTRET)",
        price: "Rp 1.499.000",
        features: ["2 Costume", "2 Hours", "Edit Tone 15 File & Edit Retouch 10 File"]
      },
      {
        name: "PERSONAL 3 (BY ANGGAMOTRET)",
        price: "Rp 2.499.000",
        features: ["3 - 4 Costume", "3 Hours", "Edit Tone 25 File & Edit Retouch 25 File"]
      }
    ]
  },
  {
    id: "group",
    title: "GROUP PRICELIST",
    images: ["images/img-19.jpeg"],
    packages: [
      {
        name: "SERU 1",
        price: "Rp 350.000",
        features: ["1 Background", "Max 5 Person", "5 Edited & All File Google Drive", "Durasi 15 Minutes"]
      },
      {
        name: "SERU 2",
        price: "Rp 699.000",
        features: ["1 - 2 Background", "Max 7 Person", "5 Edited & All File Google Drive", "Durasi 20 Minutes"]
      },
      {
        name: "SERU 3",
        price: "Rp 999.000",
        features: ["1 - 2 Background", "Max 15 Person", "15 Edited + Cetak 10RS + 4R (5 Lembar)", "Durasi 30 Minutes & All File Google Drive"]
      },
      {
        name: "SERU 4",
        price: "Rp 1.350.000",
        features: ["1 - 2 Background", "Max 20 Person", "20 Edited + Cetak 16RS + 4R (5 Lembar)", "Durasi 1 Hours & All File Google Drive"]
      }
    ]
  },
  {
    id: "graduation-indoor",
    title: "GRADUATION INDOOR",
    images: ["images/img-20.jpeg", "images/img-21.jpeg"],
    packages: [
      {
        name: "TOGA 1",
        price: "Rp 550.000",
        features: ["Max 7 Person", "2 Theme Background", "5 Edited File Copies & All File Google Drive", "15 Minutes", "Cetak 2 pcs 10R Canvas+Frame Minimalis"]
      },
      {
        name: "TOGA 2",
        price: "Rp 799.000",
        features: ["Max 10 Person", "2 Theme Background", "7 Edited File Copies & All File Google Drive", "15 Minutes", "Cetak 16R Canvas+Frame Minimalis"]
      },
      {
        name: "TOGA 3",
        price: "Rp 1.199.000",
        features: ["Max 15 Person", "2 Theme Background", "15 Edited File Copies & All File Google Drive", "20 Minutes", "Cetak 20Rs & 10Rs Canvas+Frame Minimalis"]
      },
      {
        name: "TOGA 4",
        price: "Rp 1.699.000",
        features: ["Max 20 Person", "2 Theme Background", "25 Edited File Copies & All File Google Drive", "20 Minutes", "Cetak 28R Canvas+Frame Minimalis"]
      }
    ]
  },
  {
    id: "graduation-outdoor",
    title: "GRADUATION OUTDOOR",
    images: ["images/img-22.jpeg", "images/img-23.jpeg", "images/img-24.jpeg", "images/img-25.jpeg"],
    packages: [
      {
        name: "PERSONAL TOGA 1",
        price: "Rp 600.000",
        features: ["1 Wisudawan (Max 10 Person)", "20 Edited File Copies & All File Google Drive", "30 Minutes • Unlimited & Multiple Shoot"]
      },
      {
        name: "PERSONAL TOGA 2",
        price: "Rp 700.000",
        features: ["1 Wisudawan (Max 15 Person)", "30 Edited File Copies & All File Google Drive", "1 Hours • Unlimited & Multiple Shoot"]
      },
      {
        name: "BESTIE PACKAGE",
        price: "Rp 800.000",
        features: ["2 Wisudawan", "40 Edited File Copies & All File Google Drive", "1 Hours • Unlimited & Multiple Shoot"]
      },
      {
        name: "GROUP 1 (1–4 PEOPLE)",
        price: "Rp 350.000 / Person",
        features: ["Max 30 Edited & All File Google Drive", "80 Minutes • Unlimited & Individual Shoot", "Exclude Family - Friend"]
      },
      {
        name: "GROUP 2 (7–9 PEOPLE)",
        price: "Rp 280.000 / Person",
        features: ["Max 40 Edited & All File Google Drive", "100 Minutes • Unlimited & Individual Shoot", "Exclude Family - Friend"]
      },
      {
        name: "GROUP 3 (ABOVE 10 PEOPLE)",
        price: "Rp 190.000 / Person",
        features: ["Max 40 Edited & All File Google Drive", "100 Minutes • Unlimited & Individual Shoot", "Exclude Family - Friend"]
      },
      {
        name: "COUPLE GRADUATION",
        price: "Rp 999.000",
        features: ["2 People", "Max 30 Edited & All File Google Drive", "90 Minutes • Unlimited & Individual Shoot", "Exclude Family - Friend"]
      },
      {
        name: "GRADUATION PHOTO - VIDEO",
        price: "Rp 1.699.000",
        features: ["1 Person", "90 Minutes • Unlimited Shoot", "20 Edited", "1 - 2 Minutes Cinematic Graduation Video"]
      }
    ]
  },
  {
    id: "family",
    title: "FAMILY PRICELIST",
    images: ["images/img-26.jpeg"],
    packages: [
      {
        name: "SMALL",
        price: "Rp 450.000",
        features: ["15 Menit", "Max 5 Person", "5 Edit & All File Google Drive"]
      },
      {
        name: "MEDIUM",
        price: "Rp 780.000",
        features: ["15 Menit", "Cetak 18R Minimalis", "Max 10 Person", "5 Edit & All File Google Drive"]
      },
      {
        name: "LARGE",
        price: "Rp 950.000",
        features: ["30 Menit", "Cetak 20RS Minimalis", "Max 10 Person", "5 Edit & All File Google Drive"]
      },
      {
        name: "PLATINUM",
        price: "Rp 1.250.000",
        features: ["30 Menit", "Cetak 24RS & 10RS Minimalis", "Max 10 Person", "5 Edit & All File Google Drive"]
      },
      {
        name: "SUPER",
        price: "Rp 1.650.000",
        features: ["30 Menit", "Cetak 36R & 10RS x2 Minimalis", "Max 15 Person", "10 Edit & All File Google Drive"]
      },
      {
        name: "ROYAL",
        price: "Rp 2.750.000",
        features: ["1 Hours", "Cetak 36R & 20RS Minimalis", "Max 15 Person", "10 Edit & All File Google Drive"]
      }
    ]
  },
  {
    id: "event",
    title: "DOKUMENTASI ACARA",
    images: ["images/img-27.jpeg"],
    packages: [
      {
        name: "SIMPLE",
        price: "Rp 1.500.000",
        features: ["1 Fotografer", "4 Hours", "30 Edited", "All File Google Drive"]
      },
      {
        name: "BEST DEAL",
        price: "Rp 2.000.000",
        features: ["1 Fotografer", "6 Hours", "80 Edited", "All File Google Drive"]
      },
      {
        name: "COMPLETE",
        price: "Rp 3.500.000",
        features: ["1 Fotografer & 1 Videografer", "6 Hours", "100 Edited", "1 - 2 Minutes Cinematic", "All File Google Drive"]
      }
    ]
  },
  {
    id: "contoh-background",
    title: "CONTOH BACKGROUND STUDIO",
    images: [
      "images/contoh-1.jpeg", "images/contoh-2.jpeg", "images/contoh-3.jpeg",
      "images/contoh-4.jpeg", "images/contoh-5.jpeg", "images/contoh-6.jpeg",
      "images/contoh-7.jpeg", "images/contoh-8.jpeg", "images/contoh-9.jpeg",
      "images/contoh-10.jpeg", "images/contoh-11.jpeg"
    ],
    packages: [
      {
        name: "STUDIO 1",
        price: "Foto contoh-1 s/d contoh-3",
        image: "images/contoh-1.jpeg",
        features: ["Koleksi: contoh-1, contoh-2, contoh-3", "Klik foto di bawah untuk preview penuh"]
      },
      {
        name: "STUDIO 2",
        price: "Foto contoh-6,7,8,10,11",
        image: "images/contoh-6.jpeg",
        features: ["Koleksi: contoh-6 s/d contoh-11", "Klik foto di bawah untuk preview penuh"]
      },
      {
        name: "STUDIO 3",
        price: "Foto contoh-4, contoh-5, contoh-9",
        image: "images/contoh-4.jpeg",
        features: ["Koleksi: contoh-4, contoh-5, contoh-9", "Klik foto di bawah untuk preview penuh"]
      }
    ]
  }
);

const catalogGridEl = document.getElementById("catalogGrid");
const catalogDetailEl = document.getElementById("catalogDetailBox");
const packageSelectEl = document.getElementById("selectedPackage");

catalogData.forEach((cat) => {
  if (cat.id !== "contoh-background") {
    cat.packages.forEach((pkg) => {
      const labelValue = `${cat.title} — ${pkg.name} (${pkg.price})`;
      const opt = document.createElement("option");
      opt.value = labelValue;
      opt.textContent = labelValue;
      packageSelectEl.appendChild(opt);
    });
  }

  const cardBtn = document.createElement("button");
  cardBtn.type = "button";
  cardBtn.className = "cat-card";
  cardBtn.dataset.catId = cat.id;
  cardBtn.innerHTML = `
    <img src="${cat.images[0]}" alt="${cat.title}" loading="lazy" />
    <span class="cat-card-pill">${cat.title}</span>
  `;

  cardBtn.addEventListener("click", () => openCategoryDetail(cat.id));
  catalogGridEl.appendChild(cardBtn);
});

function openCategoryDetail(catId) {
  const cat = catalogData.find((c) => c.id === catId);
  if (!cat) return;

  const isAlreadyActive =
    catalogDetailEl.classList.contains("open") &&
    catalogDetailEl.dataset.activeId === catId;

  document.querySelectorAll(".cat-card").forEach((el) => el.classList.remove("active"));

  if (isAlreadyActive) {
    closeCategoryDetail();
    return;
  }

  const activeCard = document.querySelector(`.cat-card[data-cat-id="${catId}"]`);
  if (activeCard) activeCard.classList.add("active");

 const pkgCardsHtml = cat.packages
    .map((pkg) => {
      const labelValue = `${cat.title} — ${pkg.name} (${pkg.price})`;
      const safeLabelValue = labelValue.replace(/'/g, "\\'");
      const pkgImgHtml = pkg.image
        ? `<div class="pkg-preview-img" onclick="openLightbox('${pkg.image}', '${pkg.name}')"><img src="${pkg.image}" alt="${pkg.name}" /></div>`
        : "";

      const actionBtnHtml = cat.id !== "contoh-background"
        ? `<button type="button" class="select-pkg-btn" onclick="choosePackage('${safeLabelValue}')">Pilih ${pkg.name}</button>`
        : "";

      return `
        <div class="pkg-card">
          <div>
            ${pkgImgHtml}
            <h4>${pkg.name}</h4>
            <span class="pkg-price">${pkg.price}</span>
            <ul class="pkg-features">
              ${pkg.features.map((feature) => `<li>${feature}</li>`).join("")}
            </ul>
          </div>
          ${actionBtnHtml}
        </div>
      `;
    })
    .join("");
    
  var photosHtml = cat.images
    .map(function (imgPath) {
      return (
        '<div class="cat-thumb" onclick="openLightbox(\'' + imgPath + '\', \'' + cat.title + '\')">' +
          '<img src="' + imgPath + '" alt="' + cat.title + '" loading="lazy" />' +
        '</div>'
      );
    })
    .join('');

  catalogDetailEl.style.setProperty('--cat-bg', 'url(\'' + cat.images[0] + '\')');
  catalogDetailEl.dataset.activeId = catId;
  catalogDetailEl.innerHTML = [
    '<div class="detail-blur-bg"></div>',
    '<div class="detail-content">',
      '<div class="detail-header">',
        '<h3>' + cat.title + '</h3>',
        '<button type="button" class="detail-close-btn" onclick="closeCategoryDetail()">Tutup &times;</button>',
      '</div>',
      '<div class="pkg-grid">' + pkgCardsHtml + '</div>',
      '<div class="cat-photos">',
        '<p class="cat-photos-title">Galeri Contoh Foto ' + cat.title + ':</p>',
        '<div class="cat-photo-row">' + photosHtml + '</div>',
      '</div>',
    '</div>'
  ].join('');

  catalogDetailEl.classList.add('open');
  catalogDetailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeCategoryDetail() {
  catalogDetailEl.classList.remove('open');
  catalogDetailEl.dataset.activeId = '';
  document.querySelectorAll('.cat-card').forEach(function (el) {
    el.classList.remove('active');
  });
}

function choosePackage(pkgText) {
  packageSelectEl.value = pkgText;
  document.getElementById('fix-booking').scrollIntoView({ behavior: 'smooth' });
}

function copyRekening() {
  var rek = document.getElementById('rekNumber').innerText;
  navigator.clipboard.writeText(rek).then(function () {
    var copyText = document.getElementById('copyText');
    copyText.innerText = 'Tersalin!';
    setTimeout(function () { copyText.innerText = 'Salin'; }, 2000);
  });
}

function openLightbox(src, caption) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').innerText = caption;
  document.getElementById('lightbox').classList.add('active');
}

function closeLightbox(e) {
  if (e.target.id === 'lightbox') forceCloseLightbox();
}

function forceCloseLightbox() {
  document.getElementById('lightbox').classList.remove('active');
}

document.getElementById('waBookingForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var nama = document.getElementById('clientName').value.trim();
  var jadwal = document.getElementById('bookingDateTime').value.trim();
  var konsep = document.getElementById('sessionConcept').value;
  var paket = document.getElementById('selectedPackage').value;
  var jumlah = document.getElementById('peopleCount').value.trim();
  var tambahan = document.getElementById('extraNotes').value.trim() || 'Tidak ada';

  var pesan =
    '*FORMAT FIX BOOKING AMOSTUDIO*\n' +
    '----------------------------------\n' +
    '- *Nama :* ' + nama + '\n' +
    '- *Tanggal / Jam Booking :* ' + jadwal + '\n' +
    '- *Konsep / Lokasi :* ' + konsep + '\n' +
    '- *Paket yang Diambil :* ' + paket + '\n' +
    '- *Jumlah Orang :* ' + jumlah + '\n' +
    '- *Tambahan di Luar Paket :* ' + tambahan + '\n' +
    '----------------------------------\n' +
    '_Saya lampirkan bukti transfer DP 50% di bawah ini. Terima kasih Admin Amostudio!_';

  var waUrl = 'https://wa.me/6281266513205?text=' + encodeURIComponent(pesan);
  window.open(waUrl, '_blank');
});

// === DATA & FUNGSI GALLERY PORTOFOLIO (LENGKAP 119 FOTO) ===
const galleryPhotos = [
  // 1. LAMARAN (File: katalog2-1 s/d katalog2-10)
  { src: "images/katalog2-1.jpeg", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (1)" },
  { src: "images/katalog2-2.jpeg", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (2)" },
  { src: "images/katalog2-3.jpeg", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (3)" },
  { src: "images/katalog2-4.jpeg", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (4)" },
  { src: "images/katalog2-5.jpeg", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (5)" },
  { src: "images/katalog2-6.webp", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (6)" },
  { src: "images/katalog2-7.webp", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (7)" },
  { src: "images/katalog2-8.png", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (8)" },
  { src: "images/katalog2-9.png", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (9)" },
  { src: "images/katalog2-10.jpeg", category: "lamaran", label: "Lamaran", title: "Lamaran — Amostudio (10)" },

  // 2. PREWEDDING INDOOR (File: prein-1 s/d prein-10)
  { src: "images/prein-1.jpg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (1)" },
  { src: "images/prein-2.jpg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (2)" },
  { src: "images/prein-3.jpg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (3)" },
  { src: "images/prein-4.jpeg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (4)" },
  { src: "images/prein-5.jpeg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (5)" },
  { src: "images/prein-6.jpeg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (6)" },
  { src: "images/prein-7.jpeg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (7)" },
  { src: "images/prein-8.jpeg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (8)" },
  { src: "images/prein-9.jpeg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (9)" },
  { src: "images/prein-10.jpeg", category: "prein", label: "Prewedding Indoor", title: "Prewedding Indoor (10)" },

  // 3. PREWEDDING OUTDOOR (File: preout-1 s/d preout-10)
  { src: "images/preout-1.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (1)" },
  { src: "images/preout-2.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (2)" },
  { src: "images/preout-3.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (3)" },
  { src: "images/preout-4.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (4)" },
  { src: "images/preout-5.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (5)" },
  { src: "images/preout-6.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (6)" },
  { src: "images/preout-7.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (7)" },
  { src: "images/preout-8.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (8)" },
  { src: "images/preout-9.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (9)" },
  { src: "images/preout-10.jpeg", category: "preout", label: "Prewedding Outdoor", title: "Prewedding Outdoor (10)" },

  // 4. WISUDA INDOOR (File: wisin-1 s/d wisin-10)
  { src: "images/wisin-1.jpeg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (1)" },
  { src: "images/wisin-2.jpeg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (2)" },
  { src: "images/wisin-3.jpeg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (3)" },
  { src: "images/wisin-4.jpeg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (4)" },
  { src: "images/wisin-5.jpeg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (5)" },
  { src: "images/wisin-6.jpg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (6)" },
  { src: "images/wisin-7.jpg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (7)" },
  { src: "images/wisin-8.jpg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (8)" },
  { src: "images/wisin-9.jpg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (9)" },
  { src: "images/wisin-10.jpg", category: "wisin", label: "Wisuda Indoor", title: "Wisuda Indoor Studio (10)" },

  // 5. WISUDA OUTDOOR (File: wisuda-1 s/d wisuda-10)
  { src: "images/wisuda-1.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (1)" },
  { src: "images/wisuda-2.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (2)" },
  { src: "images/wisuda-3.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (3)" },
  { src: "images/wisuda-4.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (4)" },
  { src: "images/wisuda-5.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (5)" },
  { src: "images/wisuda-6.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (6)" },
  { src: "images/wisuda-7.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (7)" },
  { src: "images/wisuda-8.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (8)" },
  { src: "images/wisuda-9.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (9)" },
  { src: "images/wisuda-10.jpeg", category: "wisuda", label: "Wisuda Outdoor", title: "Wisuda Outdoor Session (10)" },

  // 6. COUPLE (File: couple-1 s/d couple-5)
  { src: "images/couple-1.jpeg", category: "couple", label: "Couple", title: "Couple Session (1)" },
  { src: "images/couple-2.jpg", category: "couple", label: "Couple", title: "Couple Session (2)" },
  { src: "images/couple-3.jpg", category: "couple", label: "Couple", title: "Couple Session (3)" },
  { src: "images/couple-4.jpg", category: "couple", label: "Couple", title: "Couple Session (4)" },
  { src: "images/couple-5.jpeg", category: "couple", label: "Couple", title: "Couple Session (5)" },

  // 7. KELUARGA (File: keluarga-1 s/d keluarga-10)
  { src: "images/keluarga-1.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (1)" },
  { src: "images/keluarga-2.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (2)" },
  { src: "images/keluarga-3.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (3)" },
  { src: "images/keluarga-4.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (4)" },
  { src: "images/keluarga-5.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (5)" },
  { src: "images/keluarga-6.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (6)" },
  { src: "images/keluarga-7.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (7)" },
  { src: "images/keluarga-8.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (8)" },
  { src: "images/keluarga-9.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (9)" },
  { src: "images/keluarga-10.jpg", category: "keluarga", label: "Keluarga", title: "Family Portrait (10)" },

  // 8. GRUP (File: g-1 s/d g-8)
  { src: "images/g-1.jpg", category: "grup", label: "Grup", title: "Group Studio Session (1)" },
  { src: "images/g-2.jpg", category: "grup", label: "Grup", title: "Group Studio Session (2)" },
  { src: "images/g-3.jpg", category: "grup", label: "Grup", title: "Group Studio Session (3)" },
  { src: "images/g-4.jpg", category: "grup", label: "Grup", title: "Group Studio Session (4)" },
  { src: "images/g-5.jpg", category: "grup", label: "Grup", title: "Group Studio Session (5)" },
  { src: "images/g-6.jpg", category: "grup", label: "Grup", title: "Group Studio Session (6)" },
  { src: "images/g-7.jpeg", category: "grup", label: "Grup", title: "Group Studio Session (7)" },
  { src: "images/g-8.jpeg", category: "grup", label: "Grup", title: "Group Studio Session (8)" },

  // 9. MODEL (File: model-1 s/d model-10)
  { src: "images/model-1.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (1)" },
  { src: "images/model-2.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (2)" },
  { src: "images/model-3.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (3)" },
  { src: "images/model-4.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (4)" },
  { src: "images/model-5.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (5)" },
  { src: "images/model-6.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (6)" },
  { src: "images/model-7.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (7)" },
  { src: "images/model-8.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (8)" },
  { src: "images/model-9.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (9)" },
  { src: "images/model-10.jpeg", category: "model", label: "Model", title: "Model & Personal Shoot (10)" },

  // 10. MATERNITY (File: maternity-1 s/d maternity-10)
  { src: "images/maternity-1.jpeg", category: "maternity", label: "Maternity", title: "Maternity Studio (1)" },
  { src: "images/maternity-2.jpeg", category: "maternity", label: "Maternity", title: "Maternity Studio (2)" },
  { src: "images/maternity-3.jpeg", category: "maternity", label: "Maternity", title: "Maternity Studio (3)" },
  { src: "images/maternity-4.jpeg", category: "maternity", label: "Maternity", title: "Maternity Studio (4)" },
  { src: "images/maternity-5.jpeg", category: "maternity", label: "Maternity", title: "Maternity Studio (5)" },
  { src: "images/maternity-6.jpeg", category: "maternity", label: "Maternity", title: "Maternity Studio (6)" },
  { src: "images/maternity-7.jpg", category: "maternity", label: "Maternity", title: "Maternity Studio (7)" },
  { src: "images/maternity-8.jpg", category: "maternity", label: "Maternity", title: "Maternity Studio (8)" },
  { src: "images/maternity-9.jpg", category: "maternity", label: "Maternity", title: "Maternity Studio (9)" },
  { src: "images/maternity-10.jpeg", category: "maternity", label: "Maternity", title: "Maternity Studio (10)" },

  // 11. ULANG TAHUN (File: ultah-1 s/d ultah-10)
  { src: "images/ultah-1.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (1)" },
  { src: "images/ultah-2.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (2)" },
  { src: "images/ultah-3.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (3)" },
  { src: "images/ultah-4.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (4)" },
  { src: "images/ultah-5.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (5)" },
  { src: "images/ultah-6.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (6)" },
  { src: "images/ultah-7.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (7)" },
  { src: "images/ultah-8.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (8)" },
  { src: "images/ultah-9.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (9)" },
  { src: "images/ultah-10.jpeg", category: "ultah", label: "Ulang Tahun", title: "Ulang Tahun Studio (10)" },

  // 12. DOKUMENTASI (File: dokumentasi-1 s/d dokumentasi-6)
  { src: "images/dokumentasi-1.jpg", category: "dokumentasi", label: "Dokumentasi", title: "Dokumentasi Acara (1)" },
  { src: "images/dokumentasi-2.jpg", category: "dokumentasi", label: "Dokumentasi", title: "Dokumentasi Acara (2)" },
  { src: "images/dokumentasi-3.jpg", category: "dokumentasi", label: "Dokumentasi", title: "Dokumentasi Acara (3)" },
  { src: "images/dokumentasi-4.jpg", category: "dokumentasi", label: "Dokumentasi", title: "Dokumentasi Acara (4)" },
  { src: "images/dokumentasi-5.jpg", category: "dokumentasi", label: "Dokumentasi", title: "Dokumentasi Acara (5)" },
  { src: "images/dokumentasi-6.jpg", category: "dokumentasi", label: "Dokumentasi", title: "Dokumentasi Acara (6)" }
];

const portfolioGridEl = document.getElementById("portfolioGrid");
const filterButtons = document.querySelectorAll(".filter-pill");

const galleryFolders = [
  "images",
  "New folder",
  "New folder (2)",
  "New folder (3)",
  "New folder (4)",
  "New folder (5)"
];
const galleryExts = [".jpg", ".jpeg", ".webp", ".png"];

function tryFallbackImage(imgEl, fileName) {
  let step = parseInt(imgEl.dataset.step || "0", 10);
  const totalCombos = galleryFolders.length * galleryExts.length;

  if (step < totalCombos) {
    const folderIdx = Math.floor(step / galleryExts.length);
    const extIdx = step % galleryExts.length;
    imgEl.dataset.step = step + 1;
    imgEl.src = `${galleryFolders[folderIdx]}/${fileName}${galleryExts[extIdx]}`;
  }
}

function renderGallery(filterCategory = "all") {
  if (!portfolioGridEl) return;

  const filtered = filterCategory === "all"
    ? galleryPhotos
    : galleryPhotos.filter((item) => item.category === filterCategory);

  portfolioGridEl.innerHTML = filtered
    .map((item) => {
      const safeTitle = item.title.replace(/'/g, "\\'");
      // Ambil nama file saja tanpa folder & tanpa ekstensi (misal: "prein-1")
      const fileName = item.src.replace(/^images\//, "").replace(/\.(jpg|jpeg|webp|png)$/i, "");

      return `
        <div class="portfolio-item" onclick="openLightbox(this.querySelector('img').src, '${safeTitle}')">
          <img src="images/${fileName}.jpg" alt="${item.title}" loading="lazy" data-step="1" onerror="tryFallbackImage(this, '${fileName}')" />
          <div class="portfolio-overlay">
            <span class="portfolio-tag">${item.label}</span>
            <p class="portfolio-caption">${item.title}</p>
          </div>
        </div>
      `;
    })
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.filter);
  });
});

// Tampilkan semua foto saat halaman dibuka
renderGallery("all");
