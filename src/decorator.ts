interface Coffee {
    price(): number;
    description(): string;
}

class SimpleCoffee implements Coffee {
    price(): number {
        return 5
    }

    description(): string {
        return "Simple COffee"
    }
}

// Decorator base
class CoffeeDecorator implements Coffee {
    protected coffee: Coffee;

    constructor(coffee: Coffee) {
        this.coffee = coffee
    }

    price(): number {
        return this.coffee.price()
    }

    description(): string {
        return this.coffee.description()
    }
}

class MilkDecorator extends CoffeeDecorator {
    price(): number {
        return this.coffee.price() + 2;
    }

    description(): string {
        return this.coffee.description() + "Milk "
    }
}

class SugarDecorator extends CoffeeDecorator {
    price(): number {
        return this.coffee.price() + 1;
    }

    description(): string {
        return this.coffee.description() + "Sugar "
    }
}


// Usage
let myCoffee = new SimpleCoffee();
myCoffee = new MilkDecorator(myCoffee)
myCoffee = new SugarDecorator(myCoffee)

console.log(myCoffee.description())
console.log(myCoffee.price())
