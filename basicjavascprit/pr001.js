console.log("hello everyony");
console.log("first program for javascript");
let x = 100;
console.log(x);
x = "deepa";

// using templete string.................

let cYear=2026;

let jsonPayload=`{
  "name": "Apple MacBook Pro 16",
  "data": {
    "year":${cYear},
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}`

console.log(jsonPayload);
console.log(typeof jsonPayload);//string