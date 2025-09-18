/* class coffeemachine {
  constructor(waterAmount) {
    this.waterAmount = waterAmount;
    this.temperature = 60;
  }

  makecoffee() {
    console.log("membuat kopi dengan suhu", this.temperature);
  }
}

const coffee = new coffeemachine(100);
coffee.temperature = 60;

coffee.makecoffee();
 */

/* getter dan setter */

/* class coffeemachine {
  constructor(wateramount) {
    this.wateramount = wateramount;
    this._temperature = 60;
  }

  set temperature(temperature) {
    console.log("you are not allowed to change the temperature");
  }

  get temperature() {
    return this._temperature;
  }
}

const coffee = new coffeemachine(10);
console.log("sebelum diubah :", coffee.temperature);
coffee.temperature = 100;
console.log("setelah diubah :", coffee.temperature);
 */

// Untuk membuat nilainya benar-benar tidak dapat diubah,

class coffeemachine {
  #temperature = 90;
  constructor(wateramount) {
    this.wateramount = wateramount;
    this.#temperature = this.#defaultTemperature();
  }

  set temperature(temperature) {
    console.log("you are not allowed to change the temperature");
  }

  get temperature() {
    return this.#temperature;
  }
  #defaultTemperature() {
    return 90;
  }
}
