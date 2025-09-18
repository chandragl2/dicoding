function checkgrades(grades) {
  for (let i = 0; i < grades.length; i++) {
    if (typeof grades[i] !== "number") {
      throw new Error("invalid input. please provide an array of numbers");
    }

    const grade = grades[i];
    let predicate;

    if (grade >= 90) {
      predicate = "A";
    } else if (grade >= 80) {
      predicate = "B";
    } else if (grade >= 70) {
      predicate = "C";
    } else if (grade >= 60) {
      predicate = "D";
    } else {
      predicate = "E";
    }
    console.log(`grade ${i + 1}: ${grade} (${predicate})`);
  }
}

try {
  const studentgrades = [95, 85, 65, 80, 70];
  checkgrades(studentgrades);
} catch (error) {
  console.error(error);
}
