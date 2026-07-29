// // // // function MakeTea(TypeOfTea) {
// // // //   return `Making ${TypeOfTea}`;
// // // // }
// // // // let Tea = MakeTea("GreenTea");
// // // // console.log(Tea);

// // // function OrderTea(teaType) {
// // //   function ConfirmOrder() {
// // //     return `Order confirmed for ${teaType}`;
// // //   }
// // //   return ConfirmOrder();
// // // }
// // // let Tea = OrderTea("Chai");
// // // console.log(Tea);
// // const Order = (quantity, price) => quantity * price;
// // let OOrder = Order(120, 100);
// // console.log(OOrder);
// function MakeTea(typeoftea) {
//   return `makeTea:${typeoftea}`;
// }

// function MakeOfTea(TeaMaking) {
//   return TeaMaking(`earl grey`);
// }
// let Order = MakeOfTea(MakeTea);
// console.log(Order);
function TeaMaker() {
  return function (typeOfTea) {
    return `Making ${typeOfTea}`;
  };
}

let Tea = TeaMaker();
let Result = Tea("GreenTea");
console.log(Result);
