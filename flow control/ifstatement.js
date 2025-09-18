// const score = 98;

// if (score > 90) {
//   console.log("anda dapat nilai A");
// } else if (score >= 80) {
//   console.log("lulus");
// } else {
//   console.log("tidak lulus");
// }

const day = new Date().getDay();

if (day === 0) {
  console.log("Minggu");
} else if (day === 1) {
  console.log("senin");
} else if (day === 2) {
  console.log("selasa");
} else if (day === 3) {
  console.log("rabu");
} else if (day === 4) {
  console.log("kamis");
} else if (day === 5) {
  console.log("jumat");
} else if (day === 6) {
  console.log("sabtu");
} else {
  console.log("hari tidak libur");
}
