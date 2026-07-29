function outer() {
  let message = "Hello";

  function inner() {
    return message;
  }

  return inner;
}

let result = outer();
console.log(result());
