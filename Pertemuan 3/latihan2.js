const products = [
    { id: 1, tittle: "Laptop", price: 15000000, cagtegory: "elektronik" },
    { id: 2, tittle: "Smartphone", price: 5000000, cagtegory: "elektronik" },
    { id: 3, tittle: "Meja Kerja", price: 1200000, cagtegory: "perabotan" }
];

// Mengambil hanya nama produk
const productNames = products.map(product => product.tittle);
console.log(productNames);
// Hasil yng diharapkan: ["Laptop", "Smartphone", "Meja Kerja"]

let cheapProducts = products.filter(product => product.price < 10000000)
console.log(cheapProducts);
const priceList = products.map(product => "Rp " + product.price);

console.log(priceList);
