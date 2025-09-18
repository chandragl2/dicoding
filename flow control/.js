// function categorizeNumber(input) {
//   if (typeof input !== "number" || !Number.isInteger(input)) {
//     throw new Error("invalid input. please provide an array of numbers");
//   }

//   if (input === 0) {
//     return 0;
//   }

//   if (input < 0) {
//     return "negatif";
//   }

//   if (isPrime(input)) {
//     return "prima";
//   }

//   if (input % 2 === 0) {
//     return "genap";
//   } else {
//     return "ganjil";
//   }
// }
// function isPrime(n) {
//   if (n < 2) return false;
//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) return false;
//   }
//   return true;
// }

// console.log(categorizeNumber(15)); // Output: "Ganjil"
// console.log(categorizeNumber(12)); // Output: "Genap"
// console.log(categorizeNumber(17)); // Output: "Prima"
// console.log(categorizeNumber(0)); // Output: "Nol"
// console.log(categorizeNumber(-5)); // Output: "Negatif"

// try {
//   categorizeNumber("abc");
// } catch (error) {
//   console.log(error.message);
// } // Output: "Input harus berupa bilangan bulat"

for (let i = 0; i < 5; i++) {
  if (i === 3) {
    break;
  }
  console.log(i);
}
