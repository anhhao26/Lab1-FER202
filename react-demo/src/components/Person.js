class Person {
  constructor(name = "Anonymous", age = 0) {
    this.name = name;
    this.age = age;
  }

  sayHello() {
    const greeting = `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    console.log(greeting);
    return greeting;
  }

  get shortInfo() {
    return `${this.name}, ${this.age} years old`;
  }
}

export default Person;
