// ============================================================
// data.js — Data Lapangan Futsal Medan Padang Bulan
// Semua data di-hardcode (tidak butuh backend/database)
// ============================================================

const APP_DATA = {
    kecamatan: [
        { id: 1, nama: 'Medan Baru' },
        { id: 2, nama: 'Medan Selayang' },
        { id: 3, nama: 'Medan Johor' },
        { id: 4, nama: 'Medan Polonia' },
        { id: 5, nama: 'Medan Tuntungan' },
        { id: 6, nama: 'Medan Sunggal' },
    ],

    lapangan: [
        {
            id: 1,
            nama_lapangan: 'Planet Futsal Padang Bulan',
            alamat: 'Jl. Jamin Ginting No. 45, Padang Bulan, Medan Baru',
            kecamatan: 'Medan Baru',
            nomor_telepon: '0812-6001-1234',
            harga_sewa: 120000,
            jam_operasional: '08:00 - 24:00',
            latitude: 3.5812,
            longitude: 98.6758,
            deskripsi: 'Lapangan futsal indoor ber-AC dengan lantai vinyl berkualitas tinggi. Tersedia loker, kamar mandi bersih, dan kantin. Cocok untuk turnamen dan latihan rutin.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 2,
            nama_lapangan: 'Star Futsal Arena',
            alamat: 'Jl. Dr. Mansyur No. 12, Padang Bulan, Medan Baru',
            kecamatan: 'Medan Baru',
            nomor_telepon: '0813-7002-2345',
            harga_sewa: 100000,
            jam_operasional: '07:00 - 23:00',
            latitude: 3.5829,
            longitude: 98.6712,
            deskripsi: 'Arena futsal dengan 2 lapangan berstandar internasional. Lantai parket premium, pencahayaan LED, dan sound system. Tersedia layanan penitipan barang dan area parkir luas.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 3,
            nama_lapangan: 'Gajahmada Futsal Center',
            alamat: 'Jl. Harmonika Baru No. 8, Padang Bulan, Medan Selayang',
            kecamatan: 'Medan Selayang',
            nomor_telepon: '0821-8003-3456',
            harga_sewa: 110000,
            jam_operasional: '06:00 - 22:00',
            latitude: 3.5768,
            longitude: 98.6723,
            deskripsi: 'Pusat olahraga futsal dengan fasilitas lengkap. Memiliki 3 lapangan futsal indoor dengan AC sentral. Tersedia ruang ganti, shower, dan kafetaria.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 4,
            nama_lapangan: 'USU Futsal Hall',
            alamat: 'Jl. Universitas No. 9, Kampus USU, Medan Baru',
            kecamatan: 'Medan Baru',
            nomor_telepon: '0851-9004-4567',
            harga_sewa: 90000,
            jam_operasional: '08:00 - 21:00',
            latitude: 3.5855,
            longitude: 98.6801,
            deskripsi: 'Lapangan futsal milik Universitas Sumatera Utara. Terbuka untuk umum pada jam tertentu. Lantai vinyl dan pencahayaan yang baik.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 5,
            nama_lapangan: 'Champion Futsal',
            alamat: 'Jl. Setia Budi No. 156, Tanjung Sari, Medan Selayang',
            kecamatan: 'Medan Selayang',
            nomor_telepon: '0852-1005-5678',
            harga_sewa: 130000,
            jam_operasional: '07:00 - 24:00',
            latitude: 3.5751,
            longitude: 98.6695,
            deskripsi: 'Lapangan futsal premium dengan lantai parket maple internasional. Dilengkapi tribun penonton 50 orang, scoring board digital, dan sistem audio profesional.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 6,
            nama_lapangan: 'Fun Futsal Selayang',
            alamat: 'Jl. Bunga Lau No. 55, Medan Selayang',
            kecamatan: 'Medan Selayang',
            nomor_telepon: '0853-2006-6789',
            harga_sewa: 95000,
            jam_operasional: '08:00 - 22:00',
            latitude: 3.5721,
            longitude: 98.6641,
            deskripsi: 'Lapangan futsal keluarga dengan suasana menyenangkan. Cocok untuk semua usia. Tersedia arena bermain anak, kantin, dan area parkir luas.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 7,
            nama_lapangan: 'Victory Futsal',
            alamat: 'Jl. Jamin Ginting No. 201, Padang Bulan, Medan Baru',
            kecamatan: 'Medan Baru',
            nomor_telepon: '0877-3007-7890',
            harga_sewa: 115000,
            jam_operasional: '09:00 - 23:00',
            latitude: 3.5793,
            longitude: 98.6783,
            deskripsi: 'Lapangan futsal dengan konsep modern dan nyaman. Lantai vinyl anti-slip, AC split, dan WiFi gratis. Tersedia kafe dengan menu lengkap dan area VIP.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 8,
            nama_lapangan: 'Olimpic Futsal Johor',
            alamat: 'Jl. Karya Jaya No. 88, Medan Johor',
            kecamatan: 'Medan Johor',
            nomor_telepon: '0811-4008-8901',
            harga_sewa: 105000,
            jam_operasional: '07:00 - 23:00',
            latitude: 3.5518,
            longitude: 98.6921,
            deskripsi: 'Kompleks olahraga futsal terlengkap di Medan Johor. 4 lapangan indoor standar FIFA. Fasilitas: gym, kolam renang mini, restoran, dan penginapan.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 9,
            nama_lapangan: 'Metro Futsal Sunggal',
            alamat: 'Jl. Sunggal No. 77, Medan Sunggal',
            kecamatan: 'Medan Sunggal',
            nomor_telepon: '0822-5009-9012',
            harga_sewa: 100000,
            jam_operasional: '08:00 - 22:00',
            latitude: 3.5975,
            longitude: 98.6524,
            deskripsi: 'Lapangan futsal strategis di jantung Medan Sunggal. Mudah diakses dari berbagai penjuru kota. Lantai vinyl premium dan pencahayaan LED hemat energi.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 10,
            nama_lapangan: 'Elite Sport Futsal',
            alamat: 'Jl. Gatot Subroto No. 33, Medan Polonia',
            kecamatan: 'Medan Polonia',
            nomor_telepon: '0831-6010-0123',
            harga_sewa: 140000,
            jam_operasional: '06:00 - 24:00',
            latitude: 3.5612,
            longitude: 98.6689,
            deskripsi: 'Lapangan futsal kelas atas di kawasan elit Medan Polonia. Lantai parket maple impor, AC industrial, dan desain interior mewah. Tersedia sky lounge dan bar.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 11,
            nama_lapangan: 'Garuda Futsal Tuntungan',
            alamat: 'Jl. Bunga Raya No. 15, Medan Tuntungan',
            kecamatan: 'Medan Tuntungan',
            nomor_telepon: '0812-7011-1234',
            harga_sewa: 85000,
            jam_operasional: '07:00 - 22:00',
            latitude: 3.5398,
            longitude: 98.6412,
            deskripsi: 'Lapangan futsal dengan harga terjangkau di kawasan Medan Tuntungan. Cocok untuk latihan rutin komunitas dan RT setempat.',
            foto: null,
            status: 'aktif'
        },
        {
            id: 12,
            nama_lapangan: 'Bintang Futsal Arena',
            alamat: 'Jl. Harmonika No. 22, Padang Bulan, Medan Baru',
            kecamatan: 'Medan Baru',
            nomor_telepon: '0813-8012-2345',
            harga_sewa: 108000,
            jam_operasional: '08:00 - 23:00',
            latitude: 3.5841,
            longitude: 98.6744,
            deskripsi: 'Lapangan futsal terbaru di Padang Bulan dengan desain kontemporer. 2 lapangan indoor lantai vinyl Mondo Italia. Streaming system dan merchandise shop tersedia.',
            foto: null,
            status: 'aktif'
        },
    ]
};

// Haversine Formula
function haversine(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) ** 2;
    return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2);
}

function formatRupiah(angka) {
    return 'Rp ' + parseInt(angka).toLocaleString('id-ID');
}

// Load from localStorage (for CRUD persistence)
function getLapangan() {
    const saved = localStorage.getItem('lapangan_data');
    return saved ? JSON.parse(saved) : APP_DATA.lapangan;
}

function saveLapangan(data) {
    localStorage.setItem('lapangan_data', JSON.stringify(data));
}

function resetData() {
    localStorage.removeItem('lapangan_data');
}
