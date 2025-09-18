/* function apply(operation, ...args) {
  return operation(...args);
}

function sum(a, b, c) {
  return a + b + c;
}

function discount(disc, value) {
  return value - (disc / 100) * value;
}

const productPrice = apply(sum, 100, 100, 200);
const withDiscount = apply(discount, 25, productPrice);

console.log("product price", productPrice);
console.log("with discount 25%", withDiscount); */

// memoization pure function

/* // menerima argumen sebuah fungsi
function memoize(fn) {
  const cache = new Map();

  // mengembalikan nilai berupa fungsi
  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);

    return result;
  };
}

function sumArray(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumArray(arr.slice(1));
}

const memoizedsumArray = memoize(sumArray);
const largeArray = Array.from({ length: 5000 }, (_, i) => i + 1);

console.time("Memoized Sum First Call");
console.log("Total:", largeArray);
console.timeEnd("Memoized Sum First Call");

console.time("Memoized Sum Second Call (Cached)");
console.log("Total:", memoizedsumArray(largeArray));
console.timeEnd("Memoized Sum Second Call (Cached)");
 */

// Berikut adalah contoh teknik currying pada fungsi adjectivfy dan multipleBy.

/* function adjectivfy(adjective) {
  return function (noun) {
    return `${noun} ${adjective}`;
  };
}

function multipleBy(x) {
  return function (y) {
    return x * y;
  };
}

const coolifier = adjectivfy("keren");
const funnifier = adjectivfy("seru");

const multipleByFive = multipleBy(5);

console.log(coolifier("dicoding"));
console.log(funnifier("javascript"));
console.log(multipleByFive(5));
console.log(multipleByFive(70707));
 */

// HOF juga bisa digunakan untuk komposisi fungsi, yaitu kita menggabungkan beberapa fungsi kecil menjadi satu fungsi yang lebih kompleks. Berikut adalah contoh praktik dari komposisi fungsi.
/* 
function addone(x) {
  return x + 1;
}

function square(x) {
  return x * x;
}

function compose(f, g) {
  return (x) => {
    return f(g(x));
  };
}

const addoneansquare = compose(square, addone);

console.log(addoneansquare(2));
 */
