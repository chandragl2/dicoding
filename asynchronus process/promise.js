/* doSomething((doSomethingError, doSomethingData) => {
  if (doSomethingError) {
    console.log(doSomethingData);
  }
  console.log(doSomethingData);
});
 */

import { log } from "node:console";

// Promise

function onFullfilled(doSomethingData) {
  console.log(doSomethingData);
}

function onRejected(doSomethingError) {
  console.log(doSomethingError);
}

doSomething().then(onFullfilled, onRejected);
