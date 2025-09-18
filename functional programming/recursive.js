// implementasi jika kita menerapkan for loop.
/* function geberativearray(n) {
  const result = [];
  for (let counter = 0; counter <= n; counter += 1) {
    result.push(counter);
  }
  return result;
}

console.log(geberativearray(10)); */

// implementasi jika kita menerapkan rekursi
function generativearray(n) {
  if (n < 0) {
    return [];
  }
  return [...generativearray(n - 1), n];
}

console.log(generativearray(5));
