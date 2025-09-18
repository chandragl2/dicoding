// function myFunc(...name) {
//   console.log("name:", name);
// }

// myFunc("Ragy", "Fikri", "Dimas");

// function myFunc(number, ...name) {
//   console.log("number", number);
//   console.log("name", name);
// }

// myFunc("one", "arsy", "aras");

// function myFunc(...name) {
//   console.log(name.length);
//   console.log("name", name);
// }

// myFunc("adi", "nur", "arfi");

// const favorites = ["Nasi Goreng", "Mie goreng", "ayan bakar", "tahu", "tempe"];

// const [first, second, ...rest] = favorites;

// console.log(first);
// console.log(second);
// console.log(rest);

// const employees = [
//   {
//     name: "Fulan",
//     email: "fulan@dicoding.com",
//     joinYear: 2020,
//   },
// ];

// function addEmployee(name, email, joinYear) {
//   const newEmployee = {
//     name: name,
//     email: email,
//     joinYear: joinYear,
//   };
//   employees.push(newEmployee);
//   console.log(`Karyawan ${name} berhasil ditambahkan.`);
// }

// // Contoh penggunaan fungsi
// addEmployee("Budi", "budi@dicoding.com", 2021);
// addEmployee("Siti", "siti@dicoding.com", 2022);

// // Menampilkan data karyawan
// console.log("Daftar Karyawan:");
// employees.forEach((employee, index) => {
//   console.log(
//     `${index + 1}. Nama: ${employee.name}, Email: ${
//       employee.email
//     }, Tahun Bergabung: ${employee.joinYear}`
//   );
// });

["apple", ...["banana"]];
