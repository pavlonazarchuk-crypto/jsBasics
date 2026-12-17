const car1 = {
    brand: "ВАЗ",
    model: "2107",
    year: 1990
};

const car2 = {
    brand: "Tesla",
    model: "Model S",
    owner: "Олександр"
};
const car3 = { ...car1, ...car2 };

console.log(car3);