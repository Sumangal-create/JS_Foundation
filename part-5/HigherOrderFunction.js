// function MakeTea(TypeTea) {
//   return `MakeTea ${TypeTea}`;
// }

// function ProcessTeaOrder(Tea) {
//   return Tea("Earl grey");
// }

// let Order = ProcessTeaOrder(MakeTea);
// console.log(Order);
function CreateTeaaMaker(name) {
  let count = 100;
  return function (teaType) {
    return `making ${teaType} ${name} ${count}`;
  };
}

let TeaMaker = CreateTeaaMaker("Sumangal");
console.log(TeaMaker("GreenTea"));
