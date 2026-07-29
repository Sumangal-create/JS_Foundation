// // // // // let Car = {
// // // // //   brand: "Toyota",
// // // // //   Model: "Camry",
// // // // //   Year: 2020,

// // // // //   start: function () {
// // // // //     return `${this.brand} is my favourite brand with ${this.Model} as my favourite car started in the Year ${this.Year} `;
// // // // //   },
// // // // // };
// // // // // // console.log(Car.start());

// // // // // // function Person(name, age) {
// // // // // //   this.name = name;
// // // // // // this.age = age;
// // // // // // }

// // // // // let John = new Person("Jorn", 19);
// // // // // // console.log(John.name);

// // // // // Array.prototype.Sumangal = function () {
// // // // //   return `My student names are ${this}`;
// // // // // };

// // // // // let myArray = [1, 2, 3, 4];
// // // // // // console.log(myArray.Sumangal());

// // // // // let MyString = ["Suchitra", "Hari", "Sarvesh"];
// // // // // // console.log(MyString.Sumangal());

// // // // class Animal {
// // // //   constructor(type, name) {
// // // //     this.name = name;
// // // //     this.type = type;
// // // //   }

// // // //   Sound() {
// // // //     return `${this.name} is ${this.type}ing`;
// // // //   }
// // // // }

// // // // class  extends Animal {
// // // //   Soundesh() {
// // // //     return `${this.name} ${this.type} is sick`;
// // // //   }
// // // // }

// // // // let Dogesh = new ("", "Pppy");
// // // // console.log(Dogesh.Soundesh());

// // // class Bank {
// // //   #account = 0;

// // //   getBalance() {
// // //     return `$ ${this.#account}`;
// // //   }
// // // }

// // // let account = new Bank();
// // // console.log(account.getBalance());

// // class badminton {
// //   Equipments() {
// //     return `Racqet Shuttle-Cock Shoes Socks and Jersey`;
// //   }

// //   Play() {
// //     return `Levels are Basic Intermediate and Adavenced`;
// //   }

// //   Objects() {
// //     let obj1 = this.Equipments();
// //     let obj2 = this.Play();
// //     return `${obj1}\n ${obj2}`;
// //   }
// // }

// // let NewBamdinton = new badminton();
// // // console.log(NewBamdinton.Objects());

// class Aniaml {
//   Dogesh(food, name) {
//     return `${name} eats ${food}`;
//   }
// }

// let  = new Aniaml();
// console.log(.Dogesh("Pedigree", "Bunty"));

class Employee {
  #salary;
  constructor(salary, e_id) {
    this.e_id = e_id;
    this.#salary = salary;
  }
  get salary() {
    return `Youre not allowed to see the salary`;
  }

  set salary(value) {
    if (value < 0) {
      console.error("Invalid salary");
    } else {
      this._salary = value;
    }
  }
}

let emp = new Employee(-10000, 23);
console.log(emp.salary);
emp.salary = -40000;
