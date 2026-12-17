const grades = [10, 8, 12, 7, 9, 11];
function calculateAverage(grades) {
    let sum = 0;
    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }
    return sum / grades.length;
}
function findMaxGrade(grades) {
    let maxgrade = grades[0];
    for (let i = 1; i < grades.length; i++) {
        if (grades[i] > maxgrade) {
            maxgrade = grades[i];
        }
    }
    return maxgrade;
}
function countHighGrades(grades) {
    let count = 0;
    for (let i = 0; i < grades.length; i++) {
        if (grades[i] >= 10) {
            count++;
        }
    }
    return count;
}
function showResults(grades) {
    console.log("===== АНАЛІЗ ОЦІНОК =====");
    console.log();

    // Виводимо оцінки в один рядок
    let gradesLine = "";
    for (let i = 0; i < grades.length; i++) {
        gradesLine += grades[i];
        if (i < grades.length - 1) {
            gradesLine += ", ";
        }
    }
    console.log("Оцінки студента:", gradesLine);
    console.log();

    console.log("Кількість оцінок:", grades.length);
    console.log("Середній бал:", calculateAverage(grades));
    console.log("Найвища оцінка:", findMaxGrade(grades));
    console.log("Кількість високих оцінок:", countHighGrades(grades));

    console.log();
    console.log("=========================");
}
showResults(grades);