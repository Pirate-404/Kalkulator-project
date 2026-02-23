// Mengambil elemen layar dari HTML
const layar = document.getElementById("layar");

// Fungsi 1: Menambahkan angka/simbol ke layar
function tambahKarakter(karakter) {
    // Jika layar masih "0", timpa dengan angka baru (kecuali kalau ngetik koma/titik)
    if (layar.innerText === "0" && karakter !== ".") {
        layar.innerText = karakter;
    } else {
        // Gabungkan teks lama dengan karakter baru
        layar.innerText += karakter;
    }
}

// Fungsi 2: Membersihkan layar (Tombol C)
function bersihkan() {
    layar.innerText = "0";
}

// Fungsi 3: Menghitung hasil (Tombol =)
function hitungHasil() {
    try {
        // eval() adalah fungsi ajaib JS yang otomatis mengeksekusi teks matematika
        // Contoh: eval("5+5*2") akan menghasilkan 15
        layar.innerText = eval(layar.innerText);
    } catch (error) {
        // Kalau user iseng ngetik "5++" atau syntax salah, tangkap errornya
        layar.innerText = "Error";
        
        // Kembalikan ke 0 setelah 1.5 detik
        setTimeout(function() {
            bersihkan();
        }, 1500);
    }
}