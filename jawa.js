let warnaIndex = 0;
let daftarWarna = ["red", "blue", "green", "purple", "orange"];

function balik() {
    let bab = document.getElementById("bab");

    // ganti teks
    if (bab.innerText === "Selamat tinggal") {
        bab.innerText = "Belajar DOM";
    } else {
        bab.innerText = "Selamat tinggal";
    }

    // ganti warna tiap klik
    bab.style.color = daftarWarna[warnaIndex];
    warnaIndex++;

    if (warnaIndex >= daftarWarna.length) {
        warnaIndex = 0;
    }
}

function ubahWarna() {
    let warnaPilihan = document.getElementById("warna").value;
    document.getElementById("bab").style.color = warnaPilihan;
}
