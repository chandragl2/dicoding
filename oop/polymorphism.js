/* class smartphones {
  constructor(color, brand, model) {
    this.color = color;
    this.brand = brand;
    this.model = model;
  }
  charging() {
    console.log(`charging ${this.model}`);
  }
  pensil() {
    console.log(`pensil ${this.model}`);
  }
}/*  */

/*class Android extends smartphones {
  constructor(color, brand, model, device) {
    super(color, brand, model);
    this.device = device;
  }

  charging() {
    // memanggil method charging dari SuperClass (SmartPhones)
    super.charging();
    console.log(`Charging ${this.model} with fast charger`);
  }

  splitscreen() {
    console.log(`android have splitscreen`);
  }
  pensil() {
    ssuper.pensil();
    console.log(`Pencil ${this.model} and ${this.device} so very good`);
  }
}

const android = new Android("white", "B", "Galaxy S21", "smart TV");

android.charging();
android.splitscreen();
android.pensil();
 */

// contoh

/* class character {
  constructor(name, health, position) {
    this.name = name;
    this.health = health;
    this.position = position;
  }

  canMove() {
    console.log(`${this.name} can move to ${this.position}`);
  }
}

class Monster extends character {
  canAttack() {
    console.log(`${this.name} can attack with a weapon`);
  }
}

class Guardian extends character {
  canDefends() {
    console.log(`${this.name} defends with a shield`);
  }
}

class wizard extends character {
  canCastSpell() {
    console.log(`${this.name} casts a magis spell`);
  }
}
 */
