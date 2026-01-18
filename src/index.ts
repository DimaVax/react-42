class Key {
    signature: number;

    constructor() {
        this.signature = Math.floor(Math.random() * 10000);
    }

    getSignature(): number {
        return this.signature
    }
}

class Person { 
    key: Key;

    constructor(key: Key) {
        this.key = key;
    }

    getKey(): Key {
        return this.key;
    }
}
abstract class House {
    door: 'open' | 'closed';
    key: Key;
    tenants: Person[]
    constructor(key: Key) {
        this.door = 'closed',
        this.key = key,
        this.tenants = []
    }

    comeIn(person: Person) {
        if(this.door === 'open'){
            this.tenants.push(person);
            console.log(this.tenants)
        } else{
            console.log("Door is closed. Please open it.")
        }
    }

    abstract openDoor(personalKey: Key): void;

    getKey(): Key {
        return this.key
    }

    setDoorStatus(newStatus: 'open' | 'closed') {
        this.door = newStatus;
    }
}

class MyHouse extends House{
    constructor(key: Key){
        super(key)
    }
    openDoor(personalKey: Key){
        if(personalKey.getSignature() === this.getKey().getSignature()){
            this.setDoorStatus('open');
            console.log("Door is opened.")
        } else{
            console.log('Door hasn`t been opened. Wrong key.')
        }
    }
}

const startMechanism = () => {
    const houseKey = new Key();
    const myHouse = new MyHouse(houseKey);
    const person = new Person(houseKey);

    myHouse.openDoor(person.getKey());
    myHouse.comeIn(person)
}

startMechanism()