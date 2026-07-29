const person = {
  name: "Sumangal",

  Hello() {
    console.log(`Hello, I am ${this.name}`);
  },
};

person.Hello();

const Hellofunction = person.Hello.bind({ name: "Suman" });
Hellofunction();
