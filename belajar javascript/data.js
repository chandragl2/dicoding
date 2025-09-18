// const user = {
//   name: "Dicoding",
//   lastName: "Indonesia",
//   age: 9,
// };

// // console.log(user["last name"]);
// // const { name, age } = user;
// // console.log(name, age);
// const { name, lastName, male = false } = user;
// console.log(male);

// OBJECT DESTRUCTURING
// const user = {
//   id: 24,
//   email: "aras@dicoding.com",
//   name: "Arsy",
//   nickname: "Aras",
//   username: "aras123",
//   password: "secret",
// };

// // const { id, email } = user;
// // console.log(id, email);

// MENGUBAH NILAI DIDALAM OBJECT:

// const sepatu = {
//   price: 360000,
//   warna: "putih",
// };

// sepatu.price = 40000;
// console.log(sepatu.price);

// MENGHAOPUS OBJECT

// const sepatu = {
//   price: 360000,
//   warna: "putih",
//   ukuran: 36,
// };

// delete sepatu.ukuran;
// console.log(sepatu);

// STRUKTUR DENGAN ARRAY

// const array = ["makanan"];
// console.log(typeof array );

// const user = new Array();
// console.log(user);

// const foo = Array.from("foo");
// console.log(foo);

// const user = new Array("jesi", "clay", "okto");
// const costumer = Array.from(user);
// console.log(costumer);

// const fruit = ["jesi", "clay", "okto"];
// console.log(fruit);

// const array = [100, 200, 300];
// console.log(array[0]);
// console.log(array[1]);
// console.log(array[2]);

// CARA MANIPULASI ARRAY
/*const myArray = [100, 2000, 3000, 4, 6];
myArray[2] = 32;
console.log(myArray);*/

// MENAMBAH ISI ARRAY
/* const myArray = [1, 2, 3, 4, 5];
myArray.push(8, 9, 10);
console.log(myArray); */

// DELETE ARRAY
/* const myArray = ["Android", "Data Science", "Web"];
delete myArray[1];
console.log(myArray); */

// DELETE ARRAY SECARA PERMANEN
/* 
const myArray = ["Android", "Data Science", "Web"];
myArray.splice(2, 1);
console.log(myArray); */

// DESTRUCTION ARRAY

const greeting = ["chandra", "bandung"];
const [name, region] = greeting;
console.log(region);
