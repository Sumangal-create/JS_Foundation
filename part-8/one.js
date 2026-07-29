function hello() {
  console.log("Sumangal from hello");
}

setTimeout(() => {
  hello();
}, 4000);

console.log("hey");

for (let index = 0; index < 7; index++) {
  console.log(index);
}
