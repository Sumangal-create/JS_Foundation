// let Computer = { Cpu: 14 };
// let Lenovo = { Screen: "OLed", __proto__: Computer };

// console.log(`Lenovo`, Lenovo.__proto__);
let Tabla = { Scale: "Balck-4" };
let Instrument = { Nec: "Tuning" };

Object.setPrototypeOf(Instrument, Tabla);

console.log(`Instrument Necessity:`, Object.getPrototypeOf(Instrument));
