import { resolve } from "path";

function promiseExecutor(resolve, reject) {
  setTimeout(() => {
    console.log("melakukan sesuatu sebelum Promise diselesaikan");

    const number = Math.random();

    if (number > 0.5) {
      resolve("you did it");
    } else {
      reject("sorry, something wrong");
    }
  }, 2000);
}

export function doSomething() {
  return new Promise(promiseExecutor);
}
