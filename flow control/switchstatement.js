// const fruit = "chandra";

// switch (fruit) {
//   case "banana":
//     console.log("I am a banana");
//     break;
//   case "orange":
//     console.log("I am a orange");
//     break;
//   case "strawberry":
//     console.log("I am a strawberry");
//     break;

//   default:
//     console.log("I am not a fruit, I am a programmer");
// }

const day = new Date().getDay();

switch (day) {
  case 0:
    console.log("minggu");
    break;
  case 1:
    console.log("senin");
    break;
  case 2:
    console.log("selasa");
    break;
  case 3:
    console.log("rabu");
    break;
  case 4:
    console.log("kamis");
    break;
  case 5:
    console.log("jumat");
    break;
  case 6:
    console.log("sabtu");
    break;

  default:
    console.log("hari tidak valid");
}
