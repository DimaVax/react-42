"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Key {
    signature;
    constructor() {
        this.signature = Math.floor(Math.random() * 10000);
    }
    getSignature() {
        return this.signature;
    }
}
class Person {
    key;
    constructor(key) {
        this.key = key;
    }
    getKey() {
        return this.key;
    }
}
class House {
    door;
    key;
    tenants;
    constructor(key) {
        this.door = 'closed',
            this.key = key,
            this.tenants = [];
    }
    comeIn(person) {
        if (this.door === 'open') {
            this.tenants.push(person);
            console.log(this.tenants);
        }
        else {
            console.log("Door is closed. Please open it.");
        }
    }
    getKey() {
        return this.key;
    }
    setDoorStatus(newStatus) {
        this.door = newStatus;
    }
}
class MyHouse extends House {
    constructor(key) {
        super(key);
    }
    openDoor(personalKey) {
        if (personalKey.getSignature() === this.getKey().getSignature()) {
            this.setDoorStatus('open');
            console.log("Door is opened.");
        }
        else {
            console.log('Door hasn`t been opened. Wrong key.');
        }
    }
}
const startMechanism = () => {
    const houseKey = new Key();
    const myHouse = new MyHouse(houseKey);
    const person = new Person(houseKey);
    myHouse.openDoor(person.getKey());
    myHouse.comeIn(person);
};
startMechanism();
//# sourceMappingURL=index.js.map