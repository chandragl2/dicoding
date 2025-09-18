import { doSomething } from "./utills.mjs";

async function Promisewithasyncawait() {
  console.log("start");

  const result = await doSomething;
  console.log(result);

  console.log("end");
}

Promisewithasyncawait();
