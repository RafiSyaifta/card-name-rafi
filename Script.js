// 1. Tangkap elemen yang mau kita mainkan (DOM Selection)
const tombol = document.getElementById('btn-sapa');
const body = document.body;

// 2. Bikin fungsi untuk ganti warna
function gantiWarna() {
    // Array warna (bisa tambah warna lain sesuka lu)
    const warna = ['#1a1a2e', '#2c3e50', '#8e44ad', '#273c75'];
    
    // Pilih warna secara acak
    const randomColor = warna[Math.floor(Math.random() * warna.length)];
    
    // Terapkan ke background body
    body.style.backgroundColor = randomColor;
    
    // Munculin alert
    alert('Halo! Selamat datang di Portfolio saya 👋');
}

// 3. Pasang "Kuping" (Event Listener)
// Kalau tombol di-'click', jalankan fungsi 'gantiWarna'
tombol.addEventListener('click', gantiWarna);