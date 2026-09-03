const productName = "Laptop Asus ROG";
let price = 15000000;
let discount = 500000
let finalPrice = price - discount;
let isAvailable = true;

console.log("Nama Produk:", productName);
console.log("Harga:", price);

if (finalPrice < 10000000){
    console.log("Kategori: Barang Standar");
}
else{
    console.log("Kategori: Barang Mewah")
}

// //Apa yang terjadi jika kamu mencoba mengubah nilai productName di baris bawah? Menurut kamu, kenapa hasilnya seperti itu?

// JAWAB:
// Jika productName dibuat dengan const, lalu kamu mencoba mengubah nilainya di baris bawah, akan muncul error.
// Contoh
// productName = "HP";
// console.log(productName);

const products = [
    { id: 1, title: "Laptop", price: 15000000, category: "elektronik" },
    { id: 2, title: "Smartphone", price: 5000000, category: "elektronik" },
    { id: 3, title: "Meja Kerja", price: 1200000, category: "perabotan" }
];

// Mengambil hanya nama produk
const productNames = products.map(product => product.title);
console.log(productNames);
// Hasil yng diharapkan: ["Laptop", "Smartphone", "Meja Kerja"]

let cheapProducts = products.filter(product => product.price < 10000000)
console.log(cheapProducts);
const priceList = products.map(product => "Rp " + product.price)

console.log(priceList)
const container = document.getElementById("product-list");

// Mengubah array of object menjadi string HTML
const htmlContent = products.map(product => {
  return `<div class="card">
            <h3>${product.title}</h3>
            <p>Harga: Rp ${product.price}</p>
            <span>Kategori: ${product.category}</span>
          </div>`;
}).join(""); // join("") digunakan untuk menghilangkan koma antar array

// Memasukkan HTML ke dalam container
container.innerHTML = htmlContent;