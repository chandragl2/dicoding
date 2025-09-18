class smartphones {
  constructor(color, brand, model) {
    this.color = color;
    this.brand = brand;
    this.model = model;
  }

  charging() {
    console.log(`charging ${this.model}`);
  }
}

class iOS extends smartphones {
  airdrop() {
    console.log("ios have a behaviour airdrop");
  }
}

class android extends smartphones {
  splitscreen() {
    console.log("android have a splitscreen");
  }
}

const ios = new iOS("green", "A", "iphone 12");
const andro = new android("black", "B", "Samsung s22 ultra");

ios.charging();
ios.airdrop();

andro.charging();
andro.splitscreen();

console.log(ios instanceof smartphones);
console.log(andro instanceof smartphones);
