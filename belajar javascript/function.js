// const temperatureincelcius = 90;
// const temperatureinfahrenheit = (9 / 5) * temperatureincelcius + 32;

// console.log(" hasil konversi = " + temperatureinfahrenheit);

// kalau yg dicari banyak tanpa function

// let temperatureincelcius;
// let temperatureinfahrenheit;

// temperatureincelcius = 50;
// temperatureinfahrenheit = (9 / 5) * temperatureincelcius + 32;
// console.log(" hasil konversi = " + temperatureinfahrenheit);

// temperatureincelcius = 75;
// temperatureinfahrenheit = (9 / 5) * temperatureincelcius + 32;
// console.log(" hasil konversi = " + temperatureinfahrenheit);

// temperatureincelcius = 100;
// temperatureinfahrenheit = (9 / 5) * temperatureincelcius + 32;
// console.log(" hasil konversi = " + temperatureinfahrenheit);

// dengan funtion
// function convertionceltofah(temperature = 50) {
//   const temperatureinfahrenheit = (9 / 5) * temperature + 32;

//   console.log("hasil konversi :" + temperatureinfahrenheit);
// }

// // const temperatureincelcius = 90;
// convertionceltofah();

// convertionceltofah(100);

// function sumNumber(a, b) {
//   const result = a + b;
//   return result;
// }

// const result = sumNumber(4, 6);
// console.log("4 + 6   :", result);

// function generategreetingworldmessage() {
//   return "hallo dunia";
//   console.log("tidak akan tampil");
// }

// const message = generategreetingworldmessage();
// console.log(message);

// function convertionceltofah(temperature) {
//   const result = (9 / 5) * temperature + 32;
//   return result;
// }

// const temperatureinfahrenheit = convertionceltofah(90);
// console.log("hasil convert :" + temperatureinfahrenheit);

// const convertionceltofah = function (temperature) {
//   const result = (9 / 5) * temperature + 32;
//   return result;
// };

// const temperatureinfahrenheit = convertionceltofah(90);
// console.log("hasil konversi:", temperatureinfahrenheit);

// first class citizen

// function multiply(a, b) {
//   return a * b;
// }

// function plus(a, b) {
//   return a + b;
// }

// function distribution(a, b) {
//   return a / b;
// }

// function calculate(operation, numA, numB) {
//   return operation(numA, numB);
// }

// const result = calculate(distribution, 4, 2);
// console.log(result);

// mengembalikan function dari suatu function

// function multiplier(x) {
//   return function (num) {
//     return x * num;
//   };
// }

// const double = multiplier(2);
// const triple = multiplier(3);

// console.log(double(10));
// console.log(triple(11));

// perbedaan arrow function dengan reguler function

let temperatureinfahrenheit = null;

// dengan reguler function

// const convertionceltofahregulerfunction = function (temperature) {
//   const result = (9 / 5) * temperature + 32;
//   return result;
// };

// temperatureinfahrenheit = convertionceltofahregulerfunction(90);
// console.log("hasil seleksi :", temperatureinfahrenheit);

// dengan arrow funtion

// const convertionceltofahregulerfunction = (temperature) => {
//   const result = (9 / 5) * temperature + 32;
//   return result;
// };

// temperatureinfahrenheit = convertionceltofahregulerfunction(90);
// console.log("hasil convert :", temperatureinfahrenheit);

// arrow function lebih ringkas

const convertionceltofaharrowfunction = (temperature) =>
  (9 / 5) * temperature + 32;

temperatureinfahrenheit = convertionceltofaharrowfunction(20);
console.log("hasil : ", temperatureinfahrenheit);
