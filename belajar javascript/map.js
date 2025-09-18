// MENSTRUKTURKAN DATA DENGAN MAP
// membuat map

/* const product = new Map([["shoes", 500], ["cap", 300], ["jeans, 250"]]);
console.log(product); */

// MENYIMPAN NILAI DALAM MAP

/* const product = new Map();
product.set("name", "aras");
console.log(product); */

/* const number = new Map();
number.set(1, "satu");
console.log(number); */

// MENGAKSES NILAI DALM MAP

/* const product = new Map();
product.set("name", "aras");
console.log(product.get("name")); */

// MENGHAPUS NILAI DALAM MAP
/* 
const Binatang = new Map();
Binatang.set("name", "hideung");
Binatang.set("age", 23);
Binatang.delete("age");
console.log(Binatang); */

// MENSTRUKTURKAN DATA DENGAN SET

// membuat set

/* const set = new Set([1, 2, 3]);
console.log(set); */

// MENYIMPAN NILAI DALAM SET
/* const MySet = new Set();
MySet.add(1);
MySet.add("apple");
MySet.add(1);
MySet.add("apple");
console.log(MySet); */

// MENGAKSES NILAI DALAM SET
// dengan for
/* const set = new Set();
set.add(1);
set.add(2);

for (const number of set) {
  console.log(number);
} */

// dengan foreach;
/* const foreachset = new Set();
foreachset.add(1);
foreachset.add(2);

foreachset.forEach((value) => console.log(value));
 */

// MENGHAPUS DATA DALAM SET

const Sepatu = new Set();
Sepatu.add("nike");
Sepatu.add("New Balance");
Sepatu.add("Adidas");
Sepatu.delete("Adidas");
Sepatu.forEach((value) => console.log(value));
