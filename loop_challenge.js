/*let sum = 0;
let i = 1;

while (i <= 6) {
  sum += i;
  i++;
}
console.log(sum);
let countdown = [];
let j = 5;

while (j > 0) {
  countdown.push(j);
  j--;
}
console.log(countdown);

let sum = 0;
let i = 1;

while (i <= 5) {
  sum += i;
  i++;
}
console.log(sum);
let count = [];
let i = 5;

while (i > 0) {
  count.push(i);
  i--;
}
console.log(count);

let TeaCollection;
let Tea;

do {
  Tea = prompt("Enter your favourite Tea types (stop to finish)");

  if (Tea !== "stop") {
    TeaCollection.push(Tea);
  }
} while (Tea != "stop");
let num;
let total = 0;
let i = 1;

do {
  total += i;
  i++;
} while (i < 4);
console.log(total);

let MultipliedNumber = [];
let num = [2, 4, 6];

for (let i = 0; i < num.length; i++) {
  MultipliedNumber.push(num[i] * 2);
}
console.log(MultipliedNumber);

let cities = ["Paris", "Chennai", "Shingnapur", "Davorli"];
let NewCities = [];
for (let i = 0; i < cities.length; i++) {
  const MyCity = cities[i];
  NewCities.push(MyCity);
}
console.log(NewCities);

let Teas = ["GreenTea", "BlackTea", "Chai", "OolongTea"];
let SelectedTeas = [];

for (let i = 0; i < Teas.length; i++) {
  if (Teas[i] === "Chai") {
    break;
  }
  SelectedTeas.push(Teas[i]);
}
console.log(SelectedTeas);

let cities = ["London", "Syndey", "NewYork", "Mumbai"];
let NewCities = [];

for (let i = 0; i < cities.length; i++) {
  if (cities[i] === "NewYork") {
    continue;
  }

  NewCities.push(cities[i]);
}
console.log(NewCities);
let numbers = [1, 2, 3, 4, 5];
let numBer = [];

for (const num of numbers) {
  if (num == 4) {
    break;
  }
  numBer.push(num);
}

console.log(numBer);

let Teas = ["Chai", "Greentea", "Herbal tea", "Black Tea"];
let Skippedtea = [];

for (const tea of Teas) {
  if (tea === "Herbal tea") {
    continue;
  }
  Skippedtea.push(tea);
}
console.log(Skippedtea);


let citiesPopulation = {
  NewYork: 250000,
  Mumbai: 23400000,
  Rome: 100000,
  Berlin: 230000,
};
let PopulationCity = {};

for (const city in citiesPopulation) {
  if (citiesPopulation[city] < 200000) {
    continue;
  }
  PopulationCity[city] = citiesPopulation[city];
}
console.log(PopulationCity);

let TeaCollection = ["GreenTea", "HerbalTea", "Chaha", "BlackTea", "OolongTea"];
let NewTea = [];

TeaCollection.forEach(function (tea) {
  if (tea === "Chaha") {
    return;
  }
  NewTea.push(tea);
});

console.log(NewTea);


let WorldCities = ["Sydney", "Melbourne", "Brisbane", "Old Trafford"];
let Updatedcities = [];

WorldCities.forEach((city) => {
  if (city === "Old Trafford") {
    return;
  }
  Updatedcities.push(city);
});
console.log(Updatedcities);


let number = [1, 2, 3, 4, 5];
let mul_num = [];

for (let i = 0; i < number.length; i++) {
  if (i == 4) {
    continue;
  }
  mul_num.push(number[i] * 2);
}
console.log(mul_num);
*/

let Teas = ["Oolong Tea", "Green Tea", "Chai", "Black Tea"];
let small_teas = [];

for (const tea of Teas) {
  if (tea.length > 9) {
    break;
  }
  small_teas.push(tea);
}
console.log(small_teas);
