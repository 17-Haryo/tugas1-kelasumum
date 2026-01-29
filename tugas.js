let namaSiswa = ["Anet", "Yane", "Ghina", "Lintang", "Pandu", "Jessi", "Razka"];
let nilaiSiswa = [90, 80, 70, 60, 60, 20, 32];

let layar = document.getElementById('layar-output');

for (let i = 0; i < namaSiswa.length; i++) {
    layar.innerHTML += (i + 1) + ". " + namaSiswa[i] + "<br>";
}

let pilihan = prompt("Tuliskan nama siswa untuk melihat nilai:");

let namaDicari = "";

if (pilihan != null) {
    namaDicari = pilihan.toLowerCase();
}

switch (namaDicari) {
    case "anet":
        tampilkanNilai(namaSiswa[0], nilaiSiswa[0]);
        break;
    case "yane":
        tampilkanNilai(namaSiswa[1], nilaiSiswa[1]);
        break;
    case "ghina":
        tampilkanNilai(namaSiswa[2], nilaiSiswa[2]);
        break;
    case "lintang":
        tampilkanNilai(namaSiswa[3], nilaiSiswa[3]);
        break;
    case "pandu":
        tampilkanNilai(namaSiswa[4], nilaiSiswa[4]);
        break;
    case "jessi":
        tampilkanNilai(namaSiswa[5], nilaiSiswa[5]);
        break;
    case "razka":
        tampilkanNilai(namaSiswa[6], nilaiSiswa[6]);
        break;
    default:
        alert("Nama siswa tidak ditemukan dalam data.");
}

function tampilkanNilai(nama, nilai) {
    let predikat = "";

    if (nilai >= 90) {
        predikat = "A";
    } else if (nilai >= 80) {
        predikat = "B";
    } else if (nilai >= 70) {
        predikat = "C";
    } else if (nilai >= 60) {
        predikat = "D";
    } else {
        predikat = "E";
    }

    alert("Nama: " + nama + "\nNilai: " + nilai + "\nPredikat: " + predikat);
}