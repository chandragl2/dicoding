function checksuka(suka) {
  for (let i = 0; i < suka.length; i++) {
    if (typeof suka[i] !== "number") {
      throw new Error("invalid input");
    }

    const sukaa = suka[i];
    let predicate;

    if (sukaa >= 90) {
      predicate = "suka banget";
    } else if (sukaa >= 80) {
      predicate = " suka ";
    } else if (sukaa >= 70) {
      predicate = " biasa aja ";
    } else if (sukaa >= 60) {
      predicate = " ga suka ";
    } else {
      predicate = "benci";
    }
    console.log(`suka ${i + 1}: ${sukaa} (${predicate})`);
  }
}

try {
  const lovegrades = [95, 85, 65, 80, 70, 40];
  checksuka(lovegrades);
} catch (error) {
  console.error(error);
}
