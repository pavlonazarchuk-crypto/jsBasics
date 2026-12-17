const users = [
    { name: "Іван", email: "ivan@gmail.com", age: 28 },
    { name: "Діана", email: "diana@yahoo.com", age: 23 },
    { name: "Сергій", email: "sergiy@i.ua", age: 43 }
];

for (const user of users) {
    const { name, email, age } = user;
    console.log(`Ім'я: ${name}, Email: ${email}, Вік: ${age}`);
}