var avggrade = 99;

switch (true) {
    case avggrade <= 60:
        console.log("Незадовільно");
        break;
    case avggrade <= 70:
        console.log("Задовільно");
        break;
    case avggrade <= 80:
        console.log("Добре");
        break;
    case avggrade <= 90:
        console.log("Дуже добре");
        break;
    case avggrade > 90:
        console.log("Відмінно");
        break;
}