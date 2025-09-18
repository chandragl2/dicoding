// const { restaurantStock, isMachineActive, isMachineWell } = require("./state");

import { restaurantStock, isMachineActive, isMachineWell } from "./state.js";

function serveToCustomer(requeststock, stock, ismachineReady = false) {
  if (!ismachineReady) {
    console.log("the machine is not ready yet. please check before using");
    return;
  }
  if (!(typeof stock === "object")) {
    throw new Error("stock parameter should be an object");
  }
  if (stock[requeststock] === null) {
    console.log("the requested does not available");
  } else if (stock[requeststock] === 0) {
    console.log("sorry your order cannot be fullfiled of out pf stock");
    return;
  }

  console.log("please wait to serve your request");
  stock[requeststock] -= 1;
}

// serveToCustomer("mieAyam", restaurantStock, isMachineActive && isMachineWell);
serveToCustomer("bakso", restaurantStock, isMachineActive && isMachineWell);
