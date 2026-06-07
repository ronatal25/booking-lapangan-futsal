# WebGIS Futsal Medan — v2.0

## 🆕 Fitur Baru: Poligon Area Kecamatan

### Cara Menggunakan
1. **Aktifkan Toggle** — Klik tombol **"Area Kecamatan"** di navbar (pojok kanan atas).
   - Ikon menyala teal = poligon ON
   - 6 poligon kecamatan muncul di peta dengan warna berbeda

2. **Filter via Poligon** — Klik langsung di atas area poligon di peta.
   - Popup muncul: nama kecamatan + jumlah lapangan
   - Klik tombol **"Filter Lapangan di Sini"** → peta zoom otomatis + sidebar terfilter

3. **Filter via Chip** — Klik chip warna di sidebar (muncul saat toggle ON).
   - Chip sebelah kiri sidebar menampilkan 6 kecamatan + jumlah lapangan masing-masing
   - Klik chip = zoom + filter sekaligus

4. **Sinkronisasi** — Dropdown kecamatan di searchbar tetap berfungsi dan sinkron dengan chip & poligon

5. **Reset Filter** — Klik teks "✕ Hapus filter kecamatan" di sidebar

### 6 Kecamatan Tersedia
| Warna | Kecamatan | Lapangan |
|-------|-----------|----------|
| 🟢 Teal | Medan Baru | 4 |
| 🔵 Biru | Medan Selayang | 2 |
| 🟡 Kuning | Medan Johor | 2 |
| 🩷 Pink | Medan Polonia | 2 |
| 🟣 Ungu | Medan Tuntungan | 1 |
| 🟠 Oranye | Medan Sunggal | 1 |

## Struktur File
```
webgis-futsal-html/
├── index.html              ← Halaman utama (UPDATED)
├── js/
│   ├── data.js             ← Data lapangan + fungsi helper
│   └── kecamatan_geo.js    ← GeoJSON poligon kecamatan (NEW)
├── admin/                  ← Panel admin (login, CRUD lapangan)
└── README.md
```

## Teknologi
- **Leaflet.js** v1.9.4 — peta interaktif
- **Leaflet MarkerCluster** — clustering marker otomatis
- **Leaflet Routing Machine** — rute navigasi
- **GeoJSON** — batas poligon kecamatan
- Tidak butuh server/backend — semua berjalan di browser
