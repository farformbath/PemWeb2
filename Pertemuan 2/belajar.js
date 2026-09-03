
// CONDITIONAL //
const nilai = 80;

if (nilai >= 75) {
    console.log("Lulus");
} else {
    console.log("Tidak Lulus");
}

// Iteration //
const nilai = [80, 70, 90, 60];

for (const n of nilai) {
    console.log(n);
}

// ARRAY METHOD //

// * forEach()
const fruits = ["Banana", "Orange", "Apple"];

fruits.forEach(fruit => {
    console.log(fruit);
});

// Output:
// Banana
// Orange
// Apple

// * filter()

const lulus = nilai.filter(n => n >= 75);

console.log(lulus);

Output:
[80, 90]

// * map()
const bonus = nilai.map(n => n + 5);

console.log(bonus);

//output:
//[85, 75, 95, 65]

// * find()
const hasil = nilai.find(n => n >= 75);

console.log(hasil);

//output: 80

// STUDI KASUS //
const mahasiswa = [
    { nama: "Irfan", nilai: 85 },
    { nama: "Budi", nilai: 65 },
    { nama: "Andi", nilai: 90 }
];

// Conditional
mahasiswa.forEach(mhs => {
    if (mhs.nilai >= 75) {
        console.log(mhs.nama + " Lulus");
    } else {
        console.log(mhs.nama + " Tidak Lulus");
    }
});

// Filter
const mahasiswaLulus = mahasiswa.filter(mhs => mhs.nilai >= 75);

console.log(mahasiswaLulus);

// Map
const namaMahasiswa = mahasiswa.map(mhs => mhs.nama);

console.log(namaMahasiswa);

Output:
Irfan Lulus
Budi Tidak Lulus
Andi Lulus

[
  { nama: "Irfan", nilai: 85 },
  { nama: "Andi", nilai: 90 }
]

["Irfan", "Budi", "Andi"]