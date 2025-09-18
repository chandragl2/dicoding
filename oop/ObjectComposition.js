class Character {
  constructor(name, health, position) {
    this.name = name;
    this.health = health;
    this.position = position;
  }

  canMove() {
    console.log(`${this.name} moves to another position!`);
  }
}

function canAttack(character) {
  return {
    attack: () => {
      console.log(`${character.name} attack this weapon`);
    },
  };
}

function canDefends(character) {
  return {
    defends: () => {
      console.log(`${character.name} defends with a shield!`);
    },
  };
}
function canCastSpell(character) {
  return {
    CastSpell: () => {
      console.log(`${character.name} casts a spell!`);
    },
  };
}

function createMonster(name) {
  const character = new Character(name, 100, 0);
  return Object.assign(character, canAttack(character));
}

function createGuardian(name) {
  const character = new Character(name, 100, 0);
  return Object.assign(character, canDefends(character));
}
function createWizard(name) {
  const character = new Character(name, 100, 0);
  return Object.assign(character, canCastSpell(character));
}
function createWarrior(name) {
  const character = new Character(name, 100, 0);
  return Object.assign(character, canAttack(character), canDefends(character));
}

const Monster = createMonster("monster");
Monster.canMove();
Monster.attack();

const Guardian = createGuardian("guardian");
Guardian.canMove();
Guardian.defends();

const wizard = createWizard("Wizard");
wizard.canMove();
wizard.CastSpell();

const warrior = createWarrior("warrior");
warrior.canMove();
warrior.attack();
warrior.defends();
