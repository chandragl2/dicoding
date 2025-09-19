import { it, describe, expect } from "bun:test";
import { add } from "./calculator.mjs";

describe("calculator", () => {
  it("should add correctly", () => {
    // arrange
    const bilanganA = 1;
    const bilanganB = 1;

    // action
    const nilaiAktual = add(bilanganA, bilanganB);

    // ekspektasi
    const nilaiDiharapkan = 2;
    expect(nilaiAktual).toBe(nilaiDiharapkan);
  });

  it("should throw an error if string passed on numA parameter", () => {
    const potentialErrorToBeThrew = () => {
      // arrange
      const bilanganA = "5";
      const bilanganB = 4;

      // action
      add(bilanganA, bilanganB);
    };

    // assert
    expect(potentialErrorToBeThrew).toThrow(Error);
  });

  it("should throw an error if string passed on numB parameter", () => {
    const potentialErrorToBeThrew = () => {
      // Arrange
      const operandA = 10;
      const operandB = "8";

      // Action
      add(operandA, operandB);
    };

    // Assert
    expect(potentialErrorToBeThrew).toThrow(Error);
  });
});
