class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  eat() {
    console.log(`${this.name} is eating`);
  }
}

const person1 = new Person("alice", 30);
const person2 = new Person("bob", 20);

console.log(person1.name);
console.log(person2.name);

person1.eat();
person2.eat();
