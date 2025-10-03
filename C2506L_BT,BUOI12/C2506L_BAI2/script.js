let products = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Tablet", price: 600 }
];

let out = document.getElementById("output");

// Hàm tìm sản phẩm theo id
function getProductById(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}
let p = getProductById(2);
out.innerHTML += "Sản phẩm id=2: " + p.name + " - " + p.price + "<br>";

// Hàm tính tổng giá
function getTotalPrice() {
  let sum = 0;
  for (let i = 0; i < products.length; i++) {
    sum += products[i].price;
  }
  return sum;
}
out.innerHTML += "Tổng giá: " + getTotalPrice() + "<br>";

// Thêm sản phẩm mới
products.push({ id: 4, name: "Headphone", price: 200 });
out.innerHTML += "Danh sách sau khi thêm:<br>";
for (let i = 0; i < products.length; i++) {
  out.innerHTML += products[i].id + ". " + products[i].name + " - " + products[i].price + "<br>";
}

// Lọc giá > 700
out.innerHTML += "Sản phẩm có giá > 700:<br>";
for (let i = 0; i < products.length; i++) {
  if (products[i].price > 700) {
    out.innerHTML += products[i].name + " - " + products[i].price + "<br>";
  }
}
