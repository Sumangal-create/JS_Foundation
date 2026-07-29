// // // function Person(name, age) {
// // //   this.age = age;
// // //   this.name = name;
// // // }

// // // Person.prototype.greet = function () {
// // //   return `My name is ${this.name} and my age is ${this.age}`;
// // // };

// // // Person.prototype.isAdult = function () {
// // //   if (this.age > 18) {
// // //     return `Is an Adult!`;
// // //   } else {
// // //     return `Not an Adult!`;
// // //   }
// // // };

// // // let Obj1 = new Person("Sumangal", 20);
// // // let Obj2 = new Person("Number", 9);
// // // let Obj3 = new Person("Vineet", 3);
// // // // console.log(Obj1.greet());
// // // // console.log(Obj2.greet());
// // // console.log(Obj3.isAdult());

// // function Car(Model, year) {
// //   if (year < 2000) {
// //     console.error("These Cars have been Banned");
// //   }
// //   this.Model = Model;
// //   this.year = year;

// //   this.GetDetails = function () {
// //     return `${this.Model} and ${this.year}`;
// //   };
// // }

// // let car = new Car("Glanza", 1999);
// // console.log(car);

// function Student(marks, name) {
//   if (marks < 0 || marks > 100) {
//     console.error("Invalid Marks");
//     return;
//   }

//   this.marks = marks;
//   this.name = name;

//   this.isPass = function () {
//     if (marks >= 40) {
//       return `Pass!`;
//     } else {
//       return `failed!`;
//     }
//   };
// }

// let stu = new Student(-80, "Sumangal");
// console.log(stu);

function BankAccount(accountholder, balance) {
  if (balance < 0 || typeof balance != "number") {
    console.error("Invalid Balance");
  }

  this.accountholder = accountholder;
  this.balance = balance;

  this.deposit = function (amount) {
    this.balance += amount;
  };

  this.withdraw = function (amount) {
    if (amount > this.balance) {
      return `insufficient Balance`;
    }
    this.balance -= amount;
  };
}

let acc = new BankAccount("Sandeep", 10000000);
acc.deposit(500);
acc.withdraw(1999);
console.log(acc);
