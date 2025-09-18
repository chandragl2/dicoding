/* import { makecoffee, sendCoffee } from "./coffee.mjs";

const order = "kopi americano";

console.log(`saya memesan ${order} di cafe`);

makecoffee(order, (makeCoffeeError, makeCofeeData) => {
  if (makeCoffeeError) {
    console.error(makeCoffeeError);
    return;
  }

  sendCoffee(makeCofeeData, (sendCoffeeError, sendCoffeeData) => {
    if (sendCoffeeError) {
      console.error(sendCoffeeError);
      return;
    }
    console.log(`Pramusaji memberikan ${sendCoffeeData} pesanan.`);
    console.log(`Saya mendapatkan ${sendCoffeeData} dan menghabiskannya.`);
  });
});
 */

import { doSomething } from "./utils.mjs";
function onFullfilled(doSomethingData) {
  console.log(doSomethingData);
}

function onRejected(doSomethingError) {
  console.log(doSomethingError);
}

doSomething().then(onFullfilled, onRejected);
