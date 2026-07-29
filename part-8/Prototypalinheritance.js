// function Hello(name) {
//   this.name = name;
// }

// Hello.prototype.hi = function () {
//   console.log(`Hello I'm ${this.name}`);
// };

// let Sumangal = new Hello("Sumangal");
// Sumangal.hi();

function Person(name) {
  this.name = name;
}

Person.prototype.Hello = function () {
  console.log(`Hello I'm ${this.name}`);
};

let Sumangal = new Person("Sumangal");
Sumangal.Hello();
