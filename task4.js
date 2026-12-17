const person = {
    firstName: "Іван",
    lastName: "Ковальов",
    age: 36
};

person.email = "ivan.kovalev@gmail.com";

delete person.age;

console.log(person);