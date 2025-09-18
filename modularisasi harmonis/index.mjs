// import { name, favoriteFood as food, SayHai } from "./modul.mjs";

// console.log(name);
// console.log(food);
// SayHai(name);

import * as user from "./modul.mjs";

console.log(user.name);
console.log(user.favoriteFood);
user.SayHai(user.name);
