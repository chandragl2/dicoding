// // unary , binaey, fdan terary

// let age = 24;

// // unary operator

// typeof age;

// //binary operator
// 5 + 4;
// 10 / 2;
// age = 30;

// // terary
// age < 18 ? "you are to young" : "welcome on board";

// const first = "yonatan";
// const second = " gulo";

// const result = first + second;
// console.log(result);

// TODO: buatlah variabel (konstan) bernama `currency` dan isi dengan nilai "IDR".

// const currency = "IDR";

// // TODO: buatlah variabel bernama `value` dan isi dengan nilai 10000.
// let value = 10000;

// // TODO: tambahkan nilai di dalam variabel `value` sebesar 5000.
// value += 5000;

// /**
//  * TODO: buatlah variabel (konstan) bernama `money`,
//  * isi dengan penambahan string dari nilai `currency` + " " + `value`.
//  */

// const money = currency + " " + value;

// // console.log(money);

// console.log(10 % 3);

// SOAL NOMOR 2

/**
 * TODO:
 * 1. Buatlah sebuah fungsi bernama `hello` yang menerima 2 argumen: `name` dan `origin`.
 * 2. Kembalikan fungsi tersebut dengan nilai string dengan templat:
 *    "Halo! Nama saya (name). Saya tinggal di (origin)."
 *
 *    Contoh: Jika `name` bernilai 'Fulan' dan `origin` bernilai 'Jakarta', fungsi harus mengembalikan:
 *    "Halo! Nama saya Fulan. Saya tinggal di Jakarta.".
 *
 * 3. Argumen `origin` boleh kosong dengan nilai default adalah "Bandung".
 * 4. Buatlah variabel bernama `rahmat` yang menampung nilai dari hasil pemanggilan fungsi `hello`
 *    yang diberikan argumen name = 'Rahmat' dan origin = 'Semarang'.
 * 5. Buatlah variabel bernama `indra` yang menampung nilai dari hasil pemanggilan fungsi `hello`
 *    yang diberikan argumen name = 'Indra' tanpa memberikan nilai origin.
 */

// function hello(name, origin = "bandung") {
//   return `hallo! Nama saya ${name}. saya tinggal di ${origin}`;
// }

// let rahmat = hello("rahmat", "semarang");
// let indra = hello("Indra");

// console.log(rahmat);
// console.log(indra);

// const greet = (name) => "Hello, " + name + "!";

// console.log(greet("Bob"));
