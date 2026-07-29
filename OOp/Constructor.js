function Tea(TeaType) {
  this.TeaType = TeaType;

  this.tea = function () {
    return `I love drinking ${TeaType}`;
  };
}

let TeaFetish = new Tea("IcedTea");
// console.log(TeaFetish.tea());

function Animal(Species) {
  this.Species = Species;
}

Animal.prototype.Sound = function () {
  return `${this.Species} makes Sound`;
};

let Dog = new Animal("Dog");
// console.log(Dog.Sound());

function Drink(type) {
  this.type = type;

  if (!new.target) {
    throw new Error("You cannot Create an object Without a new keyWord");
  }
}

let Coffee = Drink("Coffee");
