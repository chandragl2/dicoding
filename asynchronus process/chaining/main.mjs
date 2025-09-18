import { error } from "node:console";
import { makeCoffee, sendCoffee } from "./coffee.mjs";

const order = " kopi Espresso ";
console.log(`saya memesan ${order} di kafe`);

makeCoffee(order)
  .then((value) => {
    return sendCoffee(value);
  })
  .then((value) => {
    console.log(`Pramusaji memberikan ${value} pesanan.`);
    console.log(`Saya mendapatkan ${value} dan menghabiskannya.`);
  })
  .catch((error) => {
    console.log(error.message);
  });
